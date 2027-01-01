/* menu: avisos de "já está aqui" e transição entre as páginas */
const toast=document.querySelector('.toast');
toast.querySelector('button').addEventListener('click',()=>toast.classList.remove('on'));
const jaEstaAqui=()=>{toast.querySelector('p').textContent="It seems you're already here!";toast.classList.add('on');};
document.getElementById('top-link').addEventListener('click',e=>{
  if(PAGINA!=='inicio')return;
  e.preventDefault();
  if(document.querySelector('nav').getBoundingClientRect().top>1)jaEstaAqui();
  else{toast.classList.remove('on');window.scrollTo({top:0,behavior:'smooth'});}
});
document.querySelectorAll('nav a:not(#top-link)').forEach(a=>a.addEventListener('click',e=>{
  if(a.dataset.pag!==PAGINA){toast.classList.remove('on');return;}
  e.preventDefault();jaEstaAqui();
}));
/* anota que a próxima página foi aberta por um link do próprio site */
addEventListener('click',e=>{
  const a=e.target.closest('a[href]');
  if(!a||e.defaultPrevented||a.target==='_blank'||e.ctrlKey||e.metaKey||e.shiftKey)return;
  guarda.gravar('chegada',{menu:document.querySelector('nav').getBoundingClientRect().top,de:PAGINA});
  /* links do próprio site trocam a página sem recarregar, para a música não parar */
  const u=new URL(a.href),raizSite=new URL(RAIZ||'./',location.href).href;
  if(!u.href.startsWith(raizSite)||(u.pathname===location.pathname&&u.hash))return;
  e.preventDefault();avisar('ir',{url:u.href});
});
let rolagem,quadro;
/* rolagem lenta: começa devagar, ganha ritmo e freia no fim */
const deslizar=el=>{
  const de=scrollY,max=document.documentElement.scrollHeight-innerHeight;
  const ate=Math.min(max,el.getBoundingClientRect().top+scrollY-110);
  const dur=matchMedia('(prefers-reduced-motion:reduce)').matches?1200:2600;
  let t0;
  const passo=t=>{
    t0??=t;const k=Math.min(1,(t-t0)/dur);
    const e=-(Math.cos(Math.PI*k)-1)/2;
    window.scrollTo({top:de+(ate-de)*e,behavior:'instant'});
    if(k<1)quadro=requestAnimationFrame(passo);
  };
  quadro=requestAnimationFrame(passo);
};
/* se a pessoa rolar ou tocar na tela, a rolagem automática para */
['wheel','touchstart','mousedown','keydown'].forEach(ev=>addEventListener(ev,()=>{clearTimeout(rolagem);cancelAnimationFrame(quadro);},{passive:true}));
/* linha de estrelas surge e some, depois o menu e o conteúdo aparecem */
const transicao=(nav,antes,sub)=>{
  const art=!!sub;
  const r=nav.getBoundingClientRect();
  /* esconde a barra de rolagem até o conteúdo começar a aparecer */
  const raiz=document.documentElement;raiz.style.overflow='hidden';
  setTimeout(()=>raiz.style.overflow='',art?4250:5150);
  avisar('ocultar',{motivo:'carregando',sim:true});
  setTimeout(()=>avisar('ocultar',{motivo:'carregando',sim:false}),art?4250:5150);
  document.querySelectorAll(art?'nav,#pagina-'+sub+',footer,.wrap>.xadrez':'nav,.wrap>.xadrez,header,footer,main>:not(nav):not([id^="pagina-"])').forEach(el=>
    el.animate([{opacity:0},{opacity:1}],{duration:800,delay:art?4250:5150,fill:'backwards'}));
  document.querySelectorAll('.linha').forEach(l=>l.remove());
  const linha=document.createElement('div');linha.className='linha';linha.setAttribute('aria-hidden','true');
  linha.innerHTML='<span>\u2726</span>'.repeat(9);
  document.body.append(linha);
  /* no meio da tela */
  linha.style.top=(innerHeight-linha.offsetHeight)/2+'px';
  /* fade in lento, bounce do centro para as pontas, flutuação em cascata, fade out */
  const total=3900;
  linha.animate([{opacity:0},{opacity:1,offset:900/total},{opacity:1,offset:3300/total},{opacity:0}],{duration:total,delay:350,fill:'both'}).onfinish=()=>linha.remove();
  const y=(v,o,easing='ease-in-out')=>({transform:`translateY(${v}px)`,offset:o,easing});
  [...linha.children].forEach((s,k)=>{
    const atraso=1150+Math.abs(k-4)*160;
    s.animate([y(0,0,'ease-out'),y(-32,.35),y(10,.65),y(-4,.85),y(0,1)],{duration:900,delay:atraso});
    s.animate([y(0,0,'ease-out'),y(-14,.25),y(14,.75,'ease-in'),y(0,1)],{duration:1200,delay:atraso+900,iterations:Infinity});
  });
};
/* chamada no fim do carregamento */
const chegar=()=>{
  const contato=PAGINA==='inicio'&&location.hash==='#contact';
  if(CHEGADA&&CHEGADA.de!==PAGINA){
    window.scrollTo({top:0,behavior:'instant'});
    transicao(document.querySelector('nav'),CHEGADA.menu,PAGINA==='inicio'?'':PAGINA);
  }
  if(contato)rolagem=setTimeout(()=>deslizar(document.getElementById('contact')),CHEGADA?6100:300);
};
