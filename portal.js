// DEMO tempatan. Tiada permintaan rangkaian untuk pendaftaran atau statistik.
document.write('<div style="text-align:center;background:#ffdd78;color:#102a43;padding:10px;font:bold 15px Arial">DEMO • Data rekaan sahaja. Gunakan nama UJIAN. Pendaftaran tidak dihantar.</div>');
let tamat=0;
async function portalRequest(name,a){
 if(name==='registerPublicVisitor'){
   tamat=Date.now()+1800000;
   return {success:true,sessionToken:'demo',sessionDuration:1800};
 }
 const valid=Date.now()<tamat && a[a.length-1]==='demo';
 if(name==='verifyPublicVisitorSession')return {success:true,valid};
 if(!valid)throw Error();
 const monthly=name==='getPublicVisitorMonthlyReport';
 const date=monthly?a[0]+'-'+String(a[1]).padStart(2,'0')+'-01':a[0];
 const row={jumlahLayak:20,bilanganMurid:20,jumlahMurid:20,hadir:18,lewat:0,tidakHadir:2,hariPersekolahan:1,jumlahPenuhKehadiranSepatutnya:20,peratusKehadiran:90};
 const day={tarikh:date,jumlahHadir:18,jumlahHadirTermasukLewat:18,jumlahLewat:0,jumlahTidakHadir:2,peratusKehadiran:90};
 return {success:true,data:{...day,statusHari:'DEMO',statusData:'DEMO',jumlahLayak:20,jumlahHariPersekolahan:1,jumlahHariLengkap:1,jumlahHariTidakLengkap:0,purataPeratusHarian:90,jantina:{lelaki:10,perempuan:10},mengikutKelas:{'TAHUN 1':row},rmt:{jumlahLayak:10,jumlahHadir:9,jumlahTidakHadir:1,statusData:'DEMO'},trendHarian:[day]}};
}
