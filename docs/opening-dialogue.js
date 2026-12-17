(() => {
  const menu = document.querySelector('.cover-tools > .cover-tools-panel');
  const cover = document.querySelector('.page-bg');
  const wallpaper = cover?.querySelector('.bg-display-cover');
  const root = document.documentElement;
  if (!menu || !wallpaper) return;

  const activeKey = 'wyr-opening-active-v1';
  const effects = {fade:'整体淡入', typing:'逐字出现', lines:'逐行淡入', still:'静态显示'};
  const speeds = {slow:'慢', normal:'适中', fast:'快'};
  const intervals = {slow:78, normal:46, fast:24};
  const icons = {
    intro:'<path d="M5 5.5h14A2.5 2.5 0 0 1 21.5 8v6.5A2.5 2.5 0 0 1 19 17H9l-4.5 3v-3A2.5 2.5 0 0 1 2.5 14.5V8A2.5 2.5 0 0 1 5 5.5Z"/><path d="m10 9 5 2.75-5 2.75Z"/>',
    back:'<path d="m14 5-7 7 7 7"/>',
    next:'<path d="m10 6 6 6-6 6"/>',
    plus:'<path d="M12 5v14M5 12h14"/>',
    play:'<path d="m8 5 11 7-11 7Z"/>',
    check:'<path d="m5 12 4 4L19 7"/>',
    up:'<path d="m6 15 6-6 6 6"/>',
    down:'<path d="m6 9 6 6 6-6"/>',
    copy:'<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 4H6a2 2 0 0 0-2 2v10"/>',
    remove:'<path d="m6 6 12 12M18 6 6 18"/>',
    trash:'<path d="M4.5 7h15m-10-3h5m-8 3 1 13h9l1-13m-7 4v5m4-5v5"/>',
    move:'<path d="M12 3v18M3 12h18m-12-6 3-3 3 3m-6 12 3 3 3-3m-9-9-3 3 3 3m12-6 3 3-3 3"/>',
    widgets:'<rect x="4" y="4" width="6" height="6" rx="1.2"/><rect x="14" y="4" width="6" height="6" rx="1.2"/><rect x="4" y="14" width="6" height="6" rx="1.2"/><path d="M17 14v6m-3-3h6"/>',
    sliders:'<path d="M4 7h7m4 0h5M4 12h2m4 0h10M4 17h10m4 0h2M11 5v4M6 10v4m8 1v4"/>',
    image:'<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="8.5" cy="9" r="1.5"/><path d="m3 17 5-4 3 2 4-5 6 6"/>',
  };
  const make = (tag, className='', text='') => {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text) node.textContent = text;
    return node;
  };
  function button(label, click, icon) {
    const node = make('button',icon ? 'opening-icon' : '',icon ? '' : label);
    node.type = 'button';
    if (icon) {
      node.setAttribute('aria-label',label);
      node.title = label;
      node.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[icon]}</svg>`;
    }
    node.addEventListener('click',click);
    return node;
  }
  function activeId() {
    try { return localStorage.getItem(activeKey); }
    catch { return null; }
  }
  function setActive(id) {
    if (id) localStorage.setItem(activeKey,id);
    else localStorage.removeItem(activeKey);
  }
  const range = (value,min,max,fallback) => Number.isFinite(value) ? Math.min(max,Math.max(min,value)) : fallback;
  const newScene = () => ({text:'',effect:'fade',speed:'normal',hold:1.6,image:null});
  const copyLayout = layout => ({
    text:layout?.text ? {...layout.text} : null,
    widgets:(layout?.widgets || []).map(widget=>({...widget,point:widget.point ? {...widget.point} : null})),
  });
  const copyPlan = plan => ({...plan,scenes:plan.scenes.map(scene=>({...scene,layout:copyLayout(scene.layout)}))});
  const newId = () => globalThis.crypto?.randomUUID?.() || `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
  let database;
  function openDatabase() {
    if (database) return database;
    database = new Promise((resolve,reject)=>{
      const request = indexedDB.open('wyr-opening-dialogue',1);
      request.onupgradeneeded = ()=>request.result.createObjectStore('plans',{keyPath:'id'});
      request.onsuccess = ()=>{
        const db = request.result;
        db.onversionchange = ()=>{ db.close(); database=null; };
        resolve(db);
      };
      request.onerror = ()=>reject(request.error);
      request.onblocked = ()=>reject(new Error('请关掉其他打开的当你回信页面后再试'));
    }).catch(error=>{ database=null; throw error; });
    return database;
  }
  async function access(method,...args) {
    const db = await openDatabase();
    return new Promise((resolve,reject)=>{
      const writable = ['put','delete'].includes(method);
      const txn = db.transaction('plans',writable?'readwrite':'readonly');
      const request = txn.objectStore('plans')[method](...args);
      txn.oncomplete = ()=>resolve(request.result);
      txn.onabort = ()=>reject(txn.error || request.error);
    });
  }

  window.wyrRemoveOpeningWidgets = async ids => {
    if (!ids.length) return;
    const removed = new Set(ids);
    const strip = plan => {
      let changed = false;
      for (const scene of plan?.scenes || []) {
        const widgets = scene.layout?.widgets;
        if (!widgets?.some(widget=>removed.has(widget.id))) continue;
        scene.layout.widgets = widgets.filter(widget=>!removed.has(widget.id));
        changed = true;
      }
      return changed;
    };
    const db = await openDatabase();
    await new Promise((resolve,reject)=>{
      const tx = db.transaction('plans','readwrite');
      const request = tx.objectStore('plans').openCursor();
      request.onsuccess = ()=>{
        const cursor = request.result;
        if (!cursor) return;
        const plan = cursor.value;
        if (strip(plan)) cursor.update(plan);
        cursor.continue();
      };
      tx.oncomplete = resolve;
      tx.onabort = ()=>reject(tx.error || Error('开屏组件无法清理'));
    });
    if (strip(draft) && settings.open) renderEditor();
  };

  const settings = make('dialog','opening-settings');
  settings.setAttribute('aria-labelledby','opening-heading');
  const confirmation = make('dialog','opening-confirm');
  const player = make('dialog','opening-player');
  player.setAttribute('aria-label','开屏对话播放');
  const arranger = make('dialog','opening-player opening-arranger');
  arranger.setAttribute('aria-label','开屏摆放');
  document.body.append(settings,confirmation,player,arranger);
  let draft, dirty=false, expanded=0, optionsOpen=false, pending=false, view=0;
  let thumbnails = [];
  let status;
  function clearThumbnails() {
    thumbnails.forEach(url=>URL.revokeObjectURL(url));
    thumbnails = [];
  }
  function setMessage(text) { if (status) status.textContent = text; }
  async function perform(operation) {
    if (pending) return;
    pending = true;
    settings.setAttribute('aria-busy','true');
    try { await operation(); }
    catch (error) { setMessage(error?.message || '操作失败，请重试'); }
    finally { pending=false; settings.removeAttribute('aria-busy'); }
  }
  function frame(title, back, actions=[]) {
    clearThumbnails();
    const header = make('header');
    const heading = make('h2','',title);
    heading.id = 'opening-heading';
    const right = make('div','opening-actions');
    right.append(...actions);
    header.append(button('返回',back,'back'),heading,right);
    const body = make('main');
    status = make('output','opening-status');
    status.setAttribute('role','status');
    settings.replaceChildren(header,body,status);
    return body;
  }
  function ask(message,label,action) {
    confirmation.setAttribute('aria-label',message);
    const controls = make('footer');
    controls.append(button('取消',()=>confirmation.close()),button(label,()=>{ confirmation.close(); action(); }));
    confirmation.replaceChildren(make('p','',message),controls);
    confirmation.showModal();
  }
  function showList() {
    draft=null;
    dirty=false;
    const currentView = ++view;
    const add = ()=>{
      if (pending) return;
      startEdit({id:newId(),name:'',scenes:[newScene()]},true);
    };
    const body = frame('开屏对话',()=>settings.close(),[button('新建方案',add,'plus')]);
    return access('getAll').then(plans=>{
      if (view!==currentView || !settings.open) return;
      const selected = activeId();
      const list = make('div','opening-list');
      const off = make('div','opening-row');
      const disable = button('关闭开屏',()=>perform(async()=>{ setActive(null); await showList(); }));
      disable.className = 'opening-row-main';
      disable.setAttribute('aria-pressed',String(!selected));
      off.append(disable);
      if (!selected) off.append(make('span','opening-state','已关闭'));
      list.append(off);
      plans.sort((a,b)=>(b.updated || 0)-(a.updated || 0));
      for (const plan of plans) {
        const row = make('div','opening-row');
        const edit = button(plan.name,()=>{ if (!pending) startEdit(plan); });
        edit.className = 'opening-row-main';
        edit.append(make('small','',`${plan.scenes.length} 幕`));
        const enabled = selected===plan.id;
        const use = button(enabled ? `${plan.name}已启用` : `启用${plan.name}`,()=>perform(async()=>{
          setActive(plan.id);
          await showList();
        }),'check');
        use.classList.add('opening-use');
        use.setAttribute('aria-pressed',String(enabled));
        row.append(edit,use);
        list.append(row);
      }
      if (!plans.length) {
        const empty = button('新建开屏方案',add);
        empty.className = 'opening-create';
        list.append(empty);
      }
      body.append(list);
    }).catch(error=>{ if (view===currentView) setMessage(error?.message || '方案无法读取'); });
  }
  const shortcut = button('开屏对话',()=>{
    menu.classList.add('hidden');
    if (settings.open) return;
    const opened = showList();
    settings.showModal();
    return opened;
  },'intro');
  shortcut.className = 'bar-icon';
  menu.append(shortcut);
  settings.addEventListener('close',()=>{ ++view; draft=null; dirty=false; clearThumbnails(); });
  settings.addEventListener('cancel',event=>{ if(draft) { event.preventDefault(); backToList(); } });
  function backToList() {
    if (pending) return;
    if (dirty) ask('放弃这次修改？','放弃',showList);
    else showList();
  }
  function startEdit(plan, isNew=false) {
    ++view;
    draft = copyPlan(plan);
    dirty = isNew;
    expanded = 0;
    optionsOpen = false;
    renderEditor();
  }
  function field(label, control) {
    const wrapper = make('label','opening-field');
    wrapper.append(make('span','',label),control);
    return wrapper;
  }
  function choice(label, values, key, choose) {
    const group = make('fieldset','opening-choice');
    group.append(make('legend','',label));
    const buttons = make('div');
    for (const [value,text] of Object.entries(values)) {
      const option = button(text,()=>{
        if (pending) return;
        choose(value);
        for (const item of buttons.children) item.setAttribute('aria-pressed',String(item===option));
      });
      option.setAttribute('aria-pressed',String(value===key));
      buttons.append(option);
    }
    group.append(buttons);
    return group;
  }
  function changed() { dirty=true; setMessage(''); }
  async function savePlan() {
    if (!draft.name.trim()) { setMessage('请输入方案名称'); settings.querySelector('.opening-name')?.focus(); return; }
    const record = {...copyPlan(draft),name:draft.name.trim(),updated:Date.now()};
    await access('put',record);
    await showList();
  }
  function changeOrder(index,offset) {
    const next = index+offset;
    if (pending || next<0 || next>=draft.scenes.length) return;
    const current = draft.scenes[index];
    draft.scenes[index] = draft.scenes[next];
    draft.scenes[next] = current;
    if (expanded===index) expanded=next;
    else if (expanded===next) expanded=index;
    changed();
    renderEditor({focus:`${next}:${offset<0?'up':'down'}`});
  }
  function editorImage(scene,index) {
    const row = make('div','opening-image');
    const thumb = make('span','opening-thumb');
    const file = make('input');
    file.type = 'file';
    file.accept = 'image/png,image/jpeg,image/webp,image/avif,image/gif';
    file.setAttribute('aria-label',`第 ${index+1} 幕背景图片`);
    file.hidden = true;
    if (scene.image instanceof Blob) {
      const src = URL.createObjectURL(scene.image);
      thumbnails.push(src);
      thumb.style.backgroundImage = `url(${src})`;
    } else {
      const bg = getComputedStyle(wallpaper);
      thumb.style.backgroundImage = bg.backgroundImage;
    }
    file.onchange = ()=>{
      const image = file.files?.[0];
      if (!image) return;
      perform(async()=>{
        if (!/^image\/(png|jpeg|webp|avif|gif)$/.test(image.type)) throw new Error('请选择 JPG、PNG、WebP、AVIF 或 GIF 图片');
        if (image.size>20*1024*1024) throw new Error('每张背景图最多 20 MB');
        const url = URL.createObjectURL(image);
        try { const sample = new Image(); sample.src=url; await sample.decode(); }
        catch { throw new Error('这张图片无法打开'); }
        finally { URL.revokeObjectURL(url); }
        scene.image=image;
        changed();
        renderEditor({focus:`${index}:image`});
      });
    };
    const upload = button(scene.image ? '更换背景图' : '上传背景图',()=>file.click(),'image');
    upload.dataset.openingFocus = `${index}:image`;
    row.append(thumb,make('span','opening-image-label',scene.image?'自定义背景':'主页背景'),file,upload);
    if (scene.image) row.append(button('恢复使用主页背景',()=>{
      scene.image=null;
      changed();
      renderEditor({focus:`${index}:image`});
    },'remove'));
    return row;
  }
  function sceneText(scene,index) {
    const text = make('textarea','opening-copy');
    text.value = scene.text;
    text.rows = 4;
    text.maxLength = 2500;
    text.placeholder = '写下这一幕…';
    text.setAttribute('aria-label',`第 ${index+1} 幕文案`);
    text.spellcheck = false;
    text.oninput=()=>{ scene.text=text.value; changed(); };
    return text;
  }
  function sceneDetails(scene,index) {
    const details = make('div','opening-scene-fields');
    details.id = `opening-options-${index}`;
    details.hidden = !optionsOpen;
    const effectsControl = choice('文字效果',effects,scene.effect,value=>{
      scene.effect=value;
      speed.hidden=!['typing','lines'].includes(value);
      changed();
    });
    const speed = choice('出现速度',speeds,scene.speed,value=>{ scene.speed=value; changed(); });
    speed.hidden = !['typing','lines'].includes(scene.effect);
    const hold = make('input');
    hold.type = 'number';
    hold.inputMode = 'decimal';
    hold.min = '0.5';
    hold.max = '20';
    hold.step = '0.1';
    hold.value = String(scene.hold);
    hold.oninput=()=>{ scene.hold=range(hold.valueAsNumber,.5,20,1.6); changed(); };
    hold.onblur=()=>{ hold.value=String(scene.hold); };
    const position = make('div','opening-order');
    const up = button(`上移第 ${index+1} 幕`,()=>changeOrder(index,-1),'up');
    const down = button(`下移第 ${index+1} 幕`,()=>changeOrder(index,1),'down');
    up.dataset.openingFocus=`${index}:up`;
    down.dataset.openingFocus=`${index}:down`;
    up.disabled = index===0;
    down.disabled = index===draft.scenes.length-1;
    position.append(make('span','','顺序'),up,down);
    if (draft.scenes.length>1) position.append(button(`删除第 ${index+1} 幕`,()=>ask('删除这一幕？','删除',()=>{
      draft.scenes.splice(index,1);
      expanded = Math.min(index,draft.scenes.length-1);
      optionsOpen = false;
      changed();
      renderEditor({focus:`${expanded}:toggle`});
    }),'trash'));
    details.append(editorImage(scene,index),effectsControl,speed,field('停留时间（秒）',hold),position);
    return details;
  }
  function renderEditor({focus}={}) {
    const previousScroll = settings.querySelector('main')?.scrollTop || 0;
    const body = frame('开屏对话',backToList,[
      button('全屏预览',()=>{ if (!pending) play(copyPlan(draft),false); },'play'),
      button('保存方案',()=>perform(savePlan),'check'),
    ]);
    body.className = 'opening-editor';
    const name = make('input','opening-name');
    name.value=draft.name;
    name.placeholder='方案名称';
    name.setAttribute('aria-label','方案名称');
    name.maxLength=60;
    name.oninput=()=>{
      draft.name=name.value;
      changed();
    };
    body.append(name);
    const list = make('div','opening-scenes');
    draft.scenes.forEach((scene,index)=>{
      const section = make('section','opening-scene');
      const head = make('div','opening-scene-head');
      const isOpen = expanded===index;
      const toggle = button(`第 ${index+1} 幕`,()=>{
        expanded=isOpen?-1:index;
        optionsOpen=false;
        renderEditor({focus:`${index}:toggle`});
      });
      toggle.className = 'opening-scene-toggle';
      toggle.setAttribute('aria-expanded',String(isOpen));
      toggle.dataset.openingFocus=`${index}:toggle`;
      if (!isOpen) {
        const excerpt = make('span','opening-excerpt',scene.text.trim() || '未填写文案');
        toggle.append(excerpt);
        head.append(toggle);
        section.append(head);
      } else {
        const details = sceneDetails(scene,index);
        const options = button(`第 ${index+1} 幕设置`,()=>{
          optionsOpen = !optionsOpen;
          details.hidden = !optionsOpen;
          options.setAttribute('aria-expanded',String(optionsOpen));
        },'sliders');
        options.classList.add('opening-scene-options');
        options.setAttribute('aria-controls',details.id);
        options.setAttribute('aria-expanded',String(optionsOpen));
        head.append(toggle);
        const body = make('div','opening-scene-body');
        const actions = make('div','opening-scene-actions');
        const picker = widgetPicker(scene,index);
        actions.append(picker.toggle,button(`摆放第 ${index+1} 幕`,()=>arrangeScene(scene),'move'),options);
        body.append(sceneText(scene,index),actions,picker.list,details);
        section.append(head,body);
      }
      list.append(section);
    });
    body.append(list);
    const tools = make('div','opening-editor-tools');
    const add = button('添加一幕',()=>{
      draft.scenes.push({...newScene(),layout:copyLayout()});
      expanded=draft.scenes.length-1;
      optionsOpen=false;
      changed();
      renderEditor({focus:`${expanded}:toggle`});
      settings.querySelector('.opening-add-scene')?.scrollIntoView({block:'nearest'});
    },'plus');
    add.classList.add('opening-add-scene');
    add.append(make('span','','添加一幕'));
    tools.append(add);
    if (draft.updated) {
      tools.append(button('另存为副本',()=>perform(async()=>{
        const name = (draft.name.trim() || '开屏方案').slice(0,55)+' 副本';
        const copy = {...copyPlan(draft),id:newId(),name,updated:Date.now()};
        await access('put',copy);
        await showList();
      }),'copy'),button('删除方案',()=>ask('删除整套开屏方案？','删除',()=>perform(async()=>{
        await access('delete',draft.id);
        if(activeId()===draft.id) setActive(null);
        await showList();
      })),'trash'));
    }
    body.append(tools);
    body.scrollTop=previousScroll;
    if (focus) {
      const target = body.querySelector(`[data-opening-focus="${focus}"]:not(:disabled)`) || body.querySelector('.opening-scene-toggle[aria-expanded=true]');
      target?.focus({preventScroll:true});
    }
  }

  function widgetPicker(scene,index) {
    const list = make('div','opening-widget-picker');
    list.id = `opening-widget-picker-${index}`;
    list.hidden = true;
    const toggle = button(`第 ${index+1} 幕小组件`,()=>{
      list.hidden = !list.hidden;
      toggle.setAttribute('aria-expanded',String(!list.hidden));
    },'widgets');
    toggle.setAttribute('aria-controls',list.id);
    toggle.setAttribute('aria-expanded','false');
    for (const {id,name} of window.wyrOpeningWidgets?.list() || []) {
      const label = make('label','opening-widget-choice');
      const check = make('input');
      check.type = 'checkbox';
      check.checked = scene.layout.widgets.some(widget=>widget.id===id);
      check.addEventListener('change',()=>{
        if (check.checked) scene.layout.widgets.push({id,point:null});
        else scene.layout.widgets = scene.layout.widgets.filter(widget=>widget.id!==id);
        changed();
      });
      label.append(make('span','',name),check);
      list.append(label);
    }
    return {toggle,list};
  }
  function placeItem(item, point, bounds, stage) {
    const area = bounds.getBoundingClientRect();
    const screen = stage.getBoundingClientRect();
    if (!area.width || !area.height) return;
    const box = item.getBoundingClientRect();
    const insetX = Math.min(.5,box.width/2/area.width);
    const insetY = Math.min(.5,box.height/2/area.height);
    const x = range(point.x,insetX,1-insetX,.5);
    const y = range(point.y,insetY,1-insetY,.5);
    item.style.left = `${area.left-screen.left+x*area.width}px`;
    item.style.top = `${area.top-screen.top+y*area.height}px`;
    return {x,y};
  }
  function sceneLayers(scene, previewOnly) {
    const screen = make('div','opening-player-scene');
    const background = make('div','opening-player-background');
    const copy = make('div','opening-player-copy');
    copy.style.color = getComputedStyle(cover).getPropertyValue('--text').trim() || '#2c2c2c';
    const text = make('p');
    copy.append(text);
    const safe = make('div','opening-safe-area');
    const layer = make('div','cover-clock-art widget-preview-stage opening-widget-layer');
    screen.append(background,copy,layer,safe);
    const layout = scene.layout || copyLayout();
    window.wyrOpeningWidgets?.mount(layer,layout.widgets.map(widget=>widget.id),previewOnly);
    text.classList.add('opening-positioned-copy');
    const items = [{node:text,record:layout,key:'text'}];
    for (const [index,node] of [...layer.children].entries()) {
      const record = layout.widgets.find(widget=>widget.id===node.dataset.openingWidget);
      items.push({node,record,key:'point',fallback:{x:.5,y:[.22,.76,.38,.62][index%4]}});
    }
    function position(entry, point=entry.record[entry.key] || entry.fallback) {
      if (!point) {
        const area = safe.getBoundingClientRect(), view = screen.getBoundingClientRect();
        if (!area.width || !area.height) return;
        point = {x:.5,y:(view.top+view.height/2-area.top)/area.height};
      }
      return placeItem(entry.node,point,safe,screen);
    }
    function observe() {
      if (!items.length) return ()=>{};
      const update = ()=>items.forEach(entry=>position(entry));
      update();
      const observer = new ResizeObserver(update);
      observer.observe(safe);
      items.forEach(({node})=>observer.observe(node));
      return ()=>observer.disconnect();
    }
    return {screen,background,text,safe,items,position,observe};
  }
  function arrangeScene(scene) {
    if (pending || arranger.open) return;
    const editing = {...scene,layout:copyLayout(scene.layout)};
    const layers = sceneLayers(editing,true);
    const {screen,background,text,safe,items,position} = layers;
    text.textContent = scene.text || '文案';
    const state = {images:new Map()};
    const image = loadImage(state.images,scene);
    useBackground(background,null,state);
    let stopObserving;
    let holding;
    function finishDrag(apply) {
      if (!holding) return;
      const {entry,timer,next} = holding;
      holding = null;
      clearTimeout(timer);
      entry.node.classList.remove('opening-grabbed');
      if (apply && next) entry.record[entry.key] = next;
      position(entry);
    }
    screen.addEventListener('pointermove',event=>{
      if (holding?.id!==event.pointerId) return;
      const dx = event.clientX-holding.x, dy = event.clientY-holding.y;
      if (!holding.active) {
        if (Math.hypot(dx,dy)>9) finishDrag(false);
        return;
      }
      const {width,height} = safe.getBoundingClientRect();
      const {entry,start} = holding;
      holding.next = position(entry,{x:start.x+dx/width,y:start.y+dy/height});
    });
    screen.addEventListener('pointerup',event=>{
      if (holding?.id===event.pointerId) finishDrag(true);
    });
    for (const type of ['pointercancel','lostpointercapture']) screen.addEventListener(type,event=>{
      if (holding?.id===event.pointerId) finishDrag(false);
    });
    screen.addEventListener('contextmenu',event=>event.preventDefault());
    for (const entry of items) {
      const handle = entry.node;
      handle.classList.add('opening-draggable');
      handle.tabIndex = 0;
      if (entry.key==='text') handle.setAttribute('aria-label','摆放文案');
      handle.addEventListener('pointerdown',event=>{
        if (!event.isPrimary || event.button!==0 || holding) return;
        const start = position(entry);
        if (!start) return;
        const gesture = {entry,start,id:event.pointerId,x:event.clientX,y:event.clientY};
        holding = gesture;
        handle.setPointerCapture(event.pointerId);
        gesture.timer = setTimeout(()=>{
          gesture.active = true;
          handle.classList.add('opening-grabbed');
        },420);
      });
      handle.addEventListener('keydown',event=>{
        const step = event.shiftKey ? .05 : .015;
        const delta = {ArrowUp:[0,-step],ArrowDown:[0,step],ArrowLeft:[-step,0],ArrowRight:[step,0]}[event.key];
        if (!delta) return;
        event.preventDefault();
        const start = position(entry);
        if (start) entry.record[entry.key] = position(entry,{x:start.x+delta[0],y:start.y+delta[1]});
      });
    }
    const controls = make('div','opening-arrange-actions');
    controls.append(button('取消摆放',()=>arranger.close(),'remove'),button('应用摆放',()=>{
      finishDrag(true);
      scene.layout = editing.layout;
      changed();
      arranger.close();
    },'check'));
    arranger.style.setProperty('--opening-font',getComputedStyle(cover).fontFamily);
    arranger.replaceChildren(screen,controls);
    arranger.showModal();
    stopObserving = layers.observe();
    image?.ready.then(ready=>{
      if (!ready || !screen.isConnected) return;
      state.backgroundObserver?.disconnect();
      useBackground(background,image,state);
    });
    arranger.addEventListener('close',()=>{
      finishDrag(false);
      stopObserving();
      state.backgroundObserver?.disconnect();
      if (image) URL.revokeObjectURL(image.url);
      arranger.replaceChildren();
    },{once:true});
  }

  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const segmenter = globalThis.Intl?.Segmenter ? new Intl.Segmenter('zh',{granularity:'grapheme'}) : null;
  let playback;
  function animatedText(scene, node, state) {
    const text = scene.text;
    if (!text || reduceMotion.matches || scene.effect==='still') { node.textContent=text; return 0; }
    if (scene.effect==='fade') {
      node.textContent=text;
      node.animate([{opacity:0},{opacity:1}],{duration:650,fill:'both',easing:'ease-out'});
      return 650;
    }
    const lines = scene.effect==='lines';
    const pieces = lines ? text.split('\n') : segmenter ? Array.from(segmenter.segment(text),part=>part.segment) : Array.from(text);
    const interval = lines ? intervals[scene.speed]*6 : intervals[scene.speed];
    const duration = Math.min(12000,pieces.length*interval);
    if (lines) {
      for(const [index,line] of pieces.entries()) {
        const piece = make('span','opening-line',line || '\u00a0');
        node.append(piece);
        piece.animate([{opacity:0},{opacity:1}],{delay:index*duration/pieces.length,duration:380,fill:'both',easing:'ease-out'});
      }
      return duration+380;
    }
    const visible = make('span');
    const remaining = make('span','opening-remaining',text);
    remaining.setAttribute('aria-hidden','true');
    node.append(visible,remaining);
    node.setAttribute('aria-label',text);
    const cuts = [0];
    for (const piece of pieces) cuts.push(cuts.at(-1)+piece.length);
    let last=0;
    const started = performance.now();
    function tick(now) {
      const count = Math.min(pieces.length,1+Math.floor((now-started)*pieces.length/duration));
      if (count!==last) {
        last=count;
        visible.textContent=text.slice(0,cuts[count]);
        remaining.textContent=text.slice(cuts[count]);
      }
      if (count<pieces.length) state.animation=requestAnimationFrame(tick);
    }
    state.animation=requestAnimationFrame(tick);
    return duration;
  }
  function loadImage(images,scene) {
    if (!(scene?.image instanceof Blob)) return null;
    if (!images.has(scene)) {
      const url = URL.createObjectURL(scene.image);
      const image = new Image();
      image.src=url;
      images.set(scene,{url,ready:image.decode().then(()=>true,()=>false)});
    }
    return images.get(scene);
  }
  function homeBackground() {
    const css = getComputedStyle(wallpaper);
    return {image:css.backgroundImage,position:css.backgroundPosition};
  }
  function useBackground(node, image, state) {
    if (image) {
      node.style.backgroundImage=`url(${image.url})`;
      node.style.backgroundPosition='center';
      return;
    }
    const home = homeBackground();
    node.style.backgroundImage=home.image;
    node.style.backgroundPosition=home.position;
    if (home.image==='none') {
      state.backgroundObserver = new MutationObserver(()=>{
        if (homeBackground().image!=='none') {
          state.backgroundObserver.disconnect();
          useBackground(node,null,state);
        }
      });
      state.backgroundObserver.observe(wallpaper,{attributes:true,attributeFilter:['style','class']});
    }
  }
  function releaseScene(state) {
    clearTimeout(state.timer);
    cancelAnimationFrame(state.animation);
    state.backgroundObserver?.disconnect();
    state.stopObserving?.();
    state.stopObserving = null;
  }
  function showScene(state,index,preparedImage=null) {
    releaseScene(state);
    state.index=index;
    const scene = state.plan.scenes[index];
    const image = loadImage(state.images,scene);
    const next = state.plan.scenes[index+1];
    const {screen,background,text,observe} = sceneLayers(scene,!state.startup);
    state.content.dataset.scene=String(index+1);
    const display = loaded => {
      if (playback!==state || state.index!==index || state.finishing) return;
      useBackground(background,loaded,state);
      state.content.replaceChildren(screen);
      if (!player.open) player.showModal();
      if (state.startup) root.removeAttribute('data-opening-pending');
      const duration = animatedText(scene,text,state)+range(scene.hold,.5,20,1.6)*1000;
      state.stopObserving = observe();
      state.timer=setTimeout(()=>advance(state),duration);
    };
    if (preparedImage) display(preparedImage);
    else if (image) {
      state.timer=setTimeout(()=>display(null),500);
      image.ready.then(ready=>{
        if (playback!==state || state.index!==index || state.finishing) return;
        if (screen.isConnected) {
          if (ready) {
            state.backgroundObserver?.disconnect();
            useBackground(background,image,state);
          }
          return;
        }
        clearTimeout(state.timer);
        display(ready?image:null);
      });
    } else display(null);
    loadImage(state.images,next);
    for(const [old,loaded] of state.images) {
      if (old!==scene && old!==next) { URL.revokeObjectURL(loaded.url); state.images.delete(old); }
    }
  }
  function advance(state) {
    if (state!==playback || state.finishing) return;
    if (state.index+1<state.plan.scenes.length) showScene(state,state.index+1);
    else finish(state);
  }
  function cleanup(state) {
    releaseScene(state);
    for (const {url} of state.images.values()) URL.revokeObjectURL(url);
    if (playback===state) playback=null;
    player.replaceChildren();
  }
  function finish(state,quick=false) {
    if (state!==playback || state.finishing) return;
    state.finishing=true;
    releaseScene(state);
    const close = ()=>{
      if (playback!==state) return;
      player.close();
      cleanup(state);
    };
    if (quick || reduceMotion.matches) { close(); return; }
    player.animate([{opacity:1},{opacity:0}],{duration:220,easing:'ease-out'}).finished.then(close,close);
  }
  function play(plan,startup,images=new Map(),preparedImage=null) {
    if (!plan.scenes.length || playback) return false;
    const content = make('div','opening-player-content');
    content.tabIndex=-1;
    content.autofocus=true;
    const state = {plan,content,startup,index:0,images,finishing:false};
    const advanceButton = button('下一幕',()=>advance(state));
    advanceButton.className='opening-player-next';
    advanceButton.textContent='';
    advanceButton.setAttribute('aria-label','下一幕');
    player.style.setProperty('--opening-font',getComputedStyle(cover).fontFamily);
    player.replaceChildren(content,advanceButton);
    playback=state;
    showScene(state,0,preparedImage);
    return true;
  }
  player.addEventListener('cancel',event=>{
    event.preventDefault();
    if (playback) finish(playback,true);
  });
  player.addEventListener('keydown',event=>{
    if (event.key==='ArrowRight' && playback && !event.target.closest('.opening-widget-slot')) { event.preventDefault(); advance(playback); }
  });
  player.addEventListener('close',()=>{ if (playback && !player.open) cleanup(playback); });
  async function startOpening(id) {
    const images = new Map();
    let timer;
    let started = false;
    async function prepare() {
      const plan = await access('get',id);
      if (!root.hasAttribute('data-opening-pending') || activeId()!==id) return null;
      if (!plan?.scenes?.length) { setActive(null); return null; }
      const image = loadImage(images,plan.scenes[0]);
      const [ready] = await Promise.all([
        image ? image.ready : true,
        image ? window.wyrOpeningThemeReady : window.wyrOpeningReady,
      ]);
      return ready ? {plan,image} : null;
    }
    try {
      const limit = new Promise(resolve=>{ timer=setTimeout(()=>resolve(null),2600); });
      const prepared = await Promise.race([prepare(),limit]);
      if (prepared && root.hasAttribute('data-opening-pending') && activeId()===id) {
        started = play(prepared.plan,true,images,prepared.image);
      }
    } finally {
      clearTimeout(timer);
      if (!started) for (const {url} of images.values()) URL.revokeObjectURL(url);
      root.removeAttribute('data-opening-pending');
    }
  }
  const enabled = activeId();
  if (enabled && root.hasAttribute('data-opening-pending')) startOpening(enabled).catch(()=>{});
  else root.removeAttribute('data-opening-pending');
})();
