import test from 'node:test';
import assert from 'node:assert/strict';
import {localService,neteaseProvider} from './local-service.mjs';
import {musicClient} from './qr-client.mjs';
import {runQrSession} from './qr-session.mjs';

test('two isolated clients, confirmed library, logout and expiry over loopback HTTP',async t=>{
  let time=1000, sequence=0;
  const statuses=new Map(),server=localService({begin:async()=>{const key=String(++sequence);return {key,qrUrl:'https://music.163.com/login?codekey='+key};},check:async key=>{const n=statuses.get(key)||0;statuses.set(key,n+1);return n?{state:'authorized',cookie:'test-secret-'+key}:{state:'scanned'};},library:async cookie=>({profile:{nickname:cookie.endsWith('1')?'A':'B'},liked:[1],playlists:[]})},()=>time);
  await new Promise(ok=>server.listen(0,'127.0.0.1',ok));t.after(()=>new Promise(ok=>server.close(ok)));
  const origin='http://127.0.0.1:'+server.address().port;
  function browser(){let cookie='';return musicClient(async(path,opts)=>{const r=await fetch(origin+path,{...opts,headers:{...opts.headers,Origin:origin,Cookie:cookie}});const c=r.headers.get('set-cookie');if(c){assert.match(c,/HttpOnly; SameSite=Strict/);cookie=c.split(';')[0];}assert.ok(!(await r.clone().text()).includes('test-secret'));return r;});}
  const a=browser(), b=browser(), signal=new AbortController().signal, states=[];
  assert.equal((await a.resume()).state,'none');const first=await a.begin();const saved=await a.resume();assert.deepEqual(saved,{state:'pending',...first});assert.equal((await b.resume()).state,'none');await a.logout();assert.equal((await a.resume()).state,'none');sequence=0;
  await runQrSession(a,{signal,now:()=>time,wait:async()=>{},onState:v=>states.push(v)});
  assert.equal(states.at(-1).library.profile.nickname,'A');await b.begin();await assert.rejects(b.library());await b.status();await b.status();assert.equal((await b.library()).profile.nickname,'B');
  assert.equal((await a.resume()).state,'authorized');await a.logout();await assert.rejects(a.library());assert.equal((await b.library()).profile.nickname,'B');time+=3600001;await assert.rejects(b.library());assert.equal((await b.resume()).state,'none');
});

test('provider contract: QR status, account fields, liked IDs and paged playlists',async()=>{
  assert.throws(()=>neteaseProvider('https://example.com'));
  const provider=neteaseProvider('http://127.0.0.1:3000',async(url,opts)=>{const p=url.pathname;let data;
    if(p.startsWith('/login/'))data=({'/login/qr/key':{data:{unikey:'K'}},'/login/qr/create':{data:{qrurl:'https://music.163.com/login?codekey=K',qrimg:'data:image/png;base64,iVBORw0KGgo='}},'/login/qr/check':{code:803,cookie:'session=TEST'}})[p];
    else {assert.equal(opts.headers.Cookie,'session=TEST');data=p==='/user/account'?{profile:{userId:1,nickname:'me',extra:'omit'}}:p==='/likelist'?{ids:[10]}:url.searchParams.get('offset')==='0'?{more:true,playlist:[{id:3,name:'mine',userId:1}]}:{more:false,playlist:[{id:4,name:'other',userId:2}]};}
    return Response.json({code:200,...data});});
  const c=await provider.begin(),s=await provider.check(c.key);assert.equal(s.state,'authorized');assert.deepEqual(await provider.library(s.cookie),{profile:{id:1,nickname:'me'},liked:[10],playlists:[{id:3,name:'mine',group:'created'},{id:4,name:'other',group:'saved'}]});
});

test('music menu, player and guest search; playlist requires login',async t=>{
  const server=localService({search:async q=>[{id:1,name:q}],play:async()=>({url:null})});await new Promise(ok=>server.listen(0,'127.0.0.1',ok));t.after(()=>new Promise(ok=>server.close(ok)));
  const base='http://127.0.0.1:'+server.address().port;
  assert.match(await (await fetch(base)).text(),/href="\/music\/" aria-label="网易云音乐"/);assert.match(await (await fetch(base+'/music/')).text(),/扫码登录/);
  const post=p=>fetch(base+'/music/'+p,{method:'POST',headers:{Origin:base,'X-WYR-Music':'1'}});assert.deepEqual(await (await post('search?q=test')).json(),[{id:1,name:'test'}]);assert.deepEqual(await (await post('play?id=1')).json(),{url:null});assert.equal((await post('tracks?id=1')).status,401);assert.equal((await post('search?q=')).status,400);
});
