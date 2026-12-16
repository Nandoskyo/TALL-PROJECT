var WA="https://wa.me/6281519724078?text=";
var cols=[["#1a3a1f","#0b160c"],["#14352e","#081512"],["#2c3a14","#10170a"]];
var tabs=["Semua","Jasa","Tanaman","Material"],cur="Semua";
function ren(){
 document.getElementById("tabs").innerHTML=tabs.map(function(t){return '<button class="'+(t==cur?"on":"")+'" onclick="cur=\''+t+'\';ren()">'+t+'</button>'}).join("");
 document.getElementById("cat").innerHTML=items.filter(function(i){return cur=="Semua"||i.k==cur}).map(function(i,x){
  var c=cols[x%3];
  return '<div class="card"><div class="art" style="--c1:'+c[0]+';--c2:'+c[1]+'">'+i.e+'</div><div class="body"><small>'+i.k+'</small><h3>'+i.n+'</h3><p>'+i.d+'</p><div class="price">'+i.p+' <i>'+i.u+'</i></div><a class="btn" target="_blank" rel="noopener" href="'+WA+encodeURIComponent("Halo Tall Landscape, saya tertarik dengan: "+i.n)+'">Tanya via WhatsApp</a></div></div>'}).join("");
}
ren();
var pr=PROJECTS.map(function(o){return [o.lokasi,o.jenis,o.tahun,o.emoji,o.foto,o.dokumentasi]});
function slug(s){return "p-"+s.toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"")}
function thumb(p,c){var im=p[4]&&p[4][0];return '<div class="art" style="--c1:'+c[0]+';--c2:'+c[1]+'">'+(im?'<img src="'+im+'" alt="'+p[0]+'">':p[3])+'</div>'}
document.getElementById("proj").innerHTML=pr.map(function(p,x){
 return '<a class="card" href="#'+slug(p[0])+'">'+thumb(p,cols[x%3])+'<div class="body"><small>'+p[2]+'</small><h3>'+p[0]+'</h3><p>'+p[1]+'</p><span class="btn">Lihat project →</span></div></a>'}).join("");
var pd=document.getElementById("pd"),sl=document.getElementById("sl"),cnt=0;
function $(i){return document.getElementById(i)}
function idx(){return Math.max(0,Math.min(cnt-1,Math.round(sl.scrollLeft/sl.clientWidth)))}
function goto_(n){sl.scrollTo({left:n*sl.clientWidth,behavior:"smooth"})}
function dots(){
 var a=idx();
 $("dots").innerHTML=Array.apply(null,Array(cnt)).map(function(_,k){return '<button class="'+(k==a?"on":"")+'" aria-label="Foto '+(k+1)+'" onclick="goto_('+k+')"></button>'}).join("")+'<span>'+(a+1)+' / '+cnt+'</span>';
}
function openP(i){
 var p=pr[i],c=cols[i%3],ims=p[4]||[];
 $("pdn").textContent="Project "+(i+1)+" / "+pr.length;
 $("pdy").textContent=p[2]+" · "+p[1].split(" · ")[0];
 $("pdt").textContent=p[0];
 $("pdd").textContent="Penataan dan penghijauan area "+p[0]+" dengan konsep "+p[1].toLowerCase()+". Tanaman dipilih sesuai pencahayaan dan karakter bangunan, dikerjakan oleh tim Tall Landscape pada tahun "+p[2]+".";
 $("pds").innerHTML=["Desain konsep & pemilihan tanaman","Pengadaan tanaman dari nursery Tall","Penanaman & finishing","Perawatan berkala (opsional)"].map(function(s){return "<li>"+s+"</li>"}).join("");
 $("pdst").innerHTML='<div class="stat"><b>'+p[2]+'</b><small>Tahun</small></div><div class="stat"><b>'+p[1].split(" · ")[0]+'</b><small>Jenis project</small></div><div class="stat" style="grid-column:1/-1"><b style="font-size:20px">'+p[0]+'</b><small>Lokasi</small></div>';
 var dk=p[5]||[],dc=dk.length||6;
 $("dkt").textContent="Dokumentasi "+p[0];
 $("dkp").textContent="Foto proses pengerjaan dan hasil akhir project di "+p[0]+".";
 $("gal").innerHTML=Array.apply(null,Array(dc)).map(function(_,k){var g=cols[(i+k+1)%3];return '<div style="background:linear-gradient(135deg,'+g[0]+','+g[1]+')">'+(dk[k]?'<img src="'+dk[k]+'" alt="Dokumentasi '+p[0]+' '+(k+1)+'">':p[3]+'<small>DOKUMENTASI '+(k+1)+'</small>')+'</div>'}).join("");
 var n=ims.length||8;cnt=n;
 sl.innerHTML=Array.apply(null,Array(n)).map(function(_,k){
  var g=cols[(i+k)%3];
  return '<div style="background:linear-gradient(135deg,'+g[0]+','+g[1]+')">'+(ims[k]?'<img src="'+ims[k]+'" alt="'+p[0]+' foto '+(k+1)+'" draggable="false">':p[3]+'<small>FOTO '+(k+1)+' · tambahkan foto asli</small>')+'</div>'}).join("");
 sl.style.scrollBehavior="auto";sl.scrollLeft=0;sl.style.scrollBehavior="";dots();
 $("pdw").href=WA+encodeURIComponent("Halo Tall Landscape, saya tertarik dengan project seperti "+p[0]);
 var a=pr[(i+pr.length-1)%pr.length],b=pr[(i+1)%pr.length];
 $("pp").href="#"+slug(a[0]);$("pp").querySelector("span").innerHTML="<small>Sebelumnya</small>"+a[0];
 $("pn").href="#"+slug(b[0]);$("pn").querySelector("span").innerHTML="<small>Berikutnya</small>"+b[0];
 
 pd.classList.add("on");pd.scrollTop=0;document.body.style.overflow="hidden";
}
function cur_(){var h=location.hash.slice(1);return pr.findIndex(function(p){return slug(p[0])==h})}
function route(){
 var i=cur_();
 if(i>=0){openP(i)}else{pd.classList.remove("on");document.body.style.overflow=""}
}
$("sp").onclick=function(){goto_(Math.max(0,idx()-1))};
$("sn").onclick=function(){goto_(Math.min(cnt-1,idx()+1))};
sl.addEventListener("scroll",dots,{passive:true});
/* geser dengan mouse (desktop) */
var dn=false,sx=0,ss=0;
sl.addEventListener("pointerdown",function(e){if(e.pointerType!="mouse")return;dn=true;sx=e.clientX;ss=sl.scrollLeft;sl.classList.add("drag")});
window.addEventListener("pointermove",function(e){if(dn)sl.scrollLeft=ss-(e.clientX-sx)});
window.addEventListener("pointerup",function(){if(!dn)return;dn=false;sl.classList.remove("drag");goto_(idx())});
/* keyboard: ← → pindah foto, Shift+← → pindah project */
document.addEventListener("keydown",function(e){
 var i=cur_();if(i<0)return;
 if(e.key=="ArrowLeft"||e.key=="ArrowRight"){
  var d=e.key=="ArrowLeft"?-1:1;
  if(e.shiftKey){location.hash=slug(pr[(i+d+pr.length)%pr.length][0])}else{goto_(Math.max(0,Math.min(cnt-1,idx()+d)))}
 }
});
window.addEventListener("hashchange",route);route();
document.querySelectorAll("nav a").forEach(function(a){a.onclick=function(){document.getElementById("nav").classList.remove("open")}});
