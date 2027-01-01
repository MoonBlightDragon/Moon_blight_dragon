/* o que precisa continuar de uma página para outra (dura enquanto a aba estiver aberta) */
const RAIZ=document.documentElement.dataset.raiz, PAGINA=document.documentElement.dataset.pagina;
const guarda={
  ler(k){try{return JSON.parse(sessionStorage.getItem('mbd-'+k));}catch{return null;}},
  gravar(k,v){try{sessionStorage.setItem('mbd-'+k,JSON.stringify(v));}catch{}}
};
const CHEGADA=guarda.ler('chegada');guarda.gravar('chegada',null);
/* caminho de um arquivo a partir da pasta principal do site */
const noSite=c=>/^([a-z]+:|\/)/i.test(c)?c:RAIZ+c;
/* esta página está sendo mostrada por dentro de outra (a barra lateral fica na de fora) */
const NO_QUADRO=parent!==window&&(window.name==='mbd-quadro'||(()=>{try{return frameElement?.className==='quadro';}catch{return false;}})());
/* recado para a barra lateral */
const avisar=(mbd,dados)=>(NO_QUADRO?parent:window).postMessage({mbd,...dados},'*');
['pausar-musica','musicas-normais','musica-animada','musicas-secretas'].forEach(n=>addEventListener(n,()=>avisar('musica',{nome:n})));
addEventListener('raiva',()=>avisar('tema',{tema:document.body.classList.contains('rosa')?'rosa':'raiva'}));
addEventListener('calma',()=>avisar('tema',{tema:null}));
/* navegadores só liberam o som depois de um clique ou toque */
['click','keydown','touchend'].forEach(n=>addEventListener(n,()=>{if(NO_QUADRO)avisar('gesto');},true));
/* a barra some durante a estática e a janela clara do easter egg */
{let antes=false;new MutationObserver(()=>{const tem=!!document.querySelector('body>.estatica,body>.despertar');
  if(tem!==antes){antes=tem;avisar('ocultar',{motivo:'egg',sim:tem});}}).observe(document.body,{childList:true});}
