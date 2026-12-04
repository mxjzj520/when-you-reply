import {createCipheriv, createDecipheriv, randomBytes} from 'node:crypto';

const cookieName = '__Secure-wyr_music';

export function sealedSessions(secret, origin, now) {
  if (!/^[a-f0-9]{64}$/i.test(secret ?? '')) throw Error('Invalid WYR_MUSIC_SESSION_KEY');
  const key = Buffer.from(secret, 'hex');
  const context = Buffer.from('wyr-music-v1:' + origin);
  const attributes = '; Path=/music; Secure; HttpOnly; SameSite=Strict';

  function read(header) {
    const match = /(?:^|;\s*)__Secure-wyr_music=([\w-]{40,3900})(?:;|$)/.exec(header ?? '');
    if (!match) return;
    try {
      const data = Buffer.from(match[1], 'base64url');
      if (data.toString('base64url') !== match[1]) return;
      const decipher = createDecipheriv('aes-256-gcm', key, data.subarray(0, 12));
      decipher.setAAD(context);
      decipher.setAuthTag(data.subarray(12, 28));
      const session = JSON.parse(Buffer.concat([decipher.update(data.subarray(28)), decipher.final()]));
      if (session.until > now()) return session;
    } catch {}
  }

  function write(res, session) {
    if (!session) {
      res.setHeader('Set-Cookie', cookieName + '=; Max-Age=0' + attributes);
      return;
    }
    const iv = randomBytes(12);
    const cipher = createCipheriv('aes-256-gcm', key, iv);
    cipher.setAAD(context);
    const encrypted = Buffer.concat([cipher.update(JSON.stringify(session)), cipher.final()]);
    const value = Buffer.concat([iv, cipher.getAuthTag(), encrypted]).toString('base64url');
    if (value.length > 3900) throw Error('Music session exceeds cookie capacity');
    const lifetime = Math.max(0, Math.ceil((session.until - now()) / 1000));
    res.setHeader('Set-Cookie', `${cookieName}=${value}; Max-Age=${lifetime}${attributes}`);
  }

  return {read, write};
}
