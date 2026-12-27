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
    select:'<rect x="4" y="4" width="16" height="16" rx="3"/><path d="m8 12 3 3 5-6"/>',
    trash:'<path d="M4 7h16M9 7V4h6v3m3 0-1 13H7L6 7m4 4v5m4-5v5"/>',
    close:'<path d="m6 6 12 12m0-12L6 18"/>',
  };
  const iconNames = {apps:'方格',book:'书本',note:'便签',heart:'爱心'};
  const create = (tag, text='') => Object.assign(document.createElement(tag), {textContent:text});
  const svg = key => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[key]}</svg>`;
  const svgNamespace = 'http://www.w3.org/2000/svg';
  const iconShapes = new Set(['g','path','rect','circle','ellipse','line','polyline','polygon']);
  const iconAttributes = new Set(['d','points','x','y','x1','x2','y1','y2','width','height','rx','ry','cx','cy','r',
    'fill','stroke','stroke-width','stroke-linecap','stroke-linejoin','fill-rule','clip-rule','opacity','fill-opacity','stroke-opacity','transform']);
  function parseIcon(source) {
    if (typeof source!=='string' || !source || source.length>16000) return '';
    const doc = new DOMParser().parseFromString(source.trim(),'image/svg+xml');
    const root = doc.documentElement;
    if (doc.doctype || root.localName!=='svg' || root.namespaceURI!==svgNamespace) return '';
    const view = root.getAttribute('viewBox')?.trim().split(/[\s,]+/).map(Number);
    if (view?.length!==4 || !view.every(Number.isFinite) || view[2]<=0 || view[3]<=0) return '';
    const elements = [...root.querySelectorAll('*')];
    if (!elements.some(el=>el.localName!=='g') || elements.length>100) return '';
    for (const el of [root,...elements]) {
      if (el.namespaceURI!==svgNamespace || (el!==root&&!iconShapes.has(el.localName))) return '';
      for (const attr of [...el.attributes]) {
        if (el===root && ['viewBox','xmlns'].includes(attr.name)) continue;
        if (attr.namespaceURI || !iconAttributes.has(attr.name) || /url\s*\(/i.test(attr.value)) el.removeAttributeNode(attr);
      }
    }
    return new XMLSerializer().serializeToString(root);
  }
  function appIcon(item) {
    if (item.icon==='generated' && item.iconSvg) {
      const img = create('img');
      img.alt = '';
      img.className = 'app-icon-image';
      img.src = 'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(item.iconSvg);
      return img;
    }
    const template = create('template');
    template.innerHTML = svg(Object.hasOwn(iconNames,item.icon) ? item.icon : 'apps');
    return template.content.firstElementChild;
  }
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
  const promptKey = 'wyr-app-prompt-v1';
  const example = {
    name:'阅读记录',
    iconSvg:svg('book').replace('<svg ','<svg xmlns="http://www.w3.org/2000/svg" ').replace('currentColor','#52627c'),
    html:`<main><h1>阅读记录</h1><form><input aria-label="书名" placeholder="书名" maxlength="100" required><button>添加</button></form><ul></ul><output role="status"></output></main>`,
    css:`main{max-width:440px;margin:auto;padding:48px 22px}h1{font-size:21px;margin:0 0 22px}form{display:flex;gap:10px}input,button{border:0;border-radius:10px;padding:12px;background:var(--app-wash);color:inherit}input{min-width:0;flex:1}ul{padding:0;list-style:none}li{padding:12px 0;border-bottom:1px solid var(--app-rule)}output{display:block}`,
    js:`const form=document.querySelector('form'), input=form.querySelector('input'), list=document.querySelector('ul'), status=document.querySelector('output');
