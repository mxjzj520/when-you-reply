import {createServer} from 'node:http';
import {randomBytes} from 'node:crypto';
import {pathToFileURL} from 'node:url';
import {readFile} from 'node:fs/promises';
import {sealedSessions} from './sealed-session.mjs';

const uiFiles=new Map([['/music/',['player.html','text/html']],['/music/player.mjs',['player.mjs','text/javascript']],['/music/qr-client.mjs',['qr-client.mjs','text/javascript']],['/music/qr-session.mjs',['qr-session.mjs','text/javascript']]]);
const persistentSessionMs = 30 * 24 * 60 * 60 * 1000;
class ExpiredMusicSession extends Error {}

function musicImage(value) {
  try {
    const url = new URL(value);
    if (!['https:', 'http:'].includes(url.protocol) || !url.hostname.endsWith('.music.126.net') || url.port || url.username || url.password) return '';
    url.protocol = 'https:';
    return url.href;
  } catch { return ''; }
}

function songs(rows) {
  return (rows || []).filter(s => Number.isSafeInteger(s?.id) && s.id > 0).map(s => ({
    id:s.id, name:String(s.name), artist:(s.ar || s.artists || []).map(a => a.name).join(' / '),
    artists:(s.ar || s.artists || []).map(a => a.name), cover:musicImage(s.al?.picUrl || s.album?.picUrl),
  }));
}

function loginCookie(value) {
  if (typeof value !== 'string' || /[\r\n]/.test(value)) throw Error('Missing credential');
  const cookies = new Map();
  for (const item of value.split(';')) {
    const pair = /^(MUSIC_U|__csrf|NMTID)=([\x21\x23-\x2B\x2D-\x3A\x3C-\x5B\x5D-\x7E]*)$/.exec(item.trim());
    if (pair) cookies.set(pair[1], pair[2]);
  }
  if (!cookies.get('MUSIC_U')) throw Error('Missing credential');
  return [...cookies].filter(([, value]) => value).map(([name, value]) => `${name}=${value}`).join('; ');
}

