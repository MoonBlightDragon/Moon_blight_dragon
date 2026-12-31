/* characters: lidos das fichas em <template id="fichas"> */
const personagens=[...document.getElementById('fichas').content.querySelectorAll('article')].map(a=>{
  const v=k=>(a.dataset[k]||'').trim(),tag=k=>v(k).replace(/'/g,'’'),
    txt=c=>(a.querySelector(':scope > .'+c)?.textContent||'').trim(),g=v('galeria').split(',').map(x=>x.trim());
  return{nome:v('nome'),tipo:tag('tipo'),origem:tag('origem'),idade:v('idade'),historia:txt('en'),historiaPt:txt('pt'),
    icone:v('icone'),imagem:v('imagem'),galeria:[0,1,2,3].map(i=>g[i]||'')};
});
const elenco=document.querySelector('.elenco');
/* mostra a imagem se houver arquivo; senão, o texto placeholder */
const encaixar=(el,arquivo,vazio)=>{
  if(!arquivo){el.innerHTML=vazio;return;}
  const img=document.createElement('img');img.src=noSite(arquivo);img.alt='';
  img.style.cssText='width:100%;height:100%;object-fit:cover;border-radius:inherit';el.replaceChildren(img);
};
personagens.forEach((p,i)=>{
  const f=document.createElement('figure');
  f.dataset.n=i;f.dataset.tipo=p.tipo;f.dataset.origem=p.origem;
  f.innerHTML='<div></div><figcaption></figcaption>';
  encaixar(f.firstChild,p.icone,'(img here)');f.lastChild.textContent=p.nome;
  elenco.append(f);
});
/* categoria ou origem nova ganha um botão de filtro automaticamente */
{const lado=document.querySelector('#pagina-characters aside'),titulos=lado.querySelectorAll('h3');
const novo=(t,antes)=>{if(!t||[...lado.querySelectorAll('.tg')].some(b=>b.textContent===t))return;
  const b=document.createElement('button');b.className='tg';b.textContent=t;b.setAttribute('aria-pressed','false');lado.insertBefore(b,antes);};
personagens.forEach(p=>{novo(p.tipo,titulos[1]);novo(p.origem,lado.querySelector('.tec'));});}
/* páginas: POR_FOLHA define quantos personagens cabem em cada uma */
const POR_FOLHA=20,folhas=document.querySelector('.pag-chars');
let filtroChar='All';
const folhear=(pag=0)=>{
  const lista=[...elenco.children].filter(f=>filtroChar==='All'||f.dataset.tipo===filtroChar||f.dataset.origem===filtroChar);
  const visiveis=lista.slice(pag*POR_FOLHA,(pag+1)*POR_FOLHA);
  [...elenco.children].forEach(f=>f.hidden=!visiveis.includes(f));
  const total=Math.ceil(lista.length/POR_FOLHA);
  folhas.replaceChildren(...Array.from({length:total>1?total:0},(_,n)=>{
    const b=document.createElement('button');b.type='button';b.textContent=n+1;
    if(n===pag)b.setAttribute('aria-current','page');
    b.addEventListener('click',()=>{folhear(n);folhas.children[n].focus();});
    return b;
  }));
};
folhear();
marcar('#pagina-characters .tg',b=>{filtroChar=b.dataset.k;folhear();});
/* character window */
const janela=document.getElementById('char-window');
[...elenco.children].forEach(f=>{f.tabIndex=0;f.setAttribute('role','button');});
const logs=[
  '>> VINE.DB :: RECORD OPEN // 100% >>',
  '/// MOSS_CORE :: MEMORY UNSEALED ///',
  '>> ROOT.ACCESS // LEAF_07 :: GRANTED >>',
  ':: SPORE.LINK STABLE // 3.3 Hz ::',
  '/// oh oh // data overgrowth detected ///',
  '>> DECRYPTING FERN_ARCHIVE... OK >>',
  '[ SIGNAL_42 // THORN.PROTOCOL // IDLE ]',
  '/// BLOOM.EXE :: RUNNING IN BACKGROUND ///',
  '>> PETAL.BUFFER 88% :: NO ANOMALIES >>'
];
let logAtual=0;
/* estrelas da character window: 3 arranjos sorteados */
const ceu=document.createElement('div');ceu.className='cw-ceu';ceu.setAttribute('aria-hidden','true');
janela.querySelector('.cw').prepend(ceu);
const arranjos=[
  i=>[(i%2?93:2)+(i*7)%5,(i*13)%97],                       /* bordas */
  i=>{const x=(i*100/30)%100;return[x,i%2?x*.9+(i*3)%8:92-x*.9+(i*5)%8];}, /* diagonais */
  i=>{const c=[[12,10],[85,22],[25,55],[76,68],[45,90]][i%5];return[c[0]+(i*11)%17-8,c[1]+(i*7)%13-6];} /* aglomerados */
];
let arranjo=0;
const estrelar=()=>{
  arranjo=(arranjo+1+Math.floor(Math.random()*2))%3;
  ceu.replaceChildren(...Array.from({length:30},(_,i)=>{
    const s=document.createElement('i'),[x,y]=arranjos[arranjo](i);s.textContent='✦';
    s.style.cssText=`left:${x}%;top:${y}%;font-size:${7+i%4*3}px;animation-delay:-${Math.random()*3}s`;
    return s;
  }));
};
const abrir=f=>{
  estrelar();
  /* sorteia sem repetir o anterior */
  logAtual=(logAtual+1+Math.floor(Math.random()*(logs.length-1)))%logs.length;
  janela.querySelector('.cw-log').textContent=logs[logAtual];
  janela.querySelector('h2').textContent=f.querySelector('figcaption').textContent;
  /* tudo vem da ficha deste personagem; campo vazio volta ao placeholder */
  const p=personagens[f.dataset.n],pt=document.documentElement.lang==='pt-BR';
  janela.querySelector('.cw-idade').textContent=p.idade||'text';
  janela.querySelector('.cw-historia').textContent=(pt&&p.historiaPt)||p.historia||'Text placeholder. Text text text text text text text text text text.';
  encaixar(janela.querySelector('.cw-bola'),p.icone,'(img here)');
  encaixar(janela.querySelector('.cw-img'),p.imagem,'(img here)<br>click to enlarge');
  janela.querySelectorAll('.cw-gal button').forEach((b,i)=>encaixar(b,p.galeria[i],`(img here) ${i+1}`));
  janela.querySelector('.cw-tags').replaceChildren(...[f.dataset.tipo,f.dataset.origem].map(t=>{const s=document.createElement('button');s.type='button';s.textContent=t;
    s.addEventListener('click',()=>{
      const tg=[...document.querySelectorAll('#pagina-characters .tg')].find(b=>b.dataset.k===t);
      janela.close();tg.click();tg.focus({preventScroll:true});
      document.querySelector('#pagina-characters .galeria').scrollIntoView({behavior:'smooth'});
    });
    return s;}));
  janela.showModal();
};
elenco.addEventListener('click',e=>{const f=e.target.closest('figure');if(f)abrir(f);});
elenco.addEventListener('keydown',e=>{const f=e.target.closest('figure');if(f&&(e.key==='Enter'||e.key===' ')){e.preventDefault();abrir(f);}});
janela.querySelector('.cw-x').addEventListener('click',()=>janela.close());
janela.addEventListener('click',e=>{if(e.target===janela)janela.close();});
addEventListener('hashchange',()=>janela.close());
janela.querySelector('.cw-img').addEventListener('click',()=>{
  ampliar(janela.querySelector('.cw-img'),`(img here) ${janela.querySelector('h2').textContent}`);
  zoom.showModal();
});
janela.querySelectorAll('.cw-gal button').forEach(b=>b.addEventListener('click',()=>{
  ampliar(b,`${b.textContent} ${janela.querySelector('h2').textContent}`);
  zoom.showModal();
}));
