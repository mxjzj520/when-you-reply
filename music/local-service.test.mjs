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
    if(p.startsWith('/login/'))data=({'/login/qr/key':{data:{unikey:'K'}},'/login/qr/create':{data:{qrurl:'https://music.163.com/login?codekey=K',qrimg:'data:image/png;base64,iVBORw0KGgo='}},'/login/qr/check':{code:803,cookie:'MUSIC_U=TEST'}})[p];
    else {assert.equal(opts.headers.Cookie,'MUSIC_U=TEST');data=p==='/user/account'?{profile:{userId:1,nickname:'me',extra:'omit'}}:p==='/likelist'?{ids:[10]}:url.searchParams.get('offset')==='0'?{more:true,playlist:[{id:3,name:'mine',userId:1}]}:{more:false,playlist:[{id:4,name:'other',userId:2}]};}
    return Response.json({code:200,...data});});
  const c=await provider.begin(),s=await provider.check(c.key);assert.equal(s.state,'authorized');assert.deepEqual(await provider.library(s.cookie),{profile:{id:1,nickname:'me'},liked:[10],playlists:[{id:3,name:'mine',group:'created'},{id:4,name:'other',group:'saved'}]});
});

test('music menu, player and guest search; playlist requires login',async t=>{
  const server=localService({search:async q=>[{id:1,name:q}],play:async()=>({url:null})});await new Promise(ok=>server.listen(0,'127.0.0.1',ok));t.after(()=>new Promise(ok=>server.close(ok)));
  const base='http://127.0.0.1:'+server.address().port;
  assert.match(await (await fetch(base)).text(),/href="\/music\/" aria-label="网易云音乐"/);assert.match(await (await fetch(base+'/music/')).text(),/扫码登录/);
  const post=p=>fetch(base+'/music/'+p,{method:'POST',headers:{Origin:base,'X-WYR-Music':'1'}});assert.deepEqual(await (await post('search?q=test')).json(),[{id:1,name:'test'}]);assert.deepEqual(await (await post('play?id=1')).json(),{url:null});assert.equal((await post('tracks?id=1')).status,401);assert.equal((await post('search?q=')).status,400);
});


test('owned HTTPS deployment sends QR keys in the body and account credentials in the header',async()=>{
  const calls=[];
  const provider=neteaseProvider('https://own-api.example',async(url,options)=>{
    calls.push({url,options});
    assert.equal(options.method,'POST');
    assert.equal(options.redirect,'error');
    assert.equal(options.cache,'no-store');
    assert.match(url.searchParams.get('wyr'),/^[a-f0-9]{32}$/);
    assert.deepEqual([...url.searchParams.keys()],['wyr']);
    if(url.pathname==='/login/qr/check'){
      assert.equal(options.body.get('key'),'test-qr');
      return Response.json({code:803,cookie:'MUSIC_U=fake'});
    }
    assert.equal(url.pathname,'/song/detail');
    assert.equal(options.body.get('ids'),'10,11,12');
    assert.equal(options.headers.Cookie,'MUSIC_U=fake');
    return Response.json({code:200,songs:[{id:12,name:'Last',ar:[{name:'Artist'}]},{id:10,name:'First'}]});
  },{allowHttps:true});
  const status=await provider.check('test-qr');
  assert.equal(status.state,'authorized');
  const tracks=await provider.likedTracks([10,11,12],status.cookie);
  assert.deepEqual(tracks.map(song=>song.id),[10,12]);
  assert.notEqual(calls[0].url.search,calls[1].url.search);
});

test('liked music requires login and pages through the authorized account only',async t=>{
  const ids=Array.from({length:52},(_,i)=>100+i);
  let reads=0;
  const server=localService({
    begin:async()=>({key:'k',qrUrl:'https://music.163.com/login?codekey=k'}),
    check:async()=>({state:'authorized',cookie:'private'}),
    library:async()=>{reads++;return {liked:ids}},
    likedTracks:async(page,cookie)=>{assert.equal(cookie,'private');return page.map(id=>({id}))},
  });
  await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
  t.after(()=>new Promise(resolve=>server.close(resolve)));
  const base='http://127.0.0.1:'+server.address().port;
  let cookie='';
  async function post(action){
    const response=await fetch(base+'/music/'+action,{method:'POST',headers:{Origin:base,'X-WYR-Music':'1',Cookie:cookie}});
    if(response.headers.has('Set-Cookie'))cookie=response.headers.get('Set-Cookie').split(';')[0];
    return response;
  }
  assert.equal((await post('liked')).status,401);
  await post('begin');
  assert.equal((await post('liked')).status,401);
  await post('status');
  await post('library');
  const first=await (await post('liked')).json();
  assert.deepEqual(first.tracks.map(song=>song.id),ids.slice(0,50));
  const last=await (await post('liked?offset='+first.nextOffset)).json();
  assert.deepEqual(last,{tracks:[{id:150},{id:151}],nextOffset:null});
  assert.equal(reads,1);
  await post('logout');
  assert.equal((await post('liked')).status,401);
});
