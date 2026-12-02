// The transport belongs to our backend. It returns public login state, never provider cookies.
export async function runQrSession(api, {signal, onState, now = Date.now, interval = 2000, wait = delay}) {
  const emit = (state, data = {}) => { signal.throwIfAborted(); onState({state, ...data}); };
  try {
    emit('starting');
    const {expiresAt, qrUrl, qrImage} = await api.begin(signal);
    signal.throwIfAborted();
    const url = new URL(qrUrl);
    if (url.origin !== 'https://music.163.com' || url.username || url.password || !Number.isFinite(expiresAt)) throw Error('invalid challenge');
    if (now() >= expiresAt) return emit('expired');
    emit('waiting', {qrUrl, qrImage});
    let scanned = false;
    while (now() < expiresAt) {
      await wait(Math.min(interval, expiresAt - now()), signal);
      signal.throwIfAborted();
      if (now() >= expiresAt) break;
      const status = await api.status(signal);
      signal.throwIfAborted();
      if (now() >= expiresAt || status === 'expired') break;
      if (status === 'authorized') {
        emit('loading-library');
        const library = await api.library(signal);
        return emit('ready', {library});
      }
      if (status === 'denied') return emit('denied');
      if (status === 'scanned' && !scanned) { scanned = true; emit('awaiting-confirmation'); }
      else if (status !== 'waiting' && status !== 'scanned') throw Error('invalid status');
    }
    emit('expired');
  } catch (err) {
    if (!signal.aborted) emit('unavailable');
  }
}

function delay(ms, signal) {
  signal.throwIfAborted();
  return new Promise((resolve, reject) => {
    const abort = () => { clearTimeout(timer); reject(signal.reason); };
    const timer = setTimeout(() => { signal.removeEventListener('abort', abort); resolve(); }, ms);
    signal.addEventListener('abort', abort, {once:true});
  });
}
