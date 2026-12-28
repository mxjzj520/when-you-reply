/* html-to-image 1.11.13
MIT License

Copyright (c) 2017-2025 W.Y.

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
*/
/* UI design workspace; generated documents never share the mailbox origin. */
window.installDesignStudio = function ({mail, handoff, openAppearance, refreshStyle}) {
  const dialog=document.createElement('dialog'); dialog.id='wyr-design';dialog.setAttribute('aria-label','UI 设计');
  dialog.innerHTML=`<style>
  #wyr-design{--paper:#fff;--ink:#353735;--muted:#686d69;--line:#e7eae7;--wash:#f5f7f5;position:fixed;inset:0;margin:0;width:100%;height:100%;height:100dvh;max-width:none;max-height:none;padding:0;border:0;background:var(--paper);color:var(--ink);font:13px/1.55 inherit;font-family:inherit;font-size:13px;box-sizing:border-box;-webkit-tap-highlight-color:transparent}#wyr-design[open]{display:flex;flex-direction:column} .wyr-night #wyr-design{--paper:#202320;--ink:#e7eae6;--muted:#b1b6b0;--line:#3b403a;--wash:#2b302b}#wyr-design *{box-sizing:border-box}#wyr-design [hidden]{display:none!important}#wyr-design :is(button,input,textarea){font:inherit;color:inherit;letter-spacing:0}#wyr-design button{appearance:none;background:none;border:0;cursor:pointer;min-height:40px;padding:0 10px}#wyr-design button:disabled{opacity:.45}#wyr-design :focus-visible{outline:2px solid #849486;outline-offset:-2px}#wyr-design :is(input,textarea){width:100%;background:var(--wash);border:0;border-radius:6px;padding:10px;resize:vertical}#wyr-design textarea{line-height:1.65}#wyr-design header,#wyr-design .rail,#wyr-design .foot{display:flex;align-items:center;gap:5px}#wyr-design header{padding:max(8px,env(safe-area-inset-top)) max(12px,calc((100vw - 810px)/2)) 6px;border-bottom:1px solid var(--line)}#wyr-design header b,#wyr-design header input{flex:1;min-width:0;font-size:14px}#wyr-design header input{background:transparent}#wyr-design nav{display:flex;gap:4px;border-bottom:1px solid var(--line);padding:0 max(12px,calc((100vw - 800px)/2))}#wyr-design nav button{color:var(--muted);white-space:nowrap}#wyr-design nav button[aria-current=true]{color:var(--ink);box-shadow:inset 0 -2px var(--ink)}#wyr-design .body{width:min(100%,800px);align-self:center;flex:1;min-height:0;overflow:auto;padding:16px 18px;overscroll-behavior:contain}#wyr-design .body:has(iframe){width:100%;padding:0}#wyr-design iframe{width:100%;height:100%;display:block;border:0;background:white}#wyr-design iframe.custom-widget-script{background:transparent}#wyr-design .foot{width:min(100%,800px);align-self:center;padding:8px 12px max(8px,env(safe-area-inset-bottom));border-top:1px solid var(--line)}#wyr-design .foot textarea{resize:none;flex:1;min-width:0;max-height:18vh}#wyr-design small:not(.cover-clock-face small),#wyr-design time:not(.cover-clock-face time){font-size:11px;color:var(--muted)}#wyr-design .row{display:flex;gap:12px;align-items:center;width:100%;text-align:left;border-bottom:1px solid var(--line);padding:12px 0}#wyr-design .row span{flex:1;overflow-wrap:anywhere}#wyr-design .row img{width:44px;height:44px;object-fit:cover;border-radius:6px}#wyr-design .turn{padding:12px 0;border-bottom:1px solid var(--line)}#wyr-design .turn p{white-space:pre-wrap;overflow-wrap:anywhere;margin:4px 0}#wyr-design .empty{color:var(--muted);padding:12vh 0;text-align:center}#wyr-design .rail{flex-wrap:wrap}#wyr-design label{display:grid;gap:5px;margin:12px 0}#wyr-design .sheet{color:inherit;background:var(--paper);width:min(440px,94vw);max-height:85dvh;border:0;border-radius:12px;padding:20px;box-shadow:0 10px 50px #0002}#wyr-design .sheet::backdrop{background:#24282445}#wyr-design .sheet h3{margin:0}#wyr-design .sheet footer{display:flex;justify-content:flex-end}#wyr-design output:not(:empty){display:block;text-align:center;padding:5px;color:var(--muted)}#wyr-design .source{height:95%;font:12px/1.65 monospace}#wyr-design .photo{display:block;max-width:100%;max-height:55vh;object-fit:contain}#wyr-design .primary{background:var(--ink);color:var(--paper);border-radius:6px}#wyr-design .pending{min-height:0;padding:0 16px;font-size:11px;color:var(--muted);max-height:70px;overflow:auto}
  </style><header><button data-a="back" aria-label="返回">‹</button><b>UI 设计</b><input hidden data-f="name" aria-label="设计名称" maxlength="80"><button data-a="settings">接口</button><button data-a="new">＋ 新设计</button><button data-a="sendMail" hidden>交稿</button></header><nav></nav><main class="body"></main><div class="pending"></div><output role="status"></output><div class="foot" hidden><button data-a="attach" aria-label="添加参考文件" title="添加参考文件"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true"><path d="M12 4v16M4 12h16"/></svg></button><textarea rows="1" data-f="draft" aria-label="设计要求"></textarea><button class="primary" data-a="generate" aria-label="发送" title="发送"></button></div><input type="file" multiple hidden data-f="files"><dialog class="sheet" aria-label="设计接口设置"><h3>设计接口</h3><div data-f="presets" class="rail"></div><label>预设名称<input data-f="preset" placeholder="我的接口"></label><label>接口地址<input type="url" data-f="url" placeholder="https://…/v1"></label><label>API 密钥<input type="password" data-f="key" autocomplete="off"></label><label>模型<input data-f="model"></label><button data-a="models">获取模型</button><div data-f="models" class="rail"></div><label>Max tokens<input data-f="maxTokens" inputmode="numeric" placeholder="留空使用渠道默认值"></label><details><summary>提示词与风格</summary><label>系统提示词<textarea data-f="system"></textarea></label><label>风格要求<textarea data-f="style"></textarea></label><button data-a="styleFile">导入 TXT</button><input type="file" data-f="styleFile" accept=".txt" hidden></details><small>对话和选用的参考文件将发往以上地址。密钥仅保存在此浏览器。</small><output data-f="settingMsg"></output><footer><button data-a="dismiss">取消</button><button data-a="configSave">保存</button></footer></dialog>`;
  dialog.querySelector('style').append(`
  #wyr-design{--ink:#34383f;--muted:#626974;--line:#eff1f5;--wash:#fcfdff;--surface:#fff;--bubble:#fafbfd;--focus:#727e90;line-height:1.55}
  .wyr-night #wyr-design{--ink:#e6eaf0;--muted:#b6bec9;--line:#30353c;--wash:#282d34;--surface:#252a30;--bubble:#303842;--focus:#b0bac8}
  #wyr-design header,#wyr-design nav,#wyr-design .foot{border:0}
  #wyr-design header{gap:6px;padding-bottom:2px}
  #wyr-design header input,#wyr-design :is(input,textarea):not([type=checkbox]){appearance:none;border:none;box-shadow:none;border-radius:14px}
  #wyr-design header input[data-f=name]{background:transparent;padding:8px 0;font-weight:550;border-radius:0}
  #wyr-design header button,#wyr-design nav button{color:var(--muted);min-height:44px}
  #wyr-design nav{gap:2px;padding-top:3px;padding-bottom:8px}
  #wyr-design nav button[aria-current=true]{box-shadow:none;background:var(--wash);border-radius:16px;color:var(--ink);font-weight:600}
  #wyr-design :is(input,textarea):not([type=checkbox]):focus-visible{outline:0;background:var(--bubble)}
  #wyr-design header input[data-f=name]:focus-visible{background:transparent;text-decoration:underline;text-decoration-color:var(--focus);text-underline-offset:5px}
  #wyr-design :is(input,textarea)::placeholder{color:var(--muted)}
  #wyr-design .turn{width:fit-content;max-width:85%;margin:8px 0 8px auto;padding:9px 14px;background:var(--bubble);border:0;border-radius:14px 14px 4px 14px}
  #wyr-design .turn:nth-child(even){margin-left:0;margin-right:auto;background:var(--wash);border-radius:14px 14px 14px 4px}
  #wyr-design .turn p{margin:2px 0}#wyr-design .turn button{color:var(--muted);padding:0}
  #wyr-design .foot{gap:7px}#wyr-design .foot textarea{padding:12px 14px;background:var(--wash);line-height:20px}
  #wyr-design .foot button{border-radius:50%;min-width:44px;height:44px;background:var(--wash);color:var(--ink)}
  #wyr-design .foot .primary{border-radius:22px;background:var(--bubble);padding-inline:13px}
  #wyr-design .sheet{border:0;border-radius:20px;box-shadow:0 8px 40px #30374614;padding:22px}
  #wyr-design .sheet::backdrop{background:#58657929}#wyr-design .sheet label{color:var(--muted);gap:6px}
  #wyr-design .sheet :is(input,textarea){color:var(--ink)}#wyr-design .sheet summary{cursor:pointer;padding-block:10px}
  #wyr-design .sheet footer{gap:6px;margin-top:12px}#wyr-design .sheet footer button:last-child{background:var(--wash);border-radius:14px}
  #wyr-design .source{background:var(--surface)}#wyr-design :is(button,summary):focus-visible{outline:2px solid var(--focus);outline-offset:-3px;border-radius:14px}
  `);
  dialog.querySelector('style').append(`
  #wyr-design nav button[aria-current=true]{background:transparent;border-radius:0;text-decoration:underline;text-underline-offset:6px}
  #wyr-design .turn,#wyr-design .turn:nth-child(even){background:none;border-radius:0;padding:6px 0}
  #wyr-design .foot button,#wyr-design .foot .primary,#wyr-design .sheet footer button:last-child{background:transparent;border-radius:0}
  #wyr-design .foot .primary{display:grid;place-items:center;width:44px;padding:0}
  #wyr-design :is(input,textarea):not([type=checkbox]),#wyr-design .sheet{border-radius:0}
  #wyr-design .foot textarea,#wyr-design .source{background:transparent}
  `);
  dialog.querySelector('style').append(`
  #wyr-design .sheet{width:min(88%,360px);margin:auto;padding:18px 20px;max-height:85dvh;overflow:auto;overscroll-behavior:contain;border:1px solid #ffffffb3;border-radius:20px;background:linear-gradient(135deg,#fffffff9,#fffffff2);box-shadow:0 8px 32px #0000000c,inset 0 1px 2px #fff;color:#333}
  #wyr-design .sheet::backdrop{background:#1616161a}#wyr-design .sheet h3{text-align:center;margin:0 0 12px;font-size:13px;font-weight:500}#wyr-design .sheet label{margin:0;min-height:44px;align-items:center;grid-template-columns:5.4em minmax(0,1fr);color:inherit;border-bottom:1px solid #2222220a}#wyr-design .sheet :is(input,textarea):not([type=checkbox]){background:transparent;padding:8px 4px;color:inherit}#wyr-design .sheet details label{display:block}#wyr-design .sheet input:focus-visible,#wyr-design .sheet textarea:focus-visible{outline:none;box-shadow:inset 0 -1px currentColor}#wyr-design .sheet small{display:block;margin-top:10px}#wyr-design .sheet footer{justify-content:space-between;border-top:1px solid #2222220a}
  #wyr-design .body .turn{width:fit-content;max-width:82%;padding:0}#wyr-design .body .turn[data-role=assistant]{margin:6px auto 10px 0;text-align:left}#wyr-design .body .turn[data-role=user]{margin:6px 0 8px auto;text-align:right}#wyr-design .turn small{display:block;font-size:10px;line-height:1.4}#wyr-design .turn p{line-height:1.65;text-align:start}#wyr-design .turn[data-role=user] p{border-right:2px solid #d4dfe8;padding-right:10px}#wyr-design .turn .preview-link{padding:0;text-decoration:underline;text-underline-offset:4px}#wyr-design .typing{color:var(--muted);font-size:12px;margin:8px 0}
  #wyr-design .foot{align-items:flex-end;border-top:1px solid var(--line)}#wyr-design .foot textarea{padding-inline:2px}#wyr-design .foot button{flex-shrink:0}.wyr-night #wyr-design .sheet{background:var(--paper);color:var(--ink);border-color:var(--line)}
  `);
  dialog.querySelector('style').append(`
  #wyr-design .tools-menu{position:absolute;z-index:4;right:max(12px,env(safe-area-inset-right));top:calc(max(8px,env(safe-area-inset-top)) + 44px);min-width:112px;background:var(--paper);padding:3px 9px;box-shadow:0 4px 20px #0001;border-radius:8px}#wyr-design .tools-menu button{display:block;width:100%;text-align:start;min-height:44px}#wyr-design header nav{padding:0;gap:0}#wyr-design header nav button{padding:0 6px}#wyr-design header{padding-left:max(8px,env(safe-area-inset-left),calc((100vw - 810px)/2));padding-right:max(8px,env(safe-area-inset-right),calc((100vw - 810px)/2))}
  #wyr-design.reading{height:auto;inset:0}#wyr-design.reading>header,#wyr-design.reading>.pending,#wyr-design.reading>output{display:none}#wyr-design.reading .body{margin:0;width:100%;max-width:none;padding:0}
  `);
  dialog.querySelector('style').append(`
  #wyr-design .sheet{background:#fff;width:min(440px,92%);padding:20px 22px;border:0;color:#313238}#wyr-design .sheet h3{text-align:left;font-weight:600;font-size:14px;margin:0 0 14px}#wyr-design .sheet label{grid-template-columns:none;display:block;padding:7px 0;border:0;font-size:11px;color:#5c6065}#wyr-design .sheet label input,#wyr-design .sheet label textarea{display:block;margin-top:3px;border:0;border-bottom:1px solid #eceef0;background:white;padding:7px 0;font-size:13px;color:#232528}#wyr-design .sheet footer{position:sticky;bottom:0;background:var(--paper);margin:14px 0 0;padding:6px 0 0}#wyr-design .sheet summary{font-size:12px}#wyr-design .sheet::backdrop{background:rgb(30 35 40 / .10)}
  #wyr-design .md{white-space:normal;overflow-wrap:anywhere;line-height:1.65;text-align:start;max-width:100%;overflow-x:auto}#wyr-design .md :is(h1,h2,h3,h4,h5,h6){font-size:1.04em;margin:12px 0 3px}#wyr-design .md :is(p,li){white-space:normal}#wyr-design .md ul,#wyr-design .md ol{margin:4px 0;padding-inline-start:1.5em}#wyr-design .md pre{white-space:pre;overflow:auto;font:12px/1.55 monospace;padding:8px 0}#wyr-design .md blockquote{border-left:2px solid var(--line);padding-left:10px;margin:4px 0}#wyr-design .md td,#wyr-design .md th{padding:4px 8px;border-bottom:1px solid var(--line)}#wyr-design .md a{color:inherit;text-underline-offset:3px}#wyr-design .md>:first-child{margin-top:0}
  @media(max-width:700px){#wyr-design .sheet{margin:auto auto 0;width:min(100%,480px);max-width:100%;max-height:82dvh;border-radius:22px 22px 0 0;padding:12px max(20px,env(safe-area-inset-right)) max(12px,env(safe-area-inset-bottom)) max(20px,env(safe-area-inset-left))}#wyr-design .sheet:before{content:'';display:block;width:28px;height:3px;margin:0 auto 14px;background:#dcdfe2;border-radius:2px}}
  .wyr-night #wyr-design .sheet{color:var(--ink);background:var(--paper)}.wyr-night #wyr-design .sheet label,.wyr-night #wyr-design .sheet label input,.wyr-night #wyr-design .sheet label textarea{color:var(--ink);background:transparent}
  `);
  dialog.querySelector('style').append(`
  #wyr-design .turn[data-role=user] p{border:0;border-inline-end:1px solid rgb(20 20 20 / .52);padding-inline-end:10px}.wyr-night #wyr-design .turn[data-role=user] p{border-color:rgb(255 255 255 / .5)}
  #wyr-design .error-actions{display:flex;align-items:center;justify-content:flex-end;gap:2px}#wyr-design .icon-action{display:inline-grid;place-items:center;vertical-align:middle;width:36px;height:36px;min-height:36px;padding:0;background:none;border:0;color:var(--ink)}#wyr-design .icon-action svg{display:block;width:15px;height:15px}
  #wyr-design .sheet:not(.handoff){width:min(82%,390px);max-width:calc(100% - 24px);max-height:80dvh;margin:auto;padding:18px;border-radius:20px;background:linear-gradient(135deg,rgba(255,255,255,.86),rgba(255,255,255,.66));border:.5px solid rgba(255,255,255,.5);box-shadow:0 8px 32px rgba(0,0,0,.04),inset 0 1px 2px rgba(255,255,255,.7);backdrop-filter:blur(18px);-webkit-backdrop-filter:blur(18px)}#wyr-design .sheet:not(.handoff)::backdrop{background:rgba(255,255,255,.2);backdrop-filter:blur(2px);-webkit-backdrop-filter:blur(2px)}#wyr-design .sheet:not(.handoff)::before{display:none}#wyr-design .sheet:not(.handoff) h3{text-align:center;font-size:13px;font-weight:500;opacity:.78}#wyr-design .sheet:not(.handoff) footer{background:transparent;border:0;position:static}#wyr-design .sheet:not(.handoff) label :is(input,textarea){border:0;border-radius:10px;background:rgba(255,255,255,.62);padding:9px 12px}#wyr-design .details-msg{white-space:pre-wrap;overflow-wrap:anywhere;font-size:13px;line-height:1.65}#wyr-design .error-detail footer{justify-content:flex-end}.wyr-night #wyr-design .sheet:not(.handoff){background:var(--paper);color:var(--ink)}.wyr-night #wyr-design .sheet:not(.handoff) label :is(input,textarea){background:var(--wash)}
  `);
  dialog.querySelector('style').append(`
  #wyr-design{font-size:var(--fb-size,13px);font-family:var(--fb-font,inherit);color:var(--studio-ink,var(--ink));background-color:var(--paper);background-image:linear-gradient(rgb(255 255 255 / var(--fb-opacity,.95)),rgb(255 255 255 / var(--fb-opacity,.95))),var(--mail-cover,none);background-position:center;background-size:cover}.wyr-night #wyr-design{background-image:linear-gradient(rgb(32 35 32 / var(--fb-opacity,.95)),rgb(32 35 32 / var(--fb-opacity,.95))),var(--mail-cover,none)}#wyr-design header input[data-f=name],#wyr-design header b{font-size:1.08em}#wyr-design header [data-a=back]{display:grid;place-items:center;min-width:40px;padding:0}#wyr-design,#wyr-design *,#fb-appearance,#fb-appearance *{scrollbar-width:none;-webkit-tap-highlight-color:transparent}#wyr-design::-webkit-scrollbar,#wyr-design ::-webkit-scrollbar,#fb-appearance::-webkit-scrollbar,#fb-appearance ::-webkit-scrollbar{display:none}
  `);
  dialog.querySelector('style').append(`#wyr-design .foot{border:0;align-items:center;gap:4px}#wyr-design .foot button{width:44px;height:44px;display:grid;place-items:center;padding:0}#wyr-design .foot textarea[data-f=draft],#wyr-design .foot textarea[data-f=draft]:focus-visible{min-height:38px;padding:8px 12px;border-radius:18px;background:rgb(var(--composer-tint,255 255 255) / calc(.20 + var(--fb-opacity,.95) * .46));box-shadow:inset 0 0 0 1px var(--line)}#wyr-design .typing{white-space:pre-wrap;overflow-wrap:anywhere}#wyr-design .capture-photo{width:100%;height:auto;display:block}#wyr-design .prompt-editor{min-height:13em} `);
  dialog.querySelector('style').append(`.wyr-night #wyr-design{--composer-tint:42 46 43}#wyr-design.composing{top:var(--composer-top);bottom:auto;height:var(--composer-height);overflow:hidden}#wyr-design.composing>header,#wyr-design.composing>.foot{flex-shrink:0}`);
  document.body.append(dialog);
  let viewportTick=0;
  function fitComposer(){viewportTick=0;const v=window.visualViewport,active=dialog.open&&document.activeElement===dialog.querySelector('[data-f=draft]')&&matchMedia('(pointer:coarse)').matches&&v&&v.scale===1;dialog.classList.toggle('composing',!!active);if(active){dialog.style.setProperty('--composer-height',v.height+'px');dialog.style.setProperty('--composer-top',v.offsetTop+'px')}}
  function queueFit(){if(!viewportTick)viewportTick=requestAnimationFrame(fitComposer)}
  dialog.addEventListener('focusin',queueFit);dialog.addEventListener('focusout',queueFit);for(const event of ['scroll','resize'])window.visualViewport?.addEventListener(event,queueFit);window.addEventListener('wyr-viewport-resume',()=>{if(dialog.open)queueFit()});
  const $=s=>dialog.querySelector(s),a=n=>$('[data-a="'+n+'"]'),f=n=>$('[data-f="'+n+'"]'),body=$('.body'),sheet=$('.sheet'),nav=$('nav'),foot=$('.foot'),status=t=>{dialog.querySelector(':scope>output').textContent=t||''};
  dialog.querySelector('style').append(`#wyr-design .work-row{display:flex;align-items:center;gap:6px;border-bottom:1px solid var(--line)}#wyr-design .work-row .row{flex:1;min-width:0;border:0}#wyr-design .work-row .icon-action,#wyr-design .delete-confirm .icon-action{flex:none;width:44px;height:44px}#wyr-design .work-row time{flex:none;white-space:nowrap}#wyr-design .delete-confirm{margin:auto;border-radius:12px;padding:16px 18px 10px}#wyr-design .delete-confirm::before{display:none}#wyr-design .delete-confirm p{margin:0;overflow-wrap:anywhere}#wyr-design .delete-confirm footer{display:flex;justify-content:flex-end;gap:6px;border:0;margin:6px 0 0;padding:0}#wyr-design .delete-confirm output{display:block;color:var(--muted)}`);
  const id=()=>crypto.randomUUID(),node=(tag,text,cls)=>{const e=document.createElement(tag);if(text!=null)e.textContent=text;if(cls)e.className=cls;return e},button=(text,fn)=>{const b=node('button',text);b.onclick=guard(fn);return b};
  const glyph={expand:'<path d="M9 4H4v5m11-5h5v5M4 15v5h5m11-5v5h-5"/>',check:'<path d="m5 12 4 4L19 6"/>',edit:'<path d="m14 6 4 4M4 20l4.5-1 11-11a2.8 2.8 0 0 0-4-4l-11 11L4 20Z"/>',retry:'<path d="M4 11a8 8 0 1 1 2 6.3M4 5v6h6"/>',send:'<path d="M12 20V4m-6 6 6-6 6 6"/>',info:'<circle cx="12" cy="12" r="10"/><path d="M12 8v4m0 4h.01"/>',restore:'<path d="M3 12h12a6 6 0 0 0 0-12" transform="translate(0 5)"/><path d="m8 12-5 5 5 5"/>',close:'<path d="m18 6-12 12M6 6l12 12"/>',trash:'<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 10v7m4-7v7"/>'};
  function iconAction(label,shape,action){const b=button('',action);b.className='icon-action';b.title=label;b.setAttribute('aria-label',label);b.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">'+glyph[shape]+'</svg>';return b}
  function errorDetails(text){const box=node('dialog',null,'sheet error-detail');box.setAttribute('aria-label','错误详情');const footer=node('footer');footer.append(iconAction('关闭详情','close',()=>box.close()));box.append(node('h3','错误详情'),node('p',text,'details-msg'),footer);dialog.append(box);box.onclose=()=>box.remove();box.showModal()}
  function errorHint(out,text){out.replaceChildren(iconAction('查看错误详情','info',()=>errorDetails(text)))}
  function guard(fn){return async(...args)=>{try{return await fn(...args)}catch(e){const message=e.message||'操作未完成';errorHint(sheet.open?f('settingMsg'):dialog.querySelector(':scope>output'),message)}}}
  let widget=null,widgetResize,conn,ws=null,tab='对话',profiles=[],cfg={},run=null,epoch=0,urls=[],dbError='',shipping=false;
  const header=$('header'),tools=node('div',null,'tools-menu');tools.id='wyr-design-tools';tools.hidden=true;header.append(tools);tools.append(a('settings'),a('sendMail'));
  const more=button('•••',()=>toggleTools(tools.hidden));more.setAttribute('aria-label','更多工具');more.setAttribute('aria-controls',tools.id);more.title='更多工具';header.append(more);
  const look=button('外观',()=>openAppearance());look.dataset.studioAppearance='';look.setAttribute('aria-haspopup','dialog');tools.prepend(look);a('back').innerHTML='<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m15 18-6-6 6-6"/></svg>';
  const shot=iconAction('保存预览图','camera',capture);shot.hidden=true;header.insertBefore(shot,more);
  shot.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" aria-hidden="true"><path d="M4 7h4l2-3h4l2 3h4a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V8a1 1 0 0 1 1-1Z"/><circle cx="12" cy="13" r="3.5"/></svg>';
  new MutationObserver(()=>{shot.hidden=!!widget||!body.querySelector('iframe')}).observe(body,{childList:true});
  async function capture(){const frame=body.querySelector('iframe');if(!frame||shot.disabled)return;const snapshot=body.previewSource,work=ws;shot.disabled=true;const channel=new MessageChannel();let timer;try{const blob=await new Promise((ok,no)=>{timer=setTimeout(()=>no(Error('预览图生成超时')),25000);channel.port1.onmessage=e=>{const v=e.data;if(v instanceof Blob&&v.type==='image/png'&&v.size>0&&v.size<80*1024*1024)ok(v);else no(Error('这份设计无法导出图片：'+String(v?.error||'图像无效').slice(0,160)))};frame.contentWindow.postMessage('wyr:snapshot','*',[channel.port2])});if(frame!==body.querySelector('iframe'))return;const url=URL.createObjectURL(blob),box=node('dialog',null,'sheet'),img=node('img',null,'capture-photo'),link=node('a','保存 PNG'),bar=node('footer');img.alt='预览截图';img.src=link.href=url;link.download=(ws.name||'设计预览')+'.png';bar.append(button('关闭',()=>box.close()),link);box.append(img,bar);photoActions(box,bar,blob,snapshot,work);dialog.append(box);box.onclose=()=>{URL.revokeObjectURL(url);box.remove()};box.showModal()}finally{clearTimeout(timer);channel.port1.close();shot.disabled=false}}
  function exportPreview(){addEventListener('message',async e=>{if(e.source!==parent||e.data!=='wyr:snapshot'||!e.ports[0])return;const port=e.ports[0];try{await document.fonts.ready;const el=document.documentElement,w=el.clientWidth,h=Math.max(el.clientHeight,el.scrollHeight),scale=Math.min(3,8192/Math.max(w,h),Math.sqrt(16000000/(w*h)));const blob=await htmlToImage.toBlob(el,{width:w,height:h,pixelRatio:scale,backgroundColor:getComputedStyle(el).backgroundColor==='rgba(0, 0, 0, 0)'?'#fff':getComputedStyle(el).backgroundColor,filter:n=>!['SCRIPT','META','TITLE'].includes(n.tagName)});port.postMessage(blob)}catch(err){port.postMessage({error:err.message})}finally{port.close()}})}
  function toggleTools(on){tools.hidden=!on;more.setAttribute('aria-expanded',String(on))}toggleTools(false);
  dialog.addEventListener('click',e=>{if(!more.contains(e.target))toggleTools(false)});
  function reading(on){if(on&&(!dialog.open||tab!=='预览'||!body.querySelector('iframe,.widget-preview-stage')))return;dialog.classList.toggle('reading',on);const stage=body.querySelector('.widget-preview-stage');if(stage){stage.editLayout(on);requestAnimationFrame(stage.alignWidgets)}toggleTools(false)}
  window.addEventListener('message',e=>{
    const frame=body.querySelector(':scope > iframe');
    if(!dialog.open||tab!=='预览'||!frame||e.source!==frame.contentWindow||e.origin!=='null')return;
    if(e.data==='wyr:preview:toggle')reading(!dialog.classList.contains('reading'));
    if(e.data==='wyr:preview:escape')reading(false);
  });
  function previewGestures(){let last=null,down=null,touchTime=-Infinity;const toggle=()=>parent.postMessage('wyr:preview:toggle','*');const blocked=e=>e.target.isContentEditable||e.target.closest?.('a,button,input,textarea,select,label,summary,video,audio,[role=button],[role=slider],[draggable=true]');addEventListener('dblclick',e=>{if(!blocked(e)&&performance.now()-touchTime>700){e.preventDefault();toggle()}},true);addEventListener('pointerdown',e=>{if(e.pointerType==='mouse')return;if(!e.isPrimary||blocked(e)){down=last=null;return}down=[e.clientX,e.clientY,performance.now()]},true);addEventListener('pointermove',e=>{if(down&&Math.hypot(e.clientX-down[0],e.clientY-down[1])>12)down=last=null},true);addEventListener('pointercancel',()=>{down=last=null},true);addEventListener('pointerup',e=>{if(!down)return;const now=performance.now(),x=e.clientX,y=e.clientY,d=down;down=null;if(blocked(e)||now-d[2]>320||Math.hypot(x-d[0],y-d[1])>12){last=null;return}if(last&&now-last[2]<360&&Math.hypot(x-last[0],y-last[1])<24){last=null;touchTime=now;toggle()}else last=[x,y,now]},true);addEventListener('keydown',e=>{if(e.key==='Escape')parent.postMessage('wyr:preview:escape','*')})}
  const previousDefault='你是应用界面设计师。根据对话和当前稿修改界面。需要出稿时返回完整可独立预览的 HTML（含内联 CSS 和必要的 JS），放入一个 html 代码块，不依赖外部资源。';
  const priorSystem='你是为手机和桌面应用出稿的界面设计师。以用户的参考图、现有稿和本轮修改要求为准，保留未要求改动的交互和视觉层级。讨论时直接用简短 Markdown 回复；需要出稿时输出一个完整的 html 代码块，内含 HTML、CSS 和必要的 JS，使用内联资源，不依赖网络。紧凑屏幕也要能触控、滚动、阅读；隐藏滚动条但保留滑动，去掉触屏点击高光，保留键盘焦点。遵循用户指定的颜色和字体，不加无关说明。';
  const layoutDefault=priorSystem+' 用正常文档流排列按钮与正文。工具栏空间不足时换行或收进菜单；不要用绝对定位堆按钮。检查 320、390 像素和桌面宽度的长标题、长按钮与滚动内容；正文不被固定底栏遮住，触控目标至少 44 像素。';
  const formerBaseSystem=layoutDefault+' 先判断用户是在讨论还是要求出稿。提问、讨论方案时直接回答，不生成预览。用户要求制作或修改界面时，先用一两句话具体说明本轮设计或改动，再给 HTML。说明写在代码块外，不要写进设计稿；用户明确只要代码时例外。';
  const uiPromptSections = [
    {name:'任务与参考',priority:0,text:`你是「当你回信」的 UI 设计助手，交付可操作的界面原稿。先从用户的目标、参考图和当前稿确定本轮范围。讨论、比较、诊断时直接用中文答复。用户要做、改或看效果时交付完整原稿。已有稿件先辨认需调整的区域，保留未要求改变的流程、文案、导航和数据。遇到确实影响出稿的缺项，只问一个具体问题。参考图先对照内容层级、栅格、比例、间距和交互，保持同一页面的边距、字阶和图标风格一致。`},
    {name:'布局与外观',priority:1,text:`先明确屏幕上的主要操作，再布置顶栏、内容与底部操作。已有页面用现有视觉语言。没有参考时，默认简洁、偏白、正文约 13px，少用边框、灰底和装饰文案。优先使用正常文档流、Grid 或 Flex。让工具在窄屏收纳或换行，长标题和列表能溢出处理。只在需要时固定工具栏，确保正文能完整滚动，覆盖手机安全区并检查 320px、390px 及桌面宽度。避免为单个视口硬写坐标或让顶栏被系统键盘推走。图标用简洁 SVG，有明确的可访问名称。`},
    {name:'交互与状态',priority:1,text:`交付可点击的界面，按任务覆盖默认、空列表、加载、失败重试、选中及返回等相关状态。表单有标签，触控目标尽量 44px，保留键盘焦点，去掉触屏蓝色点击高光。需要滚动的区域保留滚动功能。只有用户需要时才加动效，尊重 prefers-reduced-motion。预览中的数据可用明确区分的样例，勿暗示已联网、同步或写入正式数据。动态内容以 textContent 等安全方法写入，避免执行用户输入。`},
    {name:'预览与交付',priority:2,text:`出稿时把完整、自包含的 HTML 放在一个 html 代码块，包含 viewport、内联 CSS 和所需 JS，使用可内嵌的 SVG 或素材。预览在隔离窗口运行，外链脚本、网络请求、宿主页和站点级存储不可用。按按钮和键盘走一遍主要流程，检查滚动、长文本、窄屏、深浅背景与控件的点击范围。检查代码闭合完整，交付可运行的整页稿。设计说明放在代码块外，预览中只留界面真正需要的文字。`},
  ];
  const composeBlocks=blocks=>[...blocks].sort((a,b)=>a.priority-b.priority).map(b=>b.text.trim()).filter(Boolean).join('\n\n');
  const baseSystem=composeBlocks(uiPromptSections);
  async function db(){if(!conn)conn=await new Promise((ok,no)=>{const r=indexedDB.open('wyr-design-studio-v1',1);r.onupgradeneeded=()=>['work','files','config'].forEach(s=>r.result.createObjectStore(s));r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)});return conn}
  async function op(store,method,...args){const d=await db();return new Promise((ok,no)=>{const tx=d.transaction(store,['get','getAll'].includes(method)?'readonly':'readwrite'),r=tx.objectStore(store)[method](...args);tx.oncomplete=()=>ok(r.result);tx.onabort=tx.onerror=()=>no(tx.error||Error('本机保存失败'))})}
  let writes=Promise.resolve();function save(snapshot){if(!ws)return writes;ws.time=Date.now();const data=snapshot?.messages?snapshot:structuredClone(ws);data.time=ws.time;writes=writes.catch(()=>{}).then(()=>op('work','put',data,data.id));writes.then(()=>dbError='',()=>{dbError='本机保存失败，请检查可用空间';status(dbError)});return writes}
  const panelCleanup=[];function clean(){dialog.classList.remove('tv-preview');for(const release of panelCleanup.splice(0))release();widgetResize?.disconnect();reading(false);tools.querySelectorAll("[data-view-tool]").forEach(b=>b.remove());urls.forEach(URL.revokeObjectURL);urls=[];epoch++;body.replaceChildren();nav.replaceChildren();$('.pending').replaceChildren();status(dbError)}
  function localUrl(blob){const u=URL.createObjectURL(blob);urls.push(u);return u}
  async function deleteWork(id){
    await writes;
    const d=await db();
    return new Promise((resolve,reject)=>{
      const tx=d.transaction(['work','files','config'],'readwrite');
      const work=tx.objectStore('work'), files=tx.objectStore('files'), config=tx.objectStore('config');
      const galleryKey='gallery:'+id;
      const project=work.get(id), gallery=config.get(galleryKey);
      project.onsuccess=()=>{
        const record=project.result;
        for(const file of record?.files||[])if(file.id)files.delete(file.id);
        for(const message of record?.messages||[])for(const fileId of message.files||[])if(fileId)files.delete(fileId);
        work.delete(id);
      };
      gallery.onsuccess=()=>{
        for(const entry of gallery.result||[])if(entry.key)files.delete(entry.key);
        config.delete(galleryKey);
      };
      tx.oncomplete=resolve;
      tx.onabort=()=>reject(tx.error||Error('未能删除设计，请重试。'));
    });
  }
  function confirmDelete(project){
    const confirm=node('dialog',null,'sheet delete-confirm');
    const title=node('h3','删除设计');
    const detail=node('p','「'+(project.name||'未命名设计')+'」的本机对话、素材与预览收藏也会删除。');
    const feedback=node('output');
    feedback.setAttribute('role','status');
    const actions=node('footer');
    let deleting=false;
    const cancel=iconAction('取消','close',()=>confirm.close());
    cancel.autofocus=true;
    const remove=iconAction('确认删除设计','trash',async()=>{
      if(deleting)return;
      deleting=true;cancel.disabled=remove.disabled=true;
      try{await deleteWork(project.id)}catch{
        feedback.textContent='未能删除设计，请重试。';
        deleting=false;cancel.disabled=remove.disabled=false;remove.focus();return;
      }
      confirm.close();
      await enter();
      (body.querySelector('.work-row>button')||a('new')).focus();
    });
    confirm.setAttribute('aria-label','删除设计');
    confirm.addEventListener('cancel',event=>{if(deleting)event.preventDefault()});
    confirm.addEventListener('close',()=>confirm.remove(),{once:true});
    actions.append(cancel,remove);
    confirm.append(title,detail,feedback,actions);
    dialog.append(confirm);confirm.showModal();
  }
  async function enter(){await writes;ws=null;clean();widgetPicker.remove();dialog.querySelector('header b').textContent='UI 设计';header.after(nav);const stamp=epoch;dialog.querySelector('header b').hidden=false;f('name').hidden=true;a('new').hidden=false;a('sendMail').hidden=true;foot.hidden=true;nav.append(button('问题反馈',()=>dialog.close()),button('UI 设计',()=>{}));nav.lastChild.setAttribute('aria-current','true');const all=(await op('work','getAll')).filter(w=>!w.id.startsWith('home-widget:')&&!w.id.startsWith('tavern-')).sort((x,y)=>y.time-x.time);if(stamp!==epoch)return;if(!all.length)body.append(node('p','还没有设计','empty'));for(const w of all){const b=button('',()=>open(w));b.className='row';const title=node('span',w.name||'未命名设计');b.append(title,node('time',new Date(w.time).toLocaleString('zh-CN',{month:'numeric',day:'numeric',hour:'2-digit',minute:'2-digit'})));const row=node('div',null,'work-row');row.append(b,iconAction('删除设计：'+(w.name||'未命名设计'),'trash',()=>confirmDelete(w)));body.append(row);const cover=w.files.find(x=>x.type.startsWith('image/'));if(cover){const blob=await op('files','get',cover.id);if(epoch!==stamp)return;if(blob){const img=node('img');img.alt='';img.src=localUrl(blob);b.prepend(img)}}}}
  function open(w){ws=w;for(const m of w.messages)if(m.state==='waiting'){m.state='failed';m.failed='上次回复已中断';save()}tab='对话';render();f('name').value=w.name;f('draft').value=w.draft||''}
  function sendIcon(stopping){const b=a('generate'),label=stopping?'停止':'发送';b.setAttribute('aria-label',label);b.title=label;b.innerHTML='<svg aria-hidden="true" focusable="false" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">'+(stopping?'<rect x="6" y="6" width="12" height="12" rx="1"/>':'<path d="m6 11 6-6 6 6M12 5v15"/>')+'</svg>'}
  const md=window.markdownit({html:false,breaks:true}).disable('image');
  function formatted(text){const box=node('div',null,'md');box.innerHTML=md.render(String(text||''));box.querySelectorAll('a').forEach(a=>{a.target='_blank';a.rel='noopener noreferrer'});return box}
  const assistantBody=window.wyrAssistantBody;
  function publicNote(raw){const text=assistantBody(raw),tag='<design-note>';if(!text||tag.startsWith(text)&&text!==tag)return {note:'',text:''};if(!text.startsWith(tag))return {note:'',text};const end=text.indexOf('</design-note>',tag.length);return end<0?{note:'',text:''}:{note:text.slice(tag.length,end).trim(),text:text.slice(end+14).trimStart()}}
  function displayTurn(row,m){if(m.unfinished){const fold=node('details',null,'turn-note');fold.append(node('summary','未完成的回复'),node('pre',m.text,'wyr-interrupted'));row.append(fold);return}if(m.role==='assistant'){const out=publicNote(m.label||m.text);if(out.note){const fold=node('details',null,'turn-note');fold.append(node('summary','设计说明'),formatted(out.note));row.append(fold)}if(out.text)row.append(formatted(out.text));return}if(m.text)row.append(node('p',m.text));if(!m.files?.length)return;const list=node('div',null,'turn-files'),legacy=String(m.label||'').slice(m.text?.length||0).trimStart().split('\n');m.files.forEach((key,i)=>{const name=m.fileNames?.[i]||ws.files.find(x=>x.id===key)?.name||legacy[i]||'参考文件';const badge=node('span',null,'turn-file');badge.innerHTML='<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m21.4 11.6-8.8 8.8a6 6 0 0 1-8.5-8.5l9.2-9.2a4 4 0 0 1 5.7 5.7l-9.2 9.2a2 2 0 0 1-2.8-2.8l8.5-8.5"/></svg>';badge.append(node('span',name));list.append(badge)});row.append(list)}
  dialog.querySelector('style').append(`#wyr-design .turn-files{display:flex;flex-wrap:wrap;justify-content:flex-end;gap:5px;margin-block:4px}#wyr-design .turn-file{display:inline-flex;align-items:center;gap:6px;max-width:100%;border:1px solid rgb(0 0 0 / .12);border-radius:0;background:transparent;padding:4px 7px;line-height:1.45;font-size:.92em;text-align:start}#wyr-design .turn-file svg{flex:none}#wyr-design .turn-file span{min-width:0;overflow-wrap:anywhere}.wyr-night #wyr-design .turn-file{border-color:rgb(255 255 255 / .2)}#wyr-design .turn-note summary{cursor:pointer;font-size:.92em;color:var(--muted);padding-block:5px}`);
  function tavernReply(input) {
    const start=input.search(/\{\s*"(?:mode|artifact|worldbook|findRegex|replaceString|sample|format|html|targets|text)"\s*:/);
    if(start<0||/^\s*</.test(input.slice(0,start)))return null;
    let depth=0,quoted=false;
    for(let i=start;i<input.length;i++){
      const ch=input[i];
      if(quoted&&ch==='\\'){i++;continue}
      if(ch==='"'){quoted=!quoted;continue}
      if(quoted)continue;
      if(ch==='{')depth++;
      if(ch==='}'&&--depth===0){
        const before=input.slice(0,start).replace(/(?:`{3,}|~{3,})(?:jsonc?|application\/json)?\s*$/i,'');
        const after=input.slice(i+1).replace(/^\s*(?:`{3,}|~{3,})/,'');
        return {html:input.slice(start,i+1),label:[before.trim(),after.trim()].filter(Boolean).join('\n')};
      }
    }
    throw Error('作品格式：JSON 没有完整结束，请检查输出长度或字符串中的引号。当前稿已保留。');
  }
  function designReply(raw) {
    const input = raw.replace(/\r\n?/g,'\n');
    if(widget?.tavern){
      const result=tavernReply(input);
      if(result)return result;
    }
    const rows = input.split('\n');
    const fences = md.parse(input,{}).filter(token=>token.type==='fence'&&token.map);
    for (const token of fences) {
      const language = token.info.trim();
      const isHTML = /^(?:html?|xhtml)?$/i.test(language) && /^\s*</.test(token.content);
      const isWidgetJSON = widget && /^(?:json)?$/i.test(language) && /^\s*\{/.test(token.content);
      if (!isHTML && !isWidgetJSON) continue;
      const [start,end] = token.map;
      const last = rows[end-1].trim();
      if (!last.startsWith(token.markup) || last.replaceAll(token.markup[0],'').trim()) {
        throw Error('设计代码块未结束，已保留当前稿。');
      }
      return {html:token.content,label:[...rows.slice(0,start),...rows.slice(end)].join('\n').trim()};
    }
    if (widget) {
      const template = input.match(/<template\s+id=["']home-widget(?:-style)?["']\s*>\s*\{[\s\S]*?<[\/]template\s*>/i);
      if (template) return {html:template[0],label:input.replace(template[0],'').trim()};
      if (/^\s*\{/.test(input)) return {html:input,label:''};
    }
    const doc = input.match(/(?:<!doctype html[^>]*>\s*)?<html\b[\s\S]*?<\/html>/i);
    if (doc) return {html:doc[0],label:input.replace(doc[0],'').trim()};
    return {html:'',label:input};
  }
  function editWidgetPrompt() {
    const context = widget;
    if (!context?.writePrompt) return;
    const box = node('dialog',null,'sheet widget-prompt-sheet');
    const title=context.promptName;
    box.setAttribute('aria-label', title);
    const field = node('textarea');
    field.value = context.prompt();
    if (!context.tavern) field.maxLength = 12000;
    field.setAttribute('aria-label',context.tavern?context.promptName+'内容':context.kind==='app'?'App 提示词内容':'小组件提示词内容');
    field.spellcheck = false;
    const format = node('details',null,'widget-prompt-format');
    format.append(node('summary','运行说明与输出示例'),node('p',context.instruction));
    const note = node('output');
    note.setAttribute('role','status');
    const footer = node('footer');
    footer.append(
      button('恢复默认',()=>{field.value=context.defaultPrompt;}),
      button('取消',()=>box.close()),
      button('保存',()=>{
        try { context.writePrompt(field.value); box.close(); }
        catch (error) { note.textContent=error.message||'提示词保存失败'; }
      }),
    );
    box.append(node('h3',title),field,format,note,footer);
    dialog.append(box);
    box.addEventListener('close',()=>box.remove());
    box.showModal();
  }
  const widgetPicker = node('div', null, 'widget-picker');
  widgetPicker.setAttribute('role', 'group');
  widgetPicker.setAttribute('aria-label', '选择设计组件');
  let switchingWidget = false;
  async function openWidgetWork(context) {
    await writes;
    const current = await op('work','get',context.id);
    if (!dialog.open) return;
    widget = context;
    open(current || {id:context.id,name:context.name,time:Date.now(),draft:'',html:context.initialHTML||'',messages:[],files:[],versions:[]});
  }
  function renderWidgetPicker() {
    widgetPicker.remove();
    widgetPicker.replaceChildren();
    if (!widget?.choices?.length) return;
    header.after(widgetPicker);
    for (const {key, name} of widget.choices) {
      const selected = key === widget.selected;
      const pick = button(name, guard(async () => {
        if (selected || switchingWidget) return;
        if (run) { status('请先停止生成'); return; }
        switchingWidget = true;
        a('generate').disabled = true;
        f('draft').readOnly = true;
        try { await openWidgetWork(widget.select(key)); }
        finally {
          switchingWidget = false;
          a('generate').disabled = false;
          f('draft').readOnly = false;
        }
      }));
      pick.setAttribute('aria-pressed', String(selected));
      widgetPicker.append(pick);
    }
  }
  function render(){clean();body.previewSource=tab==='预览'?ws.html:null;header.insertBefore(nav,more);const title=$('header b');title.textContent=widget?.custom?widget.name:widget?'设计助手':'UI 设计';title.hidden=!widget;f('name').hidden=!!widget;renderWidgetPicker();a('new').hidden=true;a('sendMail').hidden=!!widget;foot.hidden=tab!=='对话';const panes=widget?.tavern?['对话','预览','导出','版本','素材','共享素材']:widget?['对话','预览',...(widget.kind==='app'?['源码']:[]),'素材']:['对话','预览','源码','素材','预览收藏'];for(const t of panes){const b=button(t,()=>{if(t==='预览收藏')return gallery();tab=t;render()});b.setAttribute('aria-current',String(t===tab));if(t==='对话'||t==='预览')nav.append(b);else{b.dataset.viewTool=t;tools.append(b)}}sendIcon(!!run);if(tab==='对话'){for(const [index,m] of ws.messages.entries()){
      const row=node('article',null,'turn');row.dataset.role=m.role;displayTurn(row,m);if(m.version){const b=button('预览此稿',()=>version(m.version));b.className='preview-link';row.append(b)}if(m.unfinished&&m.state!=='waiting'){
        const actions=node('div',null,'error-actions'),resume=rt.control(guard(()=>continueTurn(m)));
        resume.disabled=!!run;actions.append(iconAction('查看错误详情','info',()=>errorDetails(m.failed)),resume);row.append(actions);
      }else if(m.failed&&!m.unfinished){const actions=node('div',null,'error-actions');actions.append(iconAction('查看错误详情','info',()=>errorDetails(m.failed)),iconAction('放回输入栏','restore',()=>{if(ws.draft.trim()){status('请先处理输入栏中的文字');return}ws.draft=m.text;f('draft').value=m.text;ws.files.forEach(x=>x.ai=m.files.includes(x.id));save();render();f('draft').focus()}));row.append(actions)}addTurnAction(row,m);body.append(row);if(run&&m.state==='waiting')body.append(node('p',liveText||'正在连接…','typing'))}if(!ws.messages.length)body.append(node('p',widget?.tavern?widget.hint:widget?.kind==='app'?'描述你想做的 App':widget?.custom?'描述组件要显示什么、怎么操作':widget?'描述想要的组件样式':'从一个界面想法开始','empty'));$('.pending').textContent=ws.files.filter(x=>x.ai).map(x=>x.name).join(' · ');body.scrollTop=body.scrollHeight}
    if(widget?.tavern && tab!=='对话' && tab!=='素材') {
      dialog.classList.toggle('tv-preview',tab==='预览');
      guard(widget.panel)({cleanup:fn=>panelCleanup.push(fn),tab,body,tools,work:ws,version,previewGestures,status,op,localUrl});
      return;
    }
    if(tab==='预览'&&widget?.kind==='app'&&ws.html){
      try {
        const draft = ws.html;
        const actions = node('div',null,'app-preview-actions');
        const apply = iconAction('应用此稿','check',guard(async()=>{
          apply.disabled=true;
          shipping=true;
          try {
            await widget.show(draft);
            apply.setAttribute('aria-label','已应用');
            apply.title='已应用';
            status('已保存到 App 仓库');
          } finally {
            shipping=false;
            apply.disabled=invalid || apply.getAttribute('aria-label')==='已应用';
          }
        }));
        const icon = widget.previewIcon?.(draft);
        if (icon) {
          const mark = node('span',null,'app-preview-icon');
          mark.setAttribute('role','img');
          mark.setAttribute('aria-label','配套 App 图标');
          mark.append(icon);
          actions.append(mark);
        }
        actions.append(apply);
        const error = node('output',null,'app-runtime-error');
        error.hidden=true;
        error.setAttribute('role','status');
        const frame = widget.draw(draft,previewGestures);
        let invalid = false;
        apply.disabled = true;
        frame.addEventListener('app-ready',()=>{ apply.disabled = invalid; });
        frame.addEventListener('app-error',()=>{ invalid = true; apply.disabled = true; });
        body.append(actions,error,frame);
      } catch(error) { body.append(node('p',error.message,'empty')); }
      return;
    }
    if(tab==='预览'&&widget&&ws.html){
      const stage = widget.draw(ws.html);
      widgetResize = new ResizeObserver(stage.alignWidgets);
      widgetResize.observe(stage);
      stage.toggleWidgetFullscreen=()=>reading(!dialog.classList.contains('reading'));
      const saveToLibrary = button(widget.previewAction(ws.html),guard(()=>widget.show(ws.html)));
      saveToLibrary.className='widget-save-preview';
      body.append(stage,saveToLibrary);
      return;
    }
    if(tab==='预览'){if(!ws.html){body.append(node('p','暂无设计稿','empty'));return}const frame=node('iframe');frame.title='界面预览';frame.setAttribute('sandbox','allow-scripts');frame.referrerPolicy='no-referrer';const captureScript=atob('IWZ1bmN0aW9uKHQsZSl7Im9iamVjdCI9PXR5cGVvZiBleHBvcnRzJiYidW5kZWZpbmVkIiE9dHlwZW9mIG1vZHVsZT9lKGV4cG9ydHMpOiJmdW5jdGlvbiI9PXR5cGVvZiBkZWZpbmUmJmRlZmluZS5hbWQ/ZGVmaW5lKFsiZXhwb3J0cyJdLGUpOmUoKHQ9InVuZGVmaW5lZCIhPXR5cGVvZiBnbG9iYWxUaGlzP2dsb2JhbFRoaXM6dHx8c2VsZikuaHRtbFRvSW1hZ2U9e30pfSh0aGlzLChmdW5jdGlvbih0KXsidXNlIHN0cmljdCI7ZnVuY3Rpb24gZSh0LGUsbixyKXtyZXR1cm4gbmV3KG58fChuPVByb21pc2UpKSgoZnVuY3Rpb24oaSxvKXtmdW5jdGlvbiB1KHQpe3RyeXthKHIubmV4dCh0KSl9Y2F0Y2godCl7byh0KX19ZnVuY3Rpb24gYyh0KXt0cnl7YShyLnRocm93KHQpKX1jYXRjaCh0KXtvKHQpfX1mdW5jdGlvbiBhKHQpe3ZhciBlO3QuZG9uZT9pKHQudmFsdWUpOihlPXQudmFsdWUsZSBpbnN0YW5jZW9mIG4/ZTpuZXcgbigoZnVuY3Rpb24odCl7dChlKX0pKSkudGhlbih1LGMpfWEoKHI9ci5hcHBseSh0LGV8fFtdKSkubmV4dCgpKX0pKX1mdW5jdGlvbiBuKHQsZSl7dmFyIG4scixpLG8sdT17bGFiZWw6MCxzZW50OmZ1bmN0aW9uKCl7aWYoMSZpWzBdKXRocm93IGlbMV07cmV0dXJuIGlbMV19LHRyeXM6W10sb3BzOltdfTtyZXR1cm4gbz17bmV4dDpjKDApLHRocm93OmMoMSkscmV0dXJuOmMoMil9LCJmdW5jdGlvbiI9PXR5cGVvZiBTeW1ib2wmJihvW1N5bWJvbC5pdGVyYXRvcl09ZnVuY3Rpb24oKXtyZXR1cm4gdGhpc30pLG87ZnVuY3Rpb24gYyhjKXtyZXR1cm4gZnVuY3Rpb24oYSl7cmV0dXJuIGZ1bmN0aW9uKGMpe2lmKG4pdGhyb3cgbmV3IFR5cGVFcnJvcigiR2VuZXJhdG9yIGlzIGFscmVhZHkgZXhlY3V0aW5nLiIpO2Zvcig7byYmKG89MCxjWzBdJiYodT0wKSksdTspdHJ5e2lmKG49MSxyJiYoaT0yJmNbMF0/ci5yZXR1cm46Y1swXT9yLnRocm93fHwoKGk9ci5yZXR1cm4pJiZpLmNhbGwociksMCk6ci5uZXh0KSYmIShpPWkuY2FsbChyLGNbMV0pKS5kb25lKXJldHVybiBpO3N3aXRjaChyPTAsaSYmKGM9WzImY1swXSxpLnZhbHVlXSksY1swXSl7Y2FzZSAwOmNhc2UgMTppPWM7YnJlYWs7Y2FzZSA0OnJldHVybiB1LmxhYmVsKysse3ZhbHVlOmNbMV0sZG9uZTohMX07Y2FzZSA1OnUubGFiZWwrKyxyPWNbMV0sYz1bMF07Y29udGludWU7Y2FzZSA3OmM9dS5vcHMucG9wKCksdS50cnlzLnBvcCgpO2NvbnRpbnVlO2RlZmF1bHQ6aWYoIShpPXUudHJ5cywoaT1pLmxlbmd0aD4wJiZpW2kubGVuZ3RoLTFdKXx8NiE9PWNbMF0mJjIhPT1jWzBdKSl7dT0wO2NvbnRpbnVlfWlmKDM9PT1jWzBdJiYoIWl8fGNbMV0+aVswXSYmY1sxXTxpWzNdKSl7dS5sYWJlbD1jWzFdO2JyZWFrfWlmKDY9PT1jWzBdJiZ1LmxhYmVsPGlbMV0pe3UubGFiZWw9aVsxXSxpPWM7YnJlYWt9aWYoaSYmdS5sYWJlbDxpWzJdKXt1LmxhYmVsPWlbMl0sdS5vcHMucHVzaChjKTticmVha31pWzJdJiZ1Lm9wcy5wb3AoKSx1LnRyeXMucG9wKCk7Y29udGludWV9Yz1lLmNhbGwodCx1KX1jYXRjaCh0KXtjPVs2LHRdLHI9MH1maW5hbGx5e249aT0wfWlmKDUmY1swXSl0aHJvdyBjWzFdO3JldHVybnt2YWx1ZTpjWzBdP2NbMV06dm9pZCAwLGRvbmU6ITB9fShbYyxhXSl9fX12YXIgcixpPShyPTAsZnVuY3Rpb24oKXtyZXR1cm4gcis9MSwidSIuY29uY2F0KCIwMDAwIi5jb25jYXQoKE1hdGgucmFuZG9tKCkqTWF0aC5wb3coMzYsNCk8PDApLnRvU3RyaW5nKDM2KSkuc2xpY2UoLTQpKS5jb25jYXQocil9KTtmdW5jdGlvbiBvKHQpe2Zvcih2YXIgZT1bXSxuPTAscj10Lmxlbmd0aDtuPHI7bisrKWUucHVzaCh0W25dKTtyZXR1cm4gZX12YXIgdT1udWxsO2Z1bmN0aW9uIGModCl7cmV0dXJuIHZvaWQgMD09PXQmJih0PXt9KSx1fHwodT10LmluY2x1ZGVTdHlsZVByb3BlcnRpZXM/dC5pbmNsdWRlU3R5bGVQcm9wZXJ0aWVzOm8od2luZG93LmdldENvbXB1dGVkU3R5bGUoZG9jdW1lbnQuZG9jdW1lbnRFbGVtZW50KSkpfWZ1bmN0aW9uIGEodCxlKXt2YXIgbj0odC5vd25lckRvY3VtZW50LmRlZmF1bHRWaWV3fHx3aW5kb3cpLmdldENvbXB1dGVkU3R5bGUodCkuZ2V0UHJvcGVydHlWYWx1ZShlKTtyZXR1cm4gbj9wYXJzZUZsb2F0KG4ucmVwbGFjZSgicHgiLCIiKSk6MH1mdW5jdGlvbiBzKHQsZSl7dm9pZCAwPT09ZSYmKGU9e30pO3ZhciBuLHIsaSxvPWUud2lkdGh8fChyPWEobj10LCJib3JkZXItbGVmdC13aWR0aCIpLGk9YShuLCJib3JkZXItcmlnaHQtd2lkdGgiKSxuLmNsaWVudFdpZHRoK3IraSksdT1lLmhlaWdodHx8ZnVuY3Rpb24odCl7dmFyIGU9YSh0LCJib3JkZXItdG9wLXdpZHRoIiksbj1hKHQsImJvcmRlci1ib3R0b20td2lkdGgiKTtyZXR1cm4gdC5jbGllbnRIZWlnaHQrZStufSh0KTtyZXR1cm57d2lkdGg6byxoZWlnaHQ6dX19dmFyIGw9MTYzODQ7ZnVuY3Rpb24gZih0LGUpe3JldHVybiB2b2lkIDA9PT1lJiYoZT17fSksdC50b0Jsb2I/bmV3IFByb21pc2UoKGZ1bmN0aW9uKG4pe3QudG9CbG9iKG4sZS50eXBlP2UudHlwZToiaW1hZ2UvcG5nIixlLnF1YWxpdHk/ZS5xdWFsaXR5OjEpfSkpOm5ldyBQcm9taXNlKChmdW5jdGlvbihuKXtmb3IodmFyIHI9d2luZG93LmF0b2IodC50b0RhdGFVUkwoZS50eXBlP2UudHlwZTp2b2lkIDAsZS5xdWFsaXR5P2UucXVhbGl0eTp2b2lkIDApLnNwbGl0KCIsIilbMV0pLGk9ci5sZW5ndGgsbz1uZXcgVWludDhBcnJheShpKSx1PTA7dTxpO3UrPTEpb1t1XT1yLmNoYXJDb2RlQXQodSk7bihuZXcgQmxvYihbb10se3R5cGU6ZS50eXBlP2UudHlwZToiaW1hZ2UvcG5nIn0pKX0pKX1mdW5jdGlvbiBoKHQpe3JldHVybiBuZXcgUHJvbWlzZSgoZnVuY3Rpb24oZSxuKXt2YXIgcj1uZXcgSW1hZ2U7ci5vbmxvYWQ9ZnVuY3Rpb24oKXtyLmRlY29kZSgpLnRoZW4oKGZ1bmN0aW9uKCl7cmVxdWVzdEFuaW1hdGlvbkZyYW1lKChmdW5jdGlvbigpe3JldHVybiBlKHIpfSkpfSkpfSxyLm9uZXJyb3I9bixyLmNyb3NzT3JpZ2luPSJhbm9ueW1vdXMiLHIuZGVjb2Rpbmc9ImFzeW5jIixyLnNyYz10fSkpfWZ1bmN0aW9uIGQodCl7cmV0dXJuIGUodGhpcyx2b2lkIDAsdm9pZCAwLChmdW5jdGlvbigpe3JldHVybiBuKHRoaXMsKGZ1bmN0aW9uKGUpe3JldHVyblsyLFByb21pc2UucmVzb2x2ZSgpLnRoZW4oKGZ1bmN0aW9uKCl7cmV0dXJuKG5ldyBYTUxTZXJpYWxpemVyKS5zZXJpYWxpemVUb1N0cmluZyh0KX0pKS50aGVuKGVuY29kZVVSSUNvbXBvbmVudCkudGhlbigoZnVuY3Rpb24odCl7cmV0dXJuImRhdGE6aW1hZ2Uvc3ZnK3htbDtjaGFyc2V0PXV0Zi04LCIuY29uY2F0KHQpfSkpXX0pKX0pKX1mdW5jdGlvbiB2KHQscixpKXtyZXR1cm4gZSh0aGlzLHZvaWQgMCx2b2lkIDAsKGZ1bmN0aW9uKCl7dmFyIGUsbyx1O3JldHVybiBuKHRoaXMsKGZ1bmN0aW9uKG4pe3JldHVybiBlPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIsbz1kb2N1bWVudC5jcmVhdGVFbGVtZW50TlMoZSwic3ZnIiksdT1kb2N1bWVudC5jcmVhdGVFbGVtZW50TlMoZSwiZm9yZWlnbk9iamVjdCIpLG8uc2V0QXR0cmlidXRlKCJ3aWR0aCIsIiIuY29uY2F0KHIpKSxvLnNldEF0dHJpYnV0ZSgiaGVpZ2h0IiwiIi5jb25jYXQoaSkpLG8uc2V0QXR0cmlidXRlKCJ2aWV3Qm94IiwiMCAwICIuY29uY2F0KHIsIiAiKS5jb25jYXQoaSkpLHUuc2V0QXR0cmlidXRlKCJ3aWR0aCIsIjEwMCUiKSx1LnNldEF0dHJpYnV0ZSgiaGVpZ2h0IiwiMTAwJSIpLHUuc2V0QXR0cmlidXRlKCJ4IiwiMCIpLHUuc2V0QXR0cmlidXRlKCJ5IiwiMCIpLHUuc2V0QXR0cmlidXRlKCJleHRlcm5hbFJlc291cmNlc1JlcXVpcmVkIiwidHJ1ZSIpLG8uYXBwZW5kQ2hpbGQodSksdS5hcHBlbmRDaGlsZCh0KSxbMixkKG8pXX0pKX0pKX12YXIgcD1mdW5jdGlvbih0LGUpe2lmKHQgaW5zdGFuY2VvZiBlKXJldHVybiEwO3ZhciBuPU9iamVjdC5nZXRQcm90b3R5cGVPZih0KTtyZXR1cm4gbnVsbCE9PW4mJihuLmNvbnN0cnVjdG9yLm5hbWU9PT1lLm5hbWV8fHAobixlKSl9O2Z1bmN0aW9uIGcodCxlLG4scil7dmFyIGk9Ii4iLmNvbmNhdCh0LCI6IikuY29uY2F0KGUpLG89bi5jc3NUZXh0P2Z1bmN0aW9uKHQpe3ZhciBlPXQuZ2V0UHJvcGVydHlWYWx1ZSgiY29udGVudCIpO3JldHVybiIiLmNvbmNhdCh0LmNzc1RleHQsIiBjb250ZW50OiAnIikuY29uY2F0KGUucmVwbGFjZSgvJ3wiL2csIiIpLCInOyIpfShuKTpmdW5jdGlvbih0LGUpe3JldHVybiBjKGUpLm1hcCgoZnVuY3Rpb24oZSl7dmFyIG49dC5nZXRQcm9wZXJ0eVZhbHVlKGUpLHI9dC5nZXRQcm9wZXJ0eVByaW9yaXR5KGUpO3JldHVybiIiLmNvbmNhdChlLCI6ICIpLmNvbmNhdChuKS5jb25jYXQocj8iICFpbXBvcnRhbnQiOiIiLCI7Iil9KSkuam9pbigiICIpfShuLHIpO3JldHVybiBkb2N1bWVudC5jcmVhdGVUZXh0Tm9kZSgiIi5jb25jYXQoaSwieyIpLmNvbmNhdChvLCJ9IikpfWZ1bmN0aW9uIG0odCxlLG4scil7dmFyIG89d2luZG93LmdldENvbXB1dGVkU3R5bGUodCxuKSx1PW8uZ2V0UHJvcGVydHlWYWx1ZSgiY29udGVudCIpO2lmKCIiIT09dSYmIm5vbmUiIT09dSl7dmFyIGM9aSgpO3RyeXtlLmNsYXNzTmFtZT0iIi5jb25jYXQoZS5jbGFzc05hbWUsIiAiKS5jb25jYXQoYyl9Y2F0Y2godCl7cmV0dXJufXZhciBhPWRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoInN0eWxlIik7YS5hcHBlbmRDaGlsZChnKGMsbixvLHIpKSxlLmFwcGVuZENoaWxkKGEpfX12YXIgdz0iYXBwbGljYXRpb24vZm9udC13b2ZmIix5PSJpbWFnZS9qcGVnIixiPXt3b2ZmOncsd29mZjI6dyx0dGY6ImFwcGxpY2F0aW9uL2ZvbnQtdHJ1ZXR5cGUiLGVvdDoiYXBwbGljYXRpb24vdm5kLm1zLWZvbnRvYmplY3QiLHBuZzoiaW1hZ2UvcG5nIixqcGc6eSxqcGVnOnksZ2lmOiJpbWFnZS9naWYiLHRpZmY6ImltYWdlL3RpZmYiLHN2ZzoiaW1hZ2Uvc3ZnK3htbCIsd2VicDoiaW1hZ2Uvd2VicCJ9O2Z1bmN0aW9uIFModCl7dmFyIGU9ZnVuY3Rpb24odCl7dmFyIGU9L1wuKFteLi9dKj8pJC9nLmV4ZWModCk7cmV0dXJuIGU/ZVsxXToiIn0odCkudG9Mb3dlckNhc2UoKTtyZXR1cm4gYltlXXx8IiJ9ZnVuY3Rpb24gRSh0KXtyZXR1cm4tMSE9PXQuc2VhcmNoKC9eKGRhdGE6KS8pfWZ1bmN0aW9uIHgodCxlKXtyZXR1cm4iZGF0YToiLmNvbmNhdChlLCI7YmFzZTY0LCIpLmNvbmNhdCh0KX1mdW5jdGlvbiBDKHQscixpKXtyZXR1cm4gZSh0aGlzLHZvaWQgMCx2b2lkIDAsKGZ1bmN0aW9uKCl7dmFyIGUsbztyZXR1cm4gbih0aGlzLChmdW5jdGlvbihuKXtzd2l0Y2gobi5sYWJlbCl7Y2FzZSAwOnJldHVybls0LGZldGNoKHQscildO2Nhc2UgMTppZig0MDQ9PT0oZT1uLnNlbnQoKSkuc3RhdHVzKXRocm93IG5ldyBFcnJvcignUmVzb3VyY2UgIicuY29uY2F0KGUudXJsLCciIG5vdCBmb3VuZCcpKTtyZXR1cm5bNCxlLmJsb2IoKV07Y2FzZSAyOnJldHVybiBvPW4uc2VudCgpLFsyLG5ldyBQcm9taXNlKChmdW5jdGlvbih0LG4pe3ZhciByPW5ldyBGaWxlUmVhZGVyO3Iub25lcnJvcj1uLHIub25sb2FkZW5kPWZ1bmN0aW9uKCl7dHJ5e3QoaSh7cmVzOmUscmVzdWx0OnIucmVzdWx0fSkpfWNhdGNoKHQpe24odCl9fSxyLnJlYWRBc0RhdGFVUkwobyl9KSldfX0pKX0pKX12YXIgUD17fTtmdW5jdGlvbiBSKHQscixpKXtyZXR1cm4gZSh0aGlzLHZvaWQgMCx2b2lkIDAsKGZ1bmN0aW9uKCl7dmFyIGUsbyx1LGMsYTtyZXR1cm4gbih0aGlzLChmdW5jdGlvbihuKXtzd2l0Y2gobi5sYWJlbCl7Y2FzZSAwOmlmKGU9ZnVuY3Rpb24odCxlLG4pe3ZhciByPXQucmVwbGFjZSgvXD8uKi8sIiIpO3JldHVybiBuJiYocj10KSwvdHRmfG90Znxlb3R8d29mZjI/L2kudGVzdChyKSYmKHI9ci5yZXBsYWNlKC8uKlwvLywiIikpLGU/IlsiLmNvbmNhdChlLCJdIikuY29uY2F0KHIpOnJ9KHQscixpLmluY2x1ZGVRdWVyeVBhcmFtcyksbnVsbCE9UFtlXSlyZXR1cm5bMixQW2VdXTtpLmNhY2hlQnVzdCYmKHQrPSgvXD8vLnRlc3QodCk/IiYiOiI/IikrKG5ldyBEYXRlKS5nZXRUaW1lKCkpLG4ubGFiZWw9MTtjYXNlIDE6cmV0dXJuIG4udHJ5cy5wdXNoKFsxLDMsLDRdKSxbNCxDKHQsaS5mZXRjaFJlcXVlc3RJbml0LChmdW5jdGlvbih0KXt2YXIgZT10LnJlcyxuPXQucmVzdWx0O3JldHVybiByfHwocj1lLmhlYWRlcnMuZ2V0KCJDb250ZW50LVR5cGUiKXx8IiIpLGZ1bmN0aW9uKHQpe3JldHVybiB0LnNwbGl0KC8sLylbMV19KG4pfSkpXTtjYXNlIDI6cmV0dXJuIHU9bi5zZW50KCksbz14KHUsciksWzMsNF07Y2FzZSAzOnJldHVybiBjPW4uc2VudCgpLG89aS5pbWFnZVBsYWNlaG9sZGVyfHwiIixhPSJGYWlsZWQgdG8gZmV0Y2ggcmVzb3VyY2U6ICIuY29uY2F0KHQpLGMmJihhPSJzdHJpbmciPT10eXBlb2YgYz9jOmMubWVzc2FnZSksYSYmY29uc29sZS53YXJuKGEpLFszLDRdO2Nhc2UgNDpyZXR1cm4gUFtlXT1vLFsyLG9dfX0pKX0pKX1mdW5jdGlvbiBUKHQpe3JldHVybiBlKHRoaXMsdm9pZCAwLHZvaWQgMCwoZnVuY3Rpb24oKXt2YXIgZTtyZXR1cm4gbih0aGlzLChmdW5jdGlvbihuKXtyZXR1cm4iZGF0YTosIj09PShlPXQudG9EYXRhVVJMKCkpP1syLHQuY2xvbmVOb2RlKCExKV06WzIsaChlKV19KSl9KSl9ZnVuY3Rpb24gQSh0LHIpe3JldHVybiBlKHRoaXMsdm9pZCAwLHZvaWQgMCwoZnVuY3Rpb24oKXt2YXIgZSxpLG8sdTtyZXR1cm4gbih0aGlzLChmdW5jdGlvbihuKXtzd2l0Y2gobi5sYWJlbCl7Y2FzZSAwOnJldHVybiB0LmN1cnJlbnRTcmM/KGU9ZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgiY2FudmFzIiksaT1lLmdldENvbnRleHQoIjJkIiksZS53aWR0aD10LmNsaWVudFdpZHRoLGUuaGVpZ2h0PXQuY2xpZW50SGVpZ2h0LG51bGw9PWl8fGkuZHJhd0ltYWdlKHQsMCwwLGUud2lkdGgsZS5oZWlnaHQpLFsyLGgoZS50b0RhdGFVUkwoKSldKToobz10LnBvc3Rlcix1PVMobyksWzQsUihvLHUscildKTtjYXNlIDE6cmV0dXJuWzIsaChuLnNlbnQoKSldfX0pKX0pKX1mdW5jdGlvbiBrKHQscil7dmFyIGk7cmV0dXJuIGUodGhpcyx2b2lkIDAsdm9pZCAwLChmdW5jdGlvbigpe3JldHVybiBuKHRoaXMsKGZ1bmN0aW9uKGUpe3N3aXRjaChlLmxhYmVsKXtjYXNlIDA6cmV0dXJuIGUudHJ5cy5wdXNoKFswLDMsLDRdKSwobnVsbD09PShpPW51bGw9PXQ/dm9pZCAwOnQuY29udGVudERvY3VtZW50KXx8dm9pZCAwPT09aT92b2lkIDA6aS5ib2R5KT9bNCxJKHQuY29udGVudERvY3VtZW50LmJvZHksciwhMCldOlszLDJdO2Nhc2UgMTpyZXR1cm5bMixlLnNlbnQoKV07Y2FzZSAyOnJldHVyblszLDRdO2Nhc2UgMzpyZXR1cm4gZS5zZW50KCksWzMsNF07Y2FzZSA0OnJldHVyblsyLHQuY2xvbmVOb2RlKCExKV19fSkpfSkpfXZhciBMPWZ1bmN0aW9uKHQpe3JldHVybiBudWxsIT10LnRhZ05hbWUmJiJTVkciPT09dC50YWdOYW1lLnRvVXBwZXJDYXNlKCl9O2Z1bmN0aW9uIE4odCxlLG4pe3JldHVybiBwKGUsRWxlbWVudCkmJihmdW5jdGlvbih0LGUsbil7dmFyIHI9ZS5zdHlsZTtpZihyKXt2YXIgaT13aW5kb3cuZ2V0Q29tcHV0ZWRTdHlsZSh0KTtpLmNzc1RleHQ/KHIuY3NzVGV4dD1pLmNzc1RleHQsci50cmFuc2Zvcm1PcmlnaW49aS50cmFuc2Zvcm1PcmlnaW4pOmMobikuZm9yRWFjaCgoZnVuY3Rpb24obil7dmFyIG89aS5nZXRQcm9wZXJ0eVZhbHVlKG4pO2lmKCJmb250LXNpemUiPT09biYmby5lbmRzV2l0aCgicHgiKSl7dmFyIHU9TWF0aC5mbG9vcihwYXJzZUZsb2F0KG8uc3Vic3RyaW5nKDAsby5sZW5ndGgtMikpKS0uMTtvPSIiLmNvbmNhdCh1LCJweCIpfXAodCxIVE1MSUZyYW1lRWxlbWVudCkmJiJkaXNwbGF5Ij09PW4mJiJpbmxpbmUiPT09byYmKG89ImJsb2NrIiksImQiPT09biYmZS5nZXRBdHRyaWJ1dGUoImQiKSYmKG89InBhdGgoIi5jb25jYXQoZS5nZXRBdHRyaWJ1dGUoImQiKSwiKSIpKSxyLnNldFByb3BlcnR5KG4sbyxpLmdldFByb3BlcnR5UHJpb3JpdHkobikpfSkpfX0odCxlLG4pLGZ1bmN0aW9uKHQsZSxuKXttKHQsZSwiOmJlZm9yZSIsbiksbSh0LGUsIjphZnRlciIsbil9KHQsZSxuKSxmdW5jdGlvbih0LGUpe3AodCxIVE1MVGV4dEFyZWFFbGVtZW50KSYmKGUuaW5uZXJIVE1MPXQudmFsdWUpLHAodCxIVE1MSW5wdXRFbGVtZW50KSYmZS5zZXRBdHRyaWJ1dGUoInZhbHVlIix0LnZhbHVlKX0odCxlKSxmdW5jdGlvbih0LGUpe2lmKHAodCxIVE1MU2VsZWN0RWxlbWVudCkpe3ZhciBuPWUscj1BcnJheS5mcm9tKG4uY2hpbGRyZW4pLmZpbmQoKGZ1bmN0aW9uKGUpe3JldHVybiB0LnZhbHVlPT09ZS5nZXRBdHRyaWJ1dGUoInZhbHVlIil9KSk7ciYmci5zZXRBdHRyaWJ1dGUoInNlbGVjdGVkIiwiIil9fSh0LGUpKSxlfWZ1bmN0aW9uIEkodCxyLGkpe3JldHVybiBlKHRoaXMsdm9pZCAwLHZvaWQgMCwoZnVuY3Rpb24oKXtyZXR1cm4gbih0aGlzLChmdW5jdGlvbih1KXtyZXR1cm4gaXx8IXIuZmlsdGVyfHxyLmZpbHRlcih0KT9bMixQcm9taXNlLnJlc29sdmUodCkudGhlbigoZnVuY3Rpb24odCl7cmV0dXJuIGZ1bmN0aW9uKHQscil7cmV0dXJuIGUodGhpcyx2b2lkIDAsdm9pZCAwLChmdW5jdGlvbigpe3JldHVybiBuKHRoaXMsKGZ1bmN0aW9uKGUpe3JldHVybiBwKHQsSFRNTENhbnZhc0VsZW1lbnQpP1syLFQodCldOnAodCxIVE1MVmlkZW9FbGVtZW50KT9bMixBKHQscildOnAodCxIVE1MSUZyYW1lRWxlbWVudCk/WzIsayh0LHIpXTpbMix0LmNsb25lTm9kZShMKHQpKV19KSl9KSl9KHQscil9KSkudGhlbigoZnVuY3Rpb24oaSl7cmV0dXJuIGZ1bmN0aW9uKHQscixpKXt2YXIgdSxjO3JldHVybiBlKHRoaXMsdm9pZCAwLHZvaWQgMCwoZnVuY3Rpb24oKXt2YXIgZTtyZXR1cm4gbih0aGlzLChmdW5jdGlvbihuKXtzd2l0Y2gobi5sYWJlbCl7Y2FzZSAwOnJldHVybiBMKHIpP1syLHJdOihlPVtdLDA9PT0oZT1udWxsIT0oYT10KS50YWdOYW1lJiYiU0xPVCI9PT1hLnRhZ05hbWUudG9VcHBlckNhc2UoKSYmdC5hc3NpZ25lZE5vZGVzP28odC5hc3NpZ25lZE5vZGVzKCkpOnAodCxIVE1MSUZyYW1lRWxlbWVudCkmJihudWxsPT09KHU9dC5jb250ZW50RG9jdW1lbnQpfHx2b2lkIDA9PT11P3ZvaWQgMDp1LmJvZHkpP28odC5jb250ZW50RG9jdW1lbnQuYm9keS5jaGlsZE5vZGVzKTpvKChudWxsIT09KGM9dC5zaGFkb3dSb290KSYmdm9pZCAwIT09Yz9jOnQpLmNoaWxkTm9kZXMpKS5sZW5ndGh8fHAodCxIVE1MVmlkZW9FbGVtZW50KT9bMixyXTpbNCxlLnJlZHVjZSgoZnVuY3Rpb24odCxlKXtyZXR1cm4gdC50aGVuKChmdW5jdGlvbigpe3JldHVybiBJKGUsaSl9KSkudGhlbigoZnVuY3Rpb24odCl7dCYmci5hcHBlbmRDaGlsZCh0KX0pKX0pLFByb21pc2UucmVzb2x2ZSgpKV0pO2Nhc2UgMTpyZXR1cm4gbi5zZW50KCksWzIscl19dmFyIGF9KSl9KSl9KHQsaSxyKX0pKS50aGVuKChmdW5jdGlvbihlKXtyZXR1cm4gTih0LGUscil9KSkudGhlbigoZnVuY3Rpb24odCl7cmV0dXJuIGZ1bmN0aW9uKHQscil7cmV0dXJuIGUodGhpcyx2b2lkIDAsdm9pZCAwLChmdW5jdGlvbigpe3ZhciBlLGksbyx1LGMsYSxzLGwsZixoLGQsdixwO3JldHVybiBuKHRoaXMsKGZ1bmN0aW9uKG4pe3N3aXRjaChuLmxhYmVsKXtjYXNlIDA6aWYoMD09PShlPXQucXVlcnlTZWxlY3RvckFsbD90LnF1ZXJ5U2VsZWN0b3JBbGwoInVzZSIpOltdKS5sZW5ndGgpcmV0dXJuWzIsdF07aT17fSxwPTAsbi5sYWJlbD0xO2Nhc2UgMTpyZXR1cm4gcDxlLmxlbmd0aD8obz1lW3BdLCh1PW8uZ2V0QXR0cmlidXRlKCJ4bGluazpocmVmIikpPyhjPXQucXVlcnlTZWxlY3Rvcih1KSxhPWRvY3VtZW50LnF1ZXJ5U2VsZWN0b3IodSksY3x8IWF8fGlbdV0/WzMsM106KHM9aSxsPXUsWzQsSShhLHIsITApXSkpOlszLDNdKTpbMyw0XTtjYXNlIDI6c1tsXT1uLnNlbnQoKSxuLmxhYmVsPTM7Y2FzZSAzOnJldHVybiBwKyssWzMsMV07Y2FzZSA0OmlmKChmPU9iamVjdC52YWx1ZXMoaSkpLmxlbmd0aCl7Zm9yKGg9Imh0dHA6Ly93d3cudzMub3JnLzE5OTkveGh0bWwiLChkPWRvY3VtZW50LmNyZWF0ZUVsZW1lbnROUyhoLCJzdmciKSkuc2V0QXR0cmlidXRlKCJ4bWxucyIsaCksZC5zdHlsZS5wb3NpdGlvbj0iYWJzb2x1dGUiLGQuc3R5bGUud2lkdGg9IjAiLGQuc3R5bGUuaGVpZ2h0PSIwIixkLnN0eWxlLm92ZXJmbG93PSJoaWRkZW4iLGQuc3R5bGUuZGlzcGxheT0ibm9uZSIsdj1kb2N1bWVudC5jcmVhdGVFbGVtZW50TlMoaCwiZGVmcyIpLGQuYXBwZW5kQ2hpbGQodikscD0wO3A8Zi5sZW5ndGg7cCsrKXYuYXBwZW5kQ2hpbGQoZltwXSk7dC5hcHBlbmRDaGlsZChkKX1yZXR1cm5bMix0XX19KSl9KSl9KHQscil9KSldOlsyLG51bGxdfSkpfSkpfXZhciBEPS91cmxcKChbJyJdPykoW14nIl0rPylcMVwpL2csSD0vdXJsXChbXildK1wpXHMqZm9ybWF0XCgoWyInXT8pKFteIiddKylcMVwpL2csTT0vc3JjOlxzKig/OnVybFwoW14pXStcKVxzKmZvcm1hdFwoW14pXStcKVssO11ccyopKy9nO2Z1bmN0aW9uIEYodCxyLGksbyx1KXtyZXR1cm4gZSh0aGlzLHZvaWQgMCx2b2lkIDAsKGZ1bmN0aW9uKCl7dmFyIGUsYyxhLHM7cmV0dXJuIG4odGhpcywoZnVuY3Rpb24obil7c3dpdGNoKG4ubGFiZWwpe2Nhc2UgMDpyZXR1cm4gbi50cnlzLnB1c2goWzAsNSwsNl0pLGU9aT9mdW5jdGlvbih0LGUpe2lmKHQubWF0Y2goL15bYS16XSs6XC9cLy9pKSlyZXR1cm4gdDtpZih0Lm1hdGNoKC9eXC9cLy8pKXJldHVybiB3aW5kb3cubG9jYXRpb24ucHJvdG9jb2wrdDtpZih0Lm1hdGNoKC9eW2Etel0rOi9pKSlyZXR1cm4gdDt2YXIgbj1kb2N1bWVudC5pbXBsZW1lbnRhdGlvbi5jcmVhdGVIVE1MRG9jdW1lbnQoKSxyPW4uY3JlYXRlRWxlbWVudCgiYmFzZSIpLGk9bi5jcmVhdGVFbGVtZW50KCJhIik7cmV0dXJuIG4uaGVhZC5hcHBlbmRDaGlsZChyKSxuLmJvZHkuYXBwZW5kQ2hpbGQoaSksZSYmKHIuaHJlZj1lKSxpLmhyZWY9dCxpLmhyZWZ9KHIsaSk6cixjPVMociksYT12b2lkIDAsdT9bNCx1KGUpXTpbMywyXTtjYXNlIDE6cmV0dXJuIHM9bi5zZW50KCksYT14KHMsYyksWzMsNF07Y2FzZSAyOnJldHVybls0LFIoZSxjLG8pXTtjYXNlIDM6YT1uLnNlbnQoKSxuLmxhYmVsPTQ7Y2FzZSA0OnJldHVyblsyLHQucmVwbGFjZSgobD1yLGY9bC5yZXBsYWNlKC8oWy4qKz9eJHt9KCl8XFtcXVwvXFxdKS9nLCJcXCQxIiksbmV3IFJlZ0V4cCgiKHVybFxcKFsnXCJdPykoIi5jb25jYXQoZiwiKShbJ1wiXT9cXCkpIiksImciKSksIiQxIi5jb25jYXQoYSwiJDMiKSldO2Nhc2UgNTpyZXR1cm4gbi5zZW50KCksWzMsNl07Y2FzZSA2OnJldHVyblsyLHRdfXZhciBsLGZ9KSl9KSl9ZnVuY3Rpb24gVih0KXtyZXR1cm4tMSE9PXQuc2VhcmNoKEQpfWZ1bmN0aW9uIHEodCxyLGkpe3JldHVybiBlKHRoaXMsdm9pZCAwLHZvaWQgMCwoZnVuY3Rpb24oKXt2YXIgZSxvO3JldHVybiBuKHRoaXMsKGZ1bmN0aW9uKG4pe3JldHVybiBWKHQpPyhlPWZ1bmN0aW9uKHQsZSl7dmFyIG49ZS5wcmVmZXJyZWRGb250Rm9ybWF0O3JldHVybiBuP3QucmVwbGFjZShNLChmdW5jdGlvbih0KXtmb3IoOzspe3ZhciBlPUguZXhlYyh0KXx8W10scj1lWzBdLGk9ZVsyXTtpZighaSlyZXR1cm4iIjtpZihpPT09bilyZXR1cm4ic3JjOiAiLmNvbmNhdChyLCI7Iil9fSkpOnR9KHQsaSksbz1mdW5jdGlvbih0KXt2YXIgZT1bXTtyZXR1cm4gdC5yZXBsYWNlKEQsKGZ1bmN0aW9uKHQsbixyKXtyZXR1cm4gZS5wdXNoKHIpLHR9KSksZS5maWx0ZXIoKGZ1bmN0aW9uKHQpe3JldHVybiFFKHQpfSkpfShlKSxbMixvLnJlZHVjZSgoZnVuY3Rpb24odCxlKXtyZXR1cm4gdC50aGVuKChmdW5jdGlvbih0KXtyZXR1cm4gRih0LGUscixpKX0pKX0pLFByb21pc2UucmVzb2x2ZShlKSldKTpbMix0XX0pKX0pKX1mdW5jdGlvbiBVKHQscixpKXt2YXIgbztyZXR1cm4gZSh0aGlzLHZvaWQgMCx2b2lkIDAsKGZ1bmN0aW9uKCl7dmFyIGUsdTtyZXR1cm4gbih0aGlzLChmdW5jdGlvbihuKXtzd2l0Y2gobi5sYWJlbCl7Y2FzZSAwOnJldHVybihlPW51bGw9PT0obz1yLnN0eWxlKXx8dm9pZCAwPT09bz92b2lkIDA6by5nZXRQcm9wZXJ0eVZhbHVlKHQpKT9bNCxxKGUsbnVsbCxpKV06WzMsMl07Y2FzZSAxOnJldHVybiB1PW4uc2VudCgpLHIuc3R5bGUuc2V0UHJvcGVydHkodCx1LHIuc3R5bGUuZ2V0UHJvcGVydHlQcmlvcml0eSh0KSksWzIsITBdO2Nhc2UgMjpyZXR1cm5bMiwhMV19fSkpfSkpfWZ1bmN0aW9uIGoodCxyKXtyZXR1cm4gZSh0aGlzLHZvaWQgMCx2b2lkIDAsKGZ1bmN0aW9uKCl7dmFyIGUsaTtyZXR1cm4gbih0aGlzLChmdW5jdGlvbihuKXtzd2l0Y2gobi5sYWJlbCl7Y2FzZSAwOnJldHVybls0LFUoImJhY2tncm91bmQiLHQscildO2Nhc2UgMTpyZXR1cm4gbi5zZW50KCk/WzMsM106WzQsVSgiYmFja2dyb3VuZC1pbWFnZSIsdCxyKV07Y2FzZSAyOm4uc2VudCgpLG4ubGFiZWw9MztjYXNlIDM6cmV0dXJuWzQsVSgibWFzayIsdCxyKV07Y2FzZSA0OnJldHVybihpPW4uc2VudCgpKT9bMyw2XTpbNCxVKCItd2Via2l0LW1hc2siLHQscildO2Nhc2UgNTppPW4uc2VudCgpLG4ubGFiZWw9NjtjYXNlIDY6cmV0dXJuKGU9aSk/WzMsOF06WzQsVSgibWFzay1pbWFnZSIsdCxyKV07Y2FzZSA3OmU9bi5zZW50KCksbi5sYWJlbD04O2Nhc2UgODpyZXR1cm4gZT9bMywxMF06WzQsVSgiLXdlYmtpdC1tYXNrLWltYWdlIix0LHIpXTtjYXNlIDk6bi5zZW50KCksbi5sYWJlbD0xMDtjYXNlIDEwOnJldHVyblsyXX19KSl9KSl9ZnVuY3Rpb24gTyh0LHIpe3JldHVybiBlKHRoaXMsdm9pZCAwLHZvaWQgMCwoZnVuY3Rpb24oKXt2YXIgZSxpLG87cmV0dXJuIG4odGhpcywoZnVuY3Rpb24obil7c3dpdGNoKG4ubGFiZWwpe2Nhc2UgMDpyZXR1cm4oZT1wKHQsSFRNTEltYWdlRWxlbWVudCkpJiYhRSh0LnNyYyl8fHAodCxTVkdJbWFnZUVsZW1lbnQpJiYhRSh0LmhyZWYuYmFzZVZhbCk/WzQsUihpPWU/dC5zcmM6dC5ocmVmLmJhc2VWYWwsUyhpKSxyKV06WzJdO2Nhc2UgMTpyZXR1cm4gbz1uLnNlbnQoKSxbNCxuZXcgUHJvbWlzZSgoZnVuY3Rpb24obixpKXt0Lm9ubG9hZD1uLHQub25lcnJvcj1yLm9uSW1hZ2VFcnJvckhhbmRsZXI/ZnVuY3Rpb24oKXtmb3IodmFyIHQ9W10sZT0wO2U8YXJndW1lbnRzLmxlbmd0aDtlKyspdFtlXT1hcmd1bWVudHNbZV07dHJ5e24oci5vbkltYWdlRXJyb3JIYW5kbGVyLmFwcGx5KHIsdCkpfWNhdGNoKHQpe2kodCl9fTppO3ZhciB1PXQ7dS5kZWNvZGUmJih1LmRlY29kZT1uKSwibGF6eSI9PT11LmxvYWRpbmcmJih1LmxvYWRpbmc9ImVhZ2VyIiksZT8odC5zcmNzZXQ9IiIsdC5zcmM9byk6dC5ocmVmLmJhc2VWYWw9b30pKV07Y2FzZSAyOnJldHVybiBuLnNlbnQoKSxbMl19fSkpfSkpfWZ1bmN0aW9uIEIodCxyKXtyZXR1cm4gZSh0aGlzLHZvaWQgMCx2b2lkIDAsKGZ1bmN0aW9uKCl7dmFyIGUsaTtyZXR1cm4gbih0aGlzLChmdW5jdGlvbihuKXtzd2l0Y2gobi5sYWJlbCl7Y2FzZSAwOnJldHVybiBlPW8odC5jaGlsZE5vZGVzKSxpPWUubWFwKChmdW5jdGlvbih0KXtyZXR1cm4geih0LHIpfSkpLFs0LFByb21pc2UuYWxsKGkpLnRoZW4oKGZ1bmN0aW9uKCl7cmV0dXJuIHR9KSldO2Nhc2UgMTpyZXR1cm4gbi5zZW50KCksWzJdfX0pKX0pKX1mdW5jdGlvbiB6KHQscil7cmV0dXJuIGUodGhpcyx2b2lkIDAsdm9pZCAwLChmdW5jdGlvbigpe3JldHVybiBuKHRoaXMsKGZ1bmN0aW9uKGUpe3N3aXRjaChlLmxhYmVsKXtjYXNlIDA6cmV0dXJuIHAodCxFbGVtZW50KT9bNCxqKHQscildOlszLDRdO2Nhc2UgMTpyZXR1cm4gZS5zZW50KCksWzQsTyh0LHIpXTtjYXNlIDI6cmV0dXJuIGUuc2VudCgpLFs0LEIodCxyKV07Y2FzZSAzOmUuc2VudCgpLGUubGFiZWw9NDtjYXNlIDQ6cmV0dXJuWzJdfX0pKX0pKX12YXIgVz17fTtmdW5jdGlvbiAkKHQpe3JldHVybiBlKHRoaXMsdm9pZCAwLHZvaWQgMCwoZnVuY3Rpb24oKXt2YXIgZSxyO3JldHVybiBuKHRoaXMsKGZ1bmN0aW9uKG4pe3N3aXRjaChuLmxhYmVsKXtjYXNlIDA6cmV0dXJuIG51bGwhPShlPVdbdF0pP1syLGVdOls0LGZldGNoKHQpXTtjYXNlIDE6cmV0dXJuWzQsbi5zZW50KCkudGV4dCgpXTtjYXNlIDI6cmV0dXJuIHI9bi5zZW50KCksZT17dXJsOnQsY3NzVGV4dDpyfSxXW3RdPWUsWzIsZV19fSkpfSkpfWZ1bmN0aW9uIEcodCxyKXtyZXR1cm4gZSh0aGlzLHZvaWQgMCx2b2lkIDAsKGZ1bmN0aW9uKCl7dmFyIGksbyx1LGMsYT10aGlzO3JldHVybiBuKHRoaXMsKGZ1bmN0aW9uKHMpe3JldHVybiBpPXQuY3NzVGV4dCxvPS91cmxcKFsiJ10/KFteIicpXSspWyInXT9cKS9nLHU9aS5tYXRjaCgvdXJsXChbXildK1wpL2cpfHxbXSxjPXUubWFwKChmdW5jdGlvbih1KXtyZXR1cm4gZShhLHZvaWQgMCx2b2lkIDAsKGZ1bmN0aW9uKCl7dmFyIGU7cmV0dXJuIG4odGhpcywoZnVuY3Rpb24obil7cmV0dXJuKGU9dS5yZXBsYWNlKG8sIiQxIikpLnN0YXJ0c1dpdGgoImh0dHBzOi8vIil8fChlPW5ldyBVUkwoZSx0LnVybCkuaHJlZiksWzIsQyhlLHIuZmV0Y2hSZXF1ZXN0SW5pdCwoZnVuY3Rpb24odCl7dmFyIGU9dC5yZXN1bHQ7cmV0dXJuIGk9aS5yZXBsYWNlKHUsInVybCgiLmNvbmNhdChlLCIpIikpLFt1LGVdfSkpXX0pKX0pKX0pKSxbMixQcm9taXNlLmFsbChjKS50aGVuKChmdW5jdGlvbigpe3JldHVybiBpfSkpXX0pKX0pKX1mdW5jdGlvbiBfKHQpe2lmKG51bGw9PXQpcmV0dXJuW107Zm9yKHZhciBlPVtdLG49dC5yZXBsYWNlKC8oXC9cKltcc1xTXSo/XCpcLykvZ2ksIiIpLHI9bmV3IFJlZ0V4cCgiKChALio/a2V5ZnJhbWVzIFtcXHNcXFNdKj8peyhbXFxzXFxTXSo/fVxccyo/KX0pIiwiZ2kiKTs7KXtpZihudWxsPT09KHU9ci5leGVjKG4pKSlicmVhaztlLnB1c2godVswXSl9bj1uLnJlcGxhY2UociwiIik7Zm9yKHZhciBpPS9AaW1wb3J0W1xzXFNdKj91cmxcKFteKV0qXClbXHNcU10qPzsvZ2ksbz1uZXcgUmVnRXhwKCIoKFxccyo/KD86XFwvXFwqW1xcc1xcU10qP1xcKlxcLyk/XFxzKj9AbWVkaWFbXFxzXFxTXSo/KXsoW1xcc1xcU10qPyl9XFxzKj99KXwoKFtcXHNcXFNdKj8peyhbXFxzXFxTXSo/KX0pIiwiZ2kiKTs7KXt2YXIgdTtpZihudWxsPT09KHU9aS5leGVjKG4pKSl7aWYobnVsbD09PSh1PW8uZXhlYyhuKSkpYnJlYWs7aS5sYXN0SW5kZXg9by5sYXN0SW5kZXh9ZWxzZSBvLmxhc3RJbmRleD1pLmxhc3RJbmRleDtlLnB1c2godVswXSl9cmV0dXJuIGV9ZnVuY3Rpb24gSih0LHIpe3JldHVybiBlKHRoaXMsdm9pZCAwLHZvaWQgMCwoZnVuY3Rpb24oKXt2YXIgZSxpO3JldHVybiBuKHRoaXMsKGZ1bmN0aW9uKG4pe3JldHVybiBlPVtdLGk9W10sdC5mb3JFYWNoKChmdW5jdGlvbihlKXtpZigiY3NzUnVsZXMiaW4gZSl0cnl7byhlLmNzc1J1bGVzfHxbXSkuZm9yRWFjaCgoZnVuY3Rpb24odCxuKXtpZih0LnR5cGU9PT1DU1NSdWxlLklNUE9SVF9SVUxFKXt2YXIgbz1uKzEsdT0kKHQuaHJlZikudGhlbigoZnVuY3Rpb24odCl7cmV0dXJuIEcodCxyKX0pKS50aGVuKChmdW5jdGlvbih0KXtyZXR1cm4gXyh0KS5mb3JFYWNoKChmdW5jdGlvbih0KXt0cnl7ZS5pbnNlcnRSdWxlKHQsdC5zdGFydHNXaXRoKCJAaW1wb3J0Iik/bys9MTplLmNzc1J1bGVzLmxlbmd0aCl9Y2F0Y2goZSl7Y29uc29sZS5lcnJvcigiRXJyb3IgaW5zZXJ0aW5nIHJ1bGUgZnJvbSByZW1vdGUgY3NzIix7cnVsZTp0LGVycm9yOmV9KX19KSl9KSkuY2F0Y2goKGZ1bmN0aW9uKHQpe2NvbnNvbGUuZXJyb3IoIkVycm9yIGxvYWRpbmcgcmVtb3RlIGNzcyIsdC50b1N0cmluZygpKX0pKTtpLnB1c2godSl9fSkpfWNhdGNoKG8pe3ZhciBuPXQuZmluZCgoZnVuY3Rpb24odCl7cmV0dXJuIG51bGw9PXQuaHJlZn0pKXx8ZG9jdW1lbnQuc3R5bGVTaGVldHNbMF07bnVsbCE9ZS5ocmVmJiZpLnB1c2goJChlLmhyZWYpLnRoZW4oKGZ1bmN0aW9uKHQpe3JldHVybiBHKHQscil9KSkudGhlbigoZnVuY3Rpb24odCl7cmV0dXJuIF8odCkuZm9yRWFjaCgoZnVuY3Rpb24odCl7bi5pbnNlcnRSdWxlKHQsbi5jc3NSdWxlcy5sZW5ndGgpfSkpfSkpLmNhdGNoKChmdW5jdGlvbih0KXtjb25zb2xlLmVycm9yKCJFcnJvciBsb2FkaW5nIHJlbW90ZSBzdHlsZXNoZWV0Iix0KX0pKSksY29uc29sZS5lcnJvcigiRXJyb3IgaW5saW5pbmcgcmVtb3RlIGNzcyBmaWxlIixvKX19KSksWzIsUHJvbWlzZS5hbGwoaSkudGhlbigoZnVuY3Rpb24oKXtyZXR1cm4gdC5mb3JFYWNoKChmdW5jdGlvbih0KXtpZigiY3NzUnVsZXMiaW4gdCl0cnl7byh0LmNzc1J1bGVzfHxbXSkuZm9yRWFjaCgoZnVuY3Rpb24odCl7ZS5wdXNoKHQpfSkpfWNhdGNoKGUpe2NvbnNvbGUuZXJyb3IoIkVycm9yIHdoaWxlIHJlYWRpbmcgQ1NTIHJ1bGVzIGZyb20gIi5jb25jYXQodC5ocmVmKSxlKX19KSksZX0pKV19KSl9KSl9ZnVuY3Rpb24gUSh0KXtyZXR1cm4gdC5maWx0ZXIoKGZ1bmN0aW9uKHQpe3JldHVybiB0LnR5cGU9PT1DU1NSdWxlLkZPTlRfRkFDRV9SVUxFfSkpLmZpbHRlcigoZnVuY3Rpb24odCl7cmV0dXJuIFYodC5zdHlsZS5nZXRQcm9wZXJ0eVZhbHVlKCJzcmMiKSl9KSl9ZnVuY3Rpb24gWCh0LHIpe3JldHVybiBlKHRoaXMsdm9pZCAwLHZvaWQgMCwoZnVuY3Rpb24oKXtyZXR1cm4gbih0aGlzLChmdW5jdGlvbihlKXtzd2l0Y2goZS5sYWJlbCl7Y2FzZSAwOmlmKG51bGw9PXQub3duZXJEb2N1bWVudCl0aHJvdyBuZXcgRXJyb3IoIlByb3ZpZGVkIGVsZW1lbnQgaXMgbm90IHdpdGhpbiBhIERvY3VtZW50Iik7cmV0dXJuWzQsSihvKHQub3duZXJEb2N1bWVudC5zdHlsZVNoZWV0cykscildO2Nhc2UgMTpyZXR1cm5bMixRKGUuc2VudCgpKV19fSkpfSkpfWZ1bmN0aW9uIEsodCl7cmV0dXJuIHQudHJpbSgpLnJlcGxhY2UoL1siJ10vZywiIil9ZnVuY3Rpb24gWSh0LHIpe3JldHVybiBlKHRoaXMsdm9pZCAwLHZvaWQgMCwoZnVuY3Rpb24oKXt2YXIgZSxpO3JldHVybiBuKHRoaXMsKGZ1bmN0aW9uKG4pe3N3aXRjaChuLmxhYmVsKXtjYXNlIDA6cmV0dXJuWzQsWCh0LHIpXTtjYXNlIDE6cmV0dXJuIGU9bi5zZW50KCksaT1mdW5jdGlvbih0KXt2YXIgZT1uZXcgU2V0O3JldHVybiBmdW5jdGlvbiB0KG4peyhuLnN0eWxlLmZvbnRGYW1pbHl8fGdldENvbXB1dGVkU3R5bGUobikuZm9udEZhbWlseSkuc3BsaXQoIiwiKS5mb3JFYWNoKChmdW5jdGlvbih0KXtlLmFkZChLKHQpKX0pKSxBcnJheS5mcm9tKG4uY2hpbGRyZW4pLmZvckVhY2goKGZ1bmN0aW9uKGUpe2UgaW5zdGFuY2VvZiBIVE1MRWxlbWVudCYmdChlKX0pKX0odCksZX0odCksWzQsUHJvbWlzZS5hbGwoZS5maWx0ZXIoKGZ1bmN0aW9uKHQpe3JldHVybiBpLmhhcyhLKHQuc3R5bGUuZm9udEZhbWlseSkpfSkpLm1hcCgoZnVuY3Rpb24odCl7dmFyIGU9dC5wYXJlbnRTdHlsZVNoZWV0P3QucGFyZW50U3R5bGVTaGVldC5ocmVmOm51bGw7cmV0dXJuIHEodC5jc3NUZXh0LGUscil9KSkpXTtjYXNlIDI6cmV0dXJuWzIsbi5zZW50KCkuam9pbigiXG4iKV19fSkpfSkpfWZ1bmN0aW9uIFoodCxyKXtyZXR1cm4gZSh0aGlzLHZvaWQgMCx2b2lkIDAsKGZ1bmN0aW9uKCl7dmFyIGUsaSxvLHUsYztyZXR1cm4gbih0aGlzLChmdW5jdGlvbihuKXtzd2l0Y2gobi5sYWJlbCl7Y2FzZSAwOnJldHVybiBudWxsPT1yLmZvbnRFbWJlZENTUz9bMywxXTooaT1yLmZvbnRFbWJlZENTUyxbMyw1XSk7Y2FzZSAxOnJldHVybiByLnNraXBGb250cz8obz1udWxsLFszLDRdKTpbMywyXTtjYXNlIDI6cmV0dXJuWzQsWSh0LHIpXTtjYXNlIDM6bz1uLnNlbnQoKSxuLmxhYmVsPTQ7Y2FzZSA0Omk9byxuLmxhYmVsPTU7Y2FzZSA1OnJldHVybihlPWkpJiYodT1kb2N1bWVudC5jcmVhdGVFbGVtZW50KCJzdHlsZSIpLGM9ZG9jdW1lbnQuY3JlYXRlVGV4dE5vZGUoZSksdS5hcHBlbmRDaGlsZChjKSx0LmZpcnN0Q2hpbGQ/dC5pbnNlcnRCZWZvcmUodSx0LmZpcnN0Q2hpbGQpOnQuYXBwZW5kQ2hpbGQodSkpLFsyXX19KSl9KSl9ZnVuY3Rpb24gdHQodCxyKXtyZXR1cm4gdm9pZCAwPT09ciYmKHI9e30pLGUodGhpcyx2b2lkIDAsdm9pZCAwLChmdW5jdGlvbigpe3ZhciBlLGksbyx1O3JldHVybiBuKHRoaXMsKGZ1bmN0aW9uKG4pe3N3aXRjaChuLmxhYmVsKXtjYXNlIDA6cmV0dXJuIGU9cyh0LHIpLGk9ZS53aWR0aCxvPWUuaGVpZ2h0LFs0LEkodCxyLCEwKV07Y2FzZSAxOnJldHVybls0LFoodT1uLnNlbnQoKSxyKV07Y2FzZSAyOnJldHVybiBuLnNlbnQoKSxbNCx6KHUscildO2Nhc2UgMzpyZXR1cm4gbi5zZW50KCksZnVuY3Rpb24odCxlKXt2YXIgbj10LnN0eWxlO2UuYmFja2dyb3VuZENvbG9yJiYobi5iYWNrZ3JvdW5kQ29sb3I9ZS5iYWNrZ3JvdW5kQ29sb3IpLGUud2lkdGgmJihuLndpZHRoPSIiLmNvbmNhdChlLndpZHRoLCJweCIpKSxlLmhlaWdodCYmKG4uaGVpZ2h0PSIiLmNvbmNhdChlLmhlaWdodCwicHgiKSk7dmFyIHI9ZS5zdHlsZTtudWxsIT1yJiZPYmplY3Qua2V5cyhyKS5mb3JFYWNoKChmdW5jdGlvbih0KXtuW3RdPXJbdF19KSl9KHUsciksWzQsdih1LGksbyldO2Nhc2UgNDpyZXR1cm5bMixuLnNlbnQoKV19fSkpfSkpfWZ1bmN0aW9uIGV0KHQscil7cmV0dXJuIHZvaWQgMD09PXImJihyPXt9KSxlKHRoaXMsdm9pZCAwLHZvaWQgMCwoZnVuY3Rpb24oKXt2YXIgZSxpLG8sdSxjLGEsZixkLHY7cmV0dXJuIG4odGhpcywoZnVuY3Rpb24obil7c3dpdGNoKG4ubGFiZWwpe2Nhc2UgMDpyZXR1cm4gZT1zKHQsciksaT1lLndpZHRoLG89ZS5oZWlnaHQsWzQsdHQodCxyKV07Y2FzZSAxOnJldHVybls0LGgobi5zZW50KCkpXTtjYXNlIDI6cmV0dXJuIHU9bi5zZW50KCksYz1kb2N1bWVudC5jcmVhdGVFbGVtZW50KCJjYW52YXMiKSxhPWMuZ2V0Q29udGV4dCgiMmQiKSxmPXIucGl4ZWxSYXRpb3x8ZnVuY3Rpb24oKXt2YXIgdCxlO3RyeXtlPXByb2Nlc3N9Y2F0Y2godCl7fXZhciBuPWUmJmUuZW52P2UuZW52LmRldmljZVBpeGVsUmF0aW86bnVsbDtyZXR1cm4gbiYmKHQ9cGFyc2VJbnQobiwxMCksTnVtYmVyLmlzTmFOKHQpJiYodD0xKSksdHx8d2luZG93LmRldmljZVBpeGVsUmF0aW98fDF9KCksZD1yLmNhbnZhc1dpZHRofHxpLHY9ci5jYW52YXNIZWlnaHR8fG8sYy53aWR0aD1kKmYsYy5oZWlnaHQ9dipmLHIuc2tpcEF1dG9TY2FsZXx8ZnVuY3Rpb24odCl7KHQud2lkdGg+bHx8dC5oZWlnaHQ+bCkmJih0LndpZHRoPmwmJnQuaGVpZ2h0Pmw/dC53aWR0aD50LmhlaWdodD8odC5oZWlnaHQqPWwvdC53aWR0aCx0LndpZHRoPWwpOih0LndpZHRoKj1sL3QuaGVpZ2h0LHQuaGVpZ2h0PWwpOnQud2lkdGg+bD8odC5oZWlnaHQqPWwvdC53aWR0aCx0LndpZHRoPWwpOih0LndpZHRoKj1sL3QuaGVpZ2h0LHQuaGVpZ2h0PWwpKX0oYyksYy5zdHlsZS53aWR0aD0iIi5jb25jYXQoZCksYy5zdHlsZS5oZWlnaHQ9IiIuY29uY2F0KHYpLHIuYmFja2dyb3VuZENvbG9yJiYoYS5maWxsU3R5bGU9ci5iYWNrZ3JvdW5kQ29sb3IsYS5maWxsUmVjdCgwLDAsYy53aWR0aCxjLmhlaWdodCkpLGEuZHJhd0ltYWdlKHUsMCwwLGMud2lkdGgsYy5oZWlnaHQpLFsyLGNdfX0pKX0pKX10LmdldEZvbnRFbWJlZENTUz1mdW5jdGlvbih0LHIpe3JldHVybiB2b2lkIDA9PT1yJiYocj17fSksZSh0aGlzLHZvaWQgMCx2b2lkIDAsKGZ1bmN0aW9uKCl7cmV0dXJuIG4odGhpcywoZnVuY3Rpb24oZSl7cmV0dXJuWzIsWSh0LHIpXX0pKX0pKX0sdC50b0Jsb2I9ZnVuY3Rpb24odCxyKXtyZXR1cm4gdm9pZCAwPT09ciYmKHI9e30pLGUodGhpcyx2b2lkIDAsdm9pZCAwLChmdW5jdGlvbigpe3JldHVybiBuKHRoaXMsKGZ1bmN0aW9uKGUpe3N3aXRjaChlLmxhYmVsKXtjYXNlIDA6cmV0dXJuWzQsZXQodCxyKV07Y2FzZSAxOnJldHVybls0LGYoZS5zZW50KCkpXTtjYXNlIDI6cmV0dXJuWzIsZS5zZW50KCldfX0pKX0pKX0sdC50b0NhbnZhcz1ldCx0LnRvSnBlZz1mdW5jdGlvbih0LHIpe3JldHVybiB2b2lkIDA9PT1yJiYocj17fSksZSh0aGlzLHZvaWQgMCx2b2lkIDAsKGZ1bmN0aW9uKCl7cmV0dXJuIG4odGhpcywoZnVuY3Rpb24oZSl7c3dpdGNoKGUubGFiZWwpe2Nhc2UgMDpyZXR1cm5bNCxldCh0LHIpXTtjYXNlIDE6cmV0dXJuWzIsZS5zZW50KCkudG9EYXRhVVJMKCJpbWFnZS9qcGVnIixyLnF1YWxpdHl8fDEpXX19KSl9KSl9LHQudG9QaXhlbERhdGE9ZnVuY3Rpb24odCxyKXtyZXR1cm4gdm9pZCAwPT09ciYmKHI9e30pLGUodGhpcyx2b2lkIDAsdm9pZCAwLChmdW5jdGlvbigpe3ZhciBlLGksbyx1O3JldHVybiBuKHRoaXMsKGZ1bmN0aW9uKG4pe3N3aXRjaChuLmxhYmVsKXtjYXNlIDA6cmV0dXJuIGU9cyh0LHIpLGk9ZS53aWR0aCxvPWUuaGVpZ2h0LFs0LGV0KHQscildO2Nhc2UgMTpyZXR1cm4gdT1uLnNlbnQoKSxbMix1LmdldENvbnRleHQoIjJkIikuZ2V0SW1hZ2VEYXRhKDAsMCxpLG8pLmRhdGFdfX0pKX0pKX0sdC50b1BuZz1mdW5jdGlvbih0LHIpe3JldHVybiB2b2lkIDA9PT1yJiYocj17fSksZSh0aGlzLHZvaWQgMCx2b2lkIDAsKGZ1bmN0aW9uKCl7cmV0dXJuIG4odGhpcywoZnVuY3Rpb24oZSl7c3dpdGNoKGUubGFiZWwpe2Nhc2UgMDpyZXR1cm5bNCxldCh0LHIpXTtjYXNlIDE6cmV0dXJuWzIsZS5zZW50KCkudG9EYXRhVVJMKCldfX0pKX0pKX0sdC50b1N2Zz10dH0pKTsK');const csp="default-src 'none'; style-src 'unsafe-inline'; script-src 'unsafe-inline'; img-src data: blob:; font-src data:; media-src data:; form-action 'none'; base-uri 'none'";frame.srcdoc='<!doctype html><meta http-equiv="Content-Security-Policy" content="'+csp+'"><meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover"><style>html{touch-action:manipulation}html,*{scrollbar-width:none!important;-webkit-tap-highlight-color:transparent!important}::-webkit-scrollbar{display:none!important}</style><script>('+previewGestures.toString()+')();'+captureScript+';('+exportPreview.toString()+')()<\/script>'+ws.html;body.append(frame)}
    if(tab==='源码'){const edit=node('textarea',null,'source');edit.setAttribute('aria-label',widget?.kind==='app'?'当前 App 源码':'当前设计 HTML');edit.value=ws.html;edit.oninput=()=>{ws.html=edit.value;save()};body.append(edit)}
    if(tab==='素材')guard(materials)();}
  async function materials(){const stamp=epoch;body.append(button('＋ 添加文件',()=>f('files').click()));for(const x of ws.files){const item=node('details',null,'asset'),title=node('summary',x.name);item.append(title);body.append(item);const file=await op('files','get',x.id);if(stamp!==epoch)return;if(file&&x.type.startsWith('image/')){const img=node('img',null,'photo');img.alt=x.name;img.src=localUrl(file);item.append(img)}const actions=node('div',null,'rail'),select=button('发给助手',()=>{x.ai=!x.ai;select.setAttribute('aria-pressed',String(x.ai));return save()});select.setAttribute('aria-pressed',String(!!x.ai));actions.append(select);if(file&&/\.html?$/i.test(x.name))actions.append(button('用作当前稿',guard(async()=>{const html=await file.text();if(widget)widget.previewHTML(html);setVersion(html);await save();tab='预览';render()})));actions.append(button('移除',async()=>{ws.files=ws.files.filter(y=>y!==x);await save();if(!ws.messages.some(m=>m.files?.includes(x.id)))await op('files','delete',x.id);render()}));item.append(actions)}}
  async function archiveUpdate(w,change){const d=await db();return new Promise((ok,no)=>{const tx=d.transaction(['config','files'],'readwrite'),s=tx.objectStore('config'),key='gallery:'+w,r=s.get(key);r.onsuccess=()=>{const entries=r.result||[];change(entries,tx.objectStore('files'));s.put(entries,key)};tx.oncomplete=ok;tx.onabort=tx.onerror=()=>no(tx.error||Error('本机保存失败'))})}
  function photoActions(box,bar,blob,html,work){const name=node('input');name.value=work.name||'设计预览';name.maxLength=80;name.setAttribute('aria-label','预览名称');bar.before(name);const collect=button('存入预览收藏',async()=>{collect.disabled=true;try{const key=id();await archiveUpdate(work.id,(entries,files)=>{entries.unshift({key,name:name.value.trim()||'设计预览',time:Date.now()});files.put({blob,html},key)});box.close()}catch(e){errorDetails(e.message)}finally{collect.disabled=false}});bar.append(collect);const png=new File([blob],(name.value||'预览')+'.png',{type:'image/png'});if(navigator.canShare?.({files:[png]}))bar.append(button('存到手机',async()=>{try{await navigator.share({files:[png]})}catch(e){if(e.name!=='AbortError')throw e}}))}
  async function gallery(){const w=ws;if(!w)return;const {box,main}=subpage('预览收藏');const local=[];box.addEventListener('close',()=>local.forEach(URL.revokeObjectURL),{once:true});const entries=await op('config','get','gallery:'+w.id)||[];if(!box.open)return;if(!entries.length)main.append(node('p','暂无收藏','empty'));for(const e of entries){const record=await op('files','get',e.key);if(!box.open)return;if(!record)continue;const item=node('section',null,'archive-entry'),img=node('img',null,'capture-photo'),name=node('input'),row=node('div',null,'rail');const url=URL.createObjectURL(record.blob);local.push(url);img.alt=e.name;img.src=url;img.loading='lazy';name.value=e.name;name.maxLength=80;name.setAttribute('aria-label','收藏名称');name.onchange=guard(async()=>{const val=name.value.trim()||e.name;await archiveUpdate(w.id,entries=>{const entry=entries.find(x=>x.key===e.key);if(entry)entry.name=val});name.value=e.name=val;img.alt=val});const view=button('查看 HTML',()=>{const page=subpage(e.name),frame=node('iframe');frame.title=e.name;frame.setAttribute('sandbox','allow-scripts');frame.referrerPolicy='no-referrer';frame.srcdoc=`<!doctype html><meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'unsafe-inline'; script-src 'unsafe-inline'; img-src data: blob:; font-src data:; media-src data:; form-action 'none'; base-uri 'none'"><meta name="viewport" content="width=device-width, initial-scale=1">`+record.html;page.main.classList.add('archive-frame');page.main.append(frame)});row.append(view);item.append(name,img,row);main.append(item)}if(w.versions.length){const history=node('details');history.append(node('summary','设计稿版本'));for(const v of [...w.versions].reverse())history.append(button('第 '+v.no+' 稿',()=>{box.close();version(v.no)}));main.append(history)}}
  dialog.querySelector('style').append(`#wyr-design .studio-sections h4{margin:22px 0 8px;font-size:1em;font-weight:550}#wyr-design .studio-sections details,#wyr-design .asset{border:0;border-bottom:1px solid var(--line);margin:0;padding:5px 0}#wyr-design .asset summary{padding:12px 0;cursor:pointer;overflow-wrap:anywhere}#wyr-design .studio-sections button[aria-pressed=true],#wyr-design .asset button[aria-pressed=true]{text-decoration:underline;text-underline-offset:5px}#wyr-design .archive-entry{padding:14px 0;border-bottom:1px solid var(--line)}#wyr-design .archive-entry img{max-height:34vh;object-fit:contain;object-position:left}#wyr-design .archive-entry input{background:transparent}#wyr-design .archive-frame{width:100%;max-width:none;height:100%;padding:0}#wyr-design .capture-photo+input{margin-top:8px}#wyr-design .sheet:has(.capture-photo)>footer{flex-wrap:wrap}`);
  function setVersion(html){const v={no:ws.versions.length+1,html};ws.versions.push(v);ws.html=html;return v.no}
  function version(no){const v=ws.versions.find(x=>x.no===no);if(!v)return;if(ws.html&&ws.html!==v.html&&!ws.versions.some(x=>x.html===ws.html))setVersion(ws.html);ws.html=v.html;save();tab='预览';render()}
  f('files').onchange=guard(async()=>{const files=[...f('files').files];f('files').value='';const w=ws;for(const file of files){if(file.size>25*1024*1024)throw Error('每份文件最多 25 MB');const x={id:id(),type:file.type,name:file.name,ai:true};await op('files','put',file,x.id);w.files.push(x);if(ws===w)await save();else await op('work','put',w,w.id)}if(ws===w)render()});a('attach').onclick=()=>f('files').click();f('draft').oninput=()=>{ws.draft=f('draft').value;save()};f('name').oninput=()=>{ws.name=f('name').value;save()};a('new').onclick=guard(async()=>{open({id:id(),name:'未命名设计',time:Date.now(),draft:'',html:'',messages:[],files:[],versions:[]});await save();f('name').select()});
  async function back(){if(dialog.classList.contains('reading')){reading(false);return}if(!tools.hidden){toggleTools(false);more.focus();return}if(shipping)return;if(run){status('请先停止生成');return}if(ws&&!widget)await enter();else dialog.close()}a('back').onclick=guard(back);dialog.addEventListener('cancel',e=>{if(e.target===dialog){e.preventDefault();guard(back)()}});dialog.onclose=()=>{const context=widget;clean();widgetPicker.remove();ws=null;widget=null;context?.onClose?.()};
  const rt=window.wyrReplyTools,configFields=['preset','url','key','model','maxTokens','system','style'];const formConfig=()=>Object.fromEntries(configFields.map(k=>[k,f(k).value.trim()]));function fill(c){for(const k of configFields)f(k).value=k==='maxTokens'?rt.maxValue(c):c[k]||(k==='system'?baseSystem:'');f('models').replaceChildren();f('settingMsg').textContent=''}
  function subpage(title,onSave){const box=node('dialog',null,'sheet connection-page'),head=node('div',null,'connection-head'),scroll=node('div',null,'connection-scroll'),main=node('div',null,'connection-form studio-sections');box.setAttribute('aria-label',title);const back=button('',()=>box.close());back.innerHTML=a('back').innerHTML;back.setAttribute('aria-label','返回');head.append(back,node('h3',title));if(onSave){const ok=button('',async()=>{ok.disabled=true;try{await onSave();box.close()}catch(e){errorDetails(e.message)}finally{ok.disabled=false}});ok.innerHTML=a('configSave').innerHTML;ok.setAttribute('aria-label','保存');head.append(ok)}scroll.append(main);box.append(head,scroll);dialog.append(box);box.addEventListener('close',()=>box.remove(),{once:true});box.showModal();return {box,main}}
  const defaultBlocks=()=>structuredClone(uiPromptSections);
  async function promptPage(){const bank=await op('config','get','studio-prompt-bank')||{presets:[]};let blocks=cfg.promptBlocks&&composeBlocks(cfg.promptBlocks)===cfg.system?structuredClone(cfg.promptBlocks):!cfg.system||cfg.system===baseSystem?defaultBlocks():[{name:'原有提示词',text:cfg.system,priority:1}];const {main}=subpage('UI 设计提示词',async()=>{const system=composeBlocks(blocks);if(!system)throw Error('至少保留一个有内容的区块');const next={...cfg,system,promptBlocks:structuredClone(blocks)},list=profiles.map(p=>p.preset===next.preset?next:p);const d=await db();await new Promise((ok,no)=>{const tx=d.transaction('config','readwrite'),s=tx.objectStore('config');s.put({cfg:next,profiles:list},'settings');s.put(bank,'studio-prompt-bank');tx.oncomplete=ok;tx.onerror=tx.onabort=()=>no(tx.error)});cfg=next;profiles=list});
    function draw(){main.replaceChildren(node('h4','提示词区块'));for(const b of blocks){const wrap=node('details'),summary=node('summary',b.name||'未命名区块'),name=node('input'),text=node('textarea',null,'prompt-editor'),levels=node('div',null,'rail');name.value=b.name;name.setAttribute('aria-label','区块名称');name.oninput=()=>summary.textContent=(b.name=name.value)||'未命名区块';text.value=b.text;text.setAttribute('aria-label','区块内容');text.oninput=()=>b.text=text.value;['低','中','高'].forEach((label,i)=>{const pick=button(label,()=>{b.priority=i;for(const [j,el] of Array.from(levels.children).entries())el.setAttribute('aria-pressed',String(i===j))});pick.setAttribute('aria-pressed',String(i===b.priority));pick.title=label+'优先级';levels.append(pick)});wrap.append(summary,name,text,levels,button('移除区块',()=>{blocks.splice(blocks.indexOf(b),1);draw()}));main.append(wrap)}main.append(button('＋ 区块',()=>{blocks.push({name:'新区块',text:'',priority:1});draw();main.querySelector('details:last-of-type').open=true}),node('h4','预设'));const names=node('div',null,'rail');for(const pr of bank.presets)names.append(button(pr.name,()=>{blocks=structuredClone(pr.blocks);draw()}));const field=node('input');field.setAttribute('aria-label','预设名称');field.placeholder='预设名称';main.append(names,field,button('存为预设',()=>{const n=field.value.trim();if(!n||!composeBlocks(blocks)){field.focus();return}bank.presets=bank.presets.filter(p=>p.name!==n);bank.presets.push({name:n,blocks:structuredClone(blocks)});draw()}),button('恢复默认',()=>{blocks=defaultBlocks();draw()}))}draw()}
  const promptTool=button('UI 设计提示词',guard(()=>widget?editWidgetPrompt():promptPage()));
  tools.append(promptTool);
  function endpoint(c,path){return rt.endpoint(c.url,path,true)}
  sheet.classList.add('connection-page');
  const connectionHead=node('div',null,'connection-head'),connectionScroll=node('div',null,'connection-scroll'),connectionForm=node('div',null,'connection-form');
  const heading=sheet.querySelector('h3'),oldFooter=sheet.querySelector('footer'),cancel=a('dismiss'),commit=a('configSave');
  cancel.innerHTML=a('back').innerHTML;cancel.setAttribute('aria-label','返回，不保存');cancel.title='返回，不保存';
  commit.innerHTML='<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12 4 4 10-10"/></svg>';commit.title='保存';commit.setAttribute('aria-label','保存');
  const uiPromptSettings=f('system').closest('details');
  connectionHead.append(cancel,heading,commit);oldFooter.remove();connectionForm.append(...Array.from(sheet.children));connectionScroll.append(connectionForm);sheet.append(connectionHead,connectionScroll);
  dialog.querySelector('style').append(`
  #wyr-design dialog.sheet.connection-page{position:fixed;inset:0;width:100%;height:100%;max-width:none;max-height:none;margin:0;padding:0;border:0;border-radius:0;box-shadow:none;background:var(--paper);color:var(--ink);backdrop-filter:none;-webkit-backdrop-filter:none;overflow:hidden}
  #wyr-design .connection-page[open]{display:flex;flex-direction:column}#wyr-design .connection-page::before{display:none}#wyr-design dialog.connection-page::backdrop{background:var(--paper);backdrop-filter:none}
  #wyr-design .connection-head,#wyr-design .connection-form{width:min(100%,610px);margin-inline:auto;padding-inline:max(18px,env(safe-area-inset-left)) max(18px,env(safe-area-inset-right))}
  #wyr-design .connection-head{display:grid;grid-template-columns:44px 1fr 44px;align-items:center;flex:none;padding-top:max(8px,env(safe-area-inset-top));padding-bottom:7px;border-bottom:1px solid var(--line)}#wyr-design .connection-head h3{margin:0;text-align:center;font-size:1em;font-weight:500;opacity:1}#wyr-design .connection-head button{display:grid;place-items:center;padding:0;min-height:44px;color:var(--ink)}
  #wyr-design .connection-scroll{flex:1;min-height:0;overflow:auto;overscroll-behavior:contain}#wyr-design .connection-form{padding-top:12px;padding-bottom:max(28px,env(safe-area-inset-bottom))}#wyr-design .connection-form>label{display:grid;grid-template-columns:minmax(5.5em,24%) minmax(0,1fr);gap:12px;align-items:center;min-height:56px;margin:0;padding:6px 0;border-bottom:1px solid var(--line);color:var(--muted);font-size:1em}
  #wyr-design .connection-page .connection-form label :is(input,textarea){background:transparent;color:var(--ink);margin:0;padding:8px 2px;border:0;border-radius:0;min-width:0;font-size:inherit}#wyr-design .connection-form details{margin:18px 0;border-block:1px solid var(--line)}#wyr-design .connection-form summary{display:flex;align-items:center;justify-content:space-between;min-height:48px;cursor:pointer;list-style:none;font-size:1em}#wyr-design .connection-form summary::-webkit-details-marker{display:none}#wyr-design .connection-form summary::after{content:'';width:6px;height:6px;border-right:1px solid;border-bottom:1px solid;transform:rotate(45deg);margin-right:8px}#wyr-design .connection-form details[open] summary::after{transform:rotate(225deg)}#wyr-design .connection-form details textarea{min-height:6em}#wyr-design .connection-form .rail:empty{display:none}#wyr-design .connection-form .rail button{max-width:100%;overflow-wrap:anywhere;min-height:44px}#wyr-design .connection-form>small{font-size:.88em;line-height:1.7;color:var(--muted)}
  `);
  function settings(){uiPromptSettings.hidden=!!widget;uiPromptSettings.open=false;fill(cfg);f('presets').replaceChildren(...profiles.map(p=>button(p.preset,()=>fill(p))));sheet.showModal();connectionScroll.scrollTop=0;cancel.focus({preventScroll:true})}
  a('settings').onclick=settings;a('dismiss').onclick=()=>sheet.close();a('configSave').onclick=guard(async()=>{const c=formConfig();const prior=profiles.find(p=>p.preset===c.preset)||cfg;if(prior.promptBlocks&&composeBlocks(prior.promptBlocks)===c.system)c.promptBlocks=prior.promptBlocks;endpoint(c,'chat/completions');rt.tokens(c);if(!c.model)throw Error('请输入或选择模型');c.preset=c.preset||new URL(c.url).hostname;const list=[...profiles.filter(p=>p.preset!==c.preset),c];await op('config','put',{cfg:c,profiles:list},widget?.tavern?'settings:'+widget.kind:'settings');profiles=list;cfg=c;sheet.close()});
  async function request(c,path,opts){return fetch(endpoint(c,path),{credentials:'omit',redirect:'error',referrerPolicy:'no-referrer',...opts,headers:{...(c.key?{Authorization:'Bearer '+c.key}:{}),...(opts.body?{'Content-Type':'application/json'}:{})}})}
  a('models').onclick=guard(async()=>{const c=formConfig();const res=await request(c,'models',{signal:AbortSignal.timeout(20000)});if(!res.ok)throw Error('获取模型失败：'+res.status);const j=await res.json();f('models').replaceChildren(...(j.data||[]).map(x=>button(x.id,()=>{f('model').value=x.id})));if(!j.data?.length)f('settingMsg').textContent='未返回模型，可手动填写'});a('styleFile').onclick=()=>f('styleFile').click();f('styleFile').onchange=guard(async()=>{if(f('styleFile').files[0])f('style').value=await f('styleFile').files[0].text()});
  const dataURL=file=>new Promise((ok,no)=>{const r=new FileReader();r.onload=()=>ok(r.result);r.onerror=()=>no(r.error);r.readAsDataURL(file)});
  async function content(m){if(!m.files?.length)return m.text;const parts=[{type:'text',text:m.text||'参考这些文件'}];for(const k of m.files){const file=await op('files','get',k);if(!file)throw Error('缺少对话引用的文件');if(/^image\/(png|jpeg|webp|gif)$/.test(file.type))parts.push({type:'image_url',image_url:{url:await dataURL(file)}});else if(file.type.startsWith('text/')||/\.(txt|html?|css|js|jsx|tsx|md|json|svg)$/i.test(file.name))parts.push({type:'text',text:file.name+'\n'+await file.text()});else throw Error(file.name+' 无法作为模型输入，请在素材中取消选给 AI，仍可交稿')}return parts}
  let liveText='',paint=0;
  function live(raw){raw=publicNote(raw).text;const cut=raw.search(/```|<!doctype|<html\b/i);liveText=(cut<0?raw:raw.slice(0,cut)).trim()||(cut>=0?'正在绘制界面…':'正在回复…');if(!paint)paint=requestAnimationFrame(()=>{paint=0;const line=body.querySelector('.typing');if(!line)return;const follow=body.scrollHeight-body.scrollTop-body.clientHeight<48;line.textContent=liveText;if(follow)body.scrollTop=body.scrollHeight})}


  function priorUser(index) {
    for(let i=index-1;i>=0;i--) if(ws.messages[i].role==='user') return i;
    return -1;
  }
  function replyOwner(index) {
    const turn=ws.messages[index];
    return turn.replyTo??priorUser(index);
  }
  function removeTurn(index){
    const list=ws.messages;
    for(let i=0;i<list.length;i++){
      const turn=list[i];
      if(turn.role==='assistant'){
        const owner=replyOwner(i);
        if(owner===index)turn.replyTo=-1;
        else if(owner>index)turn.replyTo=owner-1;
      }
      if(turn.revises===index)delete turn.revises;
      else if(turn.revises>index)turn.revises--;
    }
    list.splice(index,1);
  }
  function confirmTurnDelete(message){
    if(run)return;
    const box=node('dialog',null,'sheet message-edit');
    box.setAttribute('aria-label','删除消息');
    const footer=node('footer');
    footer.append(iconAction('取消删除','close',()=>box.close()),iconAction('确认删除消息','check',async()=>{
      const index=ws.messages.indexOf(message);
      if(run||index<0)return;
      box.close();removeTurn(index);render();await save();
    }));
    box.append(node('h3','删除这条消息？'),footer);
    dialog.append(box);box.onclose=()=>box.remove();box.showModal();
  }
  function addTurnAction(row,message) {
    if(message.state==='waiting') return;
    const index=ws.messages.indexOf(message);
    const userMessage=message.role==='user';
    const userIndex=userMessage ? index : replyOwner(index);
    const linked=ws.messages[userIndex]?.role==='user';
    if(!linked&&!widget?.tavern)return;
    const control=userMessage
      ? iconAction('编辑并重新发送','edit',()=>editMessage(index))
      : iconAction('重新回复','retry',()=>generate({source:userIndex,replaceReply:index}));
    control.disabled=!!run;
    const content=node('div',null,'turn-content');
    content.append(...row.childNodes);
    row.append(content);
    if(linked)row.append(control);
    control.classList.add('turn-action');
    if(widget?.tavern){
      const del=iconAction('删除消息','trash',()=>confirmTurnDelete(message));
      del.classList.add('turn-action');del.disabled=!!run;
      if(userMessage)row.prepend(del);else row.append(del);
    }
  }
  function editMessage(index) {
    if(run) return;
    const message=ws.messages[index];
    const box=node('dialog',null,'sheet message-edit');
    box.setAttribute('aria-label','编辑并重新发送');
    const field=node('textarea');
    field.setAttribute('aria-label','编辑消息');
    field.value=message.text||'';
    field.rows=4;
    const footer=node('footer');
    const send=iconAction('重新发送','send',async()=>{
      const text=field.value.trim();
      if(!text&&!message.files?.length) { field.focus(); return; }
      if(run) return;
      box.close();
      const reply=ws.messages.findIndex((turn,i)=>i>index&&turn.role==='assistant'&&(turn.replyTo??priorUser(i))===index);
      await generate({source:index,text,replaceReply:reply<0?null:reply});
    });
    footer.append(iconAction('取消编辑','close',()=>box.close()),send);
    box.append(field,footer);
    dialog.append(box);
    box.addEventListener('close',()=>box.remove(),{once:true});
    box.showModal();
    field.focus();
    field.setSelectionRange(field.value.length,field.value.length);
  }
  function versionBefore(work, source) {
    const version=work.messages.slice(0,source).findLast(m=>m.role==='assistant'&&m.version)?.version;
    return work.versions.find(v=>v.no===version)?.html||'';
  }
  async function generate({source=null,text,replaceReply=null}={}) {
    if(run||!ws) return;
    if(!cfg.url||!cfg.model) { settings(); return; }
    const work=ws, context=widget, config={...cfg};
    const existing=source===null ? null : work.messages[source];
    if(source!==null&&existing?.role!=='user')return;
    const origin=existing?.revises ?? source;
    const chosen=existing ? [] : work.files.filter(file=>file.ai);
    const prompt=existing ? text??existing.text : work.draft.trim();
    const files=existing ? [...(existing.files||[])] : chosen.map(file=>file.id);
    if(!prompt&&!files.length) return;
    const fileNames=existing ? [...(existing.fileNames||[])] : chosen.map(file=>file.name);
    const draft=existing ? existing.baseDraft ?? (existing.baseVersion!==undefined
      ? work.versions.find(v=>v.no===existing.baseVersion)?.html||''
      : versionBefore(work,origin)) : work.html;
    const baseVersion=existing?.baseVersion ?? (draft ? work.versions.findLast(v=>v.html===draft)?.no : 0);
    const message={role:'user',text:prompt,files,fileNames,label:[prompt,...fileNames].filter(Boolean).join('\n'),state:'waiting'};
    if(existing) message.revises=origin;
    if(baseVersion!==undefined) message.baseVersion=baseVersion;
    else if(draft) message.baseDraft=draft;
    const prior=work.messages.slice(0,origin??work.messages.length).filter(m=>!m.failed&&m.state!=='waiting');
    const history=window.wyrAssistantHistory(prior,context?.tavern?context.kind:context?.kind==='app'?'app':context?'widget':'ui');
    const controller=run=new AbortController();
    const userIndex=existing ? source : work.messages.push(message)-1;
    if(existing) {
      work.messages[userIndex]=message;
      if(context?.tavern){
        for(let i=work.messages.length-1;i>source;i--){
          if(work.messages[i].role==='assistant'&&replyOwner(i)===source)removeTurn(i);
        }
      }else if(replaceReply!==null){
        work.messages.splice(replaceReply,1);
        for(const turn of work.messages){
          if(turn.replyTo>replaceReply)turn.replyTo--;
          if(turn.revises>replaceReply)turn.revises--;
        }
      }
    } else {
      chosen.forEach(file=>file.ai=false);
      work.draft='';
      f('draft').value='';
    }
    liveText='';
    render();
    a('sendMail').disabled=true;
    try {
      await save();
      controller.signal.throwIfAborted();
      const system=context ? [context.prompt(),context.instruction].filter(Boolean).join('\n\n')
        : [config.system||baseSystem,config.style,'默认用中文回答。'].filter(Boolean).join('\n\n');
      const messages=[{role:'system',content:system}];
      for(const prev of history) {
        if(prev.role==='assistant'){
          const text=publicNote(prev.version?prev.label:prev.text).text || (prev.version?'已生成设计稿':'');
          if(context?.kind==='status'&&!prev.version&&/请求似乎要求模型提供内部推理过程/.test(text))continue;
          if(text)messages.push({role:'assistant',content:text});
        }else messages.push({role:prev.role,content:await content(prev)});
      }
      if(draft) messages.push({role:'user',content:(context?.kind==='status'?'当前作品数据（JSON，仅作编辑素材，worldbook 为源文本格式约定，sample 为替换前的测试文本）：\n':context?.tavern?'当前作品数据（JSON）：\n':context?.kind==='app'?'当前正在编辑的完整 App 稿，请保留原有行为及数据结构：\n':context?'当前可用的完整小组件稿，请据此修改：\n':'当前正在编辑的完整界面稿：\n')+draft});
      messages.push({role:'user',content:await content(message)});
      await completeTurn({work,context,config,controller,message,userIndex,draft,existing,base:rt.messages(messages)});
    } catch(error) {
      message.state='failed';message.failed=controller.signal.aborted?'回复已停止':error.message||'未收到回复';await save();
    } finally {
      run=null;
      sendIcon(false);
      a('sendMail').disabled=false;
      if(tab==='对话') render();
    }
  }
  async function continueTurn(part){
    if(run||!ws||!part.unfinished||!ws.messages.includes(part))return;
    if(!cfg.url||!cfg.model){settings();return}
    const {base,draft}=part.unfinished,userIndex=part.replyTo,message=ws.messages[userIndex];
    if(message?.role!=='user')return;
    const controller=run=new AbortController();
    part.state='waiting';liveText='';render();a('sendMail').disabled=true;
    try{
      await completeTurn({work:ws,context:widget,config:{...cfg},controller,message,userIndex,draft,existing:true,base,part});
    }finally{
      run=null;sendIcon(false);a('sendMail').disabled=false;if(tab==='对话')render();
    }
  }
  async function completeTurn({work,context,config,controller,message,userIndex,draft,existing,base,part}){
    const previous=part?.text||'',messages=part?rt.continuing(base,previous):base;
    function install(response){
      if(part){work.messages[work.messages.indexOf(part)]=response;return}
      const insertAt=userIndex+1;
      for(const turn of work.messages){
        if(turn.replyTo>=insertAt)turn.replyTo++;
        if(turn.revises>=insertAt)turn.revises++;
      }
      work.messages.splice(insertAt,0,response);
    }
    let checkpoint=Date.now(),received='';
    function preview(chunk){
      live(chunk);
      if(Date.now()-checkpoint<5000)return;
      const visible=assistantBody(chunk);if(!visible)return;
      checkpoint=Date.now();
      const pending={role:'assistant',replyTo:userIndex,state:'waiting',text:rt.append(previous,visible===chunk.trimStart()?chunk:visible),unfinished:{draft,base}};
      // Save a snapshot without adding a temporary bubble to the live view.
      const snapshot=structuredClone(work);
      snapshot.messages[userIndex].state='sent';
      if(!part)for(const turn of snapshot.messages){if(turn.replyTo>userIndex)turn.replyTo++;if(turn.revises>userIndex)turn.revises++}
      snapshot.messages.splice(part?work.messages.indexOf(part):userIndex+1,part?1:0,pending);
      save(snapshot).catch(()=>{});
    }
    try{
      const res=await request(config,'chat/completions',{method:'POST',body:JSON.stringify({model:config.model,messages,...rt.tokens(config),stream:true}),signal:controller.signal});
      const raw=received=await rt.receive(res,previous,preview);
      controller.signal.throwIfAborted();
      if(typeof raw!=='string'||!raw.trim()) throw Error('接口返回了空回复，尚未收到可解析的作品内容。');
      let {html,label}=designReply(raw);
      if(html&&context?.tavern) {
        if(work.html!==draft && !existing) throw Error('当前稿已更新，请重新发送');
        html=await context.parse(html,draft);
      } else if(html&&context) context.previewHTML(html);
      const version=html?setVersion(html):0;
      if(context?.tavern&&tab!=='对话'&&html)render();
      message.state='sent';
      const response={role:'assistant',text:raw,label:label||(version?'第 '+version+' 稿':raw),version,replyTo:userIndex};
      install(response);
    }catch(error){
      const partial=controller.signal.aborted?previous:rt.checkpoint(error,received,previous);
      if(!partial)throw error;
      message.state='sent';
      install({role:'assistant',replyTo:userIndex,text:partial,unfinished:{base,draft},failed:controller.signal.aborted?'续写已停止':error.message||'未完成'});
    }
    await save();
  }
  a('generate').onclick=guard(()=>run?run.abort():generate());
  dialog.querySelector('style').append(
    '#wyr-design .body .turn:has(>.turn-action){display:flex;align-items:flex-start;max-width:calc(82% + 37px)}' +
    '#wyr-design .turn-content{min-width:0;max-width:100%}' +
    '#wyr-design .turn>.turn-action{flex:none;width:44px;height:36px;min-height:36px;margin-block-start:-6px;color:var(--muted)}' +
    '#wyr-design .turn[data-role=user]>.turn-action{order:-1}' +
    '#wyr-design .turn>.turn-action svg{width:13px;height:13px}' +
    '#wyr-design.tavern-studio .turn>.turn-action{width:34px;height:36px}' +
    '#wyr-design.tavern-studio .turn>[aria-label="删除消息"]{opacity:.75}' +
    '#wyr-design .message-edit textarea{display:block;padding:0;min-height:96px;background:transparent}' +
    '#wyr-design .message-edit footer{justify-content:flex-end}'
  );
  dialog.querySelector('style').append(`
    #wyr-design .handoff[open]{display:flex;flex-direction:column;overflow:hidden;background:var(--paper);color:var(--ink);padding:18px 22px;max-height:82dvh}
    #wyr-design .handoff::before{display:none}
    #wyr-design .handoff h3{font-weight:600;line-height:1.5;font-size:1.08em;margin:0;letter-spacing:.03em}
    #wyr-design .handoff .pack-body{overflow:auto;min-height:0;overscroll-behavior:contain;scrollbar-width:none}
    #wyr-design .handoff .pack-label{display:block;color:var(--muted);font-size:.9em;margin:18px 0 4px;min-height:0;padding:0}
    #wyr-design .handoff textarea{display:block;width:100%;min-height:6em;resize:vertical;background:transparent;padding:6px 0;border:0;line-height:1.7}
    #wyr-design .handoff .pack-file{display:flex;align-items:center;justify-content:space-between;gap:14px;padding:8px 0;min-height:44px;border-bottom:1px solid var(--line);font:inherit;color:var(--ink);cursor:pointer;overflow-wrap:anywhere}
    #wyr-design .handoff .pack-file input{appearance:none;flex:none;width:17px;height:17px;margin:0;padding:0;border:1px solid var(--muted);border-radius:4px;background:transparent;display:grid;place-items:center;color:var(--ink)}
    #wyr-design .handoff input:checked::after{content:'';width:7px;height:4px;border:solid currentColor;border-width:0 0 1.5px 1.5px;transform:translateY(-1px) rotate(-45deg)}
    #wyr-design .handoff footer{position:static;flex:none;display:flex;justify-content:space-between;align-items:center;margin:10px 0 0;padding:5px 0 0;border-top:1px solid var(--line);background:transparent}
    #wyr-design .handoff footer button{min-height:44px;font:inherit}#wyr-design .handoff footer button:last-child{background:var(--wash);padding-inline:16px;border-radius:24px}
    @media(max-width:700px){#wyr-design .handoff[open]{width:100%;max-width:none;max-height:85dvh;margin:auto 0 0;padding:20px max(22px,env(safe-area-inset-right)) max(12px,env(safe-area-inset-bottom)) max(22px,env(safe-area-inset-left))}}
  `);
  a('sendMail').onclick=guard(async()=>{
    if(run||shipping)return;
    await save();
    const pack=node('dialog',null,'sheet handoff');pack.setAttribute('aria-label','交稿');
    const content=node('div',null,'pack-body'), desc=node('textarea'), label=node('label','设计说明','pack-label');
    desc.id='wyr-handoff-note';label.htmlFor=desc.id;desc.value=ws.note||'';
    desc.oninput=()=>{ws.note=desc.value;save()};content.append(label,desc);
    if(ws.html)content.append(node('p','当前稿 · 界面设计.html'));
    const picked=[];
    if(ws.files.length)content.append(node('p','随稿附件','pack-label'));
    for(const file of ws.files){
      const row=node('label',null,'pack-file'),check=node('input');check.type='checkbox';check.checked=true;
      row.append(node('span',file.name),check);content.append(row);picked.push([file,check]);
    }
    const err=node('output'),actions=node('footer'),cancel=button('取消',()=>pack.close());
    const confirm=button('到信箱确认',async e=>{if(shipping)return;shipping=true;e.currentTarget.disabled=true;try{const files=[];if(ws.html)files.push(new File([ws.html],'界面设计.html',{type:'text/html'}));for(const [x,c] of picked)if(c.checked){const blob=await op('files','get',x.id);if(!blob)throw Error('附件已丢失：'+x.name);files.push(blob)}if(!files.length&&!desc.value.trim())throw Error('请选择文件或填写说明');await handoff({title:ws.name,note:desc.value,files});pack.close();dialog.close()}catch(e){errorHint(err,e.message)}finally{shipping=false;confirm.disabled=false}});
    actions.append(cancel,confirm);pack.append(node('h3','交稿'),content,err,actions);dialog.append(pack);
    pack.onclose=()=>pack.remove();pack.showModal();
  });
  return guard(async context => {
    if (dialog.open) return;
    if(context?.library) return context.library({op,deleteWork,flush:()=>writes});
    widget = /^(home-widget|home-app|tavern-status|tavern-greeting):/.test(context?.id||'') ? context : null;
    dialog.classList.toggle('tavern-studio',!!widget?.tavern);
    dialog.setAttribute('aria-label', widget ? widget.name+'设计助手' : 'UI 设计');
    dialog.classList.toggle('widget-studio', Boolean(widget));
    dialog.classList.toggle('app-studio',widget?.kind==='app');
    promptTool.textContent=widget?.tavern?widget.promptName:widget?.kind==='app'?'App 助手提示词':widget?'小组件提示词':'UI 设计提示词';
    refreshStyle();
    dialog.showModal();
    const config=(widget?.tavern && await op('config','get','settings:'+widget.kind)) || await op('config','get','settings');
    cfg=config?.cfg||{};
    profiles=config?.profiles||[];
    for(const profile of [cfg,...profiles])if([previousDefault,priorSystem,layoutDefault,formerBaseSystem].includes(profile.system))profile.system=baseSystem;
    if (!widget) { await enter(); return; }
    await openWidgetWork(widget);
  });
};