let books=[];
function render(){list.replaceChildren(...books.map(title=>{const row=document.createElement('li');row.textContent=title;return row}));}
async function start(){books=await WYR.store.get('books',[]);render();}
const ready=start().catch(error=>{status.textContent=error.message;throw error});
form.addEventListener('submit',async event=>{event.preventDefault();const title=input.value.trim();if(!title)return;const add=form.querySelector('button');add.disabled=true;try{await ready;const next=[title,...books];await WYR.store.set('books',next);books=next;render();input.value='';status.textContent='';}catch(error){status.textContent=error.message;}finally{add.disabled=false;}});`,
  };
  // App 创作规范参考「梦想家」的 SYS_PROMPT，运行约定与示例按本站重写。
  const taskExample = {
    name:'待办清单',
    iconSvg:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="#52627c" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="m3 7 2 2 3-4m-5 11 2 2 3-4m4-7h8m-8 9h8"/></svg>',
    html:
      '<div class="tasks"><header><h1>待办清单</h1><nav aria-label="页面"><button type="button" data-view="list" aria-pressed="true">清单</button><button type="button" data-view="settings" aria-pressed="false">设置</button></nav></header>'+
      '<main><section id="list"><form id="add"><label for="task">新事项</label><div class="entry"><input id="task" maxlength="100" required placeholder="写下要做的事"><button>添加</button></div></form><p id="empty">还没有事项</p><ul id="items"></ul></section>'+
      '<section id="settings" hidden><form id="options"><label for="accent">强调色</label><input id="accent" type="text" value="#52627c" maxlength="7" pattern="#[A-Fa-f0-9]{6}" required><label for="size">字号 <span id="size-value">13 px</span></label><input id="size" type="range" min="13" max="20" value="13"><label class="check"><input id="hide-done" type="checkbox">隐藏已完成</label><button>保存设置</button></form></section></main><output role="status"></output></div>',
    css:[
      '.tasks{--accent:var(--app-ink);--text-size:13px;width:min(100%,540px);min-height:100dvh;margin:auto;display:flex;flex-direction:column;font-size:var(--text-size)}',
      'header{position:sticky;top:0;display:flex;align-items:center;justify-content:space-between;gap:8px;padding:8px 16px;background:var(--app-paper);border-bottom:1px solid var(--app-rule);z-index:1}h1{margin:0;font-size:1.15em}nav,.entry{display:flex;gap:8px}',
      'main{width:100%;padding:22px 16px;flex:1}form{display:grid;gap:10px;max-width:420px}ul{list-style:none;padding:0;margin:14px 0}li{display:flex;justify-content:space-between;align-items:center;gap:8px;border-bottom:1px solid var(--app-rule)}li label{overflow-wrap:anywhere}li label:has(:checked){text-decoration:line-through}',
      'button,input:not([type=checkbox]){min-height:44px;font:inherit;color:inherit}button{border:0;border-radius:8px;background:transparent;padding:0 10px;cursor:pointer}button[aria-pressed=true]{box-shadow:inset 0 -2px var(--accent)}button:active{opacity:.7}button:disabled{opacity:.5}button:focus-visible,input:focus-visible{outline:2px solid currentColor;outline-offset:2px}',
      'input:not([type=checkbox]){width:100%;min-width:0;border:0;border-radius:8px;padding:0 10px;background:var(--app-wash)}input{accent-color:var(--accent)}.check{display:flex;gap:8px;align-items:center;min-height:44px}.entry input{flex:1}.entry button,#options button{background:var(--app-wash)}output{min-height:1.5em;padding:0 16px 8px}',
    ].join('\n'),
    js:[
      'const root=document.querySelector(".tasks"), list=document.querySelector("#items"), empty=document.querySelector("#empty"), status=document.querySelector("output");',
      'const add=document.querySelector("#add"), options=document.querySelector("#options"), title=document.querySelector("#task"), accent=document.querySelector("#accent"), size=document.querySelector("#size"), hideDone=document.querySelector("#hide-done");',
      'const defaults={accent:"#52627c",size:13,hideDone:false}; let data={tasks:[],settings:defaults}; let busy=false;',
      'function view(id){for(const tab of root.querySelectorAll("[data-view]")) tab.setAttribute("aria-pressed",String(tab.dataset.view===id)); for(const panel of root.querySelectorAll("main section")) panel.hidden=panel.id!==id;}',
      'function render(){const {settings}=data;root.style.setProperty("--accent",settings.accent);root.style.setProperty("--text-size",settings.size+"px");const tasks=data.tasks.filter(item=>!settings.hideDone||!item.done);empty.hidden=tasks.length>0;empty.textContent=data.tasks.length?"没有未完成的事项":"还没有事项";list.replaceChildren(...tasks.map(item=>{const row=document.createElement("li"),label=document.createElement("label"),tick=document.createElement("input");label.className="check";tick.type="checkbox";tick.checked=item.done;label.append(tick,document.createTextNode(item.title));tick.onchange=()=>update({tasks:data.tasks.map(task=>task.id===item.id?{...task,done:tick.checked}:task)});row.append(label);return row}));}',
      'function lock(value){busy=value;for(const control of root.querySelectorAll("form button,#items input"))control.disabled=value;}',
      'async function update(patch,after){if(busy)return;lock(true);try{await ready;const next={...data,...patch};await WYR.store.set("todo-app-v1",next);data=next;after?.();status.textContent="已保存";}catch(error){status.textContent=error.message||"保存失败";}finally{render();lock(false);}}',
      'for(const tab of root.querySelectorAll("[data-view]"))tab.onclick=()=>view(tab.dataset.view);',
      'size.oninput=()=>{document.querySelector("#size-value").textContent=size.value+" px";};',
      'lock(true);const ready=WYR.store.get("todo-app-v1",data).then(saved=>{data={tasks:Array.isArray(saved?.tasks)?saved.tasks:[],settings:{...defaults,...saved?.settings}};accent.value=data.settings.accent;size.value=data.settings.size;hideDone.checked=data.settings.hideDone;size.oninput();render();lock(false);});ready.catch(error=>{status.textContent=error.message||"读取失败";});',
      'add.onsubmit=event=>{event.preventDefault();const value=title.value.trim();if(!value||busy)return;update({tasks:[{id:crypto.randomUUID(),title:value,done:false},...data.tasks]},()=>{title.value="";title.focus()});};',
      'options.onsubmit=event=>{event.preventDefault();update({settings:{accent:accent.value,size:Number(size.value),hideDone:hideDone.checked}});};',
    ].join('\n'),
  };
  const defaultPrompt = [
    '你是「当你回信」的 App 助手。把用户的想法做成可日常使用的完整站内 App。用用户的语言沟通。讨论需求时正常回答。要求制作或修改时，简短说清完成的功能，再交付完整代码。常规细节直接决定，只有选择会改变核心流程且用户未说明时才提问。',
    '## 先把功能做完整\n明确用户进入后怎样开始、怎样完成任务、怎样确认结果。按需求做真正可用的多页面、列表、表单、设置、筛选、编辑器、离线工具或游戏。为每个显示出来的按钮接好事件。处理空列表、无结果、非法输入、取消、重复提交、加载和读写失败。删除或覆盖重要内容前给确认或撤销。输入失败时保留用户填的内容，并给出下一步。',
    '## 全屏与导航\nApp 在独立的全屏内容区运行。先适配 320px 窄屏，再用 max-width 和弹性布局适配宽屏。页内使用 100% 宽度，需铺满时使用容器高度或 100dvh。可用 flex、grid、minmax(0,1fr)、clamp 和相对单位。只有内容区域滚动，顶栏或底栏确实需常驻时再固定。避免固定像素宽度、100vw 引起的横向溢出、双重滚动，以及软键盘挡住当前输入或提交按钮。在全屏内容区的非交互位置连续轻点三下可呼出宿主的退出按钮。App 内容铺满运行区，在贴边的可交互元素和底栏上按需用 env(safe-area-inset-*) 留出安全距离。',
    '用一个根节点和语义化区域组织结构。多视图用 hidden 或条件渲染搭配 data-view 管理。切页时同步当前标签状态、标题和焦点。子页返回上一级时保留原有筛选、表单和必要的滚动位置。底部导航只在有多个主要入口时使用，通常放 3–5 项。减少重复标题、解释和装饰。',
    '## 界面和手感\n用户指定风格时按要求执行。默认参考本站小组件助手和清淡的 iOS 界面。用白色系页面、轻微的冷灰分隔和少量强调色。以 8px 间距网格为基准，正文跟随宿主默认的 13px 字体。输入和常用按钮可用 8–10px 圆角，重点卡片约 12–16px，圆形留给确实需要的图标或交互。阴影和模糊只给浮层或确有需要的层级，保持边缘干净。重要文字可读，状态不只靠颜色区别。',
    '操作图标使用同一套线宽的内联 SVG，用 currentColor 跟随主题。图标可以小，点击区至少 44×44px。只显示图标时补 aria-label。保留键盘可见焦点，去掉浏览器蓝色触摸高光。触摸有轻微按压反馈，过渡指定属性并尊重 prefers-reduced-motion。可以隐藏滚动条，滚动要保留。长按、拖动和画布操作响应 Pointer Events，只在对应操作区禁用系统手势，不影响页面滚动和正常点击。',
    '## 日间和夜间\n两种模式都要可用。背景、正文、输入、浮层和细线使用运行器提供的 CSS 变量或由它们派生的语义变量。定制色通过 :root[data-night=true] 调整。若 App 提供自己的强调色设置，保证两种模式都看得清。Canvas 等必须在 JS 中取色的内容，读取计算后的 CSS 变量，监听根节点 data-night 或样式的变化并重绘。',
    '## 设置和本地数据\n用户要调节颜色、文字、尺寸、排序或开关时，用设置图标或设置页收纳。按需用可输入的色号、带数值的滑杆和有标签的开关，设置页跟随日夜主题。初始化时以默认值为底合并已保存设置。颜色、字号等用 CSS 变量更新。表单先验证再保存，确认成功后再更新界面。写入失败时保留旧值和输入。',
    '优先保持旧项目的存储键和字段。增加字段时补默认值。改结构时兼容旧记录并做一次明确的数据迁移。草稿、记录和设置按需求分别持久化。重开 App 应能恢复。避免每帧保存，防止未完成的异步读取覆盖用户刚做的修改。滚动列表、弹层、提示和键盘操作用真实交互自查。',
    '## 继续改稿和交付前自查\n以本轮提供的完整 App 稿为基准，保留用户未点名要改的页面、交互、个性化设置和已有记录。逐项核对首次打开、完成主要操作、空状态与错误、退出重开、窄屏触控和夜间显示，然后按下方运行说明输出全部源码。禁止占位、省略号、伪代码和“同上一版”。',
  ].join('\n\n');
  const instruction = [
    '## 输出约定\n先用一两句用户语言说明完成了什么。需要出稿时附一个有闭合标记的 json 代码块，包含一个合法 JSON 对象。name、html、css、js、iconSvg 五个字段都是字符串。HTML 写 body 片段，CSS 和 JS 分别放入各自字段。字符串内的换行和引号按 JSON 转义。使用独立根节点和事件监听器。运行器先挂载 HTML，再运行 JS。每次出稿都交付五个字段，不拆成单独代码块。App 内图标直接写在 HTML 里。',
    '## 配套 App 图标\n每次制作或修改 App 都在 iconSvg 放一张完整的静态 SVG，作为仓库及主页图标。形状要体现 App 的核心用途，和页面用色呼应，缩到 20px 仍能辨认。用 xmlns="http://www.w3.org/2000/svg"、viewBox="0 0 24 24"、透明底和少量路径，保留四周留白。用明确的颜色值。支持 g、path、rect、circle、ellipse、line、polyline、polygon。不要文字、渐变、外链、动画或脚本。续改时如用途和风格未变，完整带回当前图标。',
    '## 可用能力\n使用原生 HTML、CSS 和 JS。可用 DOM、MutationObserver、ResizeObserver、定时器、requestAnimationFrame、CSS 动画、自定义属性、SVG、Canvas 2D、设备支持时的 WebGL，以及触控、键盘、拖拽与 contenteditable。表单可用文件、范围、日期、时间等原生输入。导入本地文件用 File.text() 或 FileReader 并校验格式。导出用 Blob、URL.createObjectURL 和 a.download，导出后释放 URL。图片和音视频可用 data: 或 blob:。Web Worker 使用本地 Blob。可用能力以浏览器支持为准，给无法使用的控件准备回退。',
    '## 宿主提供的接口\nWYR.store.get(key, fallback) 读取本 App 的一个值，缺少时返回 fallback。WYR.store.set(key, value) 保存一个可 JSON 序列化的值，WYR.store.remove(key) 删除一个键。三个方法都返回 Promise。使用非空字符串作为键。正式版通过 IndexedDB 持久化，实际可用空间由浏览器分配。预览使用本次预览的空白临时存储。预览中的数据不会进入正式版。',
    '运行环境为隔离页面。使用 WYR.store 完成持久化。页面可通过 HTTPS 访问外部网络、加载 HTTPS 图片、字体、样式、脚本和媒体，也可连接 WSS。外部服务仍需允许浏览器跨域访问（CORS）；部分服务会拒绝隔离页面发出的 Origin: null 请求。不要把密钥写进 App 源码或持久化数据。宿主 DOM 与账号不开放，定位、相机和麦克风不开放。站内表单使用 submit 事件和 preventDefault()；HTTPS 表单可提交到外部地址。',
    '使用 --app-paper、--app-ink、--app-wash、--app-rule、--app-font 获取跟随宿主的纸面、正文、浅底、分隔线和字体。JS 读取 document.documentElement.dataset.night === "true" 判断日夜。纸面和字体按需求可通过自己的主题变量扩展。在全屏内容区的非交互位置连续轻点三下可呼出宿主的退出按钮。',
    '## 完整示例 1：阅读记录（表单与持久化）\n'+JSON.stringify(example,null,2),
    '## 完整示例 2：待办清单（多视图、可调外观、设置持久化）\n'+JSON.stringify(taskExample,null,2),
    '示例仅用于说明实现方式。生成时按用户要求设计实际流程和界面，可保留用户指定的文案、布局和功能。',
  ].join('\n\n');

  function parse(source) {
    if (typeof source !== 'string' || source.length > maxSource) throw Error('App 源码过大');
    let spec;
    try { spec = JSON.parse(source); }
    catch { throw Error('App 源码格式有误，请使用完整 JSON 稿'); }
    if (!spec || typeof spec.html !== 'string' || !spec.html.trim() ||
        typeof spec.css !== 'string' || typeof spec.js !== 'string') throw Error('App 需要完整的 HTML、CSS 和 JS 字段');
    return {name:typeof spec.name==='string' ? spec.name.trim().slice(0,50) : '',html:spec.html,css:spec.css,js:spec.js,iconSvg:parseIcon(spec.iconSvg)};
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
  const readApps = async () => {
    apps = await transact('apps','readonly',store=>store.getAll());
    // 已移除的页面不再挂载图标。只更新仓库视图，保留原始记录和运行数据。
    for (const app of apps) {
      if (window.wyrHomePages?.has(app.page)===false) app.enabled=false;
    }
  };
  async function saveApp(item) {
    await transact('apps','readwrite',store=>store.put(item));
    const index = apps.findIndex(app=>app.id===item.id);
    if (index<0) apps.push(item);
    else apps[index] = item;
    renderShortcuts();
  }
  async function deleteApps(ids) {
    const db = await database();
    await new Promise((resolve,reject)=>{
      const tx = db.transaction(['apps','data'],'readwrite');
      const records = tx.objectStore('apps');
      const data = tx.objectStore('data');
      tx.oncomplete = resolve;
      tx.onabort = () => reject(tx.error || Error('删除未完成'));
      for (const id of ids) {
        records.delete(id);
        data.delete(id);
      }
    });
    apps = apps.filter(item=>!ids.has(item.id));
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
    const icon = Object.hasOwn(iconNames,payload.icon) ? payload.icon : spec.iconSvg ? 'generated' : 'apps';
    const name = typeof payload.name==='string' && payload.name.trim().slice(0,50);
    const item = {...newApp(name||spec.name||'新 App',source,icon),iconSvg:spec.iconSvg,desktopLook:desktopLook(payload.desktopLook)};
    await saveApp(item);
    detail(item);
  }));
  async function createDraft() {
    const item = newApp();
    await saveApp(item);
    await studio(item);
  }
  async function openLibrary() {
    const select = button('多选 App',openSelection,'select');
    select.disabled = true;
    const body = page('App 仓库',()=>manager.close(),[
      select,
      button('导入 App',()=>picker.click(),'import'),
      button('新建 App',action(createDraft),'plus'),
    ]);
    await readApps();
    if (!manager.open || !body.isConnected) return;
    select.disabled = !apps.length;
    for (const item of [...apps].sort((a,b)=>b.time-a.time)) body.append(libraryRow(item));
    if (!apps.length) {
      const empty = create('div');
      empty.className = 'app-empty';
      empty.append(button('制作第一个 App',action(createDraft)),
        button('试用阅读记录',()=>run(newApp('阅读记录',JSON.stringify(example),'book'),true)));
      body.append(empty);
    }
  }
  function libraryRow(item,toggle) {
    const row = button(item.name,toggle || (()=>detail(item)));
    row.className = 'app-library-row';
    const mark = create('span');
    mark.className = 'app-mark';
    mark.append(appIcon(item));
    const meta = create('span');
    meta.className = 'app-row-meta';
    if (item.enabled || !item.source) meta.append(create('small',item.enabled?'主页使用中':'待制作'));
    if (!toggle) {
      const arrow = create('span');
      arrow.innerHTML = svg('next');
      meta.append(arrow);
    }
    row.replaceChildren(mark,create('span',item.name),meta);
    return row;
  }
  function openSelection() {
    const entries = [...apps].sort((a,b)=>b.time-a.time);
    if (!entries.length) return openLibrary();
    const selected = new Set();
    const rows = new Map();
    const remove = button('删除所选 App',()=>confirmDeletion(selected,openSelection),'trash');
    const body = page('多选 App',openLibrary,[remove]);
    body.classList.add('widget-selection');
    const bar = create('div');
    bar.className = 'widget-selection-bar';
    const count = create('span');
    count.setAttribute('aria-live','polite');
    const toggleAll = button('全选',()=>{
      if (selected.size===entries.length) selected.clear();
      else for (const item of entries) selected.add(item.id);
      update();
    });
    function update() {
      for (const [id,row] of rows) row.setAttribute('aria-pressed',String(selected.has(id)));
      count.textContent = `已选 ${selected.size} 项`;
      toggleAll.textContent = selected.size===entries.length ? '取消全选' : '全选';
      remove.disabled = !selected.size;
    }
    bar.append(count,toggleAll);
    body.append(bar);
    for (const item of entries) {
      const row = libraryRow(item,()=>{
        if (!selected.delete(item.id)) selected.add(item.id);
        update();
      });
      const mark = create('span');
      mark.className = 'widget-selection-mark';
      mark.innerHTML = svg('check');
      row.prepend(mark);
      rows.set(item.id,row);
      body.append(row);
    }
    update();
  }
  function confirmDeletion(ids,back) {
    const items = apps.filter(item=>ids.has(item.id));
    if (!items.length) return;
    const confirm = create('dialog');
    confirm.className = 'home-widget-confirm app-delete-confirm';
    confirm.setAttribute('aria-label','确认删除 App');
    const title = create('p',items.length===1 ? `删除「${items[0].name}」？` : `删除所选 ${items.length} 个 App？`);
    const note = create('small','同时清除 App 的本机数据。');
    const footer = create('footer');
    const cancel = button('取消',()=>confirm.close());
    cancel.autofocus = true;
    const submit = button('删除',async()=>{
      submit.disabled = cancel.disabled = true;
      try {
        await deleteApps(new Set(items.map(item=>item.id)));
      } catch (error) {
        note.textContent = error.message || '删除未完成';
        submit.disabled = cancel.disabled = false;
        return;
      }
      confirm.close();
      await back();
    });
    confirm.addEventListener('cancel',event=>{if (submit.disabled) event.preventDefault();});
    confirm.addEventListener('close',()=>confirm.remove());
    footer.append(cancel,submit);
    confirm.append(title,note,footer);
    manager.append(confirm);
    confirm.showModal();
  }
  function download(item) {
    const app = parse(item.source);
    const content = {format:appFormat,name:item.name,icon:item.icon,desktopLook:desktopLook(item.desktopLook),app:{...app,iconSvg:item.iconSvg||app.iconSvg}};
    const href = URL.createObjectURL(new Blob([JSON.stringify(content,null,2)],{type:'application/json'}));
    const link = create('a');
    link.href = href;
    link.download = item.name.replace(/[\\/:*?"<>|]/g,'_')+'.json';
    link.click();
    setTimeout(()=>URL.revokeObjectURL(href),1500);
  }
  const sizeLimits = {glassSize:[32,80,54], iconSize:[16,72,29], nameSize:[8,20,10]};
  function desktopLook(value = {}) {
    const look = {glass:value?.glass!==false, name:value?.name!==false};
    for (const [key,[min,max,fallback]] of Object.entries(sizeLimits)) {
      const number = value?.[key];
      look[key] = Number.isFinite(number) ? Math.min(max,Math.max(min,Math.round(number))) : fallback;
    }
    return look;
  }
  function shortcutFace(item) {
    const face=create('div');
    face.className='app-shortcut-face';
    const tile=create('div');
    tile.className='app-shortcut-tile';
    tile.append(appIcon(item));
    const label=create('span',item.name);
    face.append(tile,label);
    function paint(look) {
      face.dataset.glass=String(look.glass);
      face.style.setProperty('--plate-size',look.glassSize+'px');
      face.style.setProperty('--glyph-size',look.iconSize+'px');
      face.style.setProperty('--caption-size',look.nameSize+'px');
      label.hidden=!look.name;
    }
    paint(desktopLook(item.desktopLook));
    return {face,paint};
  }
  function desktopEditor(item, latest) {
    const section=create('details');
    section.className='app-desktop-editor';
    const summary=create('summary','桌面外观');
    summary.insertAdjacentHTML('beforeend',svg('next'));
    const preview=create('div');
    preview.className='app-desktop-preview';
    const paper=create('div'), mask=create('div');
    const {face,paint}=shortcutFace(item);
    preview.append(paper,mask,face);
    section.addEventListener('toggle',()=>{
      if (!section.open) return;
      const background=getComputedStyle(cover.querySelector('.bg-display-cover'));
      for (const prop of ['backgroundImage','backgroundColor','backgroundSize','backgroundPosition','backgroundRepeat','filter']) paper.style[prop]=background[prop];
      const veil=getComputedStyle(cover.querySelector('.bg-overlay-cover'));
      mask.style.background=veil.background;
      mask.style.opacity=veil.opacity;
      preview.style.color=getComputedStyle(art).color;
      preview.style.fontFamily=getComputedStyle(art).fontFamily;
    });
    section.append(summary,preview);
    const look=desktopLook(item.desktopLook);
    const rows={};
    function refresh() {
      paint(look);
      rows.glassSize.hidden=!look.glass;
      rows.nameSize.hidden=!look.name;
    }
    for (const [key,title] of Object.entries({glass:'液态玻璃底',glassSize:'玻璃底大小',iconSize:'SVG 大小',name:'显示名称',nameSize:'名称字号'})) {
      const row=create('label');
      row.className='app-look-row';
      const input=create('input');
      input.setAttribute('aria-label',title);
      row.append(create('span',title),input);
      rows[key]=row;
      if (sizeLimits[key]) {
        input.type='range';
        [input.min,input.max]=sizeLimits[key];
        input.value=look[key];
        const value=create('output',look[key]+' px');
        row.append(value);
        input.oninput=()=>{look[key]=input.valueAsNumber;value.textContent=look[key]+' px';refresh()};
      } else {
        input.type='checkbox';
        input.checked=look[key];
        input.onchange=()=>{look[key]=input.checked;refresh()};
      }
      section.append(row);
    }
    refresh();
    const save=button('保存桌面外观',action(async()=>{
      save.disabled=true;
      try { await saveApp({...latest(),desktopLook:{...look}});section.open=false;summary.focus({preventScroll:true}); }
      finally { save.disabled=false; }
    }),'check');
    save.className='app-look-save';
    section.append(save);
    return section;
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
    emblem.append(appIcon(item));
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
    const choices = item.iconSvg ? {generated:'配套图标',...iconNames} : iconNames;
    for (const [key,label] of Object.entries(choices)) {
      const opt = button(label,action(async()=>{
        const next={...latest(),icon:key};
        await saveApp(next);
        detail(next);
      }),key==='generated' ? 'apps' : key);
      if (key==='generated') opt.replaceChildren(appIcon({...item,icon:key}));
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
    actions.append(exportButton,button('删除 App',()=>confirmDeletion(new Set([item.id]),openLibrary),'trash'));
    body.append(overview,title,options,desktopEditor(item,latest),actions);
  }
  async function studio(item) {
    const context = {
      id:'home-app:'+item.id,kind:'app',name:item.name,custom:true,
      promptName:'App 助手提示词',defaultPrompt,instruction,
      prompt:()=>localStorage.getItem(promptKey) ?? defaultPrompt,
      writePrompt:text=>localStorage.setItem(promptKey,text),
      initialHTML:item.source,
      previewHTML:parse,
      previewIcon(source) {
        const {iconSvg} = parse(source);
        return iconSvg ? appIcon({icon:'generated',iconSvg}) : null;
      },
      onClose() { if (manager.open) detail(apps.find(app=>app.id===item.id)||item); },
      draw(source,previewGestures) { return runtimeFrame(item,parse(source),true,previewGestures); },
      async show(source) {
        const spec = parse(source);
        const current = apps.find(app=>app.id===item.id) || item;
        const name = current.name==='新 App' ? spec.name || current.name : current.name;
        const iconSvg = spec.iconSvg || current.iconSvg || '';
        const icon = spec.iconSvg && (!current.source || current.icon==='generated' || current.icon==='apps'&&!current.iconSvg)
          ? 'generated' : current.icon;
        const next = {...current,name,source,icon,iconSvg,time:Date.now()};
        await saveApp(next);
        if (manager.open) detail(next);
      },
    };
    await window.openHomeWidgetStudio(context);
  }

  const currentPage = () => window.wyrHomePages?.current() ?? Math.max(0,Number(cover.dataset.homePage)||0);
  const shortcutInsets = () => {
    const {width,height} = shortcuts.getBoundingClientRect();
    const style = getComputedStyle(shortcuts);
    const inset = (edge,length,fallback) => length ? Math.min(.48,parseFloat(style[edge])/length) : fallback;
    return {left:inset('paddingLeft',width,.1),right:inset('paddingRight',width,.1),
      top:inset('paddingTop',height,.08),bottom:inset('paddingBottom',height,.12)};
  };
  function renderShortcuts() {
    shortcuts.replaceChildren();
    for (const app of apps) {
      if (!app.enabled || app.page!==currentPage()) continue;
      const key = button(app.name,()=>run(app),'apps');
      key.replaceChildren(shortcutFace(app).face);
      key.className = 'home-app-key';
      const position = (x,y) => {
        key.style.left = x*100+'%';
        key.style.top = y*100+'%';
      };
      const fit = (x,y) => {
        const {left,right,top,bottom}=shortcutInsets();
        return [Math.max(left,Math.min(1-right,x)),Math.max(top,Math.min(1-bottom,y))];
      };
      const home = fit(app.x,app.y);
      position(...home);
      let gesture=null, suppressClick=false;
      key.addEventListener('click',event=>{
        if (suppressClick) { event.stopImmediatePropagation(); suppressClick=false; }
      },true);
      key.addEventListener('contextmenu',event=>event.preventDefault());
      key.addEventListener('pointerdown',event=>{
        if (!event.isPrimary || event.button!==0) return;
        suppressClick=false;
        if (event.pointerType==='touch' && event.clientY>=document.documentElement.clientHeight-24) return;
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
        gesture.next=fit(home[0]+dx/width,home[1]+dy/height);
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
        if (event.type!=='pointerup' || !next) { position(...home);return; }
        try { await saveApp({...app,x:next[0],y:next[1]}); }
        catch { position(...home); }
      };
      for (const event of ['pointerup','pointercancel','lostpointercapture','pointerleave']) key.addEventListener(event,end);
      shortcuts.append(key);
    }
  }
  new MutationObserver(renderShortcuts).observe(cover,{attributes:true,attributeFilter:['data-home-page']});
  new ResizeObserver(renderShortcuts).observe(shortcuts);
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
  function listenForExitGesture() {
    const passive={capture:true,passive:true};
    let start, lastTap, count=0;
    function reset() {
      start=lastTap=null;
      count=0;
    }
    const moved=(event,point)=>Math.hypot(event.clientX-point.x,event.clientY-point.y);
    addEventListener('pointerdown',event=>{
      const interactive=event.composedPath().some(node=>node.isContentEditable || node.matches?.(
        'button,a[href],input,textarea,select,label,summary,[role=button],[role=link],audio[controls],video[controls]'
      ));
      if (!event.isPrimary || event.button!==0 || interactive) { reset();return; }
      start={id:event.pointerId,x:event.clientX,y:event.clientY,time:performance.now()};
    },passive);
    addEventListener('pointermove',event=>{
      if (start?.id===event.pointerId && moved(event,start)>10) reset();
    },passive);
    addEventListener('pointerup',event=>{
      if (start?.id!==event.pointerId) return;
      const time=performance.now();
      if (time-start.time>320 || moved(event,start)>10) { reset();return; }
      start=null;
      count=lastTap && time-lastTap.time<=400 && moved(event,lastTap)<=36 ? count+1 : 1;
      lastTap={x:event.clientX,y:event.clientY,time};
      if (count===3) {
        reset();
        parent.postMessage({appBridge:'reveal-exit'},'*');
      }
    },passive);
    addEventListener('pointercancel',reset,passive);
    addEventListener('blur',reset);
  }
  function listenForFilePicker() {
    const signal = (phase, color) => parent.postMessage({appBridge:'file-picker',phase,color},'*');
    const isFile = target => target instanceof HTMLInputElement && target.type==='file';
    addEventListener('click',event=>{
      if (isFile(event.target)) signal('open');
    },true);
    function returned(event) {
      if (!isFile(event.target)) return;
      requestAnimationFrame(()=>{
        const background = getComputedStyle(document.body).backgroundColor;
        const color = background==='rgba(0, 0, 0, 0)' ? getComputedStyle(document.documentElement).backgroundColor : background;
        signal('return',color);
      });
    }
    addEventListener('change',returned,true);
    addEventListener('cancel',returned,true);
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
  function runtimeFrame(item,spec,preview,previewGestures,standaloneRunner=false) {
    const frame = create('iframe');
    frame.className = 'home-app-frame';
    frame.title = spec.name || item.name;
    frame.setAttribute('sandbox','allow-scripts allow-downloads allow-forms');
    frame.setAttribute('allow',"camera 'none'; microphone 'none'; geolocation 'none'");
    frame.referrerPolicy='no-referrer';
    const csp="default-src 'none'; script-src 'unsafe-inline' https:; style-src 'unsafe-inline' https:; img-src data: blob: https:; font-src data: blob: https:; media-src data: blob: https:; connect-src https: wss:; worker-src blob: https:; base-uri 'none'; form-action https:";
    const gestures=standaloneRunner ? listenForExitGesture : previewGestures;
    const gestureScript=gestures ? `(${gestures.toString()})();` : '';
    const pickerScript=standaloneRunner ? `(${listenForFilePicker.toString()})();` : '';
    const gestureStyle=gestures ? 'html{touch-action:manipulation}' : '';
    frame.srcdoc=`<!doctype html><html lang="zh-CN" data-night="${theme().night}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><meta http-equiv="Content-Security-Policy" content="${csp}"><style>${baseStyle}${gestureStyle}</style></head><body><script>${gestureScript}${pickerScript}(${bootstrap.toString()})(${literal(spec)});<\/script></body></html>`;
    runtimes.set(frame,{id:item.id,preview,data:Object.create(null),queue:Promise.resolve()});
    return frame;
  }
  function changeData(data,{appBridge:op,key,value}) {
    if (op==='get') return Object.hasOwn(data,key) ? data[key] : undefined;
    if (op==='remove') { delete data[key]; return; }
    const json=JSON.stringify(value);
    if (json===undefined) throw Error('保存值必须是有效 JSON');
    data[key]=JSON.parse(json);
  }
  async function appData(runtime,request) {
    if (typeof request.key!=='string'||!request.key) throw Error('存储键不能为空');
    if (runtime.preview) {
      const data=Object.assign(Object.create(null),runtime.data);
      const value=changeData(data,request);
      runtime.data=data;
      return value;
    }
    const db=await database();
    const write=request.appBridge!=='get';
    return new Promise((resolve,reject)=>{
      const tx=db.transaction(write?['apps','data']:'data',write?'readwrite':'readonly');
      const store=tx.objectStore('data');
      let value,failure;
      function readData() {
        const get=store.get(runtime.id);
        get.onsuccess=()=>{
          try {
            const data=Object.assign(Object.create(null),get.result);
            value=changeData(data,request);
            if (write) store.put(data,runtime.id);
          } catch (error) { failure=error;tx.abort(); }
        };
      }
      if (write) {
        const app=tx.objectStore('apps').getKey(runtime.id);
        app.onsuccess=()=>{
          if (app.result!==undefined) readData();
          else { failure=Error('App 已从仓库移除');tx.abort(); }
        };
      } else readData();
      tx.oncomplete=()=>resolve(value);
      tx.onabort=()=>{
        const error=failure||tx.error;
        reject(error?.name==='QuotaExceededError' ? Error('浏览器分配的本地存储空间不足') : error||Error('本地数据保存失败'));
      };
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
    if (type==='file-picker') {
      if (!runner.open || !runner.contains(frame)) return;
      const {phase,color}=event.data;
      if (!['open','return'].includes(phase)) return;
      if (phase==='return') {
        const validColor = typeof color==='string' && color.length<100 && /^(rgb|color)\(/.test(color) && CSS.supports('background-color',color);
        runner.style.backgroundColor=validColor ? color : '';
      }
      window.dispatchEvent(new CustomEvent('wyr-app-file-picker',{detail:{phase,frame}}));
      return;
    }
    if (type==='reveal-exit') {
      if (runner.contains(frame)&&runner.open) runner.querySelector('.app-runner-controls')?.reveal();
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
      try {
        reply(await appData(runtime,event.data));
        if (!runtime.preview && type!=='get') window.dispatchEvent(new CustomEvent('wyr-app-value',{detail:{id:runtime.id,key:event.data.key}}));
      }
      catch (error) { reply(undefined,error.message||'本地存储失败'); }
    }).catch(()=>{});
  });
  function runnerControls(item,preview) {
    const panel=create('div');
    panel.className='app-runner-controls';
    panel.hidden=true;
    const exit=button('关闭 App',()=>runner.close(),'back');
    let press;
    exit.addEventListener('pointerdown',event=>{
      if (event.isPrimary && event.pointerType==='touch') press={id:event.pointerId,x:event.clientX,y:event.clientY};
    });
    exit.addEventListener('pointercancel',()=>{ press=null; });
    exit.addEventListener('pointerup',event=>{
      if (press?.id===event.pointerId && Math.hypot(event.clientX-press.x,event.clientY-press.y)<10) runner.close();
      press=null;
    });
    panel.append(exit);
    if (preview) panel.append(button('存入 App 仓库',action(async()=>{
      await saveApp(item);
      runner.close();
      detail(item);
    }),'check'));

    let timer;
    function hide() {
      clearTimeout(timer);
      panel.hidden=true;
    }
    panel.reveal=()=>{
      clearTimeout(timer);
      panel.hidden=false;
      timer=setTimeout(hide,3000);
    };
    runner.addEventListener('close',hide,{once:true});
    return panel;
  }
  window.wyrPairableApps = () => apps.filter(item=>item.source).map(({id,name})=>({id,name}));
  window.wyrAppSharedKeys = async id => Object.keys(await transact('data','readonly',store=>store.get(id))||{});
  window.wyrReadSharedKey = async (id,key) => {
    if (!apps.some(item=>item.id===id)) return null;
    const data=await transact('data','readonly',store=>store.get(id));
    return data && Object.hasOwn(data,key) ? data[key] : null;
  };
  window.wyrLaunchPairedApp = id => {const item=apps.find(app=>app.id===id);if(item?.source)run(item)};
  function run(item,preview=false) {
    try {
      const spec=parse(item.source);
      const frame=runtimeFrame(item,spec,preview,null,true);
      const body=create('div');
      body.className='app-runner-body';
      const alert=create('output');
      alert.className='app-runtime-error';
      alert.hidden=true;
      alert.setAttribute('role','status');
      body.append(alert,frame);
      runner.setAttribute('aria-label',item.name);
      runner.replaceChildren(body,runnerControls(item,preview));
      runner.showModal();
    } catch (error) { status.textContent=error.message; }
  }
  runner.addEventListener('close',()=>{
    if (runner.open) return;
    runner.replaceChildren();
    runner.style.removeProperty('background-color');
  });
  const updateTheme=()=>liveFrames().forEach(sendTheme);
  new MutationObserver(updateTheme).observe(document.documentElement,{attributes:true,attributeFilter:['class']});
  new MutationObserver(updateTheme).observe(cover,{attributes:true,attributeFilter:['style']});
  addEventListener('wyr-system-font-change',updateTheme);
})();
