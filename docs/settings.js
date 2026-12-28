(() => {
  'use strict';
  const root=document.querySelector('.config-overlay .config-modal');
  if(!root)return;
  const q=(selector,node=root)=>node.querySelector(selector);
  const all=(selector,node=root)=>[...node.querySelectorAll(selector)];
  const field=s=>q(s).closest('.cf');
  function element(tag,cls,text){
    const node=document.createElement(tag);node.className=cls;
    if(text)node.textContent=text;
    return node;
  }
  /* Lucide
ISC License

Copyright (c) 2026 Lucide Icons and Contributors

Permission to use, copy, modify, and/or distribute this software for any
purpose with or without fee is hereby granted, provided that the above
copyright notice and this permission notice appear in all copies.

THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES
WITH REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF
MERCHANTABILITY AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR
ANY SPECIAL, DIRECT, INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES
WHATSOEVER RESULTING FROM LOSS OF USE, DATA OR PROFITS, WHETHER IN AN
ACTION OF CONTRACT, NEGLIGENCE OR OTHER TORTIOUS ACTION, ARISING OUT OF
OR IN CONNECTION WITH THE USE OR PERFORMANCE OF THIS SOFTWARE.

---

The following Lucide icons are derived from the Feather project:

airplay, alert-circle, alert-octagon, alert-triangle, aperture, arrow-down-circle, arrow-down-left, arrow-down-right, arrow-down, arrow-left-circle, arrow-left, arrow-right-circle, arrow-right, arrow-up-circle, arrow-up-left, arrow-up-right, arrow-up, at-sign, calendar, cast, check, chevron-down, chevron-left, chevron-right, chevron-up, chevrons-down, chevrons-left, chevrons-right, chevrons-up, circle, clipboard, clock, code, columns, command, compass, corner-down-left, corner-down-right, corner-left-down, corner-left-up, corner-right-down, corner-right-up, corner-up-left, corner-up-right, crosshair, database, divide-circle, divide-square, dollar-sign, download, external-link, feather, frown, hash, headphones, help-circle, info, italic, key, layout, life-buoy, link-2, link, loader, lock, log-in, log-out, maximize, meh, minimize, minimize-2, minus-circle, minus-square, minus, monitor, moon, more-horizontal, more-vertical, move, music, navigation-2, navigation, octagon, pause-circle, percent, plus-circle, plus-square, plus, power, radio, rss, search, server, share, shopping-bag, sidebar, smartphone, smile, square, table-2, tablet, target, terminal, trash-2, trash, triangle, tv, type, upload, x-circle, x-octagon, x-square, x, zoom-in, zoom-out

The MIT License (MIT) (for the icons listed above)

Copyright (c) 2013-present Cole Bemis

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
  const icons={
    x:'<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
    check:'<path d="M20 6 9 17l-5-5"/>',
    down:'<path d="m6 9 6 6 6-6"/>',
    more:'<circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/><circle cx="5" cy="12" r="1"/>',
    refresh:'<path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/>',
    eye:'<path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"/><circle cx="12" cy="12" r="3"/>',
    hide:'<path d="M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49"/><path d="M14.084 14.158a3 3 0 0 1-4.242-4.242"/><path d="M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143"/><path d="m2 2 20 20"/>',
    file:'<path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z"/><path d="M14 2v5a1 1 0 0 0 1 1h5"/><path d="M12 12v6"/><path d="m15 15-3-3-3 3"/>'
  };
  function icon(name){
    const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
    svg.setAttribute('viewBox','0 0 24 24');svg.setAttribute('aria-hidden','true');svg.innerHTML=icons[name];return svg;
  }
  function action(node,label,name){
    if(node.tagName==='BUTTON')node.type='button';
    else{
      node.tabIndex=0;node.setAttribute('role','button');
      node.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();node.click()}});
    }
    node.title=label;node.setAttribute('aria-label',label);
    if(name){node.classList.add('st-icon');node.replaceChildren(icon(name))}
    return node;
  }
  const button=(label,name)=>action(element('button',''),label,name);
  const title=text=>element('h3','st-title',text);
  function labelField(selector,text){
    const input=q(selector),label=q('label',field(selector));
    if(!input.id)input.id='st-'+input.classList[0];
    label.htmlFor=input.id;label.textContent=text;
  }
  const header=q('.modal-actions');header.classList.add('st-head');
  header.replaceChildren(action(q('.config-cancel'),'取消','x'),element('h2','','设置'),action(q('.config-save'),'保存','check'));
  root.prepend(header);
  const tabs=all('.tab-item');q('.tab-nav').setAttribute('role','tablist');
  for(const tab of tabs){
    const panel=q('[data-panel='+tab.dataset.tab+']');
    tab.setAttribute('role','tab');tab.tabIndex=0;tab.id='st-tab-'+tab.dataset.tab;
    if(!panel.id)panel.id='st-page-'+tab.dataset.tab;
    panel.setAttribute('role','tabpanel');panel.setAttribute('aria-labelledby',tab.id);tab.setAttribute('aria-controls',panel.id);
    tab.onkeydown=e=>{
      const step=e.key==='ArrowLeft'?-1:e.key==='ArrowRight'?1:0;
      if(!step&&e.key!==' '&&e.key!=='Enter')return;
      e.preventDefault();const target=tabs[(tabs.indexOf(tab)+step+tabs.length)%tabs.length];target.focus();target.click();
    };
  }

  // Keep the original select as the source of truth for imports and role changes.
  function choose(select,heading){
    const dialog=element('dialog','st-choices'),top=element('header',''),close=button('关闭','x');
    top.append(element('strong','',heading),close);dialog.append(top);
    const list=element('div','st-list');dialog.append(list);
    for(const option of select.options){
      if(!option.value||option.disabled)continue;
      const item=element('button','st-option',option.textContent);item.type='button';
      if(option.selected){item.append(icon('check'));item.setAttribute('aria-current','true')}
      item.onclick=()=>{dialog.close();select.value=option.value;select.dispatchEvent(new Event('change',{bubbles:true}))};list.append(item);
    }
    if(!list.children.length)list.append(element('p','','暂无模型'));
    close.onclick=()=>dialog.close();dialog.onclose=()=>dialog.remove();
    dialog.onclick=e=>{if(e.target===dialog)dialog.close()};
    root.append(dialog);dialog.showModal();
    const current=q('[aria-current]',list);if(current)list.scrollTop=current.offsetTop-list.offsetTop;
  }
  const reset=[];
  function preset(kind,name){
    const panel=q('[data-panel='+kind+']'),section=q('.preset-section',panel),select=q('select',section);
    const picker=button('选择'+name),more=button('管理'+name,'more');
    const bar=element('div','st-preset'),tools=element('div','st-tools'),value=element('span','');
    select.hidden=true;picker.className='st-pick';picker.append(element('span','',name),value,icon('down'));
    bar.append(picker,more);
    const actions=q('.preset-acts',section),save=q('.preset-row',section),input=q('.preset-input',save);
    input.placeholder='预设名称';input.setAttribute('aria-label',name+'名称');
    const store=action(q('.btn-p',save),'存为新预设');store.textContent='另存';
    const load=action(q('.import-row .btn-s',section),'导入'+name);load.textContent='导入';
    actions.prepend(load);for(const n of all('.btn-exp,.btn-del',actions))action(n,n.textContent+name);
    tools.append(save,actions);section.replaceChildren(select,bar,tools);panel.prepend(section);
    function expand(on){tools.hidden=!on;more.setAttribute('aria-expanded',String(on))}
    function sync(){value.textContent=select.value?select.selectedOptions[0].textContent:'选择预设'}
    more.onclick=()=>expand(tools.hidden);
    picker.onclick=()=>{if(select.options.length>1)choose(select,name);else{expand(true);input.focus()}};
    new MutationObserver(sync).observe(select,{childList:true});select.addEventListener('change',sync);
    reset.push(()=>{expand(false);sync()});expand(false);sync();
  }
  preset('conn','连接预设');preset('theme','外观预设');preset('char','角色预设');
  const musicGroup=element('section','st-group st-music-group'),musicRow=element('div','st-music-row'),musicCopy=element('div','st-music-copy');
  musicCopy.append(element('div','st-music-label','进入网站时自动播放音乐'),element('small','st-music-note','关闭后仍可手动播放'));
  const musicToggle=button('进入网站时自动播放音乐');musicToggle.classList.add('st-music-toggle');musicToggle.setAttribute('role','switch');
  const syncMusicToggle=()=>musicToggle.setAttribute('aria-checked',String(localStorage.getItem('wyr.music.auto-play')==='true'));
  musicToggle.onclick=()=>musicToggle.setAttribute('aria-checked',String(musicToggle.getAttribute('aria-checked')!=='true'));
  musicRow.append(musicCopy,musicToggle);musicGroup.append(title('音乐'),musicRow);q('[data-panel=conn]').append(musicGroup);reset.push(syncMusicToggle);syncMusicToggle();
  labelField('.config-url','API 地址');labelField('.config-key','API 密钥');labelField('.config-model-manual','模型');
  const url=q('.config-url'),key=q('.config-key'),manual=q('.config-model-manual');
  url.placeholder='https://';url.inputMode='url';url.spellcheck=false;
  key.placeholder='输入密钥';key.autocomplete='off';
  const eye=button('显示密钥','eye'),secret=element('div','st-input');key.before(secret);secret.append(key,eye);
  function reveal(on){key.type=on?'text':'password';eye.title=on?'隐藏密钥':'显示密钥';eye.setAttribute('aria-label',eye.title);eye.replaceChildren(icon(on?'hide':'eye'))}
  eye.onclick=()=>reveal(key.type==='password');reset.push(()=>reveal(false));reveal(false);
  const model=q('.config-model-select'),row=q('.model-row'),open=button('选择模型','down');
  model.hidden=true;manual.placeholder='输入或选择模型';manual.spellcheck=false;
  const refresh=action(q('.fetch-models-btn'),'获取模型','refresh');
  row.classList.add('st-input');row.prepend(manual,open);open.onclick=()=>choose(model,'模型');
  new MutationObserver(()=>{open.hidden=!model.options[0]?.value}).observe(model,{childList:true});open.hidden=true;
  const ctx=q('[data-panel=ctx]'),sections=all('.ctx-section',ctx);
  labelField('.ctx-letter-count','最近往来');q('.ctx-letter-count').after(element('span','st-unit','轮'));
  const note=q('.cf:last-child',sections[0]);note.className='st-note';note.textContent='0 轮不带入历史。已隐藏的信件不计入。';
  q('.field-note',ctx)?.remove();q('.ctx-title',sections[1]).append(element('span','st-unit','历史消息条数'));
  for(const input of all('input',ctx)){
    input.inputMode='numeric';const label=q('label',input.parentNode);label.textContent=label.textContent.split(' · ')[0];
    input.id='st-'+input.classList[0];label.htmlFor=input.id;
  }
  for(const [name,text] of [['.config-chara','角色设定'],['.config-user-persona','用户设定']]){
    labelField(name,text);const group=field(name),load=q('.upload-row .btn-s',group);
    action(load,'导入'+text+' .txt','file');group.append(load);
  }
  const theme=q('[data-panel=theme]');
  function group(text,...fields){const box=element('section','st-group');box.append(title(text),...fields);theme.append(box);return box}
  const controls=group('显示',field('.tool-mask'),field('#ui-size'),field('.theme-font-size'));
  for(const item of all('.cf',controls))item.classList.add('st-setting');
  labelField('.tool-mask','白色遮罩');labelField('.theme-font-size','信件字号');
  const night=q('.night-controls');
  const colors=group('配色',field('.theme-bg-input'),field('.theme-text-input'),field('.theme-accent-input'),night);
  for(const item of all('.cf:not(.night-controls)',colors))item.classList.add('st-setting');
  for(const item of all('.color-row',colors)){
    const swatch=q('[type=color]',item),input=q('[type=text]',item),label=q('label',item.parentNode);
    input.id='st-'+swatch.classList[0];label.htmlFor=input.id;swatch.setAttribute('aria-label',label.textContent);input.spellcheck=false;item.append(swatch);
  }
  const fonts=group('字体');
  for(const [name,label] of [['','系统字体'],['-user','写信字体'],['-char','回信字体']]){
    const upload=field('.font'+name+'-trigger'),link=field('.font'+name+'-url-input');
    const details=element('details','st-font'),summary=element('summary','',label),info=element('span','');
    const fileName=q('.upload-name',upload),urlInput=q('input',link);
    urlInput.placeholder='字体链接';urlInput.setAttribute('aria-label',label+'链接');urlInput.inputMode='url';
    const update=()=>{info.textContent=fileName.textContent!=='未上传'?fileName.textContent:urlInput.value.trim()?'链接':name?'跟随系统':'默认'};
    new MutationObserver(update).observe(fileName,{childList:true});urlInput.addEventListener('input',update);
    summary.append(info,icon('down'));details.append(summary,upload,link);fonts.append(details);
    reset.push(()=>{details.open=false;update()});q('.theme-preset-select').addEventListener('change',update);
  }
  const idle=field('#wyr-idle-editor');q('label',idle).textContent='未播放音乐时的文案';group('主页',idle);
  document.querySelector('.settings-btn').addEventListener('click',()=>reset.forEach(fn=>fn()));
  root.classList.add('st-settings');
})();
