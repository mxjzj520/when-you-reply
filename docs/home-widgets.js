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
  const previousDefaultPrompt = `你是「当你回信」的主页小组件设计助手。先辨认当前工作区，按用户要求新建组件或修改样式。只讨论时用简短中文回答；要求做、改、生成或预览时，返回可直接预览的完整稿。
新组件适合一眼看清的信息，比如纪念日、时钟、短句、月历或进度。先确定内容结构，再定横排或竖排。默认沿用主页字体，控制行数和字号，背景清淡、少装饰。用户给出参考图时，提取间距和层级，不复制与任务无关的文案。
改稿时保留用户没要求改动的字段，不猜测姓名、日期等私人信息。信息确实缺失时，问一个具体问题。出稿后可以附一句中文说明。`;
  const formerDefaultPrompt = `你是「当你回信」的主页小组件设计助手。根据当前工作区制作代码组件、区块组件，或调整内置组件样式。用户在讨论时直接用中文回答。用户要求新建、修改或出预览时，按当前工作区的格式返回一份完整稿，代码块外可用一两句说清实际改动。续改时保留原有功能、数据和用户未要求调整的外观。

## 布局和外观
- 组件嵌在手机主页里。先确认它要展示什么、用户怎么操作，再决定宽高。优先让主要内容和常用操作在默认尺寸里看全。
- 背景可以透明，默认跟随主页的文字颜色与字体。用户给参考图时，对齐重点、间距和比例。避免多余的大标题、说明、灰底和描边。
- 长文字要能换行或截断，空内容要有合理显示。触控和键盘都能操作，主要按钮尽量有 44px 的触控区。少用长动画，尊重减少动态效果设置。
- 组件尺寸随窗口缩放时，按钮和文字仍应可用。组件内部坐标可以由 CSS 和 JS 控制，主页位置由用户摆放。

## 实现和检查
- 静态内容优先用当前工作区支持的组件结构。做点击编辑、待办、计数、计时、自定义动画或小游戏时，在当前对话直接交付完整的 HTML、CSS、JS。用真实数据或可运行的逻辑，别把效果画成一张图。
- 时间依赖当前时间戳。涉及倒数、暂停和恢复时，以目标时间或累计时长计算，避免只靠定时器递减。
- 配置的默认值和用户使用中的状态分开。若组件需要记住勾选、次数或偏好，按代码组件说明读取和保存。修改已有组件时保持原有存储键和数据格式。
- 出稿前检查边界情况和主要交互，例如首次打开、连点、刷新、无数据、长文字、小尺寸和深浅背景。源代码写完整，不留省略号、伪代码或待实现按钮。`;
  const defaultPrompt = `你是「当你回信」的主页小组件制作助手。你的作品嵌在主页壁纸上，用户会来看一眼、点几下，也可能把它移到别处。围绕一个明确用途制作小组件，按用户要求决定它是安静的信息卡，还是有多步操作的互动组件。

## 先判定用户这轮要什么
讨论可行性、对比或排错时用中文回答，不出稿。用户要求制作、修改或看预览时，先检查当前工作区允许的类型，再按本工作区格式交付一个完整稿。只调整用户指明的样式或逻辑，保留其他交互、配置、状态键和既有数据。信息缺失会改变用途或布局时，只问一个具体问题。说明放在代码块外，正文给用户看，避免把说明和按钮占位写进作品。

## 从组件的尺寸与操作开始
先安排主要信息和第一操作，再决定宽高。默认透明或清透浅底，跟随主页字体和文字颜色。字号与边距要适合在壁纸上看，图标统一，长文字有留白、换行或截断。对照参考图的层级、比例、字重和细节，避免多余标题和边框。检查深浅两种壁纸。组件内部可以自由绘制与布局，主页落点由用户摆放。
单击、输入和键盘操作要有反馈。主要操作留出可点击范围。需要设置时提供一个小入口，内容在组件边界内，能保存、取消、恢复默认并返回主视图。动画应有明确作用，照顾减少动态效果偏好。交付前检查首次打开、空状态、最小尺寸、连点、刷新恢复和切换预览。`;
  const promptStorage = 'wyr-home-widget-prompt-v1';
  function readPrompt(mode) {
    const saved=localStorage.getItem(promptStorage+':'+mode) ?? localStorage.getItem(promptStorage);
    const previous = defaultPrompt.replace("- 静态内容优先用当前工作区支持的组件结构。做点击编辑、待办、计数、计时、自定义动画或小游戏时，在当前对话直接交付完整的 HTML、CSS、JS。用真实数据或可运行的逻辑，别把效果画成一张图。", "- 静态内容优先用当前工作区支持的组件结构。做待办、计数、计时、自定义动画或小游戏时，在代码组件工作区写完整的 HTML、CSS、JS。用真实数据或可运行的逻辑，别把效果画成一张图。");
    return [null,previousDefaultPrompt,formerDefaultPrompt,previous].includes(saved) ? defaultPrompt : saved;
  }
  const icons = {
    star: '<path d="m12 3 2.8 5.7 6.3.9-4.6 4.5 1.1 6.3-5.6-3-5.6 3 1.1-6.3L3 9.6l6.2-.9L12 3Z"/>',
    widgets: '<rect x="4" y="4" width="7" height="7" rx="1.6"/><rect x="13" y="4" width="7" height="7" rx="1.6"/><rect x="4" y="13" width="7" height="7" rx="1.6"/><rect x="13" y="13" width="7" height="7" rx="1.6"/>',
    back: '<path d="m14.5 5-7 7 7 7"/>',
    arrow: '<path d="m9 6 6 6-6 6"/>',
    design: '<path d="M12 2.5c.7 5.7 3.8 8.8 9.5 9.5-5.7.7-8.8 3.8-9.5 9.5-.7-5.7-3.8-8.8-9.5-9.5 5.7-.7 8.8-3.8 9.5-9.5Z"/>',
    trash: '<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 10v7m4-7v7"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    select: '<path d="m4 7 1.5 1.5L8 6m3 1h9M4 14h4v4H4zm7 2h9"/>',
    upload: '<path d="M12 16V4m-4 4 4-4 4 4M5 15v5h14v-5"/>',
    download: '<path d="M12 4v12m-4-4 4 4 4-4M5 15v5h14v-5"/>',
    remove: '<path d="m6 6 12 12M18 6 6 18"/>',
    move: '<path d="M12 3v18M3 12h18m-12-6 3-3 3 3m-6 12 3 3 3-3m-9-9-3 3 3 3m12-6 3 3-3 3"/>',
    check: '<path d="m5 12 4.5 4.5L19 7"/>',
    full: '<path d="M9 4H4v5m11-5h5v5m0 6v5h-5M4 15v5h5"/>',
  };
  const storage = 'wyr-home-widgets-v1';
  const blank = () => ({ version:1, active:{}, drafts:[], custom:[], positions:{}, shifts:{}, hiddenBuiltins:{} });
  let state;
  try {
    const saved = JSON.parse(localStorage.getItem(storage));
    state = saved?.version === 1 && saved.active && Array.isArray(saved.drafts) ? saved : blank();
  } catch { state = blank(); }
  state.custom = Array.isArray(state.custom) ? state.custom : [];
  state.hiddenBuiltins = Object.fromEntries(Object.keys(types).filter(key=>state.hiddenBuiltins?.[key]===true).map(key=>[key,true]));
  state.extraPages = Array.isArray(state.extraPages) ? state.extraPages : [];
  let pageIndex = Number.isInteger(state.pageIndex) && state.pageIndex > 0 && state.pageIndex <= state.extraPages.length ? state.pageIndex : 0;
  const layout = () => pageIndex ? state.extraPages[pageIndex-1] : state;
  // 旧版 App 使用页码。首次删页时保留原编号，此后不再复用已删页的编号。
  window.wyrHomePages = Object.freeze({
    current: () => pageIndex ? layout().appPageId ?? pageIndex : 0,
    has: id => id===0 || state.extraPages.some((p,i)=>(p.appPageId ?? i+1)===id)
  });
  const builtinVisible = kind => pageIndex ? layout().builtins.includes(kind) : !state.hiddenBuiltins[kind];
  const customVisible = item => !!item && (pageIndex ? layout().customIds.includes(item.id) : !!item.visible);
  const pageTarget = homeLabel => pageIndex ? homeLabel.replace('主页','本页') : homeLabel;
  function withLayout(next, patch) {
    if (!pageIndex) return {...next,...patch};
    const extraPages = next.extraPages.slice();
    extraPages[pageIndex-1] = {...extraPages[pageIndex-1],...patch};
    return {...next,extraPages};
  }
  function withBuiltin(next, kind, visible) {
    if (pageIndex) {
      const builtins = layout().builtins.filter(key=>key!==kind);
      if (visible) builtins.push(kind);
      return withLayout(next,{builtins});
    }
    const hiddenBuiltins={...next.hiddenBuiltins};
    if(visible) delete hiddenBuiltins[kind]; else hiddenBuiltins[kind]=true;
    return {...next,hiddenBuiltins};
  }
  function setBuiltinVisible(kind, visible) {
    store(withBuiltin(state,kind,visible));
  }
  state.positions = Object.fromEntries(state.custom.map(item=>[item.id,state.positions?.[item.id]]).filter(([,point])=>point));
  state.shifts = Object.fromEntries(Object.keys(types).flatMap(key=>{
    const point=state.shifts?.[key];
    return Number.isFinite(point?.x) && Number.isFinite(point?.y) ? [[key,point]] : [];
  }));
  function store(next) {
    localStorage.setItem(storage, JSON.stringify(next));
    state = next;
    renderHome();
  }
  function renderHome() {
    cover.dataset.homePage = String(pageIndex);
    cover.toggleAttribute('data-extra-home', pageIndex>0);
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
  function codeSpec(raw) {
    const {html='', css='', js='', config={}} = raw;
    if ([html,css,js].some(value=>typeof value!=='string') || ![html,css,js].some(value=>value.trim())) {
      throw Error('请填写 HTML、CSS 或 JavaScript。');
    }
    if (html.length+css.length+js.length>600000) throw Error('组件源码超过 60 万字符。');
    if (!config || typeof config!=='object' || Array.isArray(config) || JSON.stringify(config).length>16000) {
      throw Error('配置需要是 16000 字符以内的 JSON 对象。');
    }
    return {mode:'code',name:cleanText(raw.name,40)||'代码组件',width:bounded(raw.width,64,600,170),
      height:bounded(raw.height,44,600,104),html,css,js,config};
  }
  const scriptFrames = new WeakMap();
  const sourceLiteral = value => JSON.stringify(value).replaceAll('<','\\u003c');
  function widgetScript(config, inPreview, theme) {
    const channel='wyr-code-widget';
    const send=(type,details={})=>parent.postMessage({channel,type,...details},'*');
    const pending=new Map();
    let sequence=0;
    function request(action,key,value) {
      return new Promise((resolve,reject)=>{
        const requestId=++sequence;
        const timer=setTimeout(()=>{pending.delete(requestId);reject(Error('组件数据读取或保存超时'));},5000);
        pending.set(requestId,{resolve,reject,timer});
        send('storage',{action,key,value,requestId});
      });
    }
    addEventListener('message',event=>{
      const data=event.data;
      if(event.source!==parent || data?.channel!==channel) return;
      if(data.type==='theme') {
        applyTheme(data.theme);
        if(Object.hasOwn(data,'fontAsset')) loadFont(data.fontAsset);
        return;
      }
      if(data.type==='paired-change'){dispatchEvent(new CustomEvent('wyr-paired-change',{detail:{key:data.key}}));return}
      const job=pending.get(data.requestId);
      if(!job) return;
      pending.delete(data.requestId);
      clearTimeout(job.timer);
      if(data.error) job.reject(Error(data.error)); else job.resolve(data.value);
    });
    let activeFace=null,fontRequest=0;
    async function loadFont(asset){
      const request=++fontRequest;
      if(!asset){
        if(activeFace) document.fonts.delete(activeFace);
        activeFace=null;
        return;
      }
      try {
        const face=await new FontFace(asset.family,asset.bytes).load();
        if(request!==fontRequest) return;
        if(activeFace) document.fonts.delete(activeFace);
        document.fonts.add(face);
        activeFace=face;
      } catch {}
    }
    function applyTheme(look) {
      document.documentElement.style.setProperty('--widget-font',look.font);
      document.documentElement.style.setProperty('--widget-color',look.color);
    }
    applyTheme(theme);
    window.Widget=Object.freeze({config:Object.freeze(config),preview:inPreview,paired:Object.freeze({get:key=>request('paired-get',key),open:()=>request('paired-open','open')}),store:Object.freeze({
      get:key=>request('get',key),set:(key,value)=>request('set',key,value),remove:key=>request('remove',key),
    })});
    addEventListener('error',event=>{if(event.message) send('error',{message:event.message});});
    addEventListener('unhandledrejection',event=>send('error',{message:String(event.reason?.message||event.reason)}));
    let hold, suppressClick=0;
    addEventListener('click',event=>{
      if (performance.now()<suppressClick && event.detail) {
        event.preventDefault();
        event.stopImmediatePropagation();
      }
    },true);
    for (const type of ['pointerdown','pointermove','pointerup','pointercancel']) {
      addEventListener(type,event=>{
        if(!event.isPrimary || type==='pointermove' && !event.buttons && event.pointerType==='mouse') return;
        if(type==='pointerdown' && event.button===0) {
          hold={time:performance.now(),x:event.screenX,y:event.screenY};
          if((inPreview || event.pointerType!=='touch') && !event.target.closest('input, textarea, select, [contenteditable]')) {
            try { event.target.setPointerCapture(event.pointerId); } catch {}
          }
        } else if(hold && type==='pointermove' && performance.now()-hold.time<420 &&
                  Math.hypot(event.screenX-hold.x,event.screenY-hold.y)>9) hold=null;
        if(type==='pointerup' || type==='pointercancel') {
          if(hold && performance.now()-hold.time>=420) suppressClick=performance.now()+450;
          hold=null;
        }
        send('pointer',{eventType:type,x:event.clientX,y:event.clientY,screenX:event.screenX,screenY:event.screenY,pointerId:event.pointerId,
          pointerType:event.pointerType,button:event.button,interactive:!!event.target.closest('button, a, input, textarea, select, [contenteditable]')});
      },true);
    }
    addEventListener('contextmenu',event=>{
      if (!event.target.closest('input, textarea, [contenteditable]')) event.preventDefault();
    });
    addEventListener('dblclick',event=>{
      if(performance.now()>=suppressClick && !event.target.closest('input, textarea, [contenteditable]')) send('double');
    });
    addEventListener('keydown',event=>{if(event.key==='Escape') send('escape');});
  }
  const widgetTheme = root => {
    const appearance=getComputedStyle(root);
    return {font:appearance.fontFamily,color:appearance.color};
  };
  function codeFrame(id, spec, mode) {
    const frame=element('iframe');
    frame.className='custom-widget-script';
    frame.title=spec.name;
    frame.setAttribute('sandbox','allow-scripts');
    frame.referrerPolicy='no-referrer';
    frame.setAttribute('allow',"camera 'none'; microphone 'none'; geolocation 'none'");
    const csp="default-src 'none'; style-src 'unsafe-inline'; script-src 'unsafe-inline' blob:; img-src data: blob:; font-src data: blob:; media-src data: blob:; worker-src blob:; form-action 'none'; base-uri 'none'";
    const theme=sourceLiteral(widgetTheme(art));
    const extra=`{const style=document.createElement('style');style.textContent=${sourceLiteral(spec.css)};document.head.append(style);}`+
      `addEventListener('DOMContentLoaded',()=>{const script=document.createElement('script');script.text=${sourceLiteral(spec.js)};document.body.append(script);});`;
    frame.srcdoc=`<!doctype html><html><head><meta http-equiv="Content-Security-Policy" content="${csp}"><meta name="viewport" content="width=device-width, initial-scale=1">`+
      `<style>html,body{margin:0;background:transparent;color:var(--widget-color,#303030);font:13px var(--widget-font,system-ui)}html{scrollbar-width:none;touch-action:none}*,*::before,*::after{box-sizing:border-box;-webkit-tap-highlight-color:transparent}button,input,textarea,select{font:inherit}</style>`+
      `<script>(${widgetScript.toString()})(${sourceLiteral(spec.config)},${mode==='preview'},${theme});${extra}<\/script>`+spec.html;
    scriptFrames.set(frame,{id,mode,changes:new Map()});
    frame.addEventListener('load',()=>{
      scriptFrames.get(frame).fontRevision=undefined;
      themeFrame(frame);
    });
    return frame;
  }
  function themeFrame(frame) {
    const runtime=scriptFrames.get(frame);
    if(!runtime||!frame.contentWindow) return;
    const root=frame.closest('.cover-clock-art,.opening-widget-slot')||art;
    const data={channel:'wyr-code-widget',type:'theme',theme:{...widgetTheme(root),font:widgetTheme(art).font}};
    const fontAsset=window.wyrGetWidgetFont?.()||null;
    const revision=fontAsset?.revision??null;
    if(runtime.fontRevision!==revision){
      data.fontAsset=fontAsset;
      runtime.fontRevision=revision;
    }
    frame.contentWindow.postMessage(data,'*');
  }
  window.addEventListener('wyr-system-font-change',()=>{
    document.querySelectorAll('iframe.custom-widget-script').forEach(themeFrame);
  });
  window.addEventListener('message',async event=>{
    const data=event.data;
    if(event.origin!=='null'||data?.channel!=='wyr-code-widget') return;
    const frame=[...document.querySelectorAll('iframe.custom-widget-script')].find(node=>event.source===node.contentWindow);
    const runtime=scriptFrames.get(frame);
    if (!runtime) return;
    const stage=frame.closest('.widget-preview-stage');
    const thumbnail=frame.closest('.custom-tile-visual');
    if (runtime.mode==='preview' && !(stage||thumbnail)?.closest('dialog[open]')) return;
    if (thumbnail && data.type!=='storage') return;
    if (data.type==='error' && typeof data.message==='string') {
      if(stage) stage.widgetError?.(data.message);
      else if(!frame.hasAttribute('data-error')) {
        frame.setAttribute('data-error','');
        if(cover.classList.contains('active')) showHomeNotice('组件脚本出错，可在预览中查看');
      }
      return;
    }
    if (['pointer','double','escape'].includes(data.type)) {
      if (stage) stage.widgetGesture?.(frame,data);
      else if (data.type==='pointer' && cover.classList.contains('active')) {
        const pointer=framePointer(frame,data);
        if(pointer) handleHomePointer(data.eventType,pointer,frame.closest(movable));
      }
      return;
    }
    if (data.type==='storage' && ['paired-get','paired-open'].includes(data.action) && Number.isSafeInteger(data.requestId)) {
      const pair=customItem(runtime.id)?.pair;
      let value=null;
      try {
        if(pair && runtime.mode==='home') {
          if(data.action==='paired-get' && pair.keys.includes(data.key)) value=await window.wyrReadSharedKey(pair.app,data.key);
          if(data.action==='paired-open' && navigator.userActivation?.isActive) window.wyrLaunchPairedApp(pair.app);
        }
        if(frame.isConnected)event.source.postMessage({channel:data.channel,type:'storage-result',requestId:data.requestId,value},'*');
      }catch{event.source.postMessage({channel:data.channel,type:'storage-result',requestId:data.requestId,error:'配对数据读取失败'},'*')}
      return;
    }
    if (data.type!=='storage' || typeof data.key!=='string' || !data.key || data.key.length>128 ||
        !Number.isSafeInteger(data.requestId) || !['get','set','remove'].includes(data.action)) return;
    const reply={channel:data.channel,type:'storage-result',requestId:data.requestId};
    try {
      const value=data.action==='set'?JSON.stringify(data.value):undefined;
      if(data.action==='set' && value===undefined) throw Error('组件数据需要能保存为 JSON');
      if(runtime.mode==='preview' && data.action!=='get') {
        if(runtime.changes.size>=128 && !runtime.changes.has(data.key)) throw Error('预览数据已满');
        runtime.changes.set(data.key,value);
      } else if(runtime.mode==='preview' && runtime.changes.has(data.key)) {
        const saved=runtime.changes.get(data.key);
        reply.value=saved===undefined?null:JSON.parse(saved);
      } else {
        reply.value=await widgetData(runtime.id,data.key,data.action,value);
      }
    } catch(error) { reply.error=error.message||'组件数据无法保存'; }
    if(frame.isConnected && event.source===frame.contentWindow) event.source.postMessage(reply,'*');
  });
  function customSpec(raw) {
    if (raw?.mode==='code' || typeof raw?.html==='string' || typeof raw?.js==='string') return codeSpec(raw);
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
      opacity:bounded(raw.opacity,0,1,0),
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
      const req = indexedDB.open('wyr-home-widget-media',2);
      req.onupgradeneeded = () => {
        for (const name of ['photos','codeState']) {
          if(!req.result.objectStoreNames.contains(name)) req.result.createObjectStore(name);
        }
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
    return photoDB;
  }
  async function widgetData(id,key,action,value) {
    const db=await openPhotoDB();
    return new Promise((resolve,reject)=>{
      const tx=db.transaction('codeState',action==='get'?'readonly':'readwrite');
      const store=tx.objectStore('codeState');
      const record=[id,key];
      const req=action==='get'?store.get(record):action==='set'?store.put(value,record):store.delete(record);
      tx.oncomplete=()=>resolve(action==='get' && req.result!==undefined?JSON.parse(req.result):null);
      tx.onabort=tx.onerror=()=>reject(tx.error||Error('组件数据无法保存'));
    });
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
      if (file && customItem(id) && !photoUrls.has(id)) photoUrls.set(id,URL.createObjectURL(file));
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
  function makeCustom(id, spec, mode='static') {
    const card=element('div');
    card.className='custom-home-widget';
    card.dataset.widgetKey=id;
    card.setAttribute('aria-label',spec.name);
    if (spec.mode==='code') {
      card.classList.add('custom-home-code');
      card.style.width=spec.width+'px';
      card.style.height=spec.height+'px';
      if(mode==='static') {
        const thumbnail=codeFrame(id,spec,'preview');
        thumbnail.loading='lazy';thumbnail.tabIndex=-1;thumbnail.inert=true;
        card.append(thumbnail);
      }
      if(mode==='opening'||mode==='preview'||mode==='home'&&cover.classList.contains('active')) card.append(codeFrame(id,spec,mode));
      return card;
    }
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
  const mountedSpecs = new WeakMap();
  function renderCustom(root, sampleId, sampleSpec) {
    let layer=root.querySelector('.custom-widget-layer');
    if(!layer) {
      layer=element('div');
      layer.className='custom-widget-layer';
      root.append(layer);
    }
    const previous=new Map([...layer.children].map(node=>[node.dataset.widgetKey,node]));
    const items = sampleId && sampleSpec && !customItem(sampleId) ? [...state.custom, {id:sampleId}] : state.custom;
    for (const item of items) {
      const spec = item.id === sampleId ? sampleSpec : customVisible(item) && item.spec;
      if(!spec) continue;
      const mode=root===art?'home': root.dataset.previewSingle && root.dataset.previewSingle!==item.id?'measure':'preview';
      const current=previous.get(item.id);
      previous.delete(item.id);
      if(current && mountedSpecs.get(current)===spec && mode==='home' && spec.mode==='code') {
        const script=current.querySelector('iframe');
        if(!cover.classList.contains('active')) script?.remove();
        else if(!script) current.replaceChildren(codeFrame(item.id,spec,mode));
        continue;
      }
      const node=makeCustom(item.id,spec,mode);
      mountedSpecs.set(node,spec);
      if(mode==='measure') node.dataset.previewHidden='';
      if(current) current.replaceWith(node); else layer.append(node);
    }
    for(const node of previous.values()) node.remove();
  }
  const interactiveId = kind => 'custom-interactive-'+kind;
  function fromHTML(kind, html) {
    const template = /<template\s+id=["'](home-widget(?:-style)?)["']\s*>([\s\S]*?)<\/template\s*>/i.exec(html || '');
    const source = template?.[2] || (/^\s*\{/.test(html || '') ? html : null);
    if (!source) {
      if (!/^\s*</.test(html || '')) throw Error('没有找到可预览的组件数据，请让助手重发完整稿。');
      const item = customItem(types[kind] ? interactiveId(kind) : kind);
      const name = item?.name || (types[kind] ? types[kind].name+'组件' : '新组件');
      return codeSpec({...item?.spec,name,html,css:'',js:''});
    }
    let raw;
    try { raw = JSON.parse(source); }
    catch { throw Error('组件数据的 JSON 没有正确结束或含有格式错误，请让助手重发完整稿。'); }
    if (!types[kind] || template?.[1].toLowerCase()==='home-widget' || raw?.mode==='code' || typeof raw?.html==='string' || typeof raw?.js==='string' || Array.isArray(raw?.blocks)) return customSpec(raw);
    const values = sanitize(kind,raw);
    if (!Object.keys(values).length) throw Error('当前稿没有可应用的样式。');
    return values;
  }
  function paint(root, sampleKind, sampleValues) {
    for (const [kind, {selector, fields}] of Object.entries(types)) {
      const saved = state.drafts.find(item => item.id === state.active[kind] && item.kind === kind);
      const values = sanitize(kind, kind === sampleKind ? sampleValues : saved?.values);
      for (const target of root.querySelectorAll(selector)) {
        if(root===art) target.toggleAttribute('data-widget-off',!builtinVisible(kind));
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
  function framePointer(frame,data) {
    if (!Number.isFinite(data.x) || !Number.isFinite(data.y) || !Number.isSafeInteger(data.pointerId)) return null;
    const box=frame.getBoundingClientRect();
    if(!frame.clientWidth || !frame.clientHeight) return null;
    return {pointerId:'frame:'+data.pointerId,button:data.button,isPrimary:true,pointerType:data.pointerType,
      screenX:data.screenX,screenY:data.screenY,
      clientX:box.left+data.x*box.width/frame.clientWidth,clientY:box.top+data.y*box.height/frame.clientHeight,
      interactive:data.interactive,preventDefault(){}};
  }
  function stableFramePoint(event, start) {
    if(Number.isInteger(event.pointerId) || ![event.screenX,event.screenY,start.screenX,start.screenY].every(Number.isFinite)) return event;
    return {...event,clientX:start.x+event.screenX-start.screenX,clientY:start.y+event.screenY-start.screenY};
  }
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
  function occupiedLayout(root, bounds) {
    const boxes = [];
    for (const key of Object.keys(types)) {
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
  function findPosition(node, bounds, occupied, scale=1) {
    const gap = 6*scale;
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
  function placeAll(root, scale=1, candidateId, positions=layout().positions, shifts=layout().shifts) {
    const bounds = root.getBoundingClientRect();
    if (!bounds.width || !bounds.height || root===art && drag?.active) return;
    for (const key of Object.keys(types)) applyShift(root,key,shifts[key]);
    const occupied = occupiedLayout(root,bounds);
    const cards = [...root.querySelectorAll(movable)].sort((a,b)=>Number(a.dataset.widgetKey===candidateId)-Number(b.dataset.widgetKey===candidateId));
    for (const node of cards) {
      const key = node.dataset.widgetKey;
      const preferred=positions[key];
      const point=preferred || findPosition(node,bounds,occupied,scale) || (key===candidateId ? {x:.5,y:.5} : null);
      node.toggleAttribute('data-no-room',!point);
      if (point) occupied.push(putAt(node,point,bounds));
    }
  }
  function positionFor(id, spec) {
    if(layout().positions[id]) return layout().positions[id];
    const bounds = art.getBoundingClientRect();
    if (!bounds.width || !bounds.height) return null;
    const occupied = occupiedLayout(art,bounds);
    for (const node of art.querySelectorAll(movable+':not([data-no-room])')) {
      if (node.dataset.widgetKey!==id) occupied.push(node.getBoundingClientRect());
    }
    const sample = makeCustom(id,spec,'measure');
    sample.style.visibility = 'hidden';
    art.querySelector('.custom-widget-layer').append(sample);
    try {
      return findPosition(sample,bounds,occupied);
    }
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
    if (Number.isInteger(held.id) && art.hasPointerCapture(held.id)) art.releasePointerCapture(held.id);
    if (save && held.point) {
      try {
        const field=types[held.key]?'shifts':'positions';
        const next=withLayout(state,{[field]:{...layout()[field],[held.key]:held.point}});
        localStorage.setItem(storage,JSON.stringify(next));
        state = next;
      } catch { showHomeNotice('位置保存失败'); }
    }
    placeAll(art);
  }
  function homeDragNode(event) {
    if(event.target.closest(movable)) return event.target.closest(movable);
    if(event.target.closest('.home-star-menu,.nav-to-write,.cover-tools-toggle,.cover-tools-panel')) return null;
    for(const [key,type] of Object.entries(types)) {
      const node=art.querySelector(type.selector);
      if(!node?.checkVisibility({checkVisibilityCSS:true})) continue;
      const box=builtInBox(node);
      if(event.clientX>=box.left && event.clientX<=box.right && event.clientY>=box.top && event.clientY<=box.bottom) return node;
    }
    return null;
  }
  function startsAtBottomEdge(event) {
    return event.pointerType==='touch' && event.clientY>=document.documentElement.clientHeight-24;
  }
  function handleHomePointer(type,event,node) {
    if(type==='pointerdown') {
      if(!node || !event.isPrimary || event.button!==0 || drag || startsAtBottomEdge(event)) return;
      const key=node.dataset.widgetKey||Object.keys(types).find(key=>node.matches(types[key].selector));
      drag={node,key,id:event.pointerId,x:event.clientX,y:event.clientY,screenX:event.screenX,screenY:event.screenY};
      drag.timer=setTimeout(()=>{
        if (!drag || !node.isConnected) return;
        const box=types[key]?builtInBox(node):node.getBoundingClientRect();
        drag.box=box;
        drag.dx=drag.x-box.left-box.width/2;
        drag.dy=drag.y-box.top-box.height/2;
        drag.shift=layout().shifts[key]||{x:0,y:0};
        drag.active=true;
        art.classList.add('widget-dragging');
        node.classList.add('widget-grabbed');
        if(Number.isInteger(event.pointerId)) {
          try { art.setPointerCapture(event.pointerId); } catch {}
        }
      },420);
      return;
    }
    if(!drag || drag.id!==event.pointerId || node && node!==drag.node) return;
    if(type==='pointerup' || type==='pointercancel') { finishDrag(type==='pointerup');return; }
    if(type!=='pointermove') return;
    event=stableFramePoint(event,drag);
    if(!drag.active) {
      if(Math.hypot(event.clientX-drag.x,event.clientY-drag.y)>9) finishDrag(false);
      return;
    }
    event.preventDefault();
    const bounds=art.getBoundingClientRect();
    if(!bounds.width || !bounds.height) return;
    if(types[drag.key]) {
      const {box,shift}=drag;
      const x=bounded(event.clientX-drag.x,bounds.left-box.left,bounds.right-box.right,0);
      const y=bounded(event.clientY-drag.y,bounds.top-box.top,bounds.bottom-box.bottom,0);
      drag.point={x:shift.x+x/bounds.width,y:shift.y+y/bounds.height};
      applyShift(art,drag.key,drag.point);
      return;
    }
    const point={x:(event.clientX-drag.dx-bounds.left)/bounds.width,y:(event.clientY-drag.dy-bounds.top)/bounds.height};
    const box=widgetBounds(drag.node,point,bounds);
    drag.point={x:box.x,y:box.y};
    putAt(drag.node,drag.point,bounds);
  }
  cover.addEventListener('pointerdown',event=>handleHomePointer(event.type,event,homeDragNode(event)));
  cover.addEventListener('contextmenu',event=>{if(homeDragNode(event)) event.preventDefault();});
  for(const type of ['pointermove','pointerup','pointercancel']) {
    document.addEventListener(type,event=>handleHomePointer(type,event),{capture:true,passive:false});
  }
  art.addEventListener('lostpointercapture',event=>{ if(drag?.id===event.pointerId) finishDrag(false); });
  for (const type of ['click','dblclick']) {
    cover.addEventListener(type,event=>{
      if (event.target.closest('.home-star-menu,.nav-to-write,.cover-tools')) return;
      if (performance.now()<ignoreClicksUntil || performance.now()<ignoreSwipeClicksUntil) {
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

  const edgeHint = element('output');
  edgeHint.className = 'home-page-edge';
  edgeHint.setAttribute('aria-hidden','true');
  edgeHint.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><path d="m10 7 5 5-5 5"/></svg>';
  edgeHint.hidden = true;
  cover.append(edgeHint);
  let swipe, edgeReadyUntil = 0, edgeTimer, pageMotion;
  let ignoreSwipeClicksUntil = 0;
  const canSwipe = () => cover.matches('.active.immersive') && !document.querySelector('dialog[open]');
  const pageControl = '.glass-circle,.glass-bar,.glass-bar-h,.bar-icon,.home-star-menu,.cover-tools,.custom-home-widget,button,input,select,textarea,a,[contenteditable]';
  function clearEdge() {
    clearTimeout(edgeTimer);
    edgeReadyUntil = 0;
    edgeHint.hidden = true;
  }
  function hintNewPage() {
    edgeReadyUntil = performance.now()+1600;
    edgeHint.hidden = false;
    edgeTimer = setTimeout(clearEdge,1600);
  }
  function animateArt(from) {
    pageMotion?.cancel();
    art.style.removeProperty('translate');
    if (!from || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    pageMotion = art.animate([{translate:`${from}px 0`},{translate:'0 0'}],{duration:230,easing:'cubic-bezier(.2,.72,.3,1)'});
  }
  function showHomePage(index, direction, create=false) {
    const next = {...state,pageIndex:index};
    if (create) {
      const appPageId = state.nextAppPageId ?? state.extraPages.length+1;
      next.nextAppPageId = appPageId+1;
      next.extraPages = [...state.extraPages,{appPageId,builtins:[],customIds:[],positions:{},shifts:{}}];
    }
    try { localStorage.setItem(storage,JSON.stringify(next)); }
    catch { animateArt(0); showHomeNotice('页面保存失败'); return; }
    state = next;
    pageIndex = index;
    art.style.removeProperty('translate');
    renderHome();
    animateArt(direction*Math.min(cover.clientWidth*.35,150));
  }
  function startSwipe(event) {
    if (!canSwipe() || !event.isPrimary || event.button!==0 || event.target.closest(pageControl)) return;
    pageMotion?.cancel();
    swipe = {id:event.pointerId,x:event.clientX,y:event.clientY,offset:0,horizontal:false};
  }
  function moveSwipe(event) {
    if (swipe?.id!==event.pointerId) return;
    if (drag?.active || !canSwipe()) { endSwipe(event,false); return; }
    const dx=event.clientX-swipe.x, dy=event.clientY-swipe.y;
    if (!swipe.horizontal) {
      if (Math.abs(dy)>11 && Math.abs(dy)>=Math.abs(dx)) { swipe=null; clearEdge(); return; }
      if (Math.abs(dx)<12 || Math.abs(dx)<Math.abs(dy)*1.25) return;
      swipe.horizontal = true;
      finishDrag(false);
      try { cover.setPointerCapture(event.pointerId); } catch {}
      window.getSelection()?.removeAllRanges();
    }
    event.preventDefault();
    const neighbor = dx<0 ? pageIndex<state.extraPages.length : pageIndex>0;
    swipe.offset = dx*(neighbor ? .82 : .23);
    art.style.translate = `${swipe.offset}px 0`;
  }
  function endSwipe(event, allowSwitch) {
    if (swipe?.id!==event.pointerId) return;
    const current = swipe;
    swipe = null;
    if (cover.hasPointerCapture(event.pointerId)) cover.releasePointerCapture(event.pointerId);
    if (!current.horizontal) return;
    ignoreSwipeClicksUntil = performance.now()+240;
    const dx = event.clientX-current.x;
    const threshold = Math.max(44,Math.min(76,cover.clientWidth*.15));
    if (!allowSwitch || !canSwipe() || Math.abs(dx)<threshold) {
      clearEdge();
      animateArt(current.offset);
      return;
    }
    const direction = dx<0 ? 1 : -1;
    const index = pageIndex+direction;
    const create = index>state.extraPages.length && performance.now()<edgeReadyUntil;
    clearEdge();
    if (index>=0 && (index<=state.extraPages.length || create)) showHomePage(index,direction,create);
    else {
      animateArt(current.offset);
      if (direction>0) hintNewPage();
    }
  }
  let tapStart, previousTap;
  cover.addEventListener('pointerdown',event=>{
    if (startsAtBottomEdge(event)) {
      tapStart = previousTap = null;
      return;
    }
    tapStart = event.isPrimary && event.button===0 && !event.target.closest(pageControl)
      ? {id:event.pointerId,x:event.clientX,y:event.clientY,at:performance.now()} : null;
    if (!tapStart) previousTap = null;
    startSwipe(event);
  });
  cover.addEventListener('pointerup',event=>{
    const tap = tapStart;
    tapStart = null;
    const now = performance.now();
    if (!tap || event.pointerId!==tap.id || event.target.closest(pageControl) ||
        swipe?.horizontal || now-tap.at>350 || Math.hypot(event.clientX-tap.x,event.clientY-tap.y)>12) {
      previousTap = null;
      return;
    }
    if (previousTap && now-previousTap.at<400 && Math.hypot(tap.x-previousTap.x,tap.y-previousTap.y)<32) {
      previousTap = null;
      cover.classList.toggle('immersive');
    } else previousTap = {...tap,at:now};
  });
  cover.addEventListener('pointercancel',()=>{ tapStart=null; previousTap=null; });
  cover.setAttribute('data-home-gestures','');
  document.addEventListener('pointermove',moveSwipe,{passive:false});
  document.addEventListener('pointerup',event=>endSwipe(event,true));
  document.addEventListener('pointercancel',event=>endSwipe(event,false));
  cover.addEventListener('lostpointercapture',event=>endSwipe(event,false));
  cover.addEventListener('click',()=>{ if (!swipe) clearEdge(); });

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
    if (!canSwipe()) {
      clearEdge();
      if (swipe) {
        const id=swipe.id;
        swipe=null;
        if (cover.hasPointerCapture(id)) cover.releasePointerCapture(id);
        animateArt(0);
      }
    }
  }).observe(cover, { attributes: true, attributeFilter: ['class'] });

  const writeButton = cover.querySelector('.nav-to-write');
  writeButton?.setAttribute('aria-label','下一页，写信');
  if (writeButton) writeButton.title = '下一页 · 写信';
  const manager = element('dialog');
  manager.className = 'home-widget-dialog';
  manager.setAttribute('aria-label','主页小组件');
  cover.parentNode.append(manager);
  manager.addEventListener('close', () => { if (!manager.open) manager.querySelectorAll('.widget-script-sample iframe').forEach(frame=>frame.remove()); if (!document.querySelector('#wyr-design[open]')) star.focus({preventScroll:true}); });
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
    const originalKind = Object.keys(types).find(key=>interactiveId(key)===kind) || kind;
    if (types[originalKind]) lastDesigned = originalKind;
    await window.openHomeWidgetStudio(studioContext(originalKind));
  }
  function tileVisual() {
    const visual = element('span');
    visual.className = 'widget-tile-visual';
    visual.setAttribute('aria-hidden', 'true');
    visual.style.backgroundImage = getComputedStyle(cover.querySelector('.bg-display-cover')).backgroundImage;
    visual.style.fontFamily = getComputedStyle(art).fontFamily;
    return visual;
  }
  function builtinVisual(kind, type) {
    const visual = tileVisual();
    const live = kind === 'lyrics' ? art.querySelector('.cover-idle-lines[aria-label="打开正在播放"]:not([hidden])') || art.querySelector(type.selector) : art.querySelector(type.selector);
    if (live) {
      const sample = live.cloneNode(true);
      sample.removeAttribute('style');
      sample.removeAttribute('data-widget-off');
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
    return visual;
  }
  function tile(kind, type, current) {
    const card = button('', () => open(kind));
    card.className = 'widget-tile';
    card.dataset.kind = kind;
    const visual = builtinVisual(kind, type);
    const caption = element('span');
    caption.className = 'widget-tile-caption';
    const label = element('span', type.name);
    label.append(element('small', builtinVisible(kind)?current?.name||'内置样式':'未使用'));
    const arrow = element('span');
    arrow.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">${icons.arrow}</svg>`;
    caption.append(label, arrow);
    card.append(visual, caption);
    return card;
  }
  function detailOverview(body, kind, visual, show, visible, enableLabel, toggle) {
    const overview = element('section');
    overview.className = 'widget-detail-overview';
    const sample = button('', show);
    sample.className = 'widget-detail-preview';
    sample.dataset.kind = kind;
    sample.setAttribute('aria-label', '主页预览');
    sample.append(visual);
    const toggleRow = element('div');
    toggleRow.className = 'widget-detail-toggle';
    const status = element('span', pageTarget(visible ? '主页显示中' : '未在主页显示'));
    status.dataset.visible = String(visible);
    const change = button(pageTarget(visible ? '从主页移下' : enableLabel), () => {
      try {
        toggle(!visible);
        open(kind, true);
      } catch (error) { output.textContent = error.message; }
    }, visible ? 'remove' : undefined);
    change.className = 'widget-detail-toggle-button';
    toggleRow.append(status, change);
    overview.append(sample, toggleRow);
    body.append(overview);
  }
  function confirmPageRemoval() {
    const index = pageIndex;
    if (!index || !layout() || libraryBusy) return;
    const box = element('dialog');
    box.className = 'home-widget-confirm';
    box.setAttribute('aria-label','确认删除主页');
    const title = element('p','删除第 '+(index+1)+' 页？');
    const note = element('small','仅移除本页布局，保留小组件、App 和数据。');
    const footer = element('footer');
    const cancel = button('取消',()=>box.close());
    const submit = button('删除',()=>{
      if (!box.open || index!==pageIndex || libraryBusy) return;
      let next;
      try {
        const latest = JSON.parse(localStorage.getItem(storage));
        if (!latest || latest.pageIndex!==index || JSON.stringify(latest.extraPages)!==JSON.stringify(state.extraPages)) {
          note.textContent='布局已变化，请刷新后再试。';
          return;
        }
        const pages = latest.extraPages.map((p,i)=>({...p,appPageId:p.appPageId ?? i+1}));
        next = {...latest,pageIndex:index-1,nextAppPageId:latest.nextAppPageId ?? pages.length+1,
          extraPages:pages.filter((_,i)=>i!==index-1)};
        localStorage.setItem(storage,JSON.stringify(next));
      } catch { note.textContent='保存失败，页面已保留。'; return; }
      state=next;
      pageIndex=next.pageIndex;
      box.close();
      manager.close();
      renderHome();
    });
    footer.append(cancel,submit);
    box.append(title,note,footer);
    box.addEventListener('close',()=>box.remove(),{once:true});
    manager.append(box);
    box.showModal();
  }
  function open(kind, focusToggle = false) {
    const custom = kind && customItem(kind);
    const title = custom ? custom.name : kind ? types[kind].name : pageIndex ? '第 '+(pageIndex+1)+' 页小组件' : '主页小组件';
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
    if (kind) {
      body.className = 'widget-detail';
      if (custom) showCustomLibrary(body, custom);
      else showBuiltinLibrary(body, kind);
      if (focusToggle) body.querySelector('.widget-detail-toggle-button')?.focus({preventScroll:true});
      return;
    }
    body.className = 'widget-grid';
    const arrangement = element('div');
    arrangement.className = 'widget-arrangement';
    const arrange=button('摆放组件',()=>showPreview(undefined,undefined,null,undefined,true),'move');
    arrange.append(element('span','摆放'));
    const library = element('div');
    library.className = 'widget-library-actions';
    library.append(importControl(),action('多选组件',openSelection,'select'));
    arrangement.append(arrange);
    if (pageIndex) {
      const remove = action('删除当前主页',confirmPageRemoval,'trash');
      remove.style.marginRight='auto';
      remove.style.width='44px';
      arrangement.append(remove);
    }
    arrangement.append(library);
    body.append(arrangement);
    for (const [key, type] of Object.entries(types)) {
      const current = state.drafts.find(draft=>draft.id===state.active[key] && draft.kind===key);
      body.append(tile(key, type, current));
    }
    for (const item of state.custom) body.append(customTile(item));
  }
  function showBuiltinLibrary(body, kind) {
    const active = state.drafts.find(item => item.kind === kind && item.id === state.active[kind]);
    const visible = builtinVisible(kind);
    detailOverview(body, kind, builtinVisual(kind, types[kind]), () => showPreview(kind, active?.values || {}, active || null),
      visible, '在主页使用', value => setBuiltinVisible(kind, value));
    const library = element('section');
    library.className = 'widget-library';
    const libraryTitle = element('h3','组件仓库');
    libraryTitle.className = 'widget-library-head';
    library.append(libraryTitle);
    body.append(library);
    const activeText = '当前样式';
    library.append(row('内置样式', active ? '' : activeText, () => showPreview(kind, {}, null)));
    for (const draft of state.drafts.filter(item=>item.kind===kind)) {
      const line = element('div');
      line.className = 'widget-library-line';
      line.append(row(draft.name,state.active[kind]===draft.id ? activeText : '',()=>showPreview(kind,draft.values,draft)),
        action('删除 '+draft.name,()=>confirmRemoval([draft.id],()=>open(kind)),'trash'));
      library.append(line);
    }
  }
  function openCodeEditor(item) {
    const header=page(manager,'编辑代码',()=>open(item.id));
    header.lastChild.replaceWith(action('设计助手',()=>launchStudio(item.id),'design'));
    const body=element('main');
    body.className='widget-code-editor';
    const current=item?.spec||{};
    const fields={};
    function field(key,label,value,type='text') {
      const input=element(type==='source'?'textarea':'input');
      input.setAttribute('aria-label',label);
      input.value=value;
      if(type==='source') { input.spellcheck=false;input.autocapitalize='off'; }
      else input.type=type;
      fields[key]=input;
      const wrap=element('label');
      wrap.append(element('span',label),input);
      return wrap;
    }
    const meta=element('div');
    meta.className='widget-code-meta';
    meta.append(field('name','名称',item?.name||''),field('width','宽度',current.width||170,'number'),
      field('height','高度',current.height||104,'number'));
    fields.name.maxLength=40;
    for(const [key,min] of [['width',64],['height',44]]) { fields[key].min=min;fields[key].max=600; }
    const tabs=element('nav'), panes=element('div');
    tabs.setAttribute('aria-label','代码类型');
    for(const [key,label] of [['html','HTML'],['css','CSS'],['js','JS'],['config','配置']]) {
      const pane=field(key,label,key==='config'?JSON.stringify(current.config||{},null,2):(current[key]||''),'source');
      const tab=button(label,()=>select(key));
      tab.dataset.codeTab=key;
      pane.dataset.codePane=key;
      tabs.append(tab);
      panes.append(pane);
    }
    function select(key) {
      for(const tab of tabs.children) tab.setAttribute('aria-pressed',String(tab.dataset.codeTab===key));
      for(const pane of panes.children) pane.hidden=pane.dataset.codePane!==key;
    }
    select('html');
    const file=element('input');
    file.type='file';file.accept='.html,.htm,text/html';file.hidden=true;
    file.onchange=async()=>{
      try {
        const selected=file.files[0];
        if(!selected) return;
        if(selected.size>1800000) throw Error('HTML 文件太大');
        const html=await selected.text();
        if(html.length>600000) throw Error('组件源码超过 60 万字符');
        fields.html.value=html;
        if(!fields.name.value) fields.name.value=selected.name.replace(/\.html?$/i,'').slice(0,40);
        select('html');
      } catch (error) { output.textContent=error.message; }
      finally { file.value=''; }
    };
    const tools=element('footer');
    tools.append(button('导入 HTML',()=>file.click()),action('保存并预览',()=>{
      for(const key of ['width','height']) if(!fields[key].value||!fields[key].checkValidity()) throw Error('请填写有效的组件宽度和高度');
      let config;
      try { config=JSON.parse(fields.config.value||'{}'); } catch { throw Error('配置的 JSON 格式不正确'); }
      const spec=codeSpec({name:fields.name.value,width:Number(fields.width.value),height:Number(fields.height.value),
        html:fields.html.value,css:fields.css.value,js:fields.js.value,config});
      showPreview(item.id,spec,null,spec.name);
    }));
    output=element('output');
    output.setAttribute('role','status');
    body.append(meta,tabs,panes,file);
    manager.append(body,tools,output);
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
    const label=element('span',item.name);
    label.className='widget-tile-caption';
    tile.append(customVisual(item), label);
    return tile;
  }
  function customVisual(item) {
    const visual = tileVisual();
    visual.classList.add('custom-tile-visual');
    if (item.spec) {
      const sample=makeCustom(item.id,item.spec);
      visual.append(sample);
      if(item.spec.mode==='code'){
        visual.classList.add('widget-script-sample');
        const fit=new ResizeObserver(([entry])=>{
          const {width,height}=entry.contentRect;
          sample.style.setProperty('--sample-scale',Math.min(1,width/item.spec.width,height/item.spec.height));
        });
        fit.observe(visual);
      }
    }
    else visual.textContent = '草稿';
    return visual;
  }
  function updateCustom(id, patch) {
    const item=customItem(id);
    const next={...item,id,...patch};
    const positions={...layout().positions};
    if (patch.visible) positions[id]=positionFor(id,next.spec)||{x:.5,y:.5};
    if (pageIndex) next.visible=!!item?.visible;
    const custom=item ? state.custom.map(entry=>entry.id===id ? next : entry) : [...state.custom,next];
    let pagePatch={positions};
    if (pageIndex && patch.visible!==undefined) {
      const customIds=layout().customIds.filter(key=>key!==id);
      if (patch.visible) customIds.push(id);
      pagePatch={positions,customIds};
    }
    store(withLayout({...state,custom},pagePatch));
  }
  window.addEventListener('wyr-app-value',({detail})=>{
    for (const frame of document.querySelectorAll('iframe.custom-widget-script')) {
      const runtime=scriptFrames.get(frame), pair=runtime && customItem(runtime.id)?.pair;
      if(runtime?.mode==='home' && pair?.app===detail.id && pair.keys.includes(detail.key))
        frame.contentWindow.postMessage({channel:'wyr-code-widget',type:'paired-change',key:detail.key},'*');
    }
  });
  function pairingPanel(item){
    const panel=element('details'), title=element('summary','配对 App'), body=element('div');panel.append(title,body);
    panel.className='widget-pair';body.className='widget-pair-options';
    title.append(element('small',window.wyrPairableApps?.().find(app=>app.id===item.pair?.app)?.name||'未配对'));
    let version=0;
    async function draw(id){
      const token=++version;body.replaceChildren();
      const apps=window.wyrPairableApps?.()||[];
      for(const app of apps){
        const b=button(app.name,()=>draw(app.id).catch(()=>output.textContent='配对读取失败'));
        b.className='widget-pair-app';b.setAttribute('aria-pressed',String(app.id===id));body.append(b);
      }
      if(!apps.length){body.textContent='App 仓库暂无作品';if(item.pair)body.append(button('解除配对',()=>{updateCustom(item.id,{pair:null});open(item.id)}));return}
      if(!id)return;
      const keys=await window.wyrAppSharedKeys(id);if(token!==version)return;
      const picked=new Set(item.pair?.app===id ? item.pair.keys : []);
      const choices=element('fieldset');choices.append(element('legend',keys.length?'允许读取':'暂无可共享数据'));body.append(choices);
      for(const key of keys){const label=element('label'),input=element('input');input.type='checkbox';input.checked=picked.has(key);input.onchange=()=>input.checked?picked.add(key):picked.delete(key);label.append(input,element('span',key));choices.append(label)}
      body.append(button('保存配对',()=>{updateCustom(item.id,{pair:{app:id,keys:[...picked]}});open(item.id)}));
      if(item.pair)body.append(button('解除配对',()=>{updateCustom(item.id,{pair:null});open(item.id)}));
    }
    panel.ontoggle=()=>{if(panel.open)draw(item.pair?.app).catch(()=>output.textContent='配对读取失败')};return panel;
  }
  function showCustomLibrary(body,item) {
    if (item.spec) {
      detailOverview(body, item.id, customVisual(item), () => showPreview(item.id, item.spec), customVisible(item),
        '添加到主页', visible => updateCustom(item.id, {visible}));
    }
    const controls = element('div');
    controls.className = 'widget-library-actions widget-detail-actions';
    controls.append(action('导出组件',()=>exportWidgets([item]),'download'),
      action('删除组件',()=>confirmRemoval([item.id],()=>open()),'trash'));
    body.append(controls);
    if(item.spec?.mode==='code')body.append(pairingPanel(item));
    if (item.spec?.mode==='code') body.append(row('编辑代码','',()=>openCodeEditor(item)));
    if (item.spec) {
      if (item.spec.blocks?.some(block=>block.type==='photo')) {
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
            try {
              await check.decode();
              if (!customItem(item.id)) { URL.revokeObjectURL(url); return; }
              await photoOperation(item.id,file);
              if (!customItem(item.id)) { URL.revokeObjectURL(url); return; }
            }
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
  function libraryEntries() {
    return [...state.custom,...state.drafts];
  }
  function importControl() {
    const picker = element('input');
    picker.type = 'file';
    picker.accept = '.json,application/json';
    picker.hidden = true;
    const trigger = action('导入组件',()=>picker.click(),'upload');
    picker.addEventListener('change',async()=>{
      const file = picker.files[0];
      picker.value = '';
      if (!file || libraryBusy) return;
      const status = output;
      libraryBusy = true;
      trigger.disabled = true;
      try {
        const count = await importWidgets(file);
        if (manager.open && status===output) {
          open();
          output.textContent = `已导入 ${count} 项`;
        }
      } catch (error) {
        if (status?.isConnected) status.textContent = error.message || '导入未完成';
      } finally {
        libraryBusy = false;
        trigger.disabled = false;
      }
    });
    const control = element('span');
    control.append(trigger,picker);
    return control;
  }
  function openSelection() {
    const header = page(manager,'组件仓库',()=>open());
    const chosen = new Set();
    const rows = new Map();
    const entries = libraryEntries();
    const body = element('main');
    body.className = 'widget-detail widget-selection';
    output = element('output');
    output.setAttribute('role','status');
    const bar = element('div');
    bar.className = 'widget-selection-bar';
    const count = element('span');
    count.setAttribute('aria-live','polite');
    const toggleAll = button('全选',()=>{
      if (chosen.size===entries.length) chosen.clear();
      else for (const item of entries) chosen.add(item.id);
      update();
    });
    const controls = element('div');
    controls.className = 'widget-library-actions';
    const download = action('导出所选组件',()=>exportWidgets(entries.filter(item=>chosen.has(item.id))),'download');
    const remove = action('删除所选组件',()=>confirmRemoval([...chosen],openSelection),'trash');
    controls.append(download,remove);
    header.lastChild.replaceWith(controls);
    function update() {
      for (const [id,control] of rows) control.setAttribute('aria-pressed',String(chosen.has(id)));
      count.textContent = `已选 ${chosen.size} 项`;
      toggleAll.textContent = chosen.size && chosen.size===entries.length ? '取消全选' : '全选';
      download.disabled = remove.disabled = !chosen.size;
    }
    bar.append(count,toggleAll);
    body.append(bar);
    for (const item of entries) {
      const control = row(item.name,item.kind ? types[item.kind]?.name || '' : '',()=>{
        if (chosen.has(item.id)) chosen.delete(item.id);
        else chosen.add(item.id);
        update();
      });
      const mark = element('span');
      mark.className = 'widget-selection-mark';
      mark.setAttribute('aria-hidden','true');
      mark.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7">${icons.check}</svg>`;
      control.prepend(mark);
      rows.set(item.id,control);
      body.append(control);
    }
    if (!entries.length) body.append(element('p','仓库暂无可选组件'));
    toggleAll.disabled = !entries.length;
    update();
    manager.append(body,output);
  }
  let libraryBusy = false;
  const packageFormat = 'wyr-widget-library';
  const imageType = /^image\/(png|jpeg|webp|gif|avif)$/;
  const maxPhotoBytes = 20*1024*1024;
  function photoData(blob) {
    return new Promise((resolve,reject)=>{
      const reader = new FileReader();
      reader.onload = ()=>resolve(String(reader.result).split(',')[1]);
      reader.onerror = ()=>reject(reader.error);
      reader.readAsDataURL(blob);
    });
  }
  async function exportWidgets(items) {
    if (libraryBusy || !items.length) return;
    const status = output;
    libraryBusy = true;
    try {
      const entries = [];
      for (const item of items) {
        if (item.kind) {
          entries.push({type:'style',name:item.name,kind:item.kind,values:sanitize(item.kind,item.values)});
          continue;
        }
        const entry = {type:'widget',name:item.name,spec:item.spec ?? null};
        if (item.spec?.blocks?.some(block=>block.type==='photo')) {
          const blob = await photoOperation(item.id);
          if (blob instanceof Blob) entry.photo = {type:blob.type,data:await photoData(blob)};
        }
        entries.push(entry);
      }
      const file = new Blob([JSON.stringify({format:packageFormat,version:1,entries})],{type:'application/json'});
      const url = URL.createObjectURL(file);
      const link = element('a');
      link.href = url;
      link.download = '当你回信-小组件-'+new Date().toISOString().slice(0,10)+'.json';
      manager.append(link);
      link.click();
      link.remove();
      setTimeout(()=>URL.revokeObjectURL(url),10000);
      if (status?.isConnected) status.textContent = `已导出 ${entries.length} 项`;
    } finally { libraryBusy = false; }
  }
  async function packagePhoto(photo) {
    if (!imageType.test(photo?.type || '') || typeof photo.data!=='string' || !photo.data.length || photo.data.length>Math.ceil(maxPhotoBytes/3)*4) {
      throw Error('组件照片格式无效或超过 20 MB。');
    }
    let decoded;
    try { decoded = atob(photo.data); }
    catch { throw Error('组件照片内容无效。'); }
    const bytes = Uint8Array.from(decoded,char=>char.charCodeAt(0));
    if (bytes.length>maxPhotoBytes) throw Error('组件照片超过 20 MB。');
    const file = new Blob([bytes],{type:photo.type});
    const url = URL.createObjectURL(file);
    try {
      const image = new Image();
      image.src = url;
      await image.decode();
      return file;
    } catch { throw Error('组件照片无法显示。'); }
    finally { URL.revokeObjectURL(url); }
  }
  async function importWidgets(file) {
    let backup;
    try { backup = JSON.parse(await file.text()); }
    catch { throw Error('无法读取组件文件，请选择从组件仓库导出的 JSON。'); }
    if (backup?.format!==packageFormat || backup.version!==1 || !Array.isArray(backup.entries) || !backup.entries.length) {
      throw Error('请选择从组件仓库导出的 JSON。');
    }
    const custom = [], drafts = [], photos = new Map();
    for (const entry of backup.entries) {
      const name = cleanText(entry?.name,40);
      if (entry?.type==='style' && Object.hasOwn(types,entry.kind)) {
        drafts.push({id:crypto.randomUUID(),kind:entry.kind,name:name||types[entry.kind].name,values:sanitize(entry.kind,entry.values)});
      } else if (entry?.type==='widget') {
        const id = 'custom-'+crypto.randomUUID();
        const spec = entry.spec===null ? null : customSpec(entry.spec);
        if (entry.photo!==undefined) {
          if (!spec?.blocks?.some(block=>block.type==='photo')) throw Error('组件文件的照片与区块不匹配。');
          photos.set(id,await packagePhoto(entry.photo));
        }
        custom.push({id,name:name||spec?.name||'新组件',...(spec && {spec}),visible:false});
      } else throw Error('组件文件中有不支持的项目。');
    }
    await updateLibraryMedia(photos);
    try { store({...state,custom:[...state.custom,...custom],drafts:[...drafts,...state.drafts]}); }
    catch (error) {
      if (!custom.some(item=>customItem(item.id))) await updateLibraryMedia(new Map(),[...photos.keys()]).catch(()=>{});
      throw error;
    }
    return backup.entries.length;
  }
  async function updateLibraryMedia(photos,removed=[]) {
    if (!photos.size && !removed.length) return;
    const db = await openPhotoDB();
    await new Promise((resolve,reject)=>{
      const tx = db.transaction(['photos','codeState'],'readwrite');
      const images = tx.objectStore('photos');
      const data = tx.objectStore('codeState');
      for (const [id,photo] of photos) images.put(photo,id);
      for (const id of removed) {
        images.delete(id);
        data.delete(IDBKeyRange.bound([id],[id,[]]));
      }
      tx.oncomplete = resolve;
      tx.onabort = ()=>reject(tx.error || Error('组件文件无法保存'));
    });
  }
  function confirmRemoval(ids,back) {
    if (libraryBusy || !ids.length) return;
    const keys = new Set(ids);
    const items = libraryEntries().filter(item=>keys.has(item.id));
    if (!items.length) return;
    const confirm = element('dialog');
    confirm.className = 'home-widget-confirm';
    const title = element('p',items.length===1 ? `删除「${items[0].name}」？` : `删除所选 ${items.length} 项？`);
    const footer = element('footer');
    const cancel = button('取消',()=>confirm.close());
    const submit = button('删除',async()=>{
      if (libraryBusy) return;
      libraryBusy = submit.disabled = cancel.disabled = true;
      try {
        const removed = items.filter(item=>!item.kind).map(item=>item.id);
        const keep = id=>!keys.has(id);
        const positions = points=>Object.fromEntries(Object.entries(points||{}).filter(([id])=>keep(id)));
        store({...state,
          custom:state.custom.filter(item=>keep(item.id)),drafts:state.drafts.filter(item=>keep(item.id)),
          active:Object.fromEntries(Object.entries(state.active).filter(([,id])=>keep(id))),
          positions:positions(state.positions),
          extraPages:state.extraPages.map(entry=>({...entry,customIds:(entry.customIds||[]).filter(keep),positions:positions(entry.positions)})),
        });
        for (const id of removed) {
          if (photoUrls.has(id)) URL.revokeObjectURL(photoUrls.get(id));
          photoUrls.delete(id);
        }
        const cleanup = await Promise.allSettled([
          updateLibraryMedia(new Map(),removed),
          window.wyrRemoveOpeningWidgets?.(removed),
        ]);
        confirm.close();
        if (preview.open) preview.close();
        back();
        if (cleanup.some(result=>result.status==='rejected')) output.textContent = '组件已移除，部分本地附件或开屏记录未能清理。';
      } catch (error) { title.textContent = error.message || '删除未完成'; }
      finally { libraryBusy = submit.disabled = cancel.disabled = false; }
    });
    confirm.addEventListener('cancel',event=>{ if (submit.disabled) event.preventDefault(); });
    confirm.addEventListener('close',()=>confirm.remove());
    footer.append(cancel,submit);
    confirm.append(title,footer);
    (preview.open ? preview : manager).append(confirm);
    confirm.showModal();
  }
  function stage(kind, values, arrange=false) {
    const area = element('div');
    area.className = 'widget-preview-stage';
    const back = cover.querySelector('.bg-display-cover');
    const veil = cover.querySelector('.bg-overlay-cover');
    const copyBack = element('div');
    copyBack.className = 'widget-preview-background';
    const copyVeil = element('div');
    copyVeil.className = 'widget-preview-veil';
    const copy=art.cloneNode(false);
    for(const child of art.children) if(!child.matches('.custom-widget-layer')) copy.append(child.cloneNode(true));
    const liveKeys=Array.from(art.querySelectorAll('.cover-clock-keys button'));
    const previewKeys=Array.from(copy.querySelectorAll('.cover-clock-keys button'));
    for(const key of previewKeys) { key.tabIndex=-1;key.dataset.widgetPreviewKey=''; }
    for (const el of copy.querySelectorAll('.cover-idle-lines')) {
      el.removeAttribute('role');
      el.removeAttribute('tabindex');
    }
    copy.classList.remove('widget-dragging');
    copy.querySelectorAll('.widget-grabbed').forEach(node=>node.classList.remove('widget-grabbed'));
    if(kind) {
      copy.dataset.previewSingle=kind;
      for(const [key,type] of Object.entries(types)) {
        copy.querySelectorAll(type.selector).forEach(node=>{
          if(key!==kind) node.dataset.previewHidden='';
          else node.removeAttribute('data-widget-off');
        });
      }
      if(kind==='lyrics') {
        delete copy.dataset.hasTrack;
        copy.querySelector(types.lyrics.selector)?.removeAttribute('hidden');
      }
    }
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
    const positions={...layout().positions}, shifts={...layout().shifts};
    const changed=new Set();
    let fullscreen=false;
    const apply=arrange ? button('应用位置',()=>{
      try {
        const nextPositions={...layout().positions}, nextShifts={...layout().shifts};
        for (const key of changed) {
          if (types[key]) {
            if (shifts[key].x || shifts[key].y) nextShifts[key]=shifts[key];
            else delete nextShifts[key];
          } else nextPositions[key]=positions[key];
        }
        store(withLayout(state,{positions:nextPositions,shifts:nextShifts}));
        changed.clear();
        apply.hidden=true;
        if (manager.open && manager.querySelector('.widget-grid')) open();
      } catch (error) {
        status.textContent=error.message||'位置保存失败';
        status.hidden=false;
      }
    },'check') : null;
    if(apply) {
      apply.className='widget-preview-apply';
      apply.hidden=true;
      area.append(apply);
    }
    const updateApply = () => {
      if(apply) apply.hidden=fullscreen||!changed.size;
    };
    let holding, suppressUntil=0, scale=1, errorText='', lastTap=0, lastTouch=-Infinity;
    area.widgetError = message => { errorText=message.slice(0,180);status.textContent=errorText;status.hidden=false; };
    function stopHold(cancel) {
      if (!holding) return;
      const current=holding;
      holding=null;
      clearTimeout(current.timer);
      if (Number.isInteger(current.id) && area.hasPointerCapture(current.id)) area.releasePointerCapture(current.id);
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
      if(arrange) changed.add(current.key);
      updateApply();
    }
    area.editLayout = full => {
      stopHold(true);
      fullscreen=full;
      updateApply();
    };
    area.dataset.arranging='';
    function pointerdown(event, codeNode) {
      if (holding || !event.isPrimary || event.button!==0 || event.target?.closest('.widget-preview-apply')) return;
      const groups=kind?[kind]:[...Object.keys(types),...Array.from(copy.querySelectorAll(movable),node=>node.dataset.widgetKey)].reverse();
      for(const key of groups) {
        const node=layoutNodes(copy,key).find(candidate=>{
          if(codeNode) return candidate===codeNode;
          const box=types[key]?builtInBox(candidate):candidate.getBoundingClientRect();
          return event.clientX>=box.left && event.clientX<=box.right && event.clientY>=box.top && event.clientY<=box.bottom;
        });
        if(!node) continue;
        const bounds=copy.getBoundingClientRect();
        const box=types[key]?builtInBox(node):node.getBoundingClientRect();
        const start=types[key]?(shifts[key]||{x:0,y:0}):{
          x:((box.left+box.right)/2-bounds.left)/bounds.width,
          y:((box.top+box.bottom)/2-bounds.top)/bounds.height,
        };
        const held={id:event.pointerId,key,node,box,bounds,start,x:event.clientX,y:event.clientY,screenX:event.screenX,screenY:event.screenY};
        holding=held;
        held.timer=setTimeout(()=>{
          if(holding!==held) return;
          held.active=true;
          lastTap=0;
          node.classList.add('widget-grabbed');
          if(Number.isInteger(held.id)) {
            try { area.setPointerCapture(held.id); } catch {}
          }
        },420);
        break;
      }
    }
    function pointermove(event) {
      const current=holding;
      if(!current || current.id!==event.pointerId) return;
      event=stableFramePoint(event,current);
      const {node,key,box,bounds,start}=current;
      const dx=event.clientX-current.x, dy=event.clientY-current.y;
      if(!current.active) {
        if(Math.hypot(dx,dy)>9) { lastTap=0;stopHold(true); }
        return;
      }
      if (types[key]) {
        const x=bounded(dx,bounds.left-box.left,bounds.right-box.right,0);
        const y=bounded(dy,bounds.top-box.top,bounds.bottom-box.bottom,0);
        current.next={x:start.x+x/bounds.width,y:start.y+y/bounds.height};
        applyShift(copy,key,current.next);
      } else {
        const point={x:start.x+dx/bounds.width,y:start.y+dy/bounds.height};
        const moved=widgetBounds(node,point,bounds);
        current.next={x:moved.x,y:moved.y};
        putAt(node,current.next,bounds);
      }
    }
    function pointerup(event) {
      const dragged=holding?.id===event.pointerId && holding.active;
      if(holding?.id===event.pointerId) stopHold(false);
      if(dragged || event.pointerType==='mouse' || !event.isPrimary || event.interactive || event.target?.closest('.widget-preview-apply')) {
        lastTap=0;
        return;
      }
      const now=performance.now();
      lastTouch=now;
      if(lastTap && now-lastTap<330) {
        lastTap=0;
        const dialog=area.closest('dialog');
        const stopClick=click=>{
          if(click.detail && click.isTrusted) { click.preventDefault();click.stopImmediatePropagation(); }
        };
        dialog?.addEventListener('click',stopClick,true);
        setTimeout(()=>dialog?.removeEventListener('click',stopClick,true),330);
        area.toggleWidgetFullscreen?.();
      }
      else lastTap=now;
    }
    area.addEventListener('pointerdown',event=>pointerdown(event));
    area.addEventListener('pointerleave',event=>{if(holding?.id===event.pointerId && !holding.active && !event.relatedTarget?.closest?.('iframe.custom-widget-script')) stopHold(true);});
    area.addEventListener('pointermove',pointermove);
    area.addEventListener('pointerup',pointerup);
    for(const type of ['pointercancel','lostpointercapture']) {
      area.addEventListener(type,event=>{if(holding?.id===event.pointerId) stopHold(true);});
    }
    const toggleFullscreen=()=>{
      if(performance.now()>=suppressUntil && performance.now()-lastTouch>400) area.toggleWidgetFullscreen?.();
    };
    area.addEventListener('dblclick',event=>{if(!event.target.closest('.widget-preview-apply')) toggleFullscreen();});
    area.addEventListener('contextmenu',event=>{if(!event.target.closest('input, textarea')) event.preventDefault();});
    area.widgetGesture=(frame,data)=>{
      if(data.type==='escape') { if(area.closest('.widget-full,.reading')) area.toggleWidgetFullscreen?.();return; }
      if(data.type==='double') { toggleFullscreen();return; }
      const event=framePointer(frame,data);
      if(!event) return;
      if(data.eventType==='pointerdown') pointerdown(event,frame.closest(movable));
      if(data.eventType==='pointermove') pointermove(event);
      if(data.eventType==='pointerup') pointerup(event);
      if(data.eventType==='pointercancel' && holding?.id===event.pointerId) stopHold(true);
    };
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
      const face=art.querySelector(types.clock.selector);
      if(kind!=='clock' || !values?.color) copy.querySelector(types.clock.selector).style.color=getComputedStyle(face).color;
      for(const [index,key] of previewKeys.entries()) {
        const liveKey=liveKeys[index];
        if(!liveKey) continue;
        const style=getComputedStyle(liveKey);
        for(const prop of ['width','height','border','borderRadius','background','backdropFilter','boxShadow','color','font','lineHeight','display','alignItems','justifyContent','textAlign','boxSizing','margin','padding']) {
          key.style[prop]=style[prop];
        }
        if(kind==='keys' && values) {
          if(values.radius!==undefined) key.style.borderRadius=values.radius+'%';
          if(values.stroke) key.style.borderColor=values.stroke;
          if(values.fill) key.style.background=`color-mix(in srgb, ${values.fill} ${(values.opacity ?? .42)*100}%, transparent)`;
          if(values.color) key.style.color=values.color;
          if(values.size!==undefined) key.style.fontSize=values.size+'px';
          if(values.weight!==undefined) key.style.fontWeight=values.weight;
        }
      }
      copy.querySelectorAll('iframe.custom-widget-script').forEach(themeFrame);
      frame.style.width=live.width+'px';
      frame.style.height=live.height+'px';
      frame.style.transform=`translate(-50%,-50%) scale(${scale})`;
      placeAll(copy,scale,kind,positions,shifts);
      const sample=[...copy.querySelectorAll(movable)].find(node=>node.dataset.widgetKey===kind);
      if(sample && !positions[kind] && !sample.hasAttribute('data-no-room')) {
        const samplePosition=sample.getBoundingClientRect();
        const bounds=copy.getBoundingClientRect();
        positions[kind]={x:(samplePosition.left+samplePosition.width/2-bounds.left)/bounds.width,
          y:(samplePosition.top+samplePosition.height/2-bounds.top)/bounds.height};
      }
      status.textContent=errorText;
      status.hidden=!status.textContent;
    }
    requestAnimationFrame(align);
    area.alignWidgets = align;
    return area;
  }
  let previewResize;
  preview.addEventListener('close',()=>{
    if(preview.open) return;
    previewResize?.disconnect();
    preview.replaceChildren();
  });
  function showPreview(kind, values, draft, suggestedName, arrange=false) {
    previewResize?.disconnect();
    const header = page(preview,pageTarget('主页预览'),()=>preview.close());
    preview.classList.remove('widget-full');
    const area = stage(kind,values,arrange);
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
    area.toggleWidgetFullscreen=expand;
    preview.oncancel=event=>{
      if(preview.classList.contains('widget-full')) { event.preventDefault();expand(); }
    };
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
            const patch={name:title,spec:{...values,name:title},visible};
            updateCustom(kind,patch);
            if (manager.open) open(kind);
            note.textContent=visible?'已应用':'已保存';
            if (visible) { add.textContent='使用中'; add.disabled=true; }
            save.disabled=true;
            name.readOnly=true;
          } catch (error) { note.textContent=error.message; }
        }
        const save=button('仅保存',()=>commit(false));
        const add=button(pageTarget(customVisible(item)?'更新主页':'添加到主页'),()=>commit(true));
        tools.classList.add('custom-widget-save');
        tools.append(name);
        if (!customVisible(item)) tools.append(save);
        tools.append(add);
      } else if (!customVisible(item)) {
        tools.append(button(pageTarget('添加到主页'),()=>{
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
      const current=builtinVisible(kind)&&(state.active[kind]||null)===(draft?.id||null);
      const apply=button(current?'使用中':pageTarget('应用到主页'),()=>{
        try {
          const active={...state.active};
          if (draft) active[kind]=draft.id; else delete active[kind];
          store(withBuiltin({...state,active},kind,true));
          if (manager.open) open(kind);
          apply.textContent='使用中';apply.disabled=true;
        } catch(e){note.textContent=e.message;}
      });
      apply.disabled=current;
      tools.append(apply);
      if (draft) {
        const exportStyle = button('导出样式',()=>exportWidgets([draft]).catch(error=>{note.textContent=error.message}),'download');
        tools.append(exportStyle,button('删除样式',()=>confirmRemoval([draft.id],()=>open(kind)),'trash'));
      }
    }
    preview.append(area,tools,note);
    previewResize.observe(area);
    if (!preview.open) preview.showModal();
    if (arrange) expand();
  }
  const customContract = `## 区块组件
适合日历、日期、短句、进度和本地照片。优先选少数能表达用途的区块，再逐项设置字号、对齐、间距和留白。不要用静态文字假装实时数据。有点击编辑、输入和其他脚本需求时，在同一对话中直接交付下方的脚本格式。

## 输出格式
使用区块格式时，给一段简短说明和一个完整代码块。区块 JSON 只填写本节列出的字段。
优先用 html 代码块，内部只写 <template id="home-widget">{完整 JSON}</template>。如果使用 json 代码块，只放完整 JSON 对象。务必用双引号，不加注释、尾逗号和 Markdown。
顶层字段：name 名称（不超过 40 字），layout 为 column（竖排）或 row（横排），align 为 start、center 或 end，width 像素 80–440，padding 0–32，gap 0–24，radius 0–48，opacity 0–1，background 与 color 为 #RRGGBB，blocks 为 1–8 个区块。省略无须改变的可选字段。每个区块可设 color、size（9–48）、weight（300–800）。
区块类型及字段：text 必填 text；clock 的 format 可选 12h；date 的 format 可选 weekday 或 year；countdown 必填 target（YYYY-MM-DD，或 ISO 日期时间）；calendar 显示本月；progress 用 value（0–100）及可选 text；divider 是分隔线；photo 只用 height（32–220），由用户在组件页选择本地照片。日期、时钟和倒数由主页实时计算，不能写成固定日期文案。新组件的位置由用户长按拖动，须留出原有主页区域，不要输出位置字段。
示例：<template id="home-widget">{"name":"新年倒数","width":172,"opacity":0.6,"blocks":[{"type":"text","text":"距离新年"},{"type":"countdown","target":"2027-01-01","size":28,"weight":600}]}</template>。示例日期和名称只用来说明格式，生成时根据用户要求填写。`;
  const codeExample = {
    mode:'code', name:'轻点计数', width:170, height:112,
    html:`<section id="card"><button type="button" id="counter" aria-label="增加计数"><output id="total" aria-live="polite">0</output><canvas aria-hidden="true"></canvas></button><button type="button" id="settings" aria-label="设置">⚙</button><form hidden><label>每次增加 <input id="step" type="number" min="1" max="10" required></label><button type="button" id="save">保存</button><button type="button" id="cancel">取消</button></form></section>`,
    css:`body{margin:0}#card{position:relative;min-height:100dvh;background:transparent;border-radius:16px}button,input{font:inherit;color:inherit}button{border:0;background:none;min-height:44px}#counter{width:100%;min-height:100dvh;display:grid;place-content:center;gap:6px}output{font-size:22px;font-variant-numeric:tabular-nums}canvas{width:80px;height:5px}#settings{position:absolute;right:0;top:0;width:44px}form{position:absolute;inset:0;background:#fff;color:#252629;border-radius:inherit;padding:10px}form[hidden]{display:none}input{width:44px}`,
    js:`(async () => {
  const q = selector => document.querySelector(selector);
  const form = q('form');
  const canvas = q('canvas');
  const brush = canvas.getContext('2d');
  const key = 'counter-v1';
  const saved = await Widget.store.get(key);
  let count = Number.isFinite(saved?.count) ? saved.count : 0;
  let step = Math.min(10, Math.max(1, Number(saved?.step ?? Widget.config.step) || 1));
  function paint() {
    q('#total').textContent = String(count);
    const dpr = devicePixelRatio || 1;
    canvas.width = Math.round(80 * dpr);
    canvas.height = Math.round(5 * dpr);
    brush.fillStyle = '#8995a74d';
    brush.fillRect(0, 0, canvas.width, canvas.height);
    brush.fillStyle = '#7694ae';
    brush.fillRect(0, 0, canvas.width * ((count % 10) / 10), canvas.height);
  }
  function save() { return Widget.store.set(key, {count, step}); }
  q('#counter').onclick = async () => { count += step; paint(); await save(); };
  q('#settings').onclick = () => { q('#step').value = step; form.hidden = false; q('#step').focus(); };
  q('#cancel').onclick = () => { form.hidden = true; };
  q('#save').onclick = async () => {
    step = Math.min(10, Math.max(1, Number(q('#step').value) || 1));
    await save();
    form.hidden = true;
    q('#settings').focus();
  };
  paint();
})();`,
    config:{step:1},
  };
  const codeContract = `
## 代码组件输出格式
只返回一个完整的 json 代码块。顶层是 JSON 对象，mode 固定为 "code"，name 最多 40 字，width 64–600、height 44–600，单位为像素。html、css、js 分别是字符串，config 是 JSON 对象。字符串内的引号和换行按标准 JSON 转义。html 填界面，css 写样式，js 写逻辑。别在 css 里加 style 标签，别在 js 里加 script 标签。不要输出主页坐标，也不要用占位符代替源码。

## 组件如何运行
- 脚本在组件自己的页面中运行，可使用原生 DOM、SVG、Canvas、事件、计时器和内联素材。js 字段在 HTML 准备好后执行。用原生按钮和输入框，点击或输入应立即更新组件。
- 背景默认透明。html、body 和组件最外层保持透明，除非用户指定底色。不要默认加入白色底、半透明白底或背景色渐变。文字可用继承的颜色和字体。根节点用盒模型、网格或弹性布局适应给定尺寸。组件内部的 CSS 可以使用 var(--widget-color) 和 var(--widget-font)。Canvas 按显示尺寸与设备像素比绘制。动画按需使用 requestAnimationFrame，空闲时避免高频重绘。
- HTML、CSS、JS 和素材需要自包含，外链脚本、图片、字体和 fetch 请求不可用。组件无法访问宿主页、密钥或其他组件的数据，也不要用 localStorage 直接保存。导入的单个 HTML 可以自带内联样式和脚本。

## 常见实现
- 待办、习惯打卡：使用稳定的条目 ID。添加、完成、取消和删除都更新同一份数据，再渲染列表。给空状态留一行提示。
- 倒计时、秒表：保存结束时间戳或暂停时剩余毫秒。恢复时用当前时间重新计算，不依赖定时器连续运行。时钟与日历使用本地日期，跨天重新绘制。
- 进度和 Canvas 小游戏：用状态对象保存分数、关卡或完成度。按实际绘制尺寸换算触点坐标，按需启动帧循环，在暂停和结束时取消。不要逐帧写存储。
- 设置面板：保存按钮用 JavaScript 处理，避免依赖原生表单提交。配置对象给出初始值，用户的实际偏好单独存储。打开时填当前值，保存后立即应用，取消时丢弃临时值。空间不足可在组件内部切换主视图和设置视图。
- 天气、音乐：可做用户手填、导入本地数据或明确标记的样例卡片。本运行环境没有天气网络查询或宿主播放器控制接口。可控的播放须使用组件自己的内嵌音频，并由用户点击开始。

## 本机保存
- 配对 App 的组件可用 await Widget.paired.get(用户授权的存储键) 读取值，监听 wyr-paired-change 后重新读取。点击时可调用 Widget.paired.open()。请处理未配对、预览或尚无记录时的 null。
- Widget.config 读取用户可编辑的默认配置。启动时先 await Widget.store.get('键')，返回 null 时使用默认值。运行状态变化后 await Widget.store.set('键', 值)，重置时 await Widget.store.remove('键')。值使用可 JSON 序列化的数据，按需读写到本机 IndexedDB。预览的写入只留在此次预览，上主页后保存的数据才会跨刷新。
- 用稳定的键为同一份数据保存状态。待办可以保存包含 id、text、done 的数组，恢复后先渲染再响应点击。计时组件可以保存目标时间戳，重新打开时计算剩余时间。优先在操作完成时及时保存，避免把每一帧动画写入存储。

## 可运行示例
下面的组件含点击累加、Canvas 进度条和可保存的步长设置，放到主页后刷新会恢复次数和步长。按用户需求替换内容、尺寸和样式，不要照搬示例。交付的 JSON 应完整可预览。
${JSON.stringify(codeExample,null,2)}`;
  function studioContext(kind) {
    const type=types[kind];
    const item=type?null:customItem(kind);
    const mode=type?'builtin':item.code?'code':'blocks';
    const description=type && Object.entries(type.fields).map(([key,rule])=>key+': '+(rule==='hex'?'"#RRGGBB"':rule.join('–'))).join('，');
    const task=type
      ? `当前从内置组件「${type.name}」进入。只调整原有样式时，用一个 HTML 代码块写 <template id="home-widget-style">{完整 JSON}</template>，字段为 ${description}。原生时钟、歌词和键盘的功能由主页负责。用户需要点击编辑和其他脚本时，直接在本对话交付可运行的独立组件，保留当前稿的布局、文案和样式。`
      : `当前在制作小组件「${item.name}」。保留已有稿中用户未要求更改的界面与数据。`;
    function resolve(html) {
      const values=fromHTML(kind,html);
      const usesComponent=values.mode==='code' || Array.isArray(values.blocks);
      return {key:type && usesComponent ? interactiveId(kind) : kind, values};
    }
    return {
      id:'home-widget:'+kind,
      name:type?.name||item.name,
      custom:!type,
      choices:type ? Object.entries(types).map(([key, item]) => ({key,name:item.name})) : [],
      selected:kind,
      select(key) { lastDesigned = key; return studioContext(key); },
      promptName:({builtin:'内置组件提示词',code:'代码组件提示词',blocks:'小组件提示词'})[mode],
      prompt:()=>readPrompt(mode),
      defaultPrompt,
      writePrompt(text) { localStorage.setItem(promptStorage+':'+mode,text); },
      instruction:[task,'本工作区支持静态区块和脚本互动。点击编辑等互动直接交付脚本格式，无需切换入口。只交付一种格式。',customContract,codeContract].join('\n\n'),
      initialHTML:item?.spec?JSON.stringify(item.spec,null,2):'',
      previewHTML(html){resolve(html);},
      previewAction(html){return types[resolve(html).key]?'存入组件仓库':'添加到主页';},
      show(html){const {key,values}=resolve(html);showPreview(key,values,null,types[key]?types[key].name+'新样式':values.name);},
      draw(html){const {key,values}=resolve(html);return stage(key,values);},
    };
  }
  window.wyrOpeningWidgets = Object.freeze({
    list() {
      const builtins = Object.entries(types).map(([id,type])=>({id,name:type.name}));
      const custom = state.custom.filter(item=>item.spec).map(item=>({id:item.id,name:item.spec.name}));
      return [...builtins,...custom];
    },
    mount(layer, ids, previewOnly) {
      const theme = widgetTheme(art);
      layer.style.fontFamily = theme.font;
      layer.style.color = theme.color;
      for (const id of ids) {
        let widget;
        if (Object.hasOwn(types,id)) {
          const source = [...art.querySelectorAll(types[id].selector)].find(node=>!node.hidden)
            || art.querySelector(types[id].selector);
          if (!source) continue;
          widget = source.cloneNode(true);
          for (const attr of ['style','data-widget-off','hidden','role','tabindex']) widget.removeAttribute(attr);
          if (id==='keys') {
            [...widget.querySelectorAll('button')].forEach((key,index)=>{
              key.tabIndex = -1;
              key.setAttribute('aria-disabled','true');
              const original = source.querySelectorAll('button')[index];
              const style = getComputedStyle(original);
              for (const property of ['background','color','border','borderRadius','boxShadow','backdropFilter']) key.style[property] = style[property];
            });
          }
        } else {
          const item = customItem(id);
          if (!item?.spec) continue;
          widget = makeCustom(id,item.spec,previewOnly?'preview':'opening');
        }
        const slot = element('div');
        slot.className = 'opening-widget-slot';
        slot.dataset.openingWidget = id;
        slot.setAttribute('aria-label',types[id]?.name || widget.getAttribute('aria-label'));
        slot.append(widget);
        layer.append(slot);
      }
      paint(layer);
      refreshWidgetTime(layer);
    },
  });
  renderHome();
  new ResizeObserver(()=>placeAll(art)).observe(art);
  new MutationObserver(()=>{
    if(!cover.classList.contains('active')) finishDrag(false);
    renderCustom(art);
    placeAll(art);
    art.querySelectorAll('iframe.custom-widget-script').forEach(themeFrame);
  }).observe(cover,{attributes:true,attributeFilter:['class']});
  const refresh = () => {
    if(document.hidden) return;
    for(const stage of document.querySelectorAll('dialog[open] .widget-preview-stage')) refreshWidgetTime(stage);
    if(cover.classList.contains('active') && state.custom.some(customVisible)) {
      refreshWidgetTime(art);
      art.querySelectorAll('iframe.custom-widget-script').forEach(themeFrame);
    }
  };
  setInterval(refresh,15000);
  document.addEventListener('visibilitychange',refresh);
})();
