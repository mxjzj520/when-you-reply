import {cloudMusicHandler, neteaseProvider} from '../local-service.mjs';

let handle;
export default async function account(req, res) {
  if (!handle) {
    try {
      const provider = neteaseProvider(process.env.WYR_NETEASE_ORIGIN, fetch, {allowHttps:true});
      const origin = process.env.WYR_PUBLIC_ORIGIN || `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL ?? ''}`;
      handle = cloudMusicHandler(provider, {origin, secret:process.env.WYR_MUSIC_SESSION_KEY, siteOrigin:'https://mxjzj520.github.io'});
    } catch {
      res.writeHead(503, {'Cache-Control':'no-store'});
      return res.end('Music service configuration unavailable');
    }
  }
  return handle(req, res);
}
