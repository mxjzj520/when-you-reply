(() => {
  const cover = document.querySelector('.page-bg');
  const mailbox = document.querySelector('.feedback-open');
  const art = cover?.querySelector('.cover-clock-art');
  if (!mailbox || !art) return;

  const types = {
    clock: { name: '时钟', selector: '.cover-clock-face', fields: {color:'hex', size:[32,92], weight:[300,800], spacing:[-4,8], captionColor:'hex', detailColor:'hex'} },
    lyrics: { name: '三行歌词', selector: '.cover-idle-lines', fields: {color:'hex', size:[11,22], weight:[300,800], spacing:[-1,3]} },
    keys: { name: '数字键盘', selector: '.cover-clock-keys', fields: {color:'hex', size:[14,32], weight:[300,800], fill:'hex', opacity:[0,1], radius:[12,50], stroke:'hex'} },
  };
  const defaultPrompt = `你是「当你回信」的主页小组件设计助手。先辨认当前工作区，按用户要求新建组件或修改样式。只讨论时用简短中文回答；要求做、改、生成或预览时，返回可直接预览的完整稿。
新组件适合一眼看清的信息，比如纪念日、时钟、短句、月历或进度。先确定内容结构，再定横排或竖排。默认沿用主页字体，控制行数和字号，背景清淡、少装饰。用户给出参考图时，提取间距和层级，不复制与任务无关的文案。
改稿时保留用户没要求改动的字段，不猜测姓名、日期等私人信息。信息确实缺失时，问一个具体问题。出稿后可以附一句中文说明。`;
  const promptStorage = 'wyr-home-widget-prompt-v1';
  const readPrompt = () => localStorage.getItem(promptStorage) ?? defaultPrompt;
  const icons = {
    star: '<path d="m12 3 2.8 5.7 6.3.9-4.6 4.5 1.1 6.3-5.6-3-5.6 3 1.1-6.3L3 9.6l6.2-.9L12 3Z"/>',
    widgets: '<rect x="4" y="4" width="7" height="7" rx="1.6"/><rect x="13" y="4" width="7" height="7" rx="1.6"/><rect x="4" y="13" width="7" height="7" rx="1.6"/><rect x="13" y="13" width="7" height="7" rx="1.6"/>',
    back: '<path d="m14.5 5-7 7 7 7"/>',
    arrow: '<path d="m9 6 6 6-6 6"/>',
    design: '<path d="M12 2.5c.7 5.7 3.8 8.8 9.5 9.5-5.7.7-8.8 3.8-9.5 9.5-.7-5.7-3.8-8.8-9.5-9.5 5.7-.7 8.8-3.8 9.5-9.5Z"/>',
    trash: '<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 10v7m4-7v7"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    move: '<path d="M12 3v18M3 12h18m-12-6 3-3 3 3m-6 12 3 3 3-3m-9-9-3 3 3 3m12-6 3 3-3 3"/>',
    check: '<path d="m5 12 4.5 4.5L19 7"/>',
    full: '<path d="M9 4H4v5m11-5h5v5m0 6v5h-5M4 15v5h5"/>',
  };
  const storage = 'wyr-home-widgets-v1';
  const blank = () => ({ version:1, active:{}, drafts:[], custom:[], positions:{}, shifts:{} });
  let state;
  try {
    const saved = JSON.parse(localStorage.getItem(storage));
    state = saved?.version === 1 && saved.active && Array.isArray(saved.drafts) ? saved : blank();
  } catch { state = blank(); }
  state.custom = Array.isArray(state.custom) ? state.custom : [];
  state.positions = Object.fromEntries(state.custom.map(item=>[item.id,state.positions?.[item.id]]).filter(([,point])=>point));
  state.shifts = Object.fromEntries(Object.keys(types).flatMap(key=>{
    const point=state.shifts?.[key];
    return Number.isFinite(point?.x) && Number.isFinite(point?.y) ? [[key,point]] : [];
  }));
  function store(next) {
    localStorage.setItem(storage, JSON.stringify(next));
    state = next;
    paint(art);
    renderCustom(art);
    placeAll(art);
  }
  const element = (tag, text = '') => Object.assign(document.createElement(tag), { textContent: text });
  function button(label, action, icon) {
    const b = element('button', icon ? '' : label);
    b.type = 'button';
    if (icon) {
      b.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">${icons[icon]}</svg>`;
      b.setAttribute('aria-label', label);
      b.title = label;
    }
    b.addEventListener('click', action);
    return b;
  }
  function sanitize(kind, raw) {
    if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return {};
    const values = {};
    for (const [key, rule] of Object.entries(types[kind].fields)) {
      const x = raw[key];
      if (rule === 'hex') {
        if (typeof x === 'string' && /^#[a-f\d]{6}$/i.test(x)) values[key] = x;
      } else if (typeof x === 'number' && Number.isFinite(x)) values[key] = Math.min(rule[1], Math.max(rule[0], x));
    }
    return values;
  }
  const cleanText = (value, max) => typeof value === 'string' ? value.trim().slice(0, max) : '';
  const tint = value => typeof value === 'string' && /^#[a-f\d]{6}$/i.test(value) ? value : '';
  function bounded(value, min, max, fallback) {
    return Number.isFinite(value) ? Math.max(min, Math.min(max, value)) : fallback;
  }
  const customItem = key => state.custom.find(item => item.id === key);
  function customSpec(raw) {
    if (!raw || !Array.isArray(raw.blocks) || raw.blocks.length < 1 || raw.blocks.length > 8) {
      throw Error('新组件需要 1 至 8 个内容区块，请让助手补全。');
    }
    return {
      name:cleanText(raw.name,40) || '新组件',
      layout:raw.layout === 'row' ? 'row' : 'column',
      align:['start','end'].includes(raw.align) ? raw.align : 'center',
      width:bounded(raw.width,80,440,172),
      padding:bounded(raw.padding,0,32,14),
      gap:bounded(raw.gap,0,24,5),
      radius:bounded(raw.radius,0,48,16),
      opacity:bounded(raw.opacity,0,1,.65),
      background:tint(raw.background) || '#ffffff',
      color:tint(raw.color),
      blocks:raw.blocks.map(block => {
        if (!block || !['text','clock','date','countdown','calendar','progress','divider','photo'].includes(block.type)) {
          throw Error('出现不支持的内容区块，请让助手按提示词中的类型生成。');
        }
        const type = block.type;
        const text = cleanText(block.text,200);
        const target = cleanText(block.target,40);
        if (type === 'text' && !text) throw Error('文字区块缺少 text。');
        if (type === 'countdown' && (!/^\d{4}-\d{2}-\d{2}(?:T\d{2}:\d{2}(?::\d{2})?(?:Z|[+-]\d{2}:\d{2})?)?$/.test(target) || !Number.isFinite(dateTarget(target).getTime()))) {
          throw Error('倒数区块需要有效的目标日期，例如 2027-01-01。');
        }
        return {type,text,target, color:tint(block.color), size:bounded(block.size,9,48,15),
          weight:bounded(block.weight,300,800,500), value:bounded(block.value,0,100,0),
          format:cleanText(block.format,32), height:bounded(block.height,32,220,96)};
      }),
    };
  }
  const photoUrls = new Map();
  let photoDB;
  function openPhotoDB() {
    photoDB ||= new Promise((resolve,reject) => {
      const req = indexedDB.open('wyr-home-widget-media',1);
      req.onupgradeneeded = () => req.result.createObjectStore('photos');
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
    return photoDB;
  }
  async function photoOperation(id, file) {
    const db = await openPhotoDB();
    return new Promise((resolve,reject) => {
      const tx = db.transaction('photos', file === undefined ? 'readonly' : 'readwrite');
      const photos = tx.objectStore('photos');
      const req = file === undefined ? photos.get(id) : file ? photos.put(file,id) : photos.delete(id);
      tx.oncomplete = () => resolve(req.result);
      tx.onerror = tx.onabort = () => reject(tx.error || Error('照片保存失败'));
    });
  }
  async function loadPhoto(id) {
    if (!photoUrls.has(id)) {
      const file = await photoOperation(id);
      if (file && !photoUrls.has(id)) photoUrls.set(id,URL.createObjectURL(file));
    }
    return photoUrls.get(id);
  }
  function syncPhoto(box, url) {
    box.replaceChildren();
    if (!url) {box.textContent = '选择照片';return;}
    const img = element('img');
    img.alt = '';
    img.src = url;
    box.append(img);
  }
  function dateTarget(value) {
    if (value.length !== 10) return new Date(value);
    const [year,month,day] = value.split('-').map(Number);
    const result = new Date(0);
    result.setHours(0,0,0,0);
    result.setFullYear(year,month-1,day);
    return result.getFullYear() === year && result.getMonth()+1 === month && result.getDate() === day ? result : new Date(NaN);
  }
  function refreshWidgetTime(root) {
    const now = new Date();
    for (const block of root.querySelectorAll('[data-widget-time]')) {
      const {widgetTime:type, format, target} = block.dataset;
      if (type === 'clock') {
        block.textContent = new Intl.DateTimeFormat('zh-CN',{hour:'2-digit',minute:'2-digit',hourCycle:format==='12h'?'h12':'h23'}).format(now);
      } else if (type === 'date') {
        const options = format === 'weekday' ? {weekday:'long'} : format === 'year' ? {year:'numeric',month:'long',day:'numeric'} : {month:'long',day:'numeric'};
        block.textContent = new Intl.DateTimeFormat('zh-CN',options).format(now);
      } else if (type === 'countdown') {
        const end = dateTarget(target);
        const days = Math.max(0,Math.ceil((end-now)/86400000));
        block.textContent = days ? `${days} 天` : '已到期';
      } else {
        const key = `${now.getFullYear()}-${now.getMonth()}-${now.getDate()}`;
        if (block.dataset.calendarDate === key) continue;
        block.dataset.calendarDate = key;
        const year=now.getFullYear(), month=now.getMonth();
        const title=element('span',`${year} 年 ${month+1} 月`);
        const grid=element('span');
        grid.className='custom-widget-calendar';
        for (const weekday of '一二三四五六日') grid.append(element('span',weekday));
        const start=(new Date(year,month,1).getDay()+6)%7;
        for(let i=0;i<start;i++) grid.append(element('span'));
        for(let day=1;day<=new Date(year,month+1,0).getDate();day++) {
          const cell=element('span',day);
          if(day===now.getDate()) cell.className='today';
          grid.append(cell);
        }
        block.replaceChildren(title,grid);
      }
    }
  }
  function makeCustom(id, spec) {
    const card=element('div');
    card.className='custom-home-widget';
    card.dataset.widgetKey=id;
    card.setAttribute('aria-label',spec.name);
    Object.assign(card.style,{
      width:spec.width+'px',padding:spec.padding+'px',gap:spec.gap+'px',borderRadius:spec.radius+'px',
      color:spec.color||'',background:`color-mix(in srgb, ${spec.background} ${spec.opacity*100}%, transparent)`,
      flexDirection:spec.layout,alignItems:spec.layout==='row'?'center':spec.align,
      textAlign:spec.align,justifyContent:spec.layout==='row'?spec.align:'center',
    });
    for (const description of spec.blocks) {
      const block=element('span');
      const {type,text,target,format,height,color,size,weight,value}=description;
      block.className='custom-widget-block';
      Object.assign(block.style,{color,fontSize:size+'px',fontWeight:String(weight)});
      if (type==='text') block.textContent=text;
      else if (type==='progress') {
        const gauge=element('span');
        gauge.className='custom-widget-progress';
        gauge.setAttribute('role','progressbar');
        gauge.setAttribute('aria-label',text||'进度');
        gauge.setAttribute('aria-valuenow',String(value));
        const fill=element('span');
        fill.style.width=value+'%';
        gauge.append(fill);
        if(text) block.append(element('span',text));
        block.append(gauge);
      } else if (type==='divider') block.classList.add('custom-widget-divider');
      else if (type==='photo') {
        block.classList.add('custom-widget-photo');
        block.style.height=height+'px';
        syncPhoto(block,photoUrls.get(id));
        if (!photoUrls.has(id)) loadPhoto(id).then(url=>syncPhoto(block,url)).catch(()=>{});
      } else {
        Object.assign(block.dataset,{widgetTime:type,format,target});
        if(text) card.append(element('span',text));
      }
      card.append(block);
    }
    refreshWidgetTime(card);
    return card;
  }
  function renderCustom(root, sampleId, sampleSpec) {
    let layer=root.querySelector('.custom-widget-layer');
    if(!layer) {
      layer=element('div');
      layer.className='custom-widget-layer';
      root.append(layer);
    }
    layer.replaceChildren();
    for (const item of state.custom) {
      const spec = item.id === sampleId ? sampleSpec : item.visible && item.spec;
      if(spec) layer.append(makeCustom(item.id,spec));
    }
  }
  function fromHTML(kind, html) {
    const tag = types[kind] ? 'home-widget-style' : 'home-widget';
    const template = new RegExp(`<template\\s+id=["']${tag}["']\\s*>([\\s\\S]*?)</template\\s*>`, 'i').exec(html || '');
    const source = template?.[1] || (/^\s*\{/.test(html || '') ? html : null);
    if (!source) throw Error('没有找到可预览的组件数据，请让助手按当前工作区的格式重新生成。');
    let raw;
    try { raw = JSON.parse(source); }
    catch { throw Error('组件数据的 JSON 没有正确结束或含有格式错误，请让助手重发完整稿。'); }
    if (!types[kind]) return customSpec(raw);
    const values = sanitize(kind,raw);
    if (!Object.keys(values).length) throw Error('当前稿没有可应用的样式。');
    return values;
  }
  function paint(root, sampleKind, sampleValues) {
    for (const [kind, {selector, fields}] of Object.entries(types)) {
      const saved = state.drafts.find(item => item.id === state.active[kind] && item.kind === kind);
      const values = sanitize(kind, kind === sampleKind ? sampleValues : saved?.values);
      for (const target of root.querySelectorAll(selector)) {
        target.classList.toggle('has-widget-style', Object.keys(values).length > 0);
        for (const key of Object.keys(fields)) {
          const property = '--home-widget-' + key.replace(/[A-Z]/g,s=>'-'+s.toLowerCase());
          const value = values[key];
          if (value === undefined) target.style.removeProperty(property);
          else target.style.setProperty(property, String(value) + (['size','spacing'].includes(key) ? 'px' : key === 'radius' ? '%' : ''));
        }
      }
    }
  }

  const movable = '.custom-home-widget';
  function widgetBounds(node, point, bounds, box=node.getBoundingClientRect()) {
    const insetX = Math.min(.5,(box.width/2+5)/bounds.width);
    const insetY = Math.min(.5,(box.height/2+6)/bounds.height);
    const x = bounded(point.x,insetX,1-insetX,.5);
    const y = bounded(point.y,insetY,1-insetY,.5);
    const centerX = bounds.left+x*bounds.width;
    const centerY = bounds.top+y*bounds.height;
    return {x,y,left:centerX-box.width/2,right:centerX+box.width/2,top:centerY-box.height/2,bottom:centerY+box.height/2};
  }
  function putAt(node, point, bounds) {
    const box = widgetBounds(node,point,bounds);
    node.style.setProperty('--widget-x',box.x*100+'%');
    node.style.setProperty('--widget-y',box.y*100+'%');
    return box;
  }
  function fits(box, occupied, gap) {
    return !occupied.some(other=>box.left<other.right+gap && box.right>other.left-gap && box.top<other.bottom+gap && box.bottom>other.top-gap);
  }
  function applyShift(root, key, point) {
    for (const node of root.querySelectorAll(types[key].selector)) {
      if (point && (point.x || point.y)) {
        node.dataset.widgetShiftX=String(point.x);
        node.dataset.widgetShiftY=String(point.y);
        node.style.translate=`${point.x*100}cqw ${point.y*100}cqh`;
      } else {
        delete node.dataset.widgetShiftX;
        delete node.dataset.widgetShiftY;
        node.style.removeProperty('translate');
      }
    }
  }
  function builtInBox(node) {
    const bounds=node.getBoundingClientRect();
    if (node.matches(types.keys.selector)) return bounds;
    const range=document.createRange();
    const lines=[];
    for (const label of node.children) {
      if (label.hidden || !label.textContent.trim()) continue;
      range.selectNodeContents(label);
      const rect=range.getBoundingClientRect();
      if (rect.width && rect.height) lines.push(rect);
    }
    if (!lines.length) return bounds;
    return {left:Math.max(bounds.left,Math.min(...lines.map(rect=>rect.left))),
      right:Math.min(bounds.right,Math.max(...lines.map(rect=>rect.right))),
      top:Math.min(...lines.map(rect=>rect.top)),bottom:Math.max(...lines.map(rect=>rect.bottom))};
  }
  function layoutNodes(root, key) {
    return [...root.querySelectorAll(types[key]?.selector || movable)].filter(node=>
      (types[key] || node.dataset.widgetKey===key) && node.checkVisibility({checkVisibilityCSS:true}));
  }
  function occupiedLayout(root, bounds, skip) {
    const boxes = [];
    for (const key of Object.keys(types)) {
      if (key===skip) continue;
      for (const node of layoutNodes(root,key)) boxes.push(builtInBox(node));
    }
    const base = art.getBoundingClientRect();
    if (!base.width || !base.height) return boxes;
    const scaleX = bounds.width/base.width;
    const scaleY = bounds.height/base.height;
    const style = getComputedStyle(art);
    for (const edge of ['top','right','bottom','left']) {
      const inset = parseFloat(style.getPropertyValue('--widget-safe-'+edge));
      if (!inset) continue;
      const box = {left:bounds.left,right:bounds.right,top:bounds.top,bottom:bounds.bottom};
      if (edge==='top') box.bottom=box.top+inset*scaleY;
      if (edge==='bottom') box.top=box.bottom-inset*scaleY;
      if (edge==='left') box.right=box.left+inset*scaleX;
      if (edge==='right') box.left=box.right-inset*scaleX;
      boxes.push(box);
    }
    for (const control of cover.querySelectorAll('.home-star-menu>button,.nav-to-write,.cover-tools-toggle')) {
      const box = control.getBoundingClientRect();
      if (!box.width || !box.height || box.bottom<base.top || box.top>base.bottom) continue;
      boxes.push({left:bounds.left+(box.left-base.left)*scaleX,right:bounds.left+(box.right-base.left)*scaleX,
        top:bounds.top+(box.top-base.top)*scaleY,bottom:bounds.top+(box.bottom-base.top)*scaleY});
    }
    return boxes;
  }
  function findPosition(node, bounds, occupied, preferred, scale=1) {
    const gap = 6*scale;
    if (preferred && fits(widgetBounds(node,preferred,bounds),occupied,gap)) return preferred;
    const size = node.getBoundingClientRect();
    const {width,height} = size;
    const xs = new Set([.5,.75,.25,0,1]);
    const ys = new Set([.44,.58,.74,.3,.85,.2,0,1]);
    for (const box of occupied) {
      xs.add((box.left-bounds.left-width/2-gap-1)/bounds.width);
      xs.add((box.right-bounds.left+width/2+gap+1)/bounds.width);
      ys.add((box.top-bounds.top-height/2-gap-1)/bounds.height);
      ys.add((box.bottom-bounds.top+height/2+gap+1)/bounds.height);
    }
    for (const y of ys) for (const x of xs) {
      const point = {x,y};
      if (x>=0 && x<=1 && y>=0 && y<=1 && fits(widgetBounds(node,point,bounds,size),occupied,gap)) return point;
    }
    return null;
  }
  function placeAll(root, scale=1, candidateId, positions=state.positions, shifts=state.shifts) {
    const bounds = root.getBoundingClientRect();
    if (!bounds.width || !bounds.height || root===art && drag?.active) return;
    for (const key of Object.keys(types)) applyShift(root,key,shifts[key]);
    const occupied = occupiedLayout(root,bounds);
    const cards = [...root.querySelectorAll(movable)].sort((a,b)=>Number(a.dataset.widgetKey===candidateId)-Number(b.dataset.widgetKey===candidateId));
    for (const node of cards) {
      const key = node.dataset.widgetKey;
      const point = findPosition(node,bounds,occupied,positions[key],scale);
      node.toggleAttribute('data-no-room',!point);
      if (point) occupied.push(putAt(node,point,bounds));
    }
  }
  function positionFor(id, spec) {
    const bounds = art.getBoundingClientRect();
    if (!bounds.width || !bounds.height) return null;
    const occupied = occupiedLayout(art,bounds);
    for (const node of art.querySelectorAll(movable+':not([data-no-room])')) {
      if (node.dataset.widgetKey!==id) occupied.push(node.getBoundingClientRect());
    }
    const sample = makeCustom(id,spec);
    sample.style.visibility = 'hidden';
    art.querySelector('.custom-widget-layer').append(sample);
    try { return findPosition(sample,bounds,occupied,state.positions[id]); }
    finally { sample.remove(); }
  }
  let drag;
  let ignoreClicksUntil = 0;
  function finishDrag(save) {
    if (!drag) return;
    const held = drag;
    drag = null;
    clearTimeout(held.timer);
    if (!held.active) return;
    art.classList.remove('widget-dragging');
    held.node.classList.remove('widget-grabbed');
    ignoreClicksUntil = performance.now()+500;
    if (art.hasPointerCapture(held.id)) art.releasePointerCapture(held.id);
    if (save && held.point) {
      try {
        const next = {...state,positions:{...state.positions,[held.key]:held.point}};
        localStorage.setItem(storage,JSON.stringify(next));
        state = next;
      } catch { showHomeNotice('位置保存失败'); }
    }
    placeAll(art);
  }
  art.addEventListener('pointerdown',event=>{
    const node = event.target.closest(movable);
    if (!node || !event.isPrimary || event.button!==0 || drag) return;
    drag = {node, key:node.dataset.widgetKey, id:event.pointerId, x:event.clientX, y:event.clientY};
    drag.timer = setTimeout(()=>{
      if (!drag || !node.isConnected) return;
      const box = node.getBoundingClientRect();
      drag.dx = event.clientX-box.left-box.width/2;
      drag.dy = event.clientY-box.top-box.height/2;
      const bounds=art.getBoundingClientRect();
      drag.occupied=occupiedLayout(art,bounds);
      for (const other of art.querySelectorAll(movable+':not([data-no-room])')) {
        if (other!==node) drag.occupied.push(other.getBoundingClientRect());
      }
      drag.active = true;
      art.classList.add('widget-dragging');
      node.classList.add('widget-grabbed');
      try { art.setPointerCapture(event.pointerId); } catch {}
    },440);
  });
  document.addEventListener('pointermove',event=>{
    if (!drag || drag.id!==event.pointerId) return;
    if (!drag.active) {
      if (Math.hypot(event.clientX-drag.x,event.clientY-drag.y)>9) finishDrag(false);
      return;
    }
    event.preventDefault();
    const bounds = art.getBoundingClientRect();
    if (!bounds.width || !bounds.height) return;
    const point = {
      x:(event.clientX-drag.dx-bounds.left)/bounds.width,
      y:(event.clientY-drag.dy-bounds.top)/bounds.height,
    };
    const box = widgetBounds(drag.node,point,bounds);
    if (!fits(box,drag.occupied,6)) return;
    drag.point = {x:box.x,y:box.y};
    putAt(drag.node,drag.point,bounds);
  },{capture:true,passive:false});
  document.addEventListener('pointerup',event=>{ if(drag?.id===event.pointerId) finishDrag(true); },true);
  document.addEventListener('pointercancel',event=>{ if(drag?.id===event.pointerId) finishDrag(false); },true);
  art.addEventListener('lostpointercapture',event=>{ if(drag?.id===event.pointerId) finishDrag(false); });
  art.addEventListener('contextmenu',event=>{ if(event.target.closest(movable)) event.preventDefault(); });
  for (const type of ['click','dblclick']) {
    cover.addEventListener(type,event=>{
      if (performance.now()<ignoreClicksUntil) {
        event.preventDefault();
        event.stopImmediatePropagation();
      }
    },true);
  }
  let noticeTimer;
  function showHomeNotice(text) {
    let notice = cover.querySelector('.widget-home-notice');
    if (!notice) {
      notice = element('output');
      notice.className='widget-home-notice';
      notice.setAttribute('role','status');
      cover.append(notice);
    }
    notice.textContent=text;
    notice.hidden=false;
    clearTimeout(noticeTimer);
    noticeTimer=setTimeout(()=>{ notice.hidden=true; },2400);
  }

  const menu = element('div');
  menu.className = 'home-star-menu';
  const panel = element('div');
  panel.id = 'home-star-panel';
  panel.className = 'cover-tools-panel hidden';
  const star = button('主页功能', () => toggle(panel.classList.contains('hidden')), 'star');
  star.className = 'glass-circle';
  star.setAttribute('aria-controls', panel.id);
  star.setAttribute('aria-expanded', 'false');
  function toggle(open) {
    panel.classList.toggle('hidden', !open);
    star.setAttribute('aria-expanded', String(open));
  }
  const shortcut = button('主页小组件', () => open(), 'widgets');
  shortcut.className = 'bar-icon';
  mailbox.before(menu);
  mailbox.classList.remove('glass-circle', 'circle-topleft');
  mailbox.classList.add('bar-icon');
  menu.append(star, panel);
  panel.append(mailbox, shortcut);
  panel.addEventListener('click', () => toggle(false));
  document.addEventListener('click', event => { if (!menu.contains(event.target)) toggle(false); });
  menu.addEventListener('keydown', event => {
    if (event.key === 'Escape' && !panel.classList.contains('hidden')) { event.stopPropagation(); toggle(false); star.focus(); }
  });
  new MutationObserver(() => {
    if (!cover.classList.contains('active') || cover.classList.contains('immersive')) toggle(false);
  }).observe(cover, { attributes: true, attributeFilter: ['class'] });

  const manager = element('dialog');
  manager.className = 'home-widget-dialog';
  manager.setAttribute('aria-label','主页小组件');
  cover.parentNode.append(manager);
  manager.addEventListener('close', () => { if (!document.querySelector('#wyr-design[open]')) star.focus({preventScroll:true}); });
  const preview = element('dialog');
  preview.className = 'home-widget-dialog widget-preview-dialog';
  preview.setAttribute('aria-label','主页预览');
  cover.parentNode.append(preview);
  let output;
  function page(dialog, title, back) {
    const header = element('header');
    const label = element('h2', title);
    header.append(button('返回', back, 'back'), label, element('div'));
    dialog.replaceChildren(header);
    return header;
  }
  function action(label, fn, icon) {
    return button(label, async event => {
      try { await fn(event); }
      catch (error) { if (output?.isConnected) output.textContent = error.message || '操作未完成'; }
    }, icon);
  }
  function row(label, detail, fn) {
    const b = button('', fn);
    b.className = 'widget-row';
    b.append(element('span',label), element('small',detail));
    return b;
  }
  let lastDesigned = 'clock';
  async function launchStudio(kind = lastDesigned) {
    if (typeof window.openHomeWidgetStudio !== 'function') throw Error('设计助手暂不可用');
    if (types[kind]) lastDesigned = kind;
    await window.openHomeWidgetStudio(studioContext(kind));
  }
  function tile(kind, type, current) {
    const card = button('', () => open(kind));
    card.className = 'widget-tile';
    card.dataset.kind = kind;
    const visual = element('span');
    visual.className = 'widget-tile-visual';
    visual.setAttribute('aria-hidden', 'true');
    const backdrop = getComputedStyle(cover.querySelector('.bg-display-cover'));
    visual.style.backgroundImage = backdrop.backgroundImage;
    visual.style.fontFamily = getComputedStyle(art).fontFamily;
    const live = kind === 'lyrics' ? art.querySelector('.cover-idle-lines[aria-label="打开正在播放"]:not([hidden])') || art.querySelector(type.selector) : art.querySelector(type.selector);
    if (live) {
      const sample = live.cloneNode(true);
      sample.removeAttribute('style');
      sample.hidden = false;
      sample.removeAttribute('role');
      sample.removeAttribute('aria-label');
      sample.removeAttribute('tabindex');
      if (kind === 'keys') {
        sample.replaceChildren(...Array.from(live.children, key => element('span', key.textContent)));
      }
      if (kind === 'lyrics') {
        sample.replaceChildren(...Array.from(live.querySelectorAll('span:not([hidden])'), line => element('span', line.textContent)));
      }
      visual.append(sample);
      paint(visual);
    }
    const caption = element('span');
    caption.className = 'widget-tile-caption';
    const label = element('span', type.name);
    label.append(element('small', current?.name || '内置样式'));
    const arrow = element('span');
    arrow.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">${icons.arrow}</svg>`;
    caption.append(label, arrow);
    card.append(visual, caption);
    return card;
  }
  function open(kind) {
    const custom = kind && customItem(kind);
    const title = custom ? custom.name : kind ? types[kind].name : '主页小组件';
    const header = page(manager,title,()=>kind ? open() : manager.close());
    const assistant = action('设计助手', () => launchStudio(kind), 'design');
    assistant.className = 'widget-assistant';
    assistant.append(element('span', '设计助手'));
    const actions = element('div');
    actions.className = 'widget-header-actions';
    actions.append(assistant);
    if (!kind) actions.append(action('新建小组件',newCustom,'plus'));
    header.lastChild.replaceWith(actions);
    const body = element('main');
    output = element('output');
    output.setAttribute('role','status');
    manager.append(body,output);
    if (!manager.open) manager.showModal();
    if (custom) { showCustomLibrary(body,custom); return; }
    if (!kind) {
      body.className = 'widget-grid';
      const arrangement = element('div');
      arrangement.className = 'widget-arrangement';
      const arrange=button('摆放组件',()=>showPreview(undefined,undefined,null,undefined,true),'move');
      arrange.append(element('span','摆放'));
      arrangement.append(arrange);
      if (Object.keys(state.positions).length || Object.keys(state.shifts).length) arrangement.append(action('恢复默认位置',()=>{
        layoutReset();
      }));
      if (arrangement.childElementCount) body.append(arrangement);
      for (const [key, type] of Object.entries(types)) {
        const current = state.drafts.find(draft=>draft.id===state.active[key] && draft.kind===key);
        body.append(tile(key, type, current));
      }
      for (const item of state.custom) body.append(customTile(item));
      return;
    }
    const library = element('div');
    library.className = 'widget-library';
    const libraryTitle = element('h3','组件仓库');
    libraryTitle.className = 'widget-library-head';
    body.append(libraryTitle,library);
    library.append(row('内置样式',state.active[kind] ? '' : '使用中',()=>showPreview(kind,{},null)));
    for (const draft of state.drafts.filter(item=>item.kind===kind)) {
      const line = element('div');
      line.className = 'widget-library-line';
      line.append(row(draft.name,state.active[kind]===draft.id ? '使用中' : '',()=>showPreview(kind,draft.values,draft)),
        action('删除 '+draft.name,()=>removeDraft(draft), 'trash'));
      library.append(line);
    }
  }
  function layoutReset() {
    const box = element('dialog');
    box.className='home-widget-confirm';
    const footer=element('footer');
    const note=element('p','恢复所有组件的默认位置？');
    box.append(note,footer);
    footer.append(button('取消',()=>box.close()),button('恢复',()=>{
      try { store({...state,positions:{},shifts:{}}); box.close(); open(); }
      catch (error) { note.textContent=error.message; }
    }));
    box.addEventListener('close',()=>box.remove());
    manager.append(box);
    box.showModal();
  }
  async function newCustom() {
    const key='custom-'+crypto.randomUUID();
    store({...state,custom:[...state.custom,{id:key,name:'新组件',visible:false}]});
    open(key);
    await launchStudio(key);
  }
  function customTile(item) {
    const tile=button('',()=>open(item.id));
    tile.className='widget-tile';
    tile.dataset.kind='custom';
    const sample=element('span');
    sample.className='widget-tile-visual custom-tile-visual';
    sample.setAttribute('aria-hidden','true');
    sample.style.backgroundImage=getComputedStyle(cover.querySelector('.bg-display-cover')).backgroundImage;
    sample.style.fontFamily=getComputedStyle(art).fontFamily;
    if (item.spec) sample.append(makeCustom(item.id,item.spec));
    else sample.textContent='草稿';
    const label=element('span',item.name);
    label.className='widget-tile-caption';
    tile.append(sample,label);
    return tile;
  }
  function updateCustom(id, patch) {
    const item=customItem(id);
    const next={...item,...patch};
    const positions={...state.positions};
    if (patch.visible) {
      const point=positionFor(id,next.spec);
      if (!point) throw Error('主页没有足够空位。可以缩小组件，或先存入仓库。');
      positions[id]=point;
    }
    store({...state,positions,custom:state.custom.map(item=>item.id===id ? next : item)});
  }
  function showCustomLibrary(body,item) {
    if (item.spec) {
      body.append(row('主页预览',item.visible?'使用中':'已移下',()=>showPreview(item.id,item.spec)));
      body.append(row(item.visible?'从主页移下':'添加到主页','',()=>{
        try { updateCustom(item.id,{visible:!item.visible}); open(item.id); }
        catch (error) { output.textContent=error.message; }
      }));
      if (item.spec.blocks.some(block=>block.type==='photo')) {
        const photo=element('input');
        photo.type='file';
        photo.accept='image/png,image/jpeg,image/webp,image/gif,image/avif';
        photo.hidden=true;
        photo.addEventListener('change',async()=>{
          const file=photo.files[0];
          if (!file) return;
          try {
            if (!/^image\/(png|jpeg|webp|gif|avif)$/.test(file.type)) throw Error('请选择 PNG、JPEG、WebP、GIF 或 AVIF 照片。');
            if (file.size>20*1024*1024) throw Error('请选择不超过 20 MB 的照片。');
            const url=URL.createObjectURL(file);
            const check=new Image();
            check.src=url;
            try { await check.decode(); await photoOperation(item.id,file); }
            catch(error) { URL.revokeObjectURL(url); throw error; }
            if (photoUrls.has(item.id)) URL.revokeObjectURL(photoUrls.get(item.id));
            photoUrls.set(item.id,url);
            renderCustom(art);
            placeAll(art);
            if (manager.open && photo.isConnected) open(item.id);
          } catch(error) { if (photo.isConnected) output.textContent=error.message||'照片无法打开'; }
        });
        body.append(photo,row(photoUrls.has(item.id)?'更换照片':'选择照片','',()=>photo.click()));
      }
    } else {
      body.append(row('继续设计','',()=>launchStudio(item.id).catch(error=>{output.textContent=error.message})));
    }
  }
  function removeDraft(draft) {
    const confirm = element('dialog');
    confirm.className = 'home-widget-confirm';
    const footer = element('footer');
    confirm.append(element('p','删除「'+draft.name+'」？'),footer);
    footer.append(button('取消',()=>confirm.close()),button('删除',()=>{
      try {
        const active = {...state.active};
        if (active[draft.kind]===draft.id) delete active[draft.kind];
        store({...state,active,drafts:state.drafts.filter(x=>x.id!==draft.id)});
        confirm.close();
        open(draft.kind);
      } catch (error) { confirm.querySelector('p').textContent = error.message || '操作未完成'; }
    }));
    confirm.addEventListener('close',()=>confirm.remove());
    manager.append(confirm);
    confirm.showModal();
  }
  function stage(kind, values) {
    const area = element('div');
    area.className = 'widget-preview-stage';
    const back = cover.querySelector('.bg-display-cover');
    const veil = cover.querySelector('.bg-overlay-cover');
    const copyBack = element('div');
    copyBack.className = 'widget-preview-background';
    const copyVeil = element('div');
    copyVeil.className = 'widget-preview-veil';
    const copy = art.cloneNode(true);
    for (const el of copy.querySelectorAll('.cover-idle-lines')) {
      el.removeAttribute('role');
      el.removeAttribute('tabindex');
    }
    copy.inert = true;
    paint(copy,kind,values);
    renderCustom(copy,types[kind]?undefined:kind,values);
    const frame=element('div');
    frame.className='widget-preview-frame';
    frame.append(copyBack,copyVeil,copy);
    area.append(frame);
    const status=element('span');
    status.className='widget-preview-status';
    status.setAttribute('role','status');
    status.hidden=true;
    area.append(status);
    const positions={...state.positions}, shifts={...state.shifts};
    const changed=new Set();
    const apply=button('应用位置',()=>{
      try {
        const nextPositions={...state.positions}, nextShifts={...state.shifts};
        for (const key of changed) {
          if (types[key]) {
            if (shifts[key].x || shifts[key].y) nextShifts[key]=shifts[key];
            else delete nextShifts[key];
          } else nextPositions[key]=positions[key];
        }
        store({...state,positions:nextPositions,shifts:nextShifts});
        changed.clear();
        apply.hidden=true;
        if (manager.open && manager.querySelector('.widget-grid')) open();
      } catch (error) {
        status.textContent=error.message||'位置保存失败';
        status.hidden=false;
      }
    },'check');
    apply.className='widget-preview-apply';
    apply.hidden=true;
    area.append(apply);
    let holding, suppressUntil=0, scale=1;
    function stopHold(cancel) {
      if (!holding) return;
      const current=holding;
      holding=null;
      if (area.hasPointerCapture(current.id)) area.releasePointerCapture(current.id);
      if (!current.active) return;
      suppressUntil=performance.now()+450;
      current.node.classList.remove('widget-grabbed');
      if (cancel || !current.next) {
        if (types[current.key]) applyShift(copy,current.key,current.start);
        else putAt(current.node,current.start,current.bounds);
        return;
      }
      const destination=types[current.key]?shifts:positions;
      destination[current.key]=current.next;
      changed.add(current.key);
      apply.hidden=false;
    }
    area.editLayout = full => {
      stopHold(true);
      area.toggleAttribute('data-arranging',full);
      apply.hidden = !full || !changed.size;
    };
    area.blocksPreviewGesture = event => performance.now()<suppressUntil || !!event.target.closest?.('button');
    area.addEventListener('pointerdown',event=>{
      if (!area.hasAttribute('data-arranging') || holding || !event.isPrimary || event.button!==0 || event.target.closest('button')) return;
      const groups=[...Object.keys(types),...Array.from(copy.querySelectorAll(movable),node=>node.dataset.widgetKey)].reverse();
      for (const key of groups) {
        const node=layoutNodes(copy,key).find(candidate=>{
          const box=types[key]?builtInBox(candidate):candidate.getBoundingClientRect();
          return event.clientX>=box.left && event.clientX<=box.right && event.clientY>=box.top && event.clientY<=box.bottom;
        });
        if (!node) continue;
        const bounds=copy.getBoundingClientRect();
        const box=types[key]?builtInBox(node):node.getBoundingClientRect();
        const start=types[key]?(shifts[key]||{x:0,y:0}):{
          x:((box.left+box.right)/2-bounds.left)/bounds.width,
          y:((box.top+box.bottom)/2-bounds.top)/bounds.height,
        };
        const obstacles=occupiedLayout(copy,bounds,key);
        for (const other of copy.querySelectorAll(movable+':not([data-no-room])')) {
          if (other!==node) obstacles.push(other.getBoundingClientRect());
        }
        holding={id:event.pointerId,key,node,box,bounds,start,obstacles,x:event.clientX,y:event.clientY};
        try { area.setPointerCapture(event.pointerId); } catch { holding=null; }
        break;
      }
    });
    area.addEventListener('pointermove',event=>{
      const current=holding;
      if (!current || current.id!==event.pointerId) return;
      const {node,key,box,bounds,start,obstacles}=current;
      const dx=event.clientX-current.x, dy=event.clientY-current.y;
      if (!current.active && Math.hypot(dx,dy)<5) return;
      current.active=true;
      node.classList.add('widget-grabbed');
      if (types[key]) {
        const x=bounded(dx,bounds.left-box.left,bounds.right-box.right,0);
        const y=bounded(dy,bounds.top-box.top,bounds.bottom-box.bottom,0);
        const moved={left:box.left+x,right:box.right+x,top:box.top+y,bottom:box.bottom+y};
        if (!fits(moved,obstacles,4*scale)) return;
        current.next={x:start.x+x/bounds.width,y:start.y+y/bounds.height};
        applyShift(copy,key,current.next);
      } else {
        const point={x:start.x+dx/bounds.width,y:start.y+dy/bounds.height};
        const moved=widgetBounds(node,point,bounds);
        if (!fits(moved,obstacles,4*scale)) return;
        current.next={x:moved.x,y:moved.y};
        putAt(node,current.next,bounds);
      }
    });
    area.addEventListener('pointerup',event=>{if(holding?.id===event.pointerId) stopHold(false);});
    for (const eventName of ['pointercancel','lostpointercapture']) {
      area.addEventListener(eventName,event=>{if(holding?.id===event.pointerId) stopHold(true);});
    }
    function align() {
      const live=art.getBoundingClientRect();
      if (!live.width || !live.height || !area.clientWidth || !area.clientHeight) return;
      scale=Math.min(area.clientWidth/live.width,area.clientHeight/live.height);
      const background=getComputedStyle(back), shading=getComputedStyle(veil), appearance=getComputedStyle(art);
      for (const property of ['backgroundImage','backgroundColor','backgroundSize','backgroundPosition','backgroundRepeat','filter']) {
        copyBack.style[property]=background[property];
      }
      copyVeil.style.background=shading.background;
      copyVeil.style.opacity=shading.opacity;
      copy.style.fontFamily=appearance.fontFamily;
      copy.style.color=appearance.color;
      frame.style.width=live.width+'px';
      frame.style.height=live.height+'px';
      frame.style.transform=`translate(-50%,-50%) scale(${scale})`;
      placeAll(copy,scale,kind,positions,shifts);
      const sample=[...copy.querySelectorAll(movable)].find(node=>node.dataset.widgetKey===kind);
      status.textContent=sample?.hasAttribute('data-no-room')?'主页没有足够空位，可以缩小组件或仅保存。':'';
      status.hidden=!status.textContent;
    }
    requestAnimationFrame(align);
    area.alignWidgets = align;
    return area;
  }
  let previewResize;
  preview.addEventListener('close',()=>previewResize?.disconnect());
  function showPreview(kind, values, draft, suggestedName, arrange=false) {
    previewResize?.disconnect();
    const header = page(preview,'主页预览',()=>preview.close());
    preview.classList.remove('widget-full');
    const area = stage(kind,values);
    let full;
    previewResize = new ResizeObserver(area.alignWidgets);
    const expand = () => {
      preview.classList.toggle('widget-full');
      const isFull=preview.classList.contains('widget-full');
      full.setAttribute('aria-pressed', String(isFull));
      area.editLayout(isFull);
      requestAnimationFrame(area.alignWidgets);
    };
    full = button('全屏预览',expand,'full');
    full.setAttribute('aria-pressed','false');
    header.lastChild.replaceWith(full);
    let tap = 0, lastTouch = -Infinity;
    area.addEventListener('dblclick',event=>{if(!area.blocksPreviewGesture(event)&&performance.now()-lastTouch>400)expand()});
    area.addEventListener('pointerup',event=>{
      if (area.blocksPreviewGesture(event) || event.pointerType==='mouse'||!event.isPrimary) { tap=0;return; }
      const now=performance.now();
      lastTouch=now;
      tap=now-tap<330&&tap>0 ? (expand(),0) : now;
    });
    const tools = element('footer');
    const note = element('output');
    note.setAttribute('role','status');
    if (arrange) {
      tools.append(button('全屏摆放',expand));
    } else if (!types[kind]) {
      const item = customItem(kind);
      if (suggestedName !== undefined) {
        const name = element('input');
        name.value = suggestedName;
        name.maxLength = 40;
        name.setAttribute('aria-label','组件名称');
        function commit(visible) {
          try {
            const title=name.value.trim()||values.name;
            updateCustom(kind,{name:title,spec:{...values,name:title},visible});
            if (manager.open) open(kind);
            note.textContent=visible?'已应用':'已保存';
            if (visible) { add.textContent='使用中'; add.disabled=true; }
            save.disabled=true;
            name.readOnly=true;
          } catch (error) { note.textContent=error.message; }
        }
        const save=button('仅保存',()=>commit(false));
        const add=button(item.visible?'更新主页':'添加到主页',()=>commit(true));
        tools.classList.add('custom-widget-save');
        tools.append(name);
        if (!item.visible) tools.append(save);
        tools.append(add);
      } else if (!item.visible) {
        tools.append(button('添加到主页',()=>{
          try { updateCustom(kind,{visible:true}); open(kind); preview.close(); }
          catch(error) { note.textContent=error.message; }
        }));
      }
    } else if (suggestedName !== undefined) {
      const name = element('input');
      name.value=suggestedName;
      name.maxLength=80;
      name.setAttribute('aria-label','预设名称');
      tools.append(name,button('存入仓库',()=>{
        try {
          const text=name.value.trim();
          if (!text) {note.textContent='请输入预设名称';return;}
          const item={ id:crypto.randomUUID(), kind, name:text, values };
          store({...state,drafts:[item,...state.drafts]});
          if (manager.open) open(kind);
          showPreview(kind,values,item);
        } catch (e) { note.textContent=e.message; }
      }));
    } else {
      const current=(state.active[kind]||null)===(draft?.id||null);
      const apply=button(current?'使用中':'应用到主页',()=>{
        try {
          const active={...state.active};
          if (draft) active[kind]=draft.id; else delete active[kind];
          store({...state,active});
          if (manager.open) open(kind);
          apply.textContent='使用中';apply.disabled=true;
        } catch(e){note.textContent=e.message;}
      });
      apply.disabled=current;
      tools.append(apply);
    }
    preview.append(area,tools,note);
    previewResize.observe(area);
    if (!preview.open) preview.showModal();
    if (arrange) expand();
  }
  const customContract = `输出规范始终适用。回信只需中文说明和一个完整的代码块，不要输出多个版本、外层 HTML、CSS、脚本、URL、图片数据或替换标记。
优先用 html 代码块，内部只写 <template id="home-widget">{完整 JSON}</template>。如果使用 json 代码块，只放完整 JSON 对象。务必用双引号，不加注释、尾逗号和 Markdown。
顶层字段：name 名称（不超过 40 字），layout 为 column（竖排）或 row（横排），align 为 start、center 或 end，width 像素 80–440，padding 0–32，gap 0–24，radius 0–48，opacity 0–1，background 与 color 为 #RRGGBB，blocks 为 1–8 个区块。省略无须改变的可选字段。每个区块可设 color、size（9–48）、weight（300–800）。
区块类型及字段：text 必填 text；clock 的 format 可选 12h；date 的 format 可选 weekday 或 year；countdown 必填 target（YYYY-MM-DD，或 ISO 日期时间）；calendar 显示本月；progress 用 value（0–100）及可选 text；divider 是分隔线；photo 只用 height（32–220），由用户在组件页选择本地照片。日期、时钟和倒数由主页实时计算，不能写成固定日期文案。新组件的位置由用户长按拖动，须留出原有主页区域，不要输出位置字段。
示例：<template id="home-widget">{"name":"新年倒数","width":172,"opacity":0.6,"blocks":[{"type":"text","text":"距离新年"},{"type":"countdown","target":"2027-01-01","size":28,"weight":600}]}</template>。示例日期和名称只用来说明格式，生成时根据用户要求填写。`;
  function studioContext(kind) {
    const type=types[kind];
    const item=type?null:customItem(kind);
    const description=type && Object.entries(type.fields).map(([key,rule])=>key+': '+(rule==='hex'?'"#RRGGBB"':rule.join('–'))).join('，');
    return {
      id:'home-widget:'+kind,
      name:type?.name||item.name,
      custom:!type,
      choices:type ? Object.entries(types).map(([key, item]) => ({key,name:item.name})) : [],
      selected:kind,
      select(key) { lastDesigned = key; return studioContext(key); },
      prompt:readPrompt,
      defaultPrompt,
      writePrompt(text) { localStorage.setItem(promptStorage,text); },
      instruction:type
        ? `当前正在调整内置组件「${type.name}」。输出规范始终适用。出稿时使用一个 html 代码块，内部只写 <template id="home-widget-style">{完整 JSON}</template>，或使用一个 json 代码块只放完整对象。字段为 ${description}。模仿参考图只调整支持的字段，不改组件行为。保留仍需要的字段。不输出脚本、位置或其他 HTML。`
        : `当前正在新建或修改自定义组件「${item.name}」。\n${customContract}`,
      previewHTML(html){fromHTML(kind,html);},
      show(html){const values=fromHTML(kind,html);showPreview(kind,values,null,type?type.name+'新样式':values.name);},
      draw(html){return stage(kind,fromHTML(kind,html));},
    };
  }
  paint(art);
  renderCustom(art);
  new ResizeObserver(()=>placeAll(art)).observe(art);
  new MutationObserver(()=>placeAll(art)).observe(cover,{attributes:true,attributeFilter:['class']});
  const refresh = () => {
    if (!document.hidden && cover.classList.contains('active') && state.custom.some(item=>item.visible)) refreshWidgetTime(art);
  };
  setInterval(refresh,15000);
  document.addEventListener('visibilitychange',refresh);
})();
