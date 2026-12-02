import {createServer} from 'node:http';
import {randomBytes} from 'node:crypto';
import {pathToFileURL} from 'node:url';
import {readFile} from 'node:fs/promises';

const uiFiles=new Map([['/music/',['player.html','text/html']],['/music/player.mjs',['player.mjs','text/javascript']],['/music/qr-client.mjs',['qr-client.mjs','text/javascript']],['/music/qr-session.mjs',['qr-session.mjs','text/javascript']]]);
function songs(rows){return (rows||[]).map(s=>({id:s.id,name:String(s.name),artist:(s.ar||s.artists||[]).map(a=>a.name).join(' / ')})).filter(s=>Number.isSafeInteger(s.id)&&s.id>0)}

// Only the operator's loopback upstream is trusted with provider credentials.
export function neteaseProvider(origin, request=fetch) {
  const base=new URL(origin);
  if(base.protocol!=='http:' || base.hostname!=='127.0.0.1' || base.origin+'/'!==base.href) throw Error('Expected a loopback origin');
  async function get(path, params={}, cookie) {
    const url=new URL(path,base); url.search=new URLSearchParams({...params,timestamp:String(Date.now())});
    const r=await request(url,{redirect:'error',cache:'no-store',signal:AbortSignal.timeout(8000),headers:cookie?{Cookie:cookie}:{}});
    if(!r.ok) throw Error('Upstream unavailable');
    const data=await r.json(); if(data.code!==200) throw Error('Upstream rejected request'); return data;
  }
  return {
    async begin(){const key=(await get('/login/qr/key')).data?.unikey;if(typeof key!=='string'||!key)throw Error('No key');const {qrurl,qrimg}=(await get('/login/qr/create',{key,qrimg:'true'})).data;const url=new URL(qrurl);if(url.origin!=='https://music.163.com'||url.username||url.password)throw Error('Unexpected QR origin');if(typeof qrimg!=='string'||qrimg.length>250000||!/^data:image\/png;base64,iVBORw0KGgo[A-Za-z0-9+/=]+$/.test(qrimg))throw Error('No QR image');return {key,qrUrl:url.href,qrImage:qrimg};},
    async search(keywords,cookie){return songs((await get('/cloudsearch',{keywords,type:1,limit:30},cookie)).result?.songs)},
    async tracks(id,offset,cookie){return songs((await get('/playlist/track/all',{id,limit:50,offset},cookie)).songs)},
    async play(id,cookie){const entry=(await get('/song/url/v1',{id,level:'standard'},cookie)).data?.[0];if(!entry?.url||entry.freeTrialInfo)return {url:null};const u=new URL(entry.url);if(!['https:','http:'].includes(u.protocol)||u.username||u.password||u.port||!u.hostname.endsWith('.music.126.net'))return {url:null};u.protocol='https:';return {url:u.href}},
    async check(key){const url=new URL('/login/qr/check',base);url.search=new URLSearchParams({key,timestamp:String(Date.now())});const r=await request(url,{redirect:'error',cache:'no-store',signal:AbortSignal.timeout(8000)});if(!r.ok)throw Error('Check failed');const j=await r.json();const state=({800:'expired',801:'waiting',802:'scanned',803:'authorized'})[j.code];if(!state)throw Error('Unknown status');if(state!=='authorized')return {state};if(typeof j.cookie!=='string'||!j.cookie||/[\r\n]/.test(j.cookie))throw Error('Missing credential');return {state,cookie:j.cookie};},
    async library(cookie){const p=(await get('/user/account',{},cookie)).profile;if(!Number.isSafeInteger(p?.userId)||p.userId<=0)throw Error('No profile');const uid=p.userId;const liked=(await get('/likelist',{uid},cookie)).ids;if(!Array.isArray(liked)||!liked.every(Number.isSafeInteger))throw Error('Invalid liked list');const playlists=[];let offset=0;for(;;){const page=await get('/user/playlist',{uid,offset,limit:100},cookie);if(!Array.isArray(page.playlist))throw Error('Invalid playlists');for(const item of page.playlist)playlists.push({id:item.id,name:String(item.name),group:item.userId===uid?'created':'saved'});if(!page.more)break;if(!page.playlist.length||offset>=10000)throw Error('Incomplete playlists');offset+=page.playlist.length;}return {profile:{id:uid,nickname:String(p.nickname)},liked,playlists};}
  };
}

