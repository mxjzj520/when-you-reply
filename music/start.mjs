import {createRequire} from 'node:module';
import {localService,neteaseProvider} from './local-service.mjs';
const upstream=process.env.WYR_NETEASE_ORIGIN;
const pub=process.env.WYR_PUBLIC_ORIGIN||process.env.RENDER_EXTERNAL_URL;if(pub&&(new URL(pub).origin!==pub||!pub.startsWith('https://')))throw Error('Expected a public HTTPS origin');
if(pub&&upstream&&!upstream.startsWith('https://'))throw Error('Expected an owned HTTPS API');
if(pub)process.env.WYR_PUBLIC_ORIGIN=pub;
const lib=upstream?null:createRequire(import.meta.url)('@neteasecloudmusicapienhanced/api');
// MIT upstream: NeteaseCloudMusicApiEnhanced/api-enhanced.
const adapt=async (url,opts)=>{
  const method=url.pathname.slice(1).replaceAll('/','_');
  const result=await lib[method]({
    ...Object.fromEntries(url.searchParams),
    cookie:opts.headers.Cookie||'',
    timeout:8000,
  });
  return Response.json(result.body,{status:result.status});
};
const provider=upstream
  ? neteaseProvider(upstream,fetch,{allowHttps:true})
  : neteaseProvider('http://127.0.0.1',adapt);
localService(provider).listen(Number(process.env.PORT||process.env.WYR_PORT||0),pub?'0.0.0.0':'127.0.0.1',function(){console.log('Music: '+(pub||'http://127.0.0.1:'+this.address().port)+'/music/')});
