"use strict";
const checks = Object.freeze([
  ["screen","Ekran: görüntü, ölü piksel ve parlaklık"],
  ["keyboard","Klavye ve touchpad"],
  ["ports","Kullanılan USB ve görüntü çıkışları"],
  ["wifi","Wi-Fi ve Bluetooth"],
  ["audio","Hoparlör, mikrofon ve kamera"],
  ["charge","Adaptör ve şarj bağlantısı"],
  ["battery","Pil ile çalışabilme"],
  ["storage","Depolama durumu ve dosya erişimi"],
  ["cooling","Fan sesi ve olağandışı ısınma"],
  ["case","Kasa, menteşe ve fiziksel kusurlar"],
  ["backup","Gerekli dosyaların yedeği doğrulandı"],
  ["accounts","Kişisel hesap ve veri devri planı hazır"]
].map(x=>Object.freeze(x)));
const labels = Object.freeze({pass:"Uygun",fail:"Sorun var",unknown:"Kontrol edilmedi",na:"Uygulanamaz"});
function summarize(values) {
  const counts = {pass:0,fail:0,unknown:0,na:0};
  for (const [id] of checks) {
    const v=Object.hasOwn(values,id)&&Object.hasOwn(labels,values[id])?values[id]:"unknown";
    counts[v]++;
  }
  return {...counts, total:checks.length, reviewed:counts.pass+counts.fail, applicable:checks.length-counts.na};
}
function batteryHealth(design,full) {
  if (design===""||full===""||design==null||full==null) return {status:"missing",percent:null};
  const a=Number(design),b=Number(full);
  if (!Number.isFinite(a)||!Number.isFinite(b)||a<=0||b<=0) return {status:"invalid",percent:null};
  const percent=Math.round(b/a*1000)/10;
  if(!Number.isFinite(percent)||percent>100) return {status:"review",percent:null};
  return {status:"ok",percent};
}
function report(values,design,full) {
  const summary=summarize(values),battery=batteryHealth(design,full);
  const items=checks.map(([id,label])=>({label,status:Object.hasOwn(values,id)&&Object.hasOwn(labels,values[id])?labels[values[id]]:labels.unknown}));
  return {version:"1.0",summary,battery,items,disclaimer:"Kullanıcı beyanıdır; donanım tanısı, garanti veya fiyat teklifi değildir."};
}
if(typeof module!=="undefined") module.exports={checks,labels,summarize,batteryHealth,report};
