import test from 'node:test';
import assert from 'node:assert/strict';
import {cloudMusicHandler, neteaseProvider} from './local-service.mjs';

const origin = 'https://account.example';
const secret = '32'.repeat(32);
const qrImage = 'data:image/png;base64,' + 'A'.repeat(8000);
const ids = Array.from({length:52}, (_, i) => i+100);
const qr = key => ({qrUrl:'https://music.163.com/login?codekey=' + key, qrImage});
const accountCookie = key => 'MUSIC_U=' + key + 'Z'.repeat(2500);
const library = key => ({profile:{nickname:key}, liked:ids, playlists:[{id:2, group:'created'}, {id:3, group:'saved'}]});

function fixture(provider) {
  let time = 1000, serial = 0;
  const checks = new Map();
  const handler = (options = {}) => cloudMusicHandler(provider ?? {
    begin:async () => {const key = 'private-qr-' + ++serial; return {key, ...qr(key)};},
    qr:async key => qr(key),
    check:async key => {
      const count = (checks.get(key) ?? 0) + 1;
      checks.set(key, count);
      return count === 1 ? {state:'scanned'} : {state:'authorized', cookie:accountCookie(key)};
    },
    library:async cookie => library(cookie.slice('MUSIC_U='.length, -2500)),
    search:async (q, cookie) => [{name:q, entitled:cookie === accountCookie('private-qr-1')}],
    likedTracks:async rows => rows.map(id => ({id})),
    tracks:async (id, offset) => [{id:id + offset}],
  }, {secret, origin, now:() => time, ...options});
  function browser() {
    let cookie;
    return {get cookie() {return cookie;}, async send(path, overrides = {}) {
      const headers = {host:new URL(origin).host, origin, 'x-wyr-music':'1', cookie, ...overrides.headers};
      const fields = new Map();
      let status, body;
      await handler(overrides.options)({url:path, method:overrides.method ?? 'POST', headers}, {
        setHeader(key, value) {fields.set(key, value);},
        writeHead(code, values) {status = code; for (const [key, value] of Object.entries(values ?? {})) fields.set(key, value);},
        end(value) {body = value;},
      });
      const setCookie = fields.get('Set-Cookie');
      if (setCookie) {
        assert.match(setCookie, /; Path=\/music; Secure; HttpOnly; SameSite=Strict$/);
        assert.ok(setCookie.length < 4096);
        assert.doesNotMatch(setCookie, /private-qr-|MUSIC_U=|base64/);
        cookie = /Max-Age=0;/.test(setCookie) ? undefined : setCookie.split(';')[0];
      }
      const json = fields.get('Content-Type') === 'application/json' ? JSON.parse(body) : null;
      assert.doesNotMatch(String(body), /MUSIC_U=/);
      return {status, json, body:String(body), fields};
    }};
  }
  return {browser, advance:ms => {time += ms;}};
}

test('Vercel request routing and same-origin checks', async () => {
  const client = fixture().browser();
  const page = await client.send('/api/account?__wyr_route=', {method:'GET'});
  assert.equal(page.status, 200);
  assert.match(page.body, /扫码登录/);
  assert.match(page.fields.get('Content-Security-Policy'), /frame-ancestors 'none'/);
  for (const asset of ['player.mjs','qr-client.mjs','qr-session.mjs']) {
    assert.equal((await client.send('/api/account?__wyr_route=' + asset, {method:'GET'})).status, 200);
  }
  assert.equal((await client.send('/music/begin', {headers:{origin:'https://foreign.example'}})).status, 403);
  assert.equal((await client.send('/music/begin', {headers:{'x-wyr-music':''}})).status, 403);
  assert.equal((await client.send('/music/', {method:'GET', headers:{host:'foreign.example'}})).status, 403);
});

test('fresh Vercel instances resume the QR and authorize a private, paginated library', async () => {
  const {browser, advance} = fixture();
  const a = browser(), b = browser();
  const {json:claim} = await a.send('/music/begin');
  assert.ok(claim.qrImage.length > 8000);
  assert.deepEqual((await a.send('/music/resume')).json, {state:'pending', ...claim});
  assert.equal((await b.send('/music/library')).status, 401);
  assert.deepEqual((await a.send('/music/status')).json, {state:'scanned'});
  assert.equal((await a.send('/music/liked')).status, 401);
  assert.deepEqual((await a.send('/music/status')).json, {state:'authorized'});
  assert.deepEqual((await a.send('/music/library')).json, library('private-qr-1'));
  const {json:first} = await a.send('/music/liked?offset=0');
  assert.equal(first.tracks.length, 50);
  assert.deepEqual((await a.send('/api/account?__wyr_route=liked&offset=' + first.nextOffset)).json,
    {tracks:[{id:150},{id:151}], nextOffset:null});
  assert.deepEqual((await a.send('/music/tracks?id=2&offset=50')).json, [{id:52}]);
  await b.send('/music/begin');
  await b.send('/music/status');
  await b.send('/music/status');
  await a.send('/music/logout');
  assert.equal((await a.send('/music/library')).status, 401);
  assert.deepEqual((await b.send('/music/library')).json, library('private-qr-2'));
  advance(24 * 60 * 60 * 1000);
  assert.deepEqual((await b.send('/music/resume')).json, {state:'authorized'});
  advance(29 * 24 * 60 * 60 * 1000);
  assert.deepEqual((await b.send('/music/resume')).json, {state:'none'});
});

