/* tela de abertura: aparece sempre que o site é carregado */
(()=>{
  const tela=document.querySelector('.abertura');
  /* não repete a abertura quando se volta por um link do site */
  if(NO_QUADRO||CHEGADA||location.hash||performance.getEntriesByType('navigation')[0]?.type==='back_forward')return;
  const ceu=tela.querySelector('.ab-ceu');
  /* as estrelas só são colocadas onde não há texto */
  const estrelar=()=>{
    const livres=[...tela.querySelectorAll('h1,.ab-png,.ab-areas,.ab-scroll')].map(e=>e.getBoundingClientRect());
    ceu.replaceChildren();
    for(let n=0,t=0;n<55&&t<900;t++){
      const tam=7+Math.random()*24,x=Math.random()*(innerWidth-tam),y=Math.random()*(innerHeight-tam),folga=14;
      if(livres.some(r=>x+tam+folga>r.left&&x-folga<r.right&&y+tam+folga>r.top&&y-folga<r.bottom))continue;
      const i=document.createElement('i');i.textContent='✦';
      i.style.cssText=`left:${x}px;top:${y}px;font-size:${tam}px;line-height:1;--t:${2+Math.random()*3}s;--d:-${Math.random()*5}s`;
      ceu.append(i);n++;
    }
  };
  const fundo=[document.querySelector('.wrap'),document.querySelector('.toast')];
  tela.hidden=false;tela.focus();avisar('ocultar',{motivo:'abertura',sim:true});
  estrelar();document.fonts.ready.then(estrelar);addEventListener('resize',()=>{if(!tela.hidden)estrelar();});
  document.documentElement.style.overflow='hidden';fundo.forEach(e=>e.inert=true);
  const eventos=['wheel','touchmove','keydown'];
  let toqueY=null;addEventListener('touchstart',e=>toqueY=e.touches[0].clientY,{passive:true});
  const sair=e=>{
    if(e.type==='keydown'&&![' ','ArrowDown','PageDown'].includes(e.key))return;
    if(e.type==='wheel'&&e.deltaY<=0){e.preventDefault();return;}
    if(e.type==='touchmove'&&!(toqueY-e.touches[0].clientY>30)){e.preventDefault();return;}
    e.preventDefault();
    eventos.forEach(ev=>removeEventListener(ev,sair));
    tela.classList.add('saindo');
    setTimeout(()=>{tela.hidden=true;/* fim da descida */document.documentElement.style.overflow='';fundo.forEach(x=>x.inert=false);avisar('ocultar',{motivo:'abertura',sim:false});},2000);
  };
  eventos.forEach(ev=>addEventListener(ev,sair,{passive:false}));
})();
