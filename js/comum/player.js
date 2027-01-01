/* barra lateral: player, idioma e a troca de páginas sem parar a música.
   Só existe na página de fora; as páginas abertas depois aparecem dentro dela. */
(()=>{
if(NO_QUADRO)return;
const SITE=new URL(RAIZ||'./',location.href).href;
const arquivo=c=>new URL(c,SITE).href;
const aba=document.createElement('aside');aba.className='aba';aba.setAttribute('aria-label','Player');
aba.innerHTML=`<div class="aba-painel" id="aba-painel">
<div class="aba-capa"></div>
<p class="aba-nome" aria-live="polite"></p>
<input class="aba-barra" type="range" min="0" max="1000" value="0" aria-label="Progress">
<div class="aba-tempo"><span>0:00</span><span>0:00</span></div>
<div class="aba-ctl"><button type="button" data-a="ant" aria-label="Previous">◀◀</button><button type="button" data-a="play" aria-label="Play / Pause">▶</button><button type="button" data-a="prox" aria-label="Next">▶▶</button><button type="button" data-a="repetir" aria-label="Repeat" aria-pressed="false">↻</button></div>
<div class="aba-volume" role="group" aria-label="Volume"></div>
<div class="aba-lingua" role="group" aria-label="Language / Idioma"><button type="button" data-pt="0">English</button><button type="button" data-pt="1">Português (Brasil)</button></div>
</div>
<button type="button" class="aba-puxador" aria-label="Music and language / Música e idioma" aria-expanded="false" aria-controls="aba-painel">
<svg viewBox="0 0 44 150" aria-hidden="true"><path d="M0 0C0 34 42 38 42 75S0 116 0 150"/></svg><span class="aba-disco"></span></button>`;
document.body.append(aba);
const $=s=>aba.querySelector(s),painel=$('.aba-painel'),puxador=$('.aba-puxador'),barra=$('.aba-barra');

/* abrir e fechar */
const abrirAba=sim=>{aba.classList.toggle('aberta',sim);puxador.setAttribute('aria-expanded',sim);painel.inert=!sim;};
abrirAba(false);
puxador.addEventListener('click',()=>abrirAba(!aba.classList.contains('aberta')));
addEventListener('keydown',e=>{if(e.key==='Escape')abrirAba(false);});

/* música */
const demo=notas=>{const hz=8000,n=hz*8;let d='';
  for(let i=0;i<n;i++){const f=notas[Math.floor(i/(hz/2))%notas.length],t=(i%(hz/2))/hz;
    d+=String.fromCharCode(128+Math.round(50*Math.sin(2*Math.PI*f*i/hz)*Math.exp(-4*t)*Math.min(1,t*200)));}
  const le=(v,b)=>Array.from({length:b},(_,k)=>String.fromCharCode(v>>8*k&255)).join('');
  return 'data:audio/wav;base64,'+btoa('RIFF'+le(36+n,4)+'WAVEfmt '+le(16,4)+le(1,2)+le(1,2)+le(hz,4)+le(hz,4)+le(1,2)+le(8,2)+'data'+le(n,4)+d);};
const audio=new Audio();
let modo='normal',atual=0,repetir=false,nivel=5;
const carregar=(i,tocar)=>{
  const faixas=PLAYLISTS[modo];atual=(i+faixas.length)%faixas.length;const f=faixas[atual];
  audio.src=f.arquivo?arquivo(f.arquivo):demo(f.notas);
  $('.aba-nome').textContent=f.nome;
  if(f.capa){const img=document.createElement('img');img.src=arquivo(f.capa);img.alt='';$('.aba-capa').replaceChildren(img);}
  else $('.aba-capa').textContent='(img here)';
  if(tocar)audio.play().catch(()=>{});
};
const trocarLista=(m,tocar)=>{modo=m;carregar(0,tocar);};
const estado=()=>{$('[data-a=play]').textContent=audio.paused?'▶':'❚❚';aba.classList.toggle('tocando',!audio.paused);};
/* nunca duas músicas ao mesmo tempo: quem começa a tocar pausa os outros players (inclusive em outra aba) */
const canal='BroadcastChannel' in window?new BroadcastChannel('mbd-som'):null;
canal?.addEventListener('message',()=>audio.pause());
audio.addEventListener('play',()=>canal?.postMessage('tocando'));
audio.addEventListener('play',estado);audio.addEventListener('pause',estado);
audio.addEventListener('ended',()=>carregar(atual+(repetir?0:1),true));
const tempo=s=>isFinite(s)?`${Math.floor(s/60)}:${String(Math.floor(s%60)).padStart(2,'0')}`:'0:00';
const andar=()=>{
  const [a,b]=aba.querySelectorAll('.aba-tempo span');a.textContent=tempo(audio.currentTime);b.textContent=tempo(audio.duration);
  barra.value=audio.duration?Math.round(audio.currentTime/audio.duration*1000):0;
  barra.style.setProperty('--p',barra.value/10+'%');
};
['timeupdate','loadedmetadata','emptied'].forEach(ev=>audio.addEventListener(ev,andar));
barra.addEventListener('input',()=>{if(audio.duration)audio.currentTime=barra.value/1000*audio.duration;andar();});
$('[data-a=play]').addEventListener('click',()=>audio.paused?audio.play().catch(()=>{}):audio.pause());
$('[data-a=ant]').addEventListener('click',()=>carregar(atual-1,!audio.paused));
$('[data-a=prox]').addEventListener('click',()=>carregar(atual+1,!audio.paused));
$('[data-a=repetir]').addEventListener('click',e=>{repetir=!repetir;e.currentTarget.setAttribute('aria-pressed',repetir);});
/* volume: 10 barrinhas de 10% cada; tocar de novo na primeira silencia */
const volume=$('.aba-volume');
const pintar=()=>{audio.volume=nivel/10;[...volume.children].forEach((b,i)=>b.setAttribute('aria-pressed',i<nivel));};
for(let i=1;i<=10;i++){const b=document.createElement('button');b.type='button';b.setAttribute('aria-label',`Volume ${i*10}%`);b.style.height=`${6+i*2}px`;
  b.addEventListener('click',()=>{nivel=i===1&&nivel===1?0:i;pintar();});volume.append(b);}

/* começa sozinha; se o navegador bloquear, começa no primeiro clique ou toque */
let esperandoGesto=false;
const tentarTocar=()=>{if(!audio.paused)return;audio.play().catch(()=>esperandoGesto=true);};
const gesto=()=>{if(!esperandoGesto)return;esperandoGesto=false;tentarTocar();};
['click','keydown','touchend'].forEach(n=>addEventListener(n,e=>{if(!e.target.closest?.('.aba'))gesto();},true));

/* o que estava tocando antes de recarregar */
const salvo=guarda.ler('musica');
if(salvo){nivel=salvo.nivel;repetir=!!salvo.repetir;modo=PLAYLISTS[salvo.modo]?salvo.modo:'normal';
  audio.addEventListener('loadedmetadata',()=>audio.currentTime=salvo.tempo,{once:true});}
$('[data-a=repetir]').setAttribute('aria-pressed',repetir);
pintar();carregar(salvo?salvo.atual:0,false);
addEventListener('pagehide',()=>guarda.gravar('musica',{modo,atual,repetir,nivel,tempo:audio.currentTime,tocando:!audio.paused}));
const querTocar=!salvo||salvo.tocando;
if(querTocar)setTimeout(tentarTocar,salvo?0:5000);

/* idioma */
const marcarLingua=pt=>aba.querySelectorAll('[data-pt]').forEach(b=>b.setAttribute('aria-pressed',(b.dataset.pt==='1')===pt));
marcarLingua(!!guarda.ler('pt'));
let quadro=null,atualUrl=location.href;
aba.querySelectorAll('[data-pt]').forEach(b=>b.addEventListener('click',()=>{
  const pt=b.dataset.pt==='1';if(pt===!!guarda.ler('pt'))return;
  guarda.gravar('pt',pt);marcarLingua(pt);
  if(quadro){document.documentElement.lang=pt?'pt-BR':'en';quadro.contentWindow.postMessage({mbd:'idioma',pt},'*');}
  else aplicarIdioma(pt,true);
}));

/* esconder a barra (abertura, carregamento e easter egg) */
const motivos=new Set();
const ocultar=(motivo,sim)=>{sim?motivos.add(motivo):motivos.delete(motivo);aba.classList.toggle('oculta',motivos.size>0);
  if(motivos.size)abrirAba(false);};

/* a abertura pode já estar na tela antes desta barra existir */
if(document.querySelector('.abertura:not([hidden])'))ocultar('abertura',true);

/* na primeira troca de página, esta vira só a moldura: sai o conteúdo, fica a barra */
const virarMoldura=()=>{
  /* desliga os relógios da página que está saindo */
  let n=setTimeout(()=>{});while(n>0){clearTimeout(n);clearInterval(n);n--;}
  [...document.body.children].forEach(e=>{if(e!==aba)e.remove();});
  document.body.className='moldura';document.documentElement.style.overflow='hidden';
  quadro=document.createElement('iframe');quadro.className='quadro';quadro.name='mbd-quadro';quadro.title='Overgrown';
  document.body.prepend(quadro);
  motivos.clear();ocultar('',false);
  if(querTocar)tentarTocar();
};
const mostrarPagina=url=>{
  if(!url.startsWith(SITE))return;
  if(!quadro)virarMoldura();
  ocultar('egg',false);ocultar('carregando',false);
  atualUrl=url;quadro.contentWindow.location.replace(url);
};
history.replaceState({url:location.href},'');
/* no file:// o navegador não deixa mudar o endereço, mas o botão voltar funciona igual */
const anotar=url=>history.pushState({url},'');
const endereco=url=>{try{history.replaceState({url},'',url);}catch{history.replaceState({url},'');}};
addEventListener('popstate',e=>{if(quadro&&e.state?.url)mostrarPagina(e.state.url);});

addEventListener('message',e=>{
  if(e.source!==window&&e.source!==quadro?.contentWindow)return;
  const m=e.data;if(!m?.mbd)return;
  if(m.mbd==='ir'){anotar(m.url);mostrarPagina(m.url);}
  else if(m.mbd==='gesto')gesto();
  else if(m.mbd==='ocultar')ocultar(m.motivo,m.sim);
  else if(m.mbd==='tema'){aba.classList.remove('raiva','rosa');if(m.tema)aba.classList.add(m.tema);}
  else if(m.mbd==='chegou'&&e.source!==window){document.title=m.titulo;atualUrl=m.url;endereco(m.url);}
  else if(m.mbd==='musica'){
    if(m.nome==='pausar-musica')audio.pause();
    else if(m.nome==='musicas-normais')trocarLista('normal',true);
    else if(m.nome==='musicas-secretas')trocarLista('secretas',true);
    else if(m.nome==='musica-animada'&&(modo!=='animada'||audio.paused))trocarLista('animada',true);
  }
});
})();
if(NO_QUADRO)avisar('chegou',{titulo:document.title,url:location.href});