export function localService(provider, now=Date.now){
  const sessions=new Map(), token=()=>randomBytes(32).toString('hex');
  const sweep=()=>{for(const [k,s] of sessions)if(s.until<=now())sessions.delete(k);};
  const timer=setInterval(sweep,30000);timer.unref();
  const server=createServer(async(req,res)=>{
    const host='127.0.0.1:'+server.address().port;
    const send=(code,body)=>{res.writeHead(code,{'Content-Type':'application/json','Cache-Control':'no-store','X-Content-Type-Options':'nosniff'});res.end(JSON.stringify(body));};
    const publicOrigin=process.env.WYR_PUBLIC_ORIGIN;
    const origin=publicOrigin||'http://'+host;
    if(req.headers.host!==host && (!publicOrigin||req.headers.host!==new URL(publicOrigin).host))return send(403,{});
    const url=new URL(req.url,'http://'+host);
    if(req.method==='GET'&&url.pathname==='/'){try{const source=await readFile(new URL('../docs/index.html',import.meta.url),'utf8');res.writeHead(200,{'Content-Type':'text/html; charset=utf-8','Cache-Control':'no-store'});res.end(source.replace('<div class="cover-tools-panel hidden">','<div class="cover-tools-panel hidden"><a class="bar-icon" href="/music/" aria-label="网易云音乐" title="网易云音乐" style="color:inherit"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18V5l12-2v13M9 8l12-2"/><ellipse cx="6" cy="18" rx="3" ry="2.5"/><ellipse cx="18" cy="16" rx="3" ry="2.5"/></svg></a>'))}catch{send(500,{})}return;}
    if(req.method==='GET'&&uiFiles.has(url.pathname)){const [name,type]=uiFiles.get(url.pathname);try{const source=await readFile(new URL(name,import.meta.url));res.writeHead(200,{'Content-Type':type+'; charset=utf-8','Cache-Control':'no-store','Referrer-Policy':'no-referrer','X-Content-Type-Options':'nosniff','Content-Security-Policy':"default-src 'self'; script-src 'self'; style-src 'unsafe-inline'; img-src data:; media-src https://*.music.126.net; frame-ancestors 'none'; base-uri 'none'"});res.end(source)}catch{send(500,{})}return;}
    if(req.headers.origin!==origin || req.method!=='POST'||req.headers['x-wyr-music']!=='1')return send(403,{});
    sweep();const id=/(?:^|;\s*)wyr_music=([a-f0-9]{64})(?:;|$)/.exec(req.headers.cookie||'')?.[1];let session=sessions.get(id);
    try{
      if(req.url==='/music/begin'){if(sessions.size>=50)return send(429,{});const {key,qrUrl,qrImage}=await provider.begin();const sid=token(),expiresAt=now()+120000;if(id)sessions.delete(id);sessions.set(sid,{key,qrUrl,qrImage,until:expiresAt});res.setHeader('Set-Cookie','wyr_music='+sid+'; HttpOnly; SameSite=Strict; Path=/music'+(publicOrigin?'; Secure':''));return send(200,{qrUrl,qrImage,expiresAt});}
      if(req.url==='/music/resume'){if(!session)return send(200,{state:'none'});if(session.cookie)return send(200,{state:'authorized'});return send(200,{state:'pending',qrUrl:session.qrUrl,qrImage:session.qrImage,expiresAt:session.until});}
      if(url.pathname==='/music/search'){const q=url.searchParams.get('q')?.trim();return !q||q.length>100?send(400,{}):send(200,await provider.search(q,session?.cookie))}
      if(url.pathname==='/music/play'||url.pathname==='/music/tracks'){const id=Number(url.searchParams.get('id')),offset=Number(url.searchParams.get('offset'));if(!Number.isSafeInteger(id)||id<1||!Number.isSafeInteger(offset)||offset<0)return send(400,{});return url.pathname==='/music/play'?send(200,await provider.play(id,session?.cookie)):session?.cookie?send(200,await provider.tracks(id,offset,session.cookie)):send(401,{})}
      if(!session)return send(401,{});
      if(req.url==='/music/logout'){sessions.delete(id);res.setHeader('Set-Cookie','wyr_music=; Max-Age=0; HttpOnly; SameSite=Strict; Path=/music');return send(200,{});}
      if(req.url==='/music/status'){if(session.cookie)return send(200,{state:'authorized'});const result=await provider.check(session.key);if(sessions.get(id)!==session||session.until<=now())return send(401,{});if(result.state==='authorized'){session.cookie=result.cookie;delete session.key;session.until=now()+3600000;}else if(result.state==='expired'||result.state==='denied')sessions.delete(id);return send(200,{state:result.state});}
      if(req.url==='/music/library'){if(!session.cookie)return send(401,{});const data=await provider.library(session.cookie);if(sessions.get(id)!==session||session.until<=now())return send(401,{});return send(200,data);}
      return send(404,{});
    }catch{return send(502,{error:'music_unavailable'});}
  });server.on('close',()=>{clearInterval(timer);sessions.clear();});return server;
}

if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  if(!process.env.WYR_NETEASE_ORIGIN)throw Error('Configure an owned local upstream with WYR_NETEASE_ORIGIN first');
  if(process.env.WYR_PUBLIC_ORIGIN){const u=new URL(process.env.WYR_PUBLIC_ORIGIN);if(u.protocol!=='https:'||u.origin!==process.env.WYR_PUBLIC_ORIGIN)throw Error('Expected HTTPS origin')}
  localService(neteaseProvider(process.env.WYR_NETEASE_ORIGIN)).listen(Number(process.env.WYR_PORT||0),'127.0.0.1',function(){console.log('Local music service: http://127.0.0.1:'+this.address().port+'/music/');});
}