// HTTPS upstreams must be configured by the service owner.
export function neteaseProvider(origin, request=fetch, {allowHttps=false}={}) {
  const base=new URL(origin);
  const loopback=base.protocol==='http:'&&base.hostname==='127.0.0.1';
  const remote=allowHttps&&base.protocol==='https:';
  if((!loopback&&!remote)||base.origin+'/'!==base.href)throw Error('Expected an owned upstream origin');
  function upstream(path,params={},cookie){
    const url=new URL(path,base);
    url.search=new URLSearchParams({...params,timestamp:String(Date.now())});
    const headers=cookie?{Cookie:cookie}:{};
    if(remote){
      // Keep request keys out of the URL and avoid replaying cached private responses.
      url.search=new URLSearchParams({wyr:randomBytes(16).toString('hex')});
      return request(url,{method:'POST',body:new URLSearchParams(params),redirect:'error',cache:'no-store',signal:AbortSignal.timeout(8000),headers:{...headers,'Cache-Control':'no-store'}});
    }
    return request(url,{redirect:'error',cache:'no-store',signal:AbortSignal.timeout(8000),headers});
  }
  async function get(path, params={}, cookie) {
    const r=await upstream(path,params,cookie);
    if (cookie && [301, 401].includes(r.status)) throw new ExpiredMusicSession();
    if (!r.ok) throw Error('Upstream unavailable');
    const data = await r.json();
    if (cookie && [301, 401].includes(data.code)) throw new ExpiredMusicSession();
    if (data.code !== 200) throw Error('Upstream rejected request');
    return data;
  }
  async function qr(key){const {qrurl,qrimg}=(await get('/login/qr/create',{key,qrimg:'true'})).data;const url=new URL(qrurl);if(url.origin!=='https://music.163.com'||url.username||url.password)throw Error('Unexpected QR origin');if(typeof qrimg!=='string'||qrimg.length>250000||!/^data:image\/png;base64,iVBORw0KGgo[A-Za-z0-9+/=]+$/.test(qrimg))throw Error('No QR image');return {qrUrl:url.href,qrImage:qrimg};}
  return {
    async begin(){const key=(await get('/login/qr/key')).data?.unikey;if(typeof key!=='string'||!key||key.length>512)throw Error('No key');return {key,...await qr(key)};},
    qr,
    async search(keywords,cookie){return songs((await get('/cloudsearch',{keywords,type:1,limit:30},cookie)).result?.songs)},
    async lyrics(id,cookie){return {lyric:String((await get('/lyric',{id},cookie)).lrc?.lyric || '')}},
    async tracks(id,offset,cookie){return songs((await get('/playlist/track/all',{id,limit:50,offset},cookie)).songs)},
    async likedTracks(ids,cookie){
      if(!ids.length)return [];
      const tracks=songs((await get('/song/detail',{ids:ids.join(',')},cookie)).songs);
      const byId=new Map(tracks.map(track=>[track.id,track]));
      return ids.map(id=>byId.get(id)).filter(Boolean);
    },
    async play(id,cookie){const entry=(await get('/song/url/v1',{id,level:'standard'},cookie)).data?.[0];if(!entry?.url||entry.freeTrialInfo)return {url:null};const u=new URL(entry.url);if(!['https:','http:'].includes(u.protocol)||u.username||u.password||u.port||!u.hostname.endsWith('.music.126.net'))return {url:null};u.protocol='https:';return {url:u.href}},
    async check(key) {
      const response = await upstream('/login/qr/check', {key});
      if (!response.ok) throw Error('Check failed');
      const data = await response.json();
      const state = ({800:'expired', 801:'waiting', 802:'scanned', 803:'authorized'})[data.code];
      if (!state) throw Error('Unknown status');
      if (state !== 'authorized') return {state};
      return {state, cookie:loginCookie(data.cookie)};
    },
    async library(cookie){const p=(await get('/user/account',{},cookie)).profile;if(p===null)throw new ExpiredMusicSession();if(!Number.isSafeInteger(p?.userId)||p.userId<=0)throw Error('No profile');const uid=p.userId;const liked=(await get('/likelist',{uid},cookie)).ids;if(!Array.isArray(liked)||!liked.every(id=>Number.isSafeInteger(id)&&id>0))throw Error('Invalid liked list');const playlists=[];let offset=0;for(;;){const page=await get('/user/playlist',{uid,offset,limit:100},cookie);if(!Array.isArray(page.playlist))throw Error('Invalid playlists');for(const item of page.playlist)playlists.push({id:item.id,name:String(item.name),group:item.userId===uid?'created':'saved'});if(!page.more)break;if(!page.playlist.length||offset>=10000)throw Error('Incomplete playlists');offset+=page.playlist.length;}return {profile:{id:uid,nickname:String(p.nickname),...(p.avatarUrl?{avatar:musicImage(p.avatarUrl)}:{})},liked,playlists};}
  };
}

function sendJson(res, status, body) {
  res.writeHead(status, {'Content-Type':'application/json', 'Cache-Control':'no-store', 'X-Content-Type-Options':'nosniff'});
  res.end(JSON.stringify(body));
}

async function serveAsset(req, res, url, send) {
  if (req.method === 'GET' && uiFiles.has(url.pathname)) {const [name,type]=uiFiles.get(url.pathname);try{const source=await readFile(new URL(name,import.meta.url));res.writeHead(200,{'Content-Type':type+'; charset=utf-8','Cache-Control':'no-store','Referrer-Policy':'no-referrer','X-Content-Type-Options':'nosniff','Content-Security-Policy':"default-src 'self'; script-src 'self'; style-src 'unsafe-inline'; img-src data:; media-src https://*.music.126.net; frame-ancestors 'none'; base-uri 'none'"});res.end(source)}catch{send(500,{})}return true;
  }
  return false;
}

