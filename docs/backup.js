(() => {
  'use strict';
  const groups={letters:'信件、角色与外观',home:'主页、开屏、小组件和 App',studio:'助手、作品与素材',music:'音乐与歌单',mail:'信箱与附件'};
  const modules=Object.keys(groups);
  const schema={
    'v28db_custom-1787662108853':['letters',1,['fonts','bgs','data']],
    'wyr-home-widget-media':['home',2,['photos','codeState']],
    'wyr-home-apps':['home',1,['apps','data']],
    'wyr-opening-dialogue':['home',1,['plans']],
    'wyr-design-studio-v1':['studio',1,['work','files','config']],
    'wyr.music.files.v1':['music',1,['files']],
    'wyr-feedback-fonts':['mail',1,['files']],
    'wyr-feedback-attachments':['mail',1,['files']]
  };
  function group(k){
    if(/^wyr-(home-widgets-v1|opening-active-v1)$/.test(k))return 'home';
    if(/^wyr-(home-widget-prompt-v1|app-prompt-v1|tavern-prompt:)/.test(k))return 'studio';
    if(/^wyr\.(library\.v1|music\.(likes|mode|resume\.v1|searches|look\.v1))$/.test(k))return 'music';
    if(/^wyr\.(private-note\.v1\.|feedback-(style|mask)\.v1)/.test(k))return 'mail';
    if(/^[\w-]+_custom-1787662108853(?:_|$)|^wyr\.(quote:|night-backgrounds\.v1$|prompt-blocks\.v1$)/.test(k))return 'letters';
  }
  const fail=message=>{throw Error(message)};
  const verify=(ok,message='备份不完整或格式不兼容')=>{if(!ok)fail(message)};
  const open=(name,version,stores)=>new Promise((resolve,reject)=>{
    const req=indexedDB.open(name,version);
    req.onerror=()=>reject(req.error);
    req.onblocked=()=>reject(Error('请关闭其他打开本站的窗口后重试'));
    req.onupgradeneeded=()=>{
      for(const store of stores)if(!req.result.objectStoreNames.contains(store)){
        const options=['apps','plans'].includes(store)?{keyPath:'id'}:store==='bgs'?{autoIncrement:true}:{};
        req.result.createObjectStore(store,options);
      }
    };
    req.onsuccess=()=>{req.result.onversionchange=()=>req.result.close();resolve(req.result)};
  });
  async function batch(name,mode,fn){
    const [,version,stores]=schema[name]||['private',1,['device']];
    // The letter database can have a higher version after an older schema upgrade.
    const db=await open(name,name.startsWith('v28db_')?undefined:version,stores);
    try{
      verify(db.objectStoreNames.length===stores.length&&stores.every(s=>db.objectStoreNames.contains(s)),'发现不兼容的数据表：'+name);
      return await new Promise((ok,no)=>{
        const tx=db.transaction(stores,mode);let finish;
        tx.onabort=()=>no(tx.error||Error('本机存储操作中断'));
        tx.oncomplete=()=>{try{ok(finish?.())}catch(e){no(e)}};
        try{finish=fn(s=>tx.objectStore(s),stores)}catch(e){tx.abort();no(e)}
      });
    }finally{db.close()}
  }
  function device(key,value){
    return batch('wyr-backup-private-v1',value===undefined?'readonly':'readwrite',get=>{
      const s=get('device'),r=value===undefined?s.get(key):value===null?s.delete(key):s.put(value,key);
      return ()=>r.result;
    });
  }
  const settingsKey=/^v28(?:c|ca|cap|pc|ac|ap|acp|pch|ps)_custom-/;
  function redact(value){
    if(Array.isArray(value))return value.map(redact);
    if(!value||typeof value!=='object'||Object.getPrototypeOf(value)!==Object.prototype)return value;
    return Object.fromEntries(Object.entries(value).map(([k,v])=>[k,/^(?:api[_-]?key|key|token|authorization|password|secret)$/i.test(k)?'':redact(v)]));
  }
  async function capture(selected=modules,secrets=false){
    await window.wyrOpeningReady;
    await window.wyrLetterBackup.ready();
    const local=Object.keys(localStorage).sort().filter(k=>selected.includes(group(k))).map(k=>{
      const value=localStorage.getItem(k);
      return [k,!secrets&&settingsKey.test(k)?JSON.stringify(redact(JSON.parse(value))):value];
    });
    const databases={};
    for(const [name,[kind]] of Object.entries(schema))if(selected.includes(kind)){
      databases[name]=await batch(name,'readonly',(get,stores)=>{
        const jobs=stores.map(s=>[s,get(s).getAllKeys(),get(s).getAll()]);
        return ()=>Object.fromEntries(jobs.map(([s,keys,values])=>[s,keys.result.map((k,i)=>[k,!secrets&&s==='config'&&/^(settings|presets)(:|$)/.test(k)?redact(values.result[i]):values.result[i]])]));
      });
    }
    return {local,databases};
  }
  function validate(data,selected){
    const seen=new Set();
    for(const [k,v] of data.local){
      verify(typeof k==='string'&&typeof v==='string'&&selected.includes(group(k))&&!seen.has(k));seen.add(k);
    }
    const names=Object.keys(schema).filter(n=>selected.includes(schema[n][0]));
    verify(Object.keys(data.databases).length===names.length);
    for(const name of names){
      const tables=data.databases[name],stores=schema[name][2];verify(tables&&Object.keys(tables).length===stores.length);
      for(const store of stores){
        verify(Array.isArray(tables[store]));let last;
        for(const [id,value] of tables[store]){
          verify(indexedDB.cmp(id,id)===0&&(last===undefined||indexedDB.cmp(last,id)<0));last=id;
          if(store==='apps'||store==='plans')verify(value.id===id);
        }
      }
    }
  }
  async function writeSnapshot(data,selected){
    for(const [name,[kind]] of Object.entries(schema))if(selected.includes(kind)){
      await batch(name,'readwrite',(get,stores)=>{
        for(const store of stores){const s=get(store);s.clear();for(const [k,v] of data.databases[name][store])s.keyPath?s.put(v):s.put(v,k)}
      });
    }
    const next=new Map(data.local.filter(([k])=>selected.includes(group(k))));
    // Free space for replacements before adding new values near the localStorage quota.
    for(const k of Object.keys(localStorage))if(selected.includes(group(k))&&localStorage.getItem(k)!==next.get(k))localStorage.removeItem(k);
    for(const [k,v] of next)if(localStorage.getItem(k)!==v)localStorage.setItem(k,v);
  }
  async function restore(data,selected,size,available=modules){
    verify(selected.length&&selected.every(k=>available.includes(k)),'请选择恢复内容');validate(data,available);
    verify(!await device('undo'),'请先处理上次恢复的安全副本');
    const quota=await navigator.storage?.estimate?.();
    if(quota?.quota&&quota.quota-quota.usage<size)fail('可用空间不足，请先腾出空间');
    const before=await capture(selected,true);validate(before,selected);
    await device('undo',{before,selected,time:Date.now(),pending:true});
    try{
      await writeSnapshot(data,selected);
      await device('undo',{before,selected,time:Date.now(),pending:false});
    }catch(e){try{await undo()}catch{fail('恢复中断，请从安全副本重试撤销')}throw e}
  }
  async function undo(){
    const saved=await device('undo');verify(saved,'未找到安全副本');
    validate(saved.before,saved.selected);
    await device('undo',{...saved,pending:true});
    await writeSnapshot(saved.before,saved.selected);await device('undo',null);
  }
  const utf=new TextEncoder(),decode=bytes=>new TextDecoder('utf-8',{fatal:true}).decode(bytes);
  const json=x=>utf.encode(JSON.stringify(x));
  function b64(bytes){let s='';for(let i=0;i<bytes.length;i+=8192)s+=String.fromCharCode(...bytes.subarray(i,i+8192));return btoa(s)}
  const bytes=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
  const random=n=>crypto.getRandomValues(new Uint8Array(n));
  const digest=async data=>Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',data)),n=>n.toString(16).padStart(2,'0')).join('');
  const aes=raw=>crypto.subtle.importKey('raw',raw,'AES-GCM',false,['encrypt','decrypt']);
  async function passwordKey(password,salt){
    const material=await crypto.subtle.importKey('raw',utf.encode(password),'PBKDF2',false,['deriveKey']);
    return crypto.subtle.deriveKey({name:'PBKDF2',salt,iterations:600000,hash:'SHA-256'},material,{name:'AES-GCM',length:256},false,['encrypt','decrypt']);
  }
  async function seal(key,plain,context){
    const iv=random(12),cipher=await crypto.subtle.encrypt({name:'AES-GCM',iv,additionalData:utf.encode(context)},key,plain);
    const out=new Uint8Array(iv.length+cipher.byteLength);out.set(iv);out.set(new Uint8Array(cipher),12);return out;
  }
  async function unseal(key,data,context){
    return new Uint8Array(await crypto.subtle.decrypt({name:'AES-GCM',iv:data.slice(0,12),additionalData:utf.encode(context)},key,data.slice(12)));
  }
  async function newVault(password){
    verify(password.trim(),'请设置备份密码');
    const raw=random(32),salt=random(16),rescue=random(32),id=crypto.randomUUID();
    const box={id,salt:b64(salt),password:b64(await seal(await passwordKey(password,salt),raw,id)),recovery:b64(await seal(await aes(rescue),raw,id))};
    return {box,key:await aes(raw),code:'WYR1-'+b64(rescue)};
  }
  async function unlock(box,password){
    try{
      const recovery=/^WYR1-[A-Za-z0-9+/]{43}=$/.test(password.trim());
      const wrapping=recovery?await aes(bytes(password.trim().slice(5))):await passwordKey(password,bytes(box.salt));
      return await aes(await unseal(wrapping,bytes(recovery?box.recovery:box.password),box.id));
    }catch{fail('密码或恢复码不正确，或文件已损坏')}
  }
  const chunkSize=2*1024*1024;
  const format='WYR-BACKUP-1';
  const typed={Int8Array,Int16Array,Int32Array,Uint8Array,Uint8ClampedArray,Uint16Array,Uint32Array,Float32Array,Float64Array,BigInt64Array,BigUint64Array,DataView};
  // Encode every container explicitly so user JSON cannot collide with binary references.
  async function encode(value,save){
    if(value===undefined)return ['undefined'];
    if(typeof value==='bigint')return ['bigint',String(value)];
    if(typeof value==='number'&&!Number.isFinite(value))return ['number',String(value)];
    if(!value||typeof value!=='object')return value;
    if(value instanceof Date)return ['date',value.getTime()];
    if(value instanceof Blob)return ['blob',await save(value),value.type,value.name,value.lastModified];
    if(value instanceof ArrayBuffer||ArrayBuffer.isView(value))return ['buffer',await save(new Blob([value])),value.constructor.name];
    const out=[];
    if(Array.isArray(value)){for(const item of value)out.push(await encode(item,save));return ['array',out]}
    verify(Object.getPrototypeOf(value)===Object.prototype||!Object.getPrototypeOf(value),'遇到暂不支持的数据类型，已停止备份');
    for(const [k,v] of Object.entries(value))out.push([k,await encode(v,save)]);
    return ['object',out];
  }
  async function unpack(value,load){
    if(!value||typeof value!=='object')return value;
    verify(Array.isArray(value));const [type,x,sub,name,lastModified]=value;
    switch(type){
      case 'undefined':return undefined;
      case 'bigint':return BigInt(x);
      case 'number':return Number(x);
      case 'date':return new Date(x);
      case 'blob':{const blob=await load(x);return name==null?blob.slice(0,blob.size,sub):new File([blob],name,{type:sub,lastModified})}
      case 'buffer':{const raw=await (await load(x)).arrayBuffer();if(sub==='ArrayBuffer')return raw;verify(Object.hasOwn(typed,sub));return new typed[sub](raw)}
      case 'array':{const list=[];for(const item of x)list.push(await unpack(item,load));return list}
      case 'object':{const entries=[];for(const [k,v] of x)entries.push([k,await unpack(v,load)]);return Object.fromEntries(entries)}
      default:fail('未知备份格式');
    }
  }
  async function pack(data,vault,secrets){
    const selected=modules.filter(k=>Object.keys(schema).some(n=>schema[n][0]===k&&Object.hasOwn(data.databases,n)));
    verify(!secrets||vault,'包含 API 密钥时必须加密');verify(selected.length);validate(data,selected);
    const chunks={},parts=new Map();let total=0;
    async function save(file){
      const list=[];
      for(let pos=0;pos<file.size;pos+=chunkSize){
        const raw=new Uint8Array(await file.slice(pos,pos+chunkSize).arrayBuffer());
        const id=await digest(raw);list.push(id);
        if(Object.hasOwn(chunks,id))continue;
        const block=vault?await seal(vault.key,raw,id):raw;
        const hash=await digest(block);chunks[id]=[hash,block.length];
        parts.set(hash,new Blob([block]));
        total+=chunks[id][1];
      }
      return list;
    }
    const root=await save(new Blob([json(await encode(data,save))]));
    const meta={selected,chunks,root,total,secrets,time:Date.now(),device:/Android|iPhone|iPad/i.test(navigator.userAgent)?'手机或平板':'电脑'};
    const manifest=json(meta),box=vault?.box||null;
    const payload=box?await seal(vault.key,manifest,format+JSON.stringify(box)):manifest;
    const head=json({format,box,hash:await digest(payload),payload:b64(payload)});
    const prefix=new DataView(new ArrayBuffer(4));prefix.setUint32(0,head.length);
    return {meta,head,file:new Blob([prefix,head,...parts.values()],{type:'application/octet-stream'})};
  }
  async function manifest(header,key){
    verify(header.format===format);const encoded=bytes(header.payload);verify(await digest(encoded)===header.hash);
    const raw=header.box?await unseal(key,encoded,format+JSON.stringify(header.box)):encoded;
    const meta=JSON.parse(decode(raw));verify(!meta.secrets||header.box);
    let length=0;
    for(const [id,[hash,size]] of Object.entries(meta.chunks)){
      verify(/^[a-f0-9]{64}$/.test(id)&&/^[a-f0-9]{64}$/.test(hash)&&Number.isSafeInteger(size)&&size>0&&size<=chunkSize+28);length+=size;
    }
    verify(Array.isArray(meta.selected)&&meta.selected.length&&meta.selected.every(k=>modules.includes(k))&&new Set(meta.selected).size===meta.selected.length);
    verify(meta.total===length&&Number.isFinite(meta.time));return meta;
  }
  async function readData(meta,key,get){
    const seen=new Set();
    async function load(ids){
      const blocks=[];
      for(const id of ids){
        verify(Object.hasOwn(meta.chunks,id));const [hash,size]=meta.chunks[id];
        const block=await get(hash);verify(block.length===size&&await digest(block)===hash);
        const raw=key?await unseal(key,block,id):block;
        verify(await digest(raw)===id);blocks.push(new Blob([raw]));seen.add(id);
      }
      return new Blob(blocks);
    }
    const data=await unpack(JSON.parse(await (await load(meta.root)).text()),load);
    verify(seen.size===Object.keys(meta.chunks).length);validate(data,meta.selected);return data;
  }
  async function readFile(file,getKey){
    verify(file.size>4);const n=new DataView(await file.slice(0,4).arrayBuffer()).getUint32(0);
    verify(n>0&&file.size>=4+n,'请选择 .wyr 备份，旧 JSON 请用旧版导入');
    const header=JSON.parse(await file.slice(4,4+n).text());verify(header.format===format);
    const key=header.box?await getKey(header.box):null;
    const meta=await manifest(header,key);let offset=n+4;const map=new Map();
    verify(offset+meta.total===file.size);
    for(const [hash,len] of Object.values(meta.chunks)){map.set(hash,file.slice(offset,offset+len));offset+=len}
    return {meta,data:await readData(meta,key,async hash=>new Uint8Array(await map.get(hash).arrayBuffer()))};
  }
  async function legacy(d){
    verify(d?.type==='full_config'&&(!d.version||d.version<=24),'不是兼容的旧备份');
    const {keys,catalogEntry}=window.wyrLetterBackup;
    const data=await capture(['letters'],true),local=new Map(data.local);
    const db=data.databases[Object.keys(schema)[0]],fonts=new Map(db.fonts);
    const records=new Map(db.data.map(row=>[JSON.stringify(row[0]),row]));
    const put=(k,v)=>records.set(JSON.stringify(k),[k,v]);
    for(const k of ['cfg','theme','promptBlocks','ctx','materials','matFonts','overlayConfig','styleAssign','preConn','preSys','preTheme','preChar','asstCfg','asstPre','asstConPre','charApiPre']){
      if(d[k]!=null)local.set(keys[k],JSON.stringify(d[k]));
    }
    for(const k of ['chara','userP','fontUrl','fontName','fontUrlU','fontNameU','fontUrlC','fontNameC','curCharId']){
      if(typeof d[k]==='string')local.set(keys[k],d[k]);
    }
    for(const [k,name] of [['fontB64','custom'],['fontB64U','custom-user'],['fontB64C','custom-char']]){
      if(d[k]){fonts.set(name,bytes(d[k]).buffer);local.delete(keys[k])}
    }
    for(const [id,raw] of Object.entries(d.materialFontFiles||{}))if(/^(?:font:[0-9a-f-]{36}|letter-(?:bg|font):[0-9a-f]{64})$/.test(id))fonts.set(id,bytes(raw).buffer);
    for(const item of d.shelfRecords||[])if(/^(wyr\.bookmarks:|wyr\.source:|font-shelf:letter-font:)/.test(item.key))put(item.key,item.data);
    for(const c of d.charData||(d.charApi?[{charId:d.curCharId||'default',charApi:d.charApi}]:[])){
      const id=c.charId;if(!id)continue;
      const suffix='_custom-1787662108853_'+id;
      for(const name of ['hist','inbox'])if(c[name]?.length){
        const bucket=name+suffix;verify(Array.isArray(c[name]));
        for(const [k,[key]] of records)if(Array.isArray(key)&&key[1]===bucket)records.delete(k);
        records.delete(JSON.stringify('wyr.pending-letter:'+id));
        c[name].forEach((item,i)=>{const m=catalogEntry(bucket,item,-i);put(['meta',bucket,m.rid],m);put(['body',bucket,m.rid],item)});
        put(bucket,{letterStore:1});
      }
      if(c.charApi)local.set(keys.charApi+'_'+id,JSON.stringify(c.charApi));
      if(c.curLetter)local.set(keys.curLetter+'_'+id,c.curLetter);
      if(typeof c.replyPrompt==='string')local.set('replyPrompt'+suffix,c.replyPrompt);
      if(c.quote)local.set('wyr.quote:'+id,JSON.stringify(c.quote));else if(c.quote===null)local.delete('wyr.quote:'+id);
    }
    const sorted=rows=>Array.from(rows).sort(([a],[b])=>indexedDB.cmp(a,b));
    db.fonts=sorted(fonts);db.data=sorted(records.values());data.local=Array.from(local);
    validate(data,['letters']);return data;
  }
  const panel=document.getElementById('wyr-backup'),tab=document.querySelector('.tab-item[data-tab="backup"]');
  const el=(tag,text,cls)=>{const node=document.createElement(tag);if(text!=null)node.textContent=text;if(cls)node.className=cls;return node};
  const paths={download:'M12 3v12m-5-5 5 5 5-5M3 15v4a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-4',upload:'M12 16V3m-5 5 5-5 5 5M3 15v4a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-4',undo:'M3 11h12a6 6 0 0 1 0 12M8 6l-5 5 5 5',ok:'m5 12 4 4L19 6',lock:'M5 11h14v10H5zM8 11V7a4 4 0 1 1 8 0v4',next:'m9 6 6 6-6 6'};
  function icon(id){
    const svg=document.createElementNS('http://www.w3.org/2000/svg','svg'),p=document.createElementNS(svg.namespaceURI,'path');
    svg.setAttribute('viewBox','0 0 24 24');svg.setAttribute('aria-hidden','true');p.setAttribute('d',paths[id]);svg.append(p);return svg;
  }
  function button(text,fn,cls){const btn=el('button',text,cls);btn.type='button';btn.onclick=fn;return btn}
  function toggle(box,label,checked){
    const btn=button('',()=>set(!get()),'wb-row wb-toggle');btn.setAttribute('role','switch');
    const get=()=>btn.getAttribute('aria-checked')==='true',set=v=>btn.setAttribute('aria-checked',String(v));
    set(checked);btn.append(el('span',label),el('i'));box.append(btn);return {btn,get,set};
  }
  function field(box,label,type='password'){
    const input=el('input');input.type=type;input.autocomplete='off';input.placeholder=label;input.setAttribute('aria-label',label);box.append(input);return input;
  }
  const cancel=Symbol('cancel');
  function ask(title,text,confirm='确认',build){
    return new Promise((resolve,reject)=>{
      const dialog=el('dialog',null,'wb-dialog'),main=el('div',null,'wb-body'),bar=el('footer'),error=el('small');
      const close=value=>{dialog.close();dialog.remove();value===cancel?reject(cancel):resolve(value)};
      dialog.oncancel=e=>{e.preventDefault();close(cancel)};
      dialog.append(el('header',title),main,error,bar);
      if(text)main.append(el('p',text));
      const get=build?.(main,close);
      if(confirm)bar.append(button(confirm,()=>{try{close(get?get():true)}catch(e){error.textContent=e.message}},'wb-confirm'));
      bar.prepend(button(confirm?'取消':'关闭',()=>close(cancel)));
      document.body.append(dialog);dialog.showModal();
    });
  }
  async function getVault(box){
    const saved=await device('vault');
    box=box||saved?.box;
    if(saved?.key&&JSON.stringify(saved.box)===JSON.stringify(box))return saved;
    const result=await ask(box?'解锁备份':'设置备份密码',box?'可使用密码或单独保存的恢复码。':'请使用独立长密码，换设备恢复时需要它。',box?'解锁':'下一步',main=>{
      const input=field(main,box?'密码或恢复码':'备份密码'),again=box?null:field(main,'再次输入密码');
      const remember=toggle(main,'在这台设备上记住解锁',false);
      return ()=>{verify(input.value.trim(),'请输入密码');if(again)verify(input.value===again.value,'两次输入不同');return {password:input.value,remember:remember.get()}};
    });
    const vault=box?{box,key:await unlock(box,result.password)}:await newVault(result.password);
    if(vault.code)await ask('保存恢复码','忘记密码时可用它恢复。请单独保管，不要和备份放在一起。','已保存',main=>{
      const code=el('textarea');code.value=vault.code;code.readOnly=true;code.onclick=()=>code.select();main.append(code);
      main.append(button('复制恢复码',async e=>{const btn=e.currentTarget;try{await navigator.clipboard.writeText(code.value);btn.textContent='已复制'}catch{code.select();btn.textContent='请长按复制'}},'wb-copy'));
    });
    return {box:vault.box,key:vault.key,remember:result.remember};
  }
  async function remember(vault){
    if(!vault||vault.remember===undefined)return;
    await device('vault',{box:vault.box,key:vault.remember?vault.key:null});
  }
  const date=t=>new Date(t).toLocaleString('zh-CN',{year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit'});
  const size=n=>n<1048576?Math.ceil(n/1024)+' KB':(n/1048576).toFixed(1)+' MB';
  function selection(main,available=modules){
    const options=available.map(k=>[k,toggle(main,groups[k],true)]);
    return ()=>{const list=options.filter(([,v])=>v.get()).map(([k])=>k);verify(list.length,'请至少选择一项');return list};
  }
  async function exportFile(){
    const options=await ask('导出文件','仅包含已保存的数据，不含登录凭据。','继续',main=>{
      const select=selection(main);main.append(el('div','安全','wb-heading'));
      const encrypt=toggle(main,'加密文件',true),keys=toggle(main,'包含接口密钥',false);
      keys.btn.addEventListener('click',()=>{if(keys.get())encrypt.set(true)});
      encrypt.btn.addEventListener('click',()=>{if(!encrypt.get())keys.set(false)});
      return ()=>({selected:select(),encrypt:encrypt.get(),keys:keys.get()});
    });
    if(!options.encrypt)await ask('导出未加密文件','拿到文件的人可以读取信件、附件和自制 App 数据。','仍然导出');
    const vault=options.encrypt?await getVault():null;
    const data=await capture(options.selected,options.keys);
    const {file,meta}=await pack(data,vault,options.keys);
    await remember(vault);
    await ask('文件已就绪',date(meta.time)+' · '+size(file.size)+(vault?' · 已加密':' · 未加密'),'下载');
    const a=el('a');a.href=URL.createObjectURL(file);a.download='当你回信-'+new Date().toISOString().replace(/[:.]/g,'-')+'.wyr';
    document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),60000);
    return '已请求下载，请在下载目录确认';
  }

  // Hold a shared lock for each live page. Only a single page can replace saved data.
  const lock='wyr-backup-page-v1';let release,shared,ready;
  function join(){
    if(!navigator.locks||shared)return;
    ready=new Promise(acquired=>{
      shared=navigator.locks.request(lock,{mode:'shared'},()=>new Promise(done=>{release=done;acquired()}));
    });
  }
  join();addEventListener('pagehide',()=>{release?.();release=null});
  addEventListener('pageshow',event=>{if(event.persisted)location.reload()});
  async function replace(fn){
    await window.wyrLetterBackup.ready();
    const write=async()=>{
      const wait=el('dialog',null,'wb-dialog');wait.append(el('header','恢复中，请保持页面打开'));wait.oncancel=e=>e.preventDefault();document.body.append(wait);wait.showModal();
      try{await fn();location.reload()}catch(e){wait.close();wait.remove();throw e}
    };
    if(!navigator.locks)return write();
    await ready;
    release?.();await shared;release=shared=null;
    try{return await navigator.locks.request(lock,{ifAvailable:true},async held=>{verify(held,'请先关闭其他打开本站的窗口');await write()})}
    finally{join()}
  }
  async function applyBackup(snapshot){
    const {meta,data,old,vault}=snapshot;
    verify(!await device('undo'),'请先处理上次恢复的安全副本');
    const text=old?'旧 JSON 将合并设置，替换其中同角色的信件记录。':date(meta.time)+' · '+size(meta.total)+'\n本机所选内容将被替换。'+(!meta.secrets&&meta.selected.some(k=>k==='letters'||k==='studio')?'此文件未包含接口密钥，相关接口需重新填写。':'');
    const selected=await ask('恢复备份',text+'\n请仅恢复可信来源。恢复前会保留本机副本。','下一步',main=>selection(main,meta.selected));
    await ask('确认恢复',selected.map(k=>groups[k]).join('\n')+'\n\n恢复完成后将重新打开页面。','恢复');
    await replace(async()=>{
      const target=old?await legacy(old):data;
      await remember(vault);
      await restore(target,selected,meta.total,meta.selected);
    });
  }
  async function importFile(file){
    if(/\.json$/i.test(file.name)){
      const old=JSON.parse(await file.text());verify(old?.type==='full_config','无法识别的旧版文件');
      return applyBackup({old,meta:{total:file.size,selected:['letters']}});
    }
    let vault;
    const snapshot=await readFile(file,async box=>{vault=await getVault(box);return vault.key});
    return applyBackup({...snapshot,vault});
  }
  const picker=el('input');picker.type='file';picker.accept='.wyr,.json';picker.hidden=true;
  picker.onchange=()=>{const file=picker.files[0];picker.value='';if(file)perform(()=>importFile(file),'正在校验文件…')};
  const notice=el('output');notice.setAttribute('aria-live','polite');let busy=false,revision=0;
  async function render(){
    const seq=++revision;
    const [vault,undoKey]=await Promise.all([device('vault'),hasUndo()]);
    if(seq!==revision)return;
    const body=el('div');
    const title=text=>body.append(el('div',text,'wb-heading'));
    const row=(id,text,action,detail='')=>{
      const btn=button('',()=>perform(action),'wb-row');btn.title=text;btn.append(icon(id),el('span',text),el('small',detail),icon('next'));body.append(btn);return btn;
    };
    if(undoKey){
      title('本机安全副本');
      row('undo','撤销恢复',async()=>{await ask('撤销恢复','恢复后新增的更改会被替换。','撤销');await replace(undo)});
      if(!(await device('undo'))?.pending)row('ok','保留当前数据',async()=>{await ask('保留当前数据','确认恢复正常后，可移除本机安全副本。此操作无法撤销。','移除副本');await device('undo',null)});
    }
    title('文件');row('download','导出备份',exportFile);row('upload','从文件恢复',null,'WYR · JSON').onclick=()=>picker.click();
    if(vault?.key){title('本机');row('lock','忘记解锁',async()=>{
      await ask('忘记解锁','请先确认已保存密码或恢复码。','忘记');await device('vault',null);
    })}
    panel.replaceChildren(notice,body,picker);
  }
  function report(e){
    if(e.name==='QuotaExceededError')return '可用空间不足，请先腾出空间';
    if(e.name==='SyntaxError'||e.name==='OperationError')return '文件已损坏或格式不兼容';
    return e.message||'备份操作未完成';
  }
  async function perform(action,status='处理中…'){
    if(busy)return;busy=true;panel.inert=true;notice.textContent=status;
    try{
      const fn=()=>action();
      const result=navigator.locks?await navigator.locks.request('wyr-backup-operation',{ifAvailable:true},held=>{verify(held,'其他页面正在处理备份');return fn()}):await fn();
      notice.textContent=typeof result==='string'?result:'';
    }catch(e){
      notice.textContent=e===cancel?'':report(e);
    }finally{busy=false;panel.inert=false;refresh()}
  }
  function refresh(){render().catch(e=>{panel.replaceChildren(el('p',report(e)))})}
  function hasUndo(){
    return batch('wyr-backup-private-v1','readonly',get=>{
      const request=get('device').getKey('undo');return ()=>request.result;
    });
  }
  function openPanel(){document.querySelector('.settings-btn').click();tab.click()}
  tab.addEventListener('click',refresh);
  async function start(){
    if(await hasUndo()&&(await device('undo'))?.pending){
      openPanel();notice.textContent='上次恢复中断，请撤销恢复';
    }
  }
  start().catch(e=>{notice.textContent=report(e)});
})();
