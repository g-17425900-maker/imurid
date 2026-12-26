// Portal rasmi i-MURID. Tiada kunci API di pelayar.
async function portalRequest(name,args){
 const ctrl=new AbortController(),timer=setTimeout(()=>ctrl.abort(),60000);
 try{
  const res=await fetch('https://imurid-api.g-17425900.workers.dev/api',{
    method:'POST',credentials:'omit',cache:'no-store',signal:ctrl.signal,
    headers:{'Content-Type':'application/json'},body:JSON.stringify({name,args})
  });
  if(res.status===429)throw Error('Had permintaan dicapai. Cuba lagi pada minit berikutnya.');
  if(!res.ok)throw Error('Perkhidmatan sementara tidak tersedia.');
  const data=await res.json();
  if(typeof data.success!=='boolean')throw Error('Respons tidak sah.');
  return data;
 }finally{clearTimeout(timer);}
}