test('expired, altered or differently encrypted QR sessions cannot be restored', async () => {
  const {browser, advance} = fixture();
  const client = browser();
  await client.send('/music/begin');
  const cookie = client.cookie.replace(/=(.)/, (_, c) => '=' + (c === 'a' ? 'b' : 'a'));
  assert.deepEqual((await client.send('/music/resume', {headers:{cookie}})).json, {state:'none'});
  assert.deepEqual((await client.send('/music/resume', {options:{secret:'42'.repeat(32)}})).json, {state:'none'});
  advance(120000);
  assert.equal((await client.send('/music/status')).status, 401);
});


test('original site restores an isolated persistent session without third-party cookies', async () => {
  const {browser, advance} = fixture();
  const siteOrigin = 'https://original.example';
  const send = (route, token, more = {}) => browser().send('/music/'+route, {
    method:more.method || 'POST',
    headers:{origin:more.origin || siteOrigin, ...(token ? {authorization:'Bearer '+token} : {})},
    options:{siteOrigin},
  });
  const cors = await send('begin', '', {method:'OPTIONS'});
  assert.equal(cors.status,204);
  assert.equal(cors.fields.get('Access-Control-Allow-Origin'),siteOrigin);
  assert.match(cors.fields.get('Access-Control-Allow-Headers'),/Authorization/);
  const foreign = await send('begin','',{method:'OPTIONS',origin:'https://foreign.example'});
  assert.equal(foreign.status,403);
  assert.equal(foreign.fields.has('Access-Control-Allow-Origin'),false);
  const begin = await send('begin');
  assert.equal(begin.status,200);
  assert.equal(begin.fields.get('Access-Control-Expose-Headers'),'X-WYR-Session');
  assert.equal(begin.fields.has('Set-Cookie'),false);
  const qrToken = begin.fields.get('X-WYR-Session');
  assert.equal((await send('library',qrToken)).status,401);
  assert.equal((await send('status',qrToken)).json.state,'scanned');
  const auth = await send('status',qrToken);
  assert.equal(auth.json.state,'authorized');
  const token = auth.fields.get('X-WYR-Session');
  assert.match(token,/^[\w-]+$/);
  assert.doesNotMatch(token,/private-qr-|MUSIC_U/);
  advance(5 * 24 * 60 * 60 * 1000);
  assert.deepEqual((await send('library',token)).json,library('private-qr-1'));
  assert.deepEqual((await send('search?q=Test',token)).json,[{name:'Test',entitled:true}]);
  assert.equal((await send('search?q=Test')).status,401);
  assert.equal((await send('library',token,{origin:'https://foreign.example'})).status,403);
  advance(25 * 24 * 60 * 60 * 1000);
  assert.equal((await send('resume',token)).status,401);
});

test('scan confirmation can persist the upstream credential without cookie attributes', async () => {
  const login = accountCookie('synthetic') + '; __csrf=fake%2Fcsrf=';
  const upstreamCookie = login.replace('; ', '; Max-Age=2592000; Expires=Tue, 05 Jan 2027 00:00:00 GMT; Path=/; HttpOnly; ') +
    '; Path=/; SameSite=Lax; tracking=' + 'X'.repeat(1200);
  const upstream = neteaseProvider('https://own-api.example', async (url, opts) => {
    switch (url.pathname) {
      case '/login/qr/key': return Response.json({code:200, data:{unikey:'synthetic'}});
      case '/login/qr/create': return Response.json({code:200, data:{qrurl:qr('synthetic').qrUrl, qrimg:'data:image/png;base64,iVBORw0KGgo='}});
      case '/login/qr/check': return Response.json({code:803, cookie:upstreamCookie});
    }
    assert.equal(opts.headers.Cookie, login);
    switch (url.pathname) {
      case '/user/account': return Response.json({code:200, profile:{userId:1, nickname:'Example'}});
      case '/likelist': return Response.json({code:200, ids:[10]});
      case '/user/playlist': return Response.json({code:200, playlist:[{id:20, name:'Example playlist', userId:1}]});
      default: throw Error('Unexpected route');
    }
  }, {allowHttps:true});
  const {browser, advance} = fixture(upstream);
  const siteOrigin = 'https://original.example';
  const send = (route, token) => browser().send('/music/' + route, {
    headers:{origin:siteOrigin, ...(token ? {authorization:'Bearer ' + token} : {})}, options:{siteOrigin},
  });
  const begin = await send('begin');
  const confirmed = await send('status', begin.fields.get('X-WYR-Session'));
  assert.equal(confirmed.status, 200);
  assert.deepEqual(confirmed.json, {state:'authorized'});
  const token = confirmed.fields.get('X-WYR-Session');
  assert.match(token, /^[\w-]{40,3900}$/);
  advance(2 * 24 * 60 * 60 * 1000);
  assert.deepEqual((await send('library', token)).json, {
    profile:{id:1, nickname:'Example'}, liked:[10], playlists:[{id:20, name:'Example playlist', group:'created'}],
  });
});
