import test from 'node:test';
import assert from 'node:assert/strict';
import {runQrSession} from './qr-session.mjs';

function scenario(statuses, mods = {}) {
  const ctrl = new AbortController(), states = [];
  let clock = 0, reads = 0;
  const api = {
    begin: async () => ({expiresAt: 10, qrUrl:'https://music.163.com/login?codekey=test-only'}),
    status: async () => statuses.shift() || 'waiting',
    library: async () => { reads++; return {liked: [], playlists: []}; },
    ...mods
  };
  const run = () => runQrSession(api, {signal:ctrl.signal, interval:1, now:()=>clock,
    wait:async ms=>{clock+=ms;}, onState:s=>states.push(s.state)});
  return {ctrl, api, states, run, reads:()=>reads};
}
test('only confirmed login starts a read-only library load', async()=>{
  const s=scenario(['waiting','scanned','scanned','authorized']); await s.run();
  assert.deepEqual(s.states,['starting','waiting','awaiting-confirmation','loading-library','ready']);assert.equal(s.reads(),1);
});
for (const [name, statuses, outcome] of [['timeout',[],'expired'],['server expiry',['expired'],'expired'],['denial',['denied'],'denied'],['unexpected reply',['unknown'],'unavailable']]) {
  test(name,async()=>{const s=scenario(statuses);await s.run();assert.equal(s.states.at(-1),outcome);assert.equal(s.reads(),0);});
}
test('cancel ignores even an in-flight successful response',async()=>{const s=scenario([]);s.api.status=async()=>{s.ctrl.abort();return 'authorized';};await s.run();assert.deepEqual(s.states,['starting','waiting']);assert.equal(s.reads(),0);});
test('do not present QR codes for other sites',async()=>{const s=scenario([],{begin:async()=>({expiresAt:10,qrUrl:'https://example.com/login'})});await s.run();assert.deepEqual(s.states,['starting','unavailable']);});
