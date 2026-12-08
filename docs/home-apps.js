(() => {
  'use strict';
  const cover = document.querySelector('.page-bg');
  const art = cover?.querySelector('.cover-clock-art');
  const menu = cover?.querySelector('#home-star-panel');
  if (!art || !menu) return;

  const icons = {
    apps:'<rect x="3.5" y="3.5" width="6" height="6" rx="1.4"/><rect x="14.5" y="3.5" width="6" height="6" rx="1.4"/><rect x="3.5" y="14.5" width="6" height="6" rx="1.4"/><rect x="14.5" y="14.5" width="6" height="6" rx="1.4"/>',
    book:'<path d="M12 6C9 4 6 4 3 5v13c3-1 6-1 9 1 3-2 6-2 9-1V5c-3-1-6-1-9 1Zm0 0v13"/>',
    note:'<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M8 8h8m-8 4h8m-8 4h5"/>',
    heart:'<path d="M12 20S3.5 14.7 3.5 9.4c0-4.5 5.3-6 8.5-2.3 3.2-3.7 8.5-2.2 8.5 2.3C20.5 14.7 12 20 12 20Z"/>',
    back:'<path d="m15 18-6-6 6-6"/>', next:'<path d="m9 6 6 6-6 6"/>', plus:'<path d="M12 5v14M5 12h14"/>',
    import:'<path d="M12 3v12m-4-4 4 4 4-4M4 16v4h16v-4"/>',
    export:'<path d="M12 15V3m-4 4 4-4 4 4M4 16v4h16v-4"/>',
    design:'<path d="M12 3v6m-3-3h6M6 13v6m-3-3h6m5 2 5-5 2 2-5 5h-2v-2Z"/>',
    play:'<path d="m9 5 11 7-11 7V5Z"/>', check:'<path d="m5 12 4 4L19 6"/>',
    close:'<path d="m6 6 12 12m0-12L6 18"/>',
  };
  const iconNames = {apps:'方格',book:'书本',note:'便签',heart:'爱心'};
  const create = (tag, text='') => Object.assign(document.createElement(tag), {textContent:text});
  const svg = key => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[key]}</svg>`;
  function button(label, fn, icon) {
    const control = create('button',icon?'':label);
    control.type = 'button';
    if (icon) {
      control.innerHTML = svg(icon);
      control.setAttribute('aria-label',label);
      control.title = label;
    }
    control.addEventListener('click',fn);
    return control;
  }
  const appFormat = 'wyr-app-v1';
  const maxSource = 750000;
  const maxData = 1000000;
  const promptKey = 'wyr-app-prompt-v1';
  const example = {
    name:'阅读记录',
    html:`<main><h1>阅读记录</h1><form><input aria-label="书名" placeholder="书名" maxlength="100" required><button>添加</button></form><ul></ul><output role="status"></output></main>`,
    css:`main{max-width:440px;margin:auto;padding:48px 22px}h1{font-size:21px;margin:0 0 22px}form{display:flex;gap:10px}input,button{border:0;border-radius:10px;padding:12px;background:var(--app-wash);color:inherit}input{min-width:0;flex:1}ul{padding:0;list-style:none}li{padding:12px 0;border-bottom:1px solid var(--app-rule)}output{display:block}`,
    js:`const form=document.querySelector('form'), input=form.querySelector('input'), list=document.querySelector('ul'), status=document.querySelector('output');
let books=[];
function render(){list.replaceChildren(...books.map(title=>{const row=document.createElement('li');row.textContent=title;return row}));}
async function start(){books=await WYR.store.get('books',[]);render();}
const ready=start().catch(error=>{status.textContent=error.message;throw error});
form.addEventListener('submit',async event=>{event.preventDefault();const title=input.value.trim();if(!title)return;const add=form.querySelector('button');add.disabled=true;try{await ready;const next=[title,...books];await WYR.store.set('books',next);books=next;render();input.value='';status.textContent='';}catch(error){status.textContent=error.message;}finally{add.disabled=false;}});`,
  };
  const defaultPrompt = `你是「当你回信」的 App 助手。把用户的想法做成可实际使用的全屏小应用。用户想要讨论或询问时正常对话。用户要求制作或修改时，先简短说明做了什么，再输出一份完整、可独立运行的 App。你可以做多个页面、表单、离线工具、图表、游戏、编辑器或互动作品。根据用户真正需要的流程设计界面和交互。每个操作都要有实际行为。照顾手机触控、键盘输入、空状态、读写失败及窄屏滚动。保留现稿中未要求修改的行为，以及已有数据。`;
  const instruction = `输出契约：用一个闭合的 json 代码块交付一个 JSON 对象，字段是 name、html、css、js，值都是字符串。html 是 body 内的片段，css 是完整样式，js 是完整脚本。直接在 JS 里用 DOM、Canvas、事件和定时器，无需外部库或在线资源。App 运行在独立页面中。需要多个视图时在 App 内切换，不要跳转外站。图像可使用内联 SVG、data 或 blob。用 CSS 变量 --app-ink、--app-paper、--app-wash、--app-rule 和继承字体兼容日夜主题。宿主已经提供关闭入口和手机安全区。
保存数据时使用 await WYR.store.get(key, fallback)、await WYR.store.set(key, value)、await WYR.store.remove(key)。值必须是 JSON 可表示的数据。先读数据再渲染，写入成功后再更新界面。修改旧应用时复用原有存储键与数据结构，如有必要，兼容读取旧值。预览里的保存只作用于当次预览。不要使用 localStorage、IndexedDB、fetch 或宿主登录凭据。需要设置页时可在 App 内制作表单并用同样的接口保存。
可运行示例：
${JSON.stringify(example,null,2)}`;

  function parse(source) {
    if (typeof source !== 'string' || source.length > maxSource) throw Error('App 源码过大');
    let spec;
    try { spec = JSON.parse(source); }
    catch { throw Error('App 源码格式有误，请使用完整 JSON 稿'); }
    if (!spec || typeof spec.html !== 'string' || !spec.html.trim() ||
        typeof spec.css !== 'string' || typeof spec.js !== 'string') throw Error('App 需要完整的 HTML、CSS 和 JS 字段');
    return {name:typeof spec.name==='string' ? spec.name.trim().slice(0,50) : '',html:spec.html,css:spec.css,js:spec.js};
  }
  let dbPromise;
  function database() {
    return dbPromise ||= new Promise((resolve,reject) => {
      const req = indexedDB.open('wyr-home-apps',1);
      req.onupgradeneeded = () => {
        req.result.createObjectStore('apps',{keyPath:'id'});
        req.result.createObjectStore('data');
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    }).catch(error => { dbPromise=null; throw error; });
  }
  async function transact(table, mode, operation) {
    const db = await database();
    return new Promise((resolve,reject) => {
      const tx = db.transaction(table,mode);
      const req = operation(tx.objectStore(table));
      tx.oncomplete = () => resolve(req?.result);
      tx.onabort = () => reject(tx.error || Error('本地存储操作失败'));
    });
  }
  let apps = [];
  const readApps = async () => { apps = await transact('apps','readonly',store=>store.getAll()); };
  async function saveApp(item) {
    await transact('apps','readwrite',store=>store.put(item));
    const index = apps.findIndex(app=>app.id===item.id);
    if (index<0) apps.push(item);
    else apps[index] = item;
    renderShortcuts();
  }
  function newApp(name='新 App', source='', icon='apps') {
    return {id:crypto.randomUUID(),name,source,icon,enabled:false,page:0,x:.16,y:.95,time:Date.now()};
  }
  menu.append(Object.assign(button('App',action(openLibrary),'apps'),{className:'bar-icon'}));
  const manager = create('dialog');
  manager.className = 'home-widget-dialog home-app-library';
  const runner = create('dialog');
  runner.className = 'home-widget-dialog home-app-runner';
  const shortcuts = create('div');
  shortcuts.className = 'home-app-shortcuts';
  art.append(shortcuts);
  cover.parentNode.append(manager,runner);
  const status = create('output');
  status.setAttribute('role','status');
  function action(fn) {
    return async (...args) => {
      try { await fn(...args); }
      catch (error) { status.textContent = error.message || '操作未完成'; }
    };
  }
  function page(title, back, tools=[]) {
    const header = create('header');
    const toolbar = create('div');
    toolbar.className = 'app-tools';
    toolbar.append(...tools);
    header.append(button('返回',action(back),'back'),create('h2',title),toolbar);
    const body = create('main');
    status.textContent = '';
    manager.setAttribute('aria-label',title);
    manager.replaceChildren(header,body,status);
    if (!manager.open) manager.showModal();
    return body;
  }
  const picker = create('input');
  picker.type = 'file';
  picker.accept = '.json,application/json';
  picker.hidden = true;
  picker.setAttribute('aria-label','导入 App 文件');
  cover.parentNode.append(picker);
  picker.addEventListener('change',action(async () => {
    const file = picker.files[0];
    picker.value = '';
    if (!file) return;
    if (file.size>maxSource*6) throw Error('App 文件过大');
    const payload = JSON.parse(await file.text());
    if (payload?.format!==appFormat) throw Error('请选择从 App 仓库导出的 JSON 文件');
    const source = JSON.stringify(payload.app);
    const spec = parse(source);
    const icon = Object.hasOwn(iconNames,payload.icon) ? payload.icon : 'apps';
    const name = typeof payload.name==='string' && payload.name.trim().slice(0,50);
    const item = newApp(name||spec.name||'新 App',source,icon);
    await saveApp(item);
    detail(item);
  }));
  async function createDraft() {
    const item = newApp();
    await saveApp(item);
    await studio(item);
  }
  async function openLibrary() {
    const body = page('App 仓库',()=>manager.close(),[
      button('导入 App',()=>picker.click(),'import'),
      button('新建 App',action(createDraft),'plus'),
    ]);
    await readApps();
    if (!manager.open || !body.isConnected) return;
    for (const item of [...apps].sort((a,b)=>b.time-a.time)) {
      const row = button(item.name,()=>detail(item));
      row.className = 'app-library-row';
      const mark = create('span');
      mark.className = 'app-mark';
      mark.innerHTML = svg(item.icon);
      const meta = create('span');
      const arrow = create('span');
      arrow.innerHTML = svg('next');
      meta.className = 'app-row-meta';
      if (item.enabled || !item.source) meta.append(create('small',item.enabled?'主页使用中':'待制作'));
      meta.append(arrow);
      row.replaceChildren(mark,create('span',item.name),meta);
      body.append(row);
    }
    if (!apps.length) {
      const empty = create('div');
      empty.className = 'app-empty';
      empty.append(button('制作第一个 App',action(createDraft)),
        button('试用阅读记录',()=>run(newApp('阅读记录',JSON.stringify(example),'book'),true)));
      body.append(empty);
    }
  }
  function download(item) {
    const content = {format:appFormat,name:item.name,icon:item.icon,app:parse(item.source)};
    const href = URL.createObjectURL(new Blob([JSON.stringify(content,null,2)],{type:'application/json'}));
    const link = create('a');
    link.href = href;
    link.download = item.name.replace(/[\\/:*?"<>|]/g,'_')+'.json';
    link.click();
    setTimeout(()=>URL.revokeObjectURL(href),1500);
  }
  function detail(item) {
    const latest = () => apps.find(app=>app.id===item.id) || item;
    const assistant = button('设计助手',action(()=>studio(latest())),'design');
    assistant.className = 'widget-assistant';
    assistant.append(create('span','设计助手'));
    const body = page(item.name,openLibrary,[assistant]);
    const overview = create('section');
    overview.className = 'widget-detail-overview';
    const launch = button('打开 App',()=>run(latest()));
    launch.className = 'widget-detail-preview app-launch';
    launch.disabled = !item.source;
    launch.setAttribute('aria-label','打开 App');
    const emblem = create('span');
    emblem.className = 'app-emblem';
    emblem.innerHTML = svg(item.icon);
    const play = create('span');
    play.className = 'app-launch-play';
    play.innerHTML = svg('play');
    launch.replaceChildren(emblem,play);
    play.hidden = !item.source;
    overview.append(launch);
    body.classList.add('app-detail');
    const field = create('input');
    field.value = item.name;
    field.maxLength = 50;
    field.setAttribute('aria-label','App 名称');
    const title = create('div');
    title.className = 'app-name';
    title.append(create('span','名称'),field,button('保存名称',action(async()=>{
      const name=field.value.trim();
      if (!name) throw Error('请输入 App 名称');
      const next={...latest(),name};
      await saveApp(next);
      detail(next);
    }),'check'));
    const options = create('div');
    options.className = 'app-options';
    options.setAttribute('role','group');
    options.setAttribute('aria-label','App 图标');
    for (const [key,label] of Object.entries(iconNames)) {
      const opt = button(label,action(async()=>{
        const next={...latest(),icon:key};
        await saveApp(next);
        detail(next);
      }),key);
      opt.setAttribute('aria-pressed',String(item.icon===key));
      options.append(opt);
    }
    const placement = create('div');
    placement.className = 'widget-detail-toggle';
    const description = create('span',item.enabled ? '主页显示中' : '未在主页显示');
    description.dataset.visible = String(item.enabled);
    const toggle = button(item.enabled?'从主页移下':'放到当前主页',action(async()=>{
      const item = latest();
      const pageIndex = currentPage();
      const count = apps.filter(app=>app.id!==item.id && app.enabled && app.page===pageIndex).length;
      const placement = item.page===pageIndex && item.placed ? {} : {x:.16+(count%4)*.225,y:Math.max(.5,.95-Math.floor(count/4)*.095),placed:true};
      const next = item.enabled ? {...item,enabled:false} : {...item,...placement,enabled:true,page:pageIndex};
      await saveApp(next);
      detail(next);
      manager.querySelector('.widget-detail-toggle-button')?.focus({preventScroll:true});
    }),item.enabled?'close':undefined);
    toggle.className = 'widget-detail-toggle-button';
    placement.append(description,toggle);
    overview.append(placement);
    const actions = create('div');
    actions.className = 'widget-library-actions widget-detail-actions';
    const exportButton = button('导出 App',action(()=>download(latest())),'export');
    toggle.disabled = exportButton.disabled = !item.source;
    actions.append(exportButton);
    body.append(overview,title,options,actions);
  }
  async function studio(item) {
    const context = {
      id:'home-app:'+item.id,kind:'app',name:item.name,custom:true,
      promptName:'App 助手提示词',defaultPrompt,instruction,
      prompt:()=>localStorage.getItem(promptKey) ?? defaultPrompt,
      writePrompt:text=>localStorage.setItem(promptKey,text),
      initialHTML:item.source,
      previewHTML:parse,
      onClose() { if (manager.open) detail(apps.find(app=>app.id===item.id)||item); },
      draw(source) { return runtimeFrame(item,parse(source),true); },
      async show(source) {
        const spec = parse(source);
        const current = apps.find(app=>app.id===item.id) || item;
        const name = current.name==='新 App' ? spec.name || current.name : current.name;
        const next = {...current,name,source,time:Date.now()};
        await saveApp(next);
        if (manager.open) detail(next);
      },
    };
    await window.openHomeWidgetStudio(context);
  }

  const currentPage = () => Math.max(0,Number(cover.dataset.homePage)||0);
  function renderShortcuts() {
    shortcuts.replaceChildren();
    for (const app of apps) {
      if (!app.enabled || app.page!==currentPage()) continue;
      const key = button(app.name,()=>run(app),app.icon);
      key.className = 'home-app-key';
      key.append(create('span',app.name));
      const position = (x,y) => {
        key.style.left = x*100+'%';
        key.style.top = y*100+'%';
      };
      position(app.x,app.y);
      let gesture=null, suppressClick=false;
      key.addEventListener('click',event=>{
        if (suppressClick) { event.stopImmediatePropagation(); suppressClick=false; }
      },true);
      key.addEventListener('contextmenu',event=>event.preventDefault());
      key.addEventListener('pointerdown',event=>{
        if (!event.isPrimary || event.button!==0) return;
        suppressClick=false;
        gesture = {id:event.pointerId,x:event.clientX,y:event.clientY,ready:false};
        gesture.timer=setTimeout(()=>{
          if (!gesture) return;
          gesture.ready=true;
          key.setPointerCapture(gesture.id);
          key.classList.add('moving');
        },420);
      });
      key.addEventListener('pointermove',event=>{
        if (gesture?.id!==event.pointerId) return;
        const dx=event.clientX-gesture.x,dy=event.clientY-gesture.y;
        if (!gesture.ready) {
          if (Math.hypot(dx,dy)>9) { clearTimeout(gesture.timer);gesture=null;suppressClick=true; }
          return;
        }
        const {width,height}=shortcuts.getBoundingClientRect();
        if (!width||!height) return;
        const marginX=Math.min(.45,30/width),marginY=Math.min(.45,29/height);
        gesture.next=[Math.max(marginX,Math.min(1-marginX,app.x+dx/width)),Math.max(marginY,Math.min(1-marginY,app.y+dy/height))];
        position(...gesture.next);
      });
      const end = async event => {
        if (gesture?.id!==event.pointerId) return;
        const {timer,ready,next}=gesture;
        gesture=null;
        clearTimeout(timer);
        key.classList.remove('moving');
        if (!ready) return;
        suppressClick=true;
        if (event.type!=='pointerup' || !next) { position(app.x,app.y);return; }
        try { await saveApp({...app,x:next[0],y:next[1]}); }
        catch { position(app.x,app.y); }
      };
      for (const event of ['pointerup','pointercancel','lostpointercapture','pointerleave']) key.addEventListener(event,end);
      shortcuts.append(key);
    }
  }
  new MutationObserver(renderShortcuts).observe(cover,{attributes:true,attributeFilter:['data-home-page']});
  manager.addEventListener('close',()=>cover.querySelector('.home-star-menu>button')?.focus({preventScroll:true}));
  readApps().then(renderShortcuts).catch(()=>{});

  const literal = value => JSON.stringify(value).replace(/</g,'\\u003c');
  const theme = () => ({night:document.documentElement.classList.contains('wyr-night'),font:getComputedStyle(art).fontFamily});
  const runtimes = new WeakMap();
  const liveFrames = () => document.querySelectorAll('iframe.home-app-frame');
  function sendTheme(frame) {
    const runtime = runtimes.get(frame);
    if (!runtime?.ready) return;
    const asset = window.wyrGetWidgetFont?.();
    const font = asset?.bytes instanceof ArrayBuffer && asset.family && runtime.font!==asset ? {family:asset.family,buffer:asset.bytes} : null;
    runtime.font = asset;
    frame.contentWindow.postMessage({appBridge:'theme',theme:theme(),font},'*');
  }
  function bootstrap(spec) {
    const waiting = new Map();
    let serial = 0;
    function request(type,key,value) {
      return new Promise((resolve,reject)=>{
        const id=++serial;
        const timer=setTimeout(()=>{waiting.delete(id);reject(Error('本地存储没有响应'));},8000);
        waiting.set(id,{resolve,reject,timer});
        parent.postMessage({appBridge:type,key,value,id},'*');
      });
    }
    const store = Object.freeze({
      async get(key,fallback=null) { const value=await request('get',key);return value===undefined?fallback:value; },
      set(key,value) { return request('set',key,value); },
      remove(key) { return request('remove',key); },
    });
    Object.defineProperty(window,'WYR',{value:Object.freeze({store})});
    addEventListener('message',event=>{
      if (event.source!==parent) return;
      const data=event.data;
      if (data?.appBridge==='theme') {
        document.documentElement.dataset.night=String(data.theme.night);
        document.documentElement.style.setProperty('--app-font',data.theme.font);
        if (data.font) new FontFace(data.font.family,data.font.buffer).load().then(font=>document.fonts.add(font)).catch(()=>{});
      }
      const result=data?.appBridge==='reply' && waiting.get(data.id);
      if (!result) return;
      clearTimeout(result.timer);
      waiting.delete(data.id);
      if (data.error) result.reject(Error(data.error));
      else result.resolve(data.value);
    });
    const report = text => parent.postMessage({appBridge:'error',text:String(text).slice(0,300)},'*');
    addEventListener('error',event=>{if(event.message) report(event.message);});
    addEventListener('unhandledrejection',event=>report(event.reason?.message || event.reason));
    addEventListener('keydown',event=>{if(event.key==='Escape') parent.postMessage({appBridge:'escape'},'*');});
    addEventListener('click',event=>{const link=event.target.closest('a[href]');if(link&&!link.getAttribute('href').startsWith('#')&&!link.hasAttribute('download')) event.preventDefault();},true);
    const style=document.createElement('style');
    style.textContent=spec.css;
    document.head.append(style);
    document.body.innerHTML=spec.html;
    const script=document.createElement('script');
    script.text=spec.js;
    document.body.append(script);
    parent.postMessage({appBridge:'ready'},'*');
  }
  const baseStyle = `:root{--app-paper:#fff;--app-ink:#26282e;--app-wash:#f4f6f9;--app-rule:#eceff3;--app-font:system-ui,sans-serif;color-scheme:light}:root[data-night=true]{--app-paper:#202320;--app-ink:#eef0ee;--app-wash:#303530;--app-rule:#414741;color-scheme:dark}*,*::before,*::after{box-sizing:border-box;-webkit-tap-highlight-color:transparent}html,body{min-height:100%;margin:0;background:var(--app-paper);color:var(--app-ink);font:13px/1.6 var(--app-font);scrollbar-width:none}button,input,textarea,select{font:inherit}`;
  function runtimeFrame(item,spec,preview) {
    const frame = create('iframe');
    frame.className = 'home-app-frame';
    frame.title = spec.name || item.name;
    frame.setAttribute('sandbox','allow-scripts allow-downloads allow-forms');
    frame.setAttribute('allow',"camera 'none'; microphone 'none'; geolocation 'none'");
    frame.referrerPolicy='no-referrer';
    const csp="default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; img-src data: blob:; font-src data: blob:; media-src data: blob:; worker-src blob:; base-uri 'none'; form-action 'none'";
    frame.srcdoc=`<!doctype html><html lang="zh-CN" data-night="${theme().night}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta http-equiv="Content-Security-Policy" content="${csp}"><style>${baseStyle}</style></head><body><script>(${bootstrap.toString()})(${literal(spec)});<\/script></body></html>`;
    runtimes.set(frame,{id:item.id,preview,data:Object.create(null),queue:Promise.resolve()});
    return frame;
  }
  function changeData(data,{appBridge:op,key,value}) {
    if (op==='get') return Object.hasOwn(data,key) ? data[key] : undefined;
    if (op==='remove') { delete data[key]; return; }
    const json=JSON.stringify(value);
    if (json===undefined) throw Error('保存值必须是有效 JSON');
    data[key]=JSON.parse(json);
    if (JSON.stringify(data).length>maxData) throw Error('这个 App 的本地数据超过 1 MB');
  }
  async function appData(runtime,request) {
    if (typeof request.key!=='string'||!request.key||request.key.length>100) throw Error('存储键长度应为 1–100 个字符');
    if (runtime.preview) {
      const data=Object.assign(Object.create(null),runtime.data);
      const value=changeData(data,request);
      runtime.data=data;
      return value;
    }
    const db=await database();
    const write=request.appBridge!=='get';
    return new Promise((resolve,reject)=>{
      const tx=db.transaction('data',write?'readwrite':'readonly');
      const store=tx.objectStore('data');
      const get=store.get(runtime.id);
      let value,failure;
      get.onsuccess=()=>{
        try {
          const data=Object.assign(Object.create(null),get.result);
          value=changeData(data,request);
          if (write) store.put(data,runtime.id);
        } catch (error) { failure=error;tx.abort(); }
      };
      tx.oncomplete=()=>resolve(value);
      tx.onabort=()=>reject(failure||tx.error||Error('本地数据保存失败'));
    });
  }
  addEventListener('message',event=>{
    if (event.origin!=='null'||!event.data?.appBridge) return;
    const frame=[...liveFrames()].find(node=>node.contentWindow===event.source);
    const runtime=runtimes.get(frame);
    if (!runtime || !frame.closest('dialog[open]')) return;
    const {appBridge:type,id,text}=event.data;
    if (type==='ready') {
      runtime.ready=true;
      sendTheme(frame);
      frame.dispatchEvent(new Event('app-ready'));
      return;
    }
    if (type==='escape') {
      if (runner.contains(frame)&&runner.open) runner.close();
      return;
    }
    if (type==='error' && typeof text==='string') {
      const alert=frame.parentElement.querySelector(':scope > .app-runtime-error');
      if (alert) { alert.textContent=text.slice(0,300);alert.hidden=false; }
      frame.dispatchEvent(new Event('app-error'));
      return;
    }
    if (!['get','set','remove'].includes(type)||!Number.isSafeInteger(id)) return;
    const reply = (value,error) => event.source.postMessage({appBridge:'reply',id,value,error},'*');
    runtime.queue=runtime.queue.then(async()=>{
      try { reply(await appData(runtime,event.data)); }
      catch (error) { reply(undefined,error.message||'本地存储失败'); }
    }).catch(()=>{});
  });
  function run(item,preview=false) {
    try {
      const spec=parse(item.source);
      const frame=runtimeFrame(item,spec,preview);
      const header=create('header');
      const keep = preview ? button('存入 App 仓库',action(async()=>{
        await saveApp(item);
        runner.close();
        detail(item);
      }),'check') : create('span');
      header.append(button('关闭 App',()=>runner.close(),'back'),create('h2',preview?'试用 · '+item.name:item.name),keep);
      const body=create('div');
      body.className='app-runner-body';
      const alert=create('output');
      alert.className='app-runtime-error';
      alert.hidden=true;
      alert.setAttribute('role','status');
      body.append(alert,frame);
      runner.setAttribute('aria-label',item.name);
      runner.replaceChildren(header,body);
      runner.showModal();
    } catch (error) { status.textContent=error.message; }
  }
  runner.addEventListener('close',()=>{if (!runner.open) runner.replaceChildren();});
  const updateTheme=()=>liveFrames().forEach(sendTheme);
  new MutationObserver(updateTheme).observe(document.documentElement,{attributes:true,attributeFilter:['class']});
  new MutationObserver(updateTheme).observe(cover,{attributes:true,attributeFilter:['style']});
  addEventListener('wyr-system-font-change',updateTheme);
})();
