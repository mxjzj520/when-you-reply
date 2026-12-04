import {musicClient} from './qr-client.mjs';
import {runQrSession} from './qr-session.mjs';
const $=s=>document.querySelector(s),list=$('#list'),msg=$('#msg'),qr=$('#qr'),account=$('#account'),audio=$('audio'),api=musicClient();
let user,login,view=0,playback=0;
const say=text=>msg.textContent=text;
const saveQr=$('#saveQr');
async function post(action,params){const r=await fetch('/music/'+action+'?'+new URLSearchParams(params),{method:'POST',redirect:'error',cache:'no-store',headers:{'X-WYR-Music':'1'}});if(!r.ok)throw Error();return r.json()}
function hideQr(){qr.hidden=true;qr.removeAttribute('src');saveQr.hidden=true;saveQr.removeAttribute('href')}
function stopLogin(){login?.abort();login=null;hideQr();account.textContent=user?'退出登录':'扫码登录'}
function row(title,sub,click){const b=document.createElement('button');b.className='row';b.textContent=title;if(sub){const small=document.createElement('small');small.textContent=sub;b.append(small)}b.onclick=click;list.append(b);return b}
function library(data){
  user=data;
  stopLogin();
  $('#library').hidden=false;
  $('#who').textContent=data.profile.nickname;
  list.replaceChildren();
  say('');
  row('喜欢的音乐', data.liked.length+' 首', liked);
  for(const [key,label] of [['created','创建的歌单'],['saved','收藏的歌单']]){
    const items=data.playlists.filter(p=>p.group===key);
    if(!items.length)continue;
    const heading=document.createElement('h2');
    heading.textContent=label;
    list.append(heading);
    for(const playlist of items)row(playlist.name,'',()=>tracks(playlist));
  }
}
async function liked(){
  const token=++view;
  list.replaceChildren();
  say('喜欢的音乐');
  async function load(offset){
    if(token!==view)return;
    try{
      const {tracks:rows,nextOffset}=await post('liked',{offset});
      if(token!==view)return;
      rows.forEach(songRow);
      if(nextOffset!==null)loadButton('更多',nextOffset);
      if(!offset&&!rows.length&&nextOffset===null)say('还没有喜欢的歌曲');
    }catch{
      if(token!==view)return;
      say('未能读取喜欢的音乐');
      loadButton('重试',offset);
    }
  }
  function loadButton(label,offset){
    const control=row(label,'',()=>{control.remove();say('喜欢的音乐');void load(offset)});
  }
  await load(0);
}
function songRow(s){row(s.name,s.artist,async()=>{const token=++playback;try{audio.pause();const {url}=await post('play',{id:s.id});if(token!==playback)return;if(!url){say('这首歌暂时不能播放');return}audio.src=url;$('#title').textContent=s.name;$('#now').hidden=false;await audio.play();if(token===playback)say('')}catch{if(token===playback)say('未能播放，请再试一次')}})}
audio.onerror=()=>say('音频未能加载');
async function tracks(p){const token=++view;list.replaceChildren();say(p.name);async function page(offset){try{const rows=await post('tracks',{id:p.id,offset});if(view!==token)return;rows.forEach(songRow);if(rows.length===50){const more=row('更多','',()=>{more.remove();page(offset+50)})}if(!offset&&!rows.length)say('歌单里还没有歌曲')}catch{if(view===token)say('未能读取歌单')}}await page(0)}
$('#library').onclick=()=>{++view;library(user)};
$('form').onsubmit=async e=>{e.preventDefault();const q=$('#query').value.trim();if(!q)return;stopLogin();const token=++view;list.replaceChildren();say('搜索中…');try{const rows=await post('search',{q});if(token!==view)return;rows.forEach(songRow);say(rows.length?'':'没有找到歌曲')}catch{if(token===view)say('搜索暂时不可用')}};
account.onclick=async()=>{++view;if(login){stopLogin();say('');account.disabled=true;try{await api.logout()}catch{}finally{account.disabled=false}return}if(user){account.disabled=true;try{await api.logout();user=null;++playback;audio.pause();audio.removeAttribute('src');audio.load();$('#now').hidden=true;$('#library').hidden=true;$('#who').textContent='';list.replaceChildren();stopLogin();say('')}catch{say('未能退出，请重试')}finally{account.disabled=false}return}await watchLogin()};
async function watchLogin(saved){const ctrl=login=new AbortController();account.textContent='取消';list.replaceChildren();await runQrSession(saved?{...api,begin:async()=>saved}:api,{signal:ctrl.signal,onState:({state,qrImage,library:data})=>{if(state==='waiting'){qr.src=qrImage;qr.hidden=false;saveQr.href=qrImage;saveQr.hidden=false}else if(state!=='starting'){hideQr()}if(state==='ready'){library(data);return}say(({starting:'正在获取二维码…',waiting:'用网易云音乐扫码。只有一台手机时，可保存二维码，再到网易云的扫一扫里选择相册。', 'awaiting-confirmation':'请在网易云音乐中确认','loading-library':'正在读取歌单…',expired:'二维码已过期',denied:'已取消授权',unavailable:'网易云暂时不可用'})[state]);if(['expired','denied','unavailable'].includes(state))stopLogin()}})}
addEventListener('pagehide',()=>{++view;stopLogin()});
async function restore(){const token=view;try{const s=await api.resume();if(token!==view||login)return;if(s.state==='pending'){await watchLogin(s)}else if(s.state==='authorized'){const data=await api.library();if(token===view)library(data)}}catch{if(token===view)say('连接中断，请重试')}}
addEventListener('pageshow',e=>{if(e.persisted)restore()});restore();