function handleMusic(provider, store, origin, now) {
  return async (req, res, url, send) => {
    if (await serveAsset(req, res, url, send)) return;
    if (req.method !== 'POST' || req.headers.origin !== origin || req.headers['x-wyr-music'] !== '1') return send(403, {});
    const current = store.read(req.headers.cookie, req.headers.authorization);
    const {session} = current ?? {};
    const write = next => store.write(res, current, next);
    const path = url.pathname;
    try {
      if (path === '/music/begin') {
        if (store.full?.()) return send(429, {});
        const {key, qrUrl, qrImage} = await provider.begin();
        const expiresAt = now() + 120000;
        write({key, qrUrl, qrImage, until:expiresAt});
        return send(200, {qrUrl, qrImage, expiresAt});
      }
      if (path === '/music/resume') {
        if (!session) return current.invalid ? send(401, {}) : send(200, {state:'none'});
        if (session.cookie) return send(200, {state:'authorized'});
        const qr = session.qrUrl ? session : await provider.qr(session.key);
        if (!store.active(current)) return send(200, {state:'none'});
        return send(200, {state:'pending', qrUrl:qr.qrUrl, qrImage:qr.qrImage, expiresAt:session.until});
      }
      if (path === '/music/logout') {
        write();
        return send(200, {});
      }
      if (store.requireSession && !session?.cookie && !['/music/status','/music/resume','/music/begin','/music/logout'].includes(path)) return send(401, {});
      if (path === '/music/search') {
        const q = url.searchParams.get('q')?.trim();
        if (!q || q.length > 100) return send(400, {});
        return send(200, await provider.search(q, session?.cookie));
      }
      if (path === '/music/play' || path === '/music/tracks' || path === '/music/lyrics') {
        const id = Number(url.searchParams.get('id')), offset = Number(url.searchParams.get('offset'));
        if (!Number.isSafeInteger(id) || id < 1 || !Number.isSafeInteger(offset) || offset < 0) return send(400, {});
        if (path === '/music/play') return send(200, await provider.play(id, session?.cookie));
        if (path === '/music/lyrics') return send(200, await provider.lyrics(id, session?.cookie));
        if (!session?.cookie) return send(401, {});
        const tracks = await provider.tracks(id, offset, session.cookie);
        return store.active(current) ? send(200, tracks) : send(401, {});
      }
      if (!session) return send(401, {});
      if (path === '/music/status') {
        if (session.cookie) return send(200, {state:'authorized'});
        session.check ??= Promise.resolve().then(() => provider.check(session.key)).finally(() => { delete session.check; });
        const {state, cookie} = await session.check;
        if (!store.active(current)) return send(401, {});
        if (state === 'authorized') write({cookie, until:now() + (store.loginDuration || 3600000)});
        if (state === 'expired' || state === 'denied') write();
        return send(200, {state});
      }
      if (path === '/music/library' || path === '/music/liked') {
        if (!session.cookie) return send(401, {});
        const offset = Number(url.searchParams.get('offset'));
        if (!Number.isSafeInteger(offset) || offset < 0) return send(400, {});
        const isLiked = path === '/music/liked';
        if (isLiked && !provider.liked) {
          session.library ??= readLibrary(session);
        }
        if (!isLiked) {
          session.library ??= readLibrary(session);
          const library = await session.library;
          return store.active(current) ? send(200, library) : send(401, {});
        }
        const liked = provider.liked ? await provider.liked(session.cookie) : (await session.library).liked;
        if (!store.active(current)) return send(401, {});
        const tracks = await provider.likedTracks(liked.slice(offset, offset + 50), session.cookie);
        if (!store.active(current)) return send(401, {});
        return send(200, {tracks, nextOffset:offset + 50 < liked.length ? offset + 50 : null});
      }
      return send(404, {});
    } catch (error) {
      if (error instanceof ExpiredMusicSession) {
        write();
        return send(401, {error:'music_session_expired'});
      }
      return send(502, {error:'music_unavailable'});
    }
  };
  function readLibrary(session) {
    return Promise.resolve().then(() => provider.library(session.cookie)).catch(error => {
      delete session.library;
      throw error;
    });
  }
}

export function cloudMusicHandler(provider, {origin, secret, siteOrigin, now = Date.now}) {
  if (!origin?.startsWith('https://') || new URL(origin).origin !== origin) throw Error('Expected a public HTTPS origin');
  const codec = sealedSessions(secret, origin, now);
  const pack = session => ({until:session.until, ...(session.key ? {key:session.key} : {cookie:session.cookie})});
  const store = {
    loginDuration:persistentSessionMs,
    read: header => ({session:codec.read(header)}),
    write: (res, current, next) => codec.write(res, next && pack(next)),
    active: current => current.session.until > now(),
  };
  const handle = handleMusic(provider, store, origin, now);
  const siteCodec = siteOrigin && sealedSessions(secret, origin + ':site:' + siteOrigin, now);
  const siteHandle = siteCodec && handleMusic(provider, {
    loginDuration:persistentSessionMs,
    requireSession:true,
    read(header, authorization) {
      const token = /^Bearer ([\w-]{40,3900})$/.exec(authorization ?? '')?.[1];
      const session = siteCodec.open(token);
      return {session, invalid:!!authorization && !session};
    },
    write:(res, current, next) => res.setHeader('X-WYR-Session', next ? siteCodec.seal(pack(next)) : ''),
    active:store.active,
  }, siteOrigin, now);
  return async (req, res) => {
    const send = (status, body) => sendJson(res, status, body);
    if (req.headers.host !== new URL(origin).host) return send(403, {});
    const url = new URL(req.url, origin);
    if (url.pathname === '/api/account') {
      const route = url.searchParams.get('__wyr_route') ?? '';
      if (!/^[a-z.-]*$/.test(route)) return send(404, {});
      url.pathname = '/music/' + route;
    }
    if (url.pathname === '/music') {
      res.writeHead(308, {Location:'/music/'});
      return res.end();
    }
    if (!url.pathname.startsWith('/music/')) return send(404, {});
    if (siteHandle && req.headers.origin === siteOrigin && (req.method === 'OPTIONS' || req.method === 'POST')) {
      res.setHeader('Access-Control-Allow-Origin', siteOrigin);
      res.setHeader('Vary', 'Origin');
      res.setHeader('Access-Control-Expose-Headers', 'X-WYR-Session');
      if (req.method === 'OPTIONS') {
        res.writeHead(204, {'Access-Control-Allow-Methods':'POST', 'Access-Control-Allow-Headers':'Authorization, X-WYR-Music', 'Cache-Control':'no-store'});
        return res.end();
      }
      return siteHandle(req, res, url, send);
    }
    return handle(req, res, url, send);
  };
}

