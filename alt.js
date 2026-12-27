// Dil değişimi, bağlantı kopyalama ve paylaşma. Film açılmasa da çalışır.
const $=i=>document.getElementById(i),kok=document.documentElement;
// İki dil iki ayrı sayfadır. Düğmeye basınca öbür sayfanın yazıları yerinde değişir, film baştan başlamaz.
const yazilar=b=>{const w=document.createTreeWalker(b,NodeFilter.SHOW_TEXT,n=>!n.nodeValue.trim()||n.parentElement.closest('script,[data-sabit]')?NodeFilter.FILTER_REJECT:NodeFilter.FILTER_ACCEPT),r=[];while(w.nextNode())r.push(w.currentNode);return r};
const OZ=['href','alt','aria-label','content','data-konu','data-metin','data-tamam','lang'];
$('dil').addEventListener('click',async e=>{if(e.metaKey||e.ctrlKey||e.shiftKey)return;e.preventDefault();const yol=$('dil').getAttribute('href');
 try{const r=await fetch(yol);if(!r.ok)throw 0;const y=new DOMParser().parseFromString(await r.text(),'text/html'),a=yazilar(document.body),b=yazilar(y.body);if(a.length!==b.length)throw 0;
  a.forEach((n,i)=>n.nodeValue=b[i].nodeValue);const A=document.body.querySelectorAll('[href],[alt],[aria-label],[data-metin],[data-tamam],[lang]'),B=y.body.querySelectorAll('[href],[alt],[aria-label],[data-metin],[data-tamam],[lang]');A.forEach((n,i)=>OZ.forEach(o=>B[i]?.hasAttribute(o)&&n.setAttribute(o,B[i].getAttribute(o))));
  kok.lang=y.documentElement.lang;document.title=y.title;try{history.replaceState(null,'',yol+location.hash)}catch{}}
 catch{location.href=yol}});
const adres=()=>document.querySelector('link[rel=canonical]').href.replace(/[^/]*$/,'')+(kok.lang==='en'?'en.html':'');
async function kopyala(metin,d){let ok=true;try{await navigator.clipboard.writeText(metin)}catch{const t=document.createElement('textarea');t.value=metin;t.style.cssText='position:fixed;opacity:0';document.body.append(t);t.select();ok=document.execCommand('copy');t.remove()}
 const y=$('durum');y.textContent=ok?d.dataset.tamam:metin;clearTimeout(y.z);y.z=setTimeout(()=>y.textContent='',4000)}
$('kopya').onclick=e=>kopyala(adres(),e.currentTarget);$('epkopya')?.addEventListener('click',e=>kopyala($('eposta').textContent.trim(),e.currentTarget));
if(navigator.share){$('paylas').hidden=false;$('paylas').onclick=e=>navigator.share({title:document.title,text:$('paylas').dataset.metin,url:adres()}).catch(x=>x.name!=='AbortError'&&kopyala(adres(),$('kopya')))}
