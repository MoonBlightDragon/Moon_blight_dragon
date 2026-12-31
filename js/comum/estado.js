/* o que precisa continuar de uma página para outra (dura enquanto a aba estiver aberta) */
const RAIZ=document.documentElement.dataset.raiz, PAGINA=document.documentElement.dataset.pagina;
const guarda={
  ler(k){try{return JSON.parse(sessionStorage.getItem('mbd-'+k));}catch{return null;}},
  gravar(k,v){try{sessionStorage.setItem('mbd-'+k,JSON.stringify(v));}catch{}}
};
const CHEGADA=guarda.ler('chegada');guarda.gravar('chegada',null);
/* caminho de um arquivo a partir da pasta principal do site */
const noSite=c=>/^([a-z]+:|\/)/i.test(c)?c:RAIZ+c;