export function localService(provider, now = Date.now) {
  const sessions = new Map();
  const sweep = () => { for (const [id, session] of sessions) if (session.until <= now()) sessions.delete(id); };
  const timer = setInterval(sweep, 30000);
  timer.unref();
  const publicOrigin = process.env.WYR_PUBLIC_ORIGIN;
  const attributes = '; HttpOnly; SameSite=Strict; Path=/music' + (publicOrigin ? '; Secure' : '');
  const store = {
    read(header) {
      sweep();
      const id = /(?:^|;\s*)wyr_music=([a-f0-9]{64})(?:;|$)/.exec(header ?? '')?.[1];
      return {id, session:sessions.get(id)};
    },
    write(res, current, session) {
      if (current.id) sessions.delete(current.id);
      if (!session) {
        res.setHeader('Set-Cookie', 'wyr_music=; Max-Age=0' + attributes);
        return;
      }
      const id = randomBytes(32).toString('hex');
      sessions.set(id, session);
      res.setHeader('Set-Cookie', 'wyr_music=' + id + attributes);
    },
    active: ({id, session}) => sessions.get(id) === session && session.until > now(),
    full: () => sessions.size >= 50,
  };
  let handle;
  const server = createServer(async (req, res) => {
    const host = '127.0.0.1:' + server.address().port;
    const origin = publicOrigin || 'http://' + host;
    const send = (status, body) => sendJson(res, status, body);
    if (req.headers.host !== host && req.headers.host !== new URL(origin).host) return send(403, {});
    const url = new URL(req.url, origin);
    if(req.method==='GET'&&url.pathname==='/'){try{const source=await readFile(new URL('../docs/index.html',import.meta.url),'utf8');res.writeHead(200,{'Content-Type':'text/html; charset=utf-8','Cache-Control':'no-store'});res.end(source.replace('<div class="cover-tools-panel hidden">','<div class="cover-tools-panel hidden"><a class="bar-icon" href="/music/" aria-label="网易云音乐" title="网易云音乐" style="color:inherit"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18V5l12-2v13M9 8l12-2"/><ellipse cx="6" cy="18" rx="3" ry="2.5"/><ellipse cx="18" cy="16" rx="3" ry="2.5"/></svg></a>'))}catch{send(500,{})}return;}
    handle ??= handleMusic(provider, store, origin, now);
    return handle(req, res, url, send);
  });
  server.on('close', () => { clearInterval(timer); sessions.clear(); });
  return server;
}

if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  if(!process.env.WYR_NETEASE_ORIGIN)throw Error('Configure an owned local upstream with WYR_NETEASE_ORIGIN first');
  if(process.env.WYR_PUBLIC_ORIGIN){const u=new URL(process.env.WYR_PUBLIC_ORIGIN);if(u.protocol!=='https:'||u.origin!==process.env.WYR_PUBLIC_ORIGIN)throw Error('Expected HTTPS origin')}
  localService(neteaseProvider(process.env.WYR_NETEASE_ORIGIN)).listen(Number(process.env.WYR_PORT||0),'127.0.0.1',function(){console.log('Local music service: http://127.0.0.1:'+this.address().port+'/music/');});
}
