/* IMAGENS DE CANTO: coloque o arquivo em src, ex.: src:'folha.png' */
(()=>{
const cantos=[ /* [página, nº da caixa, posição, rotação, src] */
 ['home',0,'top:-34px;left:-30px',-14,''],['home',1,'top:-28px;left:-30px',-11,''],['home',2,'top:-40px;right:-12px',18,''],['home',3,'bottom:-36px;left:-22px',-9,''],
 ['art',0,'bottom:-42px;left:-26px',13,''],['art',2,'top:-30px;right:-36px',-17,''],
 ['characters',1,'top:-38px;left:-34px',-11,''],['characters',2,'bottom:-26px;right:-28px',16,''],
 ['prices',1,'top:-32px;right:-30px',12,''],['prices',3,'bottom:-40px;left:-32px',-15,''],
 ['tos',0,'top:-36px;right:-24px',-8,''],['tos',1,'bottom:-34px;left:-36px',14,'']];
const caixas=p=>p!==(PAGINA==='inicio'?'home':PAGINA)?[]:document.querySelectorAll(p==='home'?'main>section.box:not(.divisoria)':`#pagina-${p}>section.box:not(.divisoria):not([hidden])`);
/* resolve todas as caixas antes de inserir */
cantos.map(c=>[caixas(c[0])[c[1]],c]).forEach(([caixa,[,,pos,giro,src]])=>{
  if(!caixa)return;
  const d=document.createElement('span');d.className='canto';d.setAttribute('aria-hidden','true');
  d.style.cssText=`${pos};transform:rotate(${giro}deg)`;
  if(src){const i=document.createElement('img');i.src=noSite(src);i.alt='';d.append(i);}else d.textContent='(img here)';
  caixa.append(d);
});
})();
