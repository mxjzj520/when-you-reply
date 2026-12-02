export function musicClient(request=fetch) {
  async function post(action,signal) {
    const r=await request('/music/'+action,{method:'POST',credentials:'same-origin',cache:'no-store',redirect:'error',signal,headers:{'X-WYR-Music':'1'}});
    if(!r.ok)throw Error('Music request failed');
    return r.json();
  }
  return {begin:s=>post('begin',s),resume:s=>post('resume',s),status:async s=>(await post('status',s)).state,library:s=>post('library',s),logout:s=>post('logout',s)};
}
