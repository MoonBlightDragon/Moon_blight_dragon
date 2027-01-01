/* botão de volta ao topo */
(()=>{
const b=document.createElement('button');b.type='button';b.className='subir';b.setAttribute('aria-label','Back to top');b.textContent='▲';b.hidden=true;
b.addEventListener('click',()=>scrollTo({top:0,behavior:'smooth'}));
document.body.append(b);
const ver=()=>b.hidden=scrollY<200;
addEventListener('scroll',ver,{passive:true});addEventListener('hashchange',ver);ver();

/* modo easter egg */
const rosa=()=>document.body.classList.contains('rosa');
const sorte=l=>l[Math.floor(Math.random()*l.length)];
let nCor=0;
/* coração com volume e reflexo, em tons de rosa sorteados */
const coracao=()=>{const [claro,meio,escuro]=sorte([['#ffe3ea','#e8a0b0','#a85d6e'],['#fff0f2','#f4bfca','#c47c8c'],['#ffd9e2','#d98c9c','#8f4558'],['#fde6e4','#e6a5a1','#a9606a']]),id='cor'+(nCor++);
  return `<svg viewBox="0 0 32 30" aria-hidden="true" style="filter:drop-shadow(0 0 5px ${meio})"><defs><radialGradient id="${id}" cx="35%" cy="28%" r="80%"><stop offset="0" stop-color="${claro}"/><stop offset=".5" stop-color="${meio}"/><stop offset="1" stop-color="${escuro}"/></radialGradient></defs><path fill="url(#${id})" d="M16 28C6 21 1 16 1 9.500C1 4.500 4.800 1 9 1c3 0 5.500 1.700 7 4.200C17.500 2.700 20 1 23 1c4.200 0 8 3.500 8 8.500C31 16 26 21 16 28Z"/><ellipse cx="9" cy="7.500" rx="4" ry="2.500" transform="rotate(-35 9 7.500)" fill="#fff" opacity=".75"/></svg>`;};
let relogios=[],desfazer=[];
addEventListener('raiva',()=>{
  const frases=['why you here?','curiosity killed the cat','puta',"yes i'm a fan of horror, stfu",'oooooo','wadanohara is the best game, fight me.'];
  const sussurrar=(caixa,frase,pos,giro)=>{const t=document.createElement('span');t.className='sussurro';t.textContent=frase;t.style.cssText=`${pos};transform:rotate(${giro}deg)`;caixa.append(t);desfazer.push(()=>t.remove());};
  if(!rosa())document.querySelectorAll('section.box:not(.faixa):not(.galeria):not(.divisoria)').forEach((caixa,i)=>
    sussurrar(caixa,frases[i%frases.length],caixa.querySelector(':scope>.band')?'bottom:6px;right:16px':'top:6px;left:16px',i%2?2:-2));
  const trio=document.getElementById('trio');if(trio&&!rosa())sussurrar(trio,frases[5],'bottom:6px;right:16px',-2);

  /* IMAGENS DE CANTO DO EASTER EGG: troque o texto por <img src="seu.png" alt=""> */
  const cantos=[...document.querySelectorAll('.canto')];
  cantos.forEach(c=>{const v=c.innerHTML;c.textContent='(??? png)';desfazer.push(()=>c.innerHTML=v);});
  /* só uma delas é clicável, sorteada na página principal */
  const chave=sorte(cantos.filter(c=>!c.closest('[id^="pagina-"]')));
  if(chave){
  chave.classList.add('chave');chave.removeAttribute('aria-hidden');chave.tabIndex=0;chave.setAttribute('role','button');chave.setAttribute('aria-label','???');
  const acordar=()=>despertar();
  const tecla=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();despertar();}};
  const toque=e=>{
    if(e.target.closest('.aba,.erro,.mini-cor,.despertar,.subir,nav,dialog,.toast')||!chave.getClientRects().length)return;
    const r=chave.getBoundingClientRect();
    if(e.clientX>=r.left&&e.clientX<=r.right&&e.clientY>=r.top&&e.clientY<=r.bottom){e.preventDefault();e.stopPropagation();acordar();}
  };
  document.addEventListener('click',toque,true);chave.addEventListener('keydown',tecla);
  desfazer.push(()=>{chave.classList.remove('chave');chave.removeAttribute('tabindex');chave.removeAttribute('role');chave.removeAttribute('aria-label');chave.setAttribute('aria-hidden','true');document.removeEventListener('click',toque,true);chave.removeEventListener('keydown',tecla);});

  }
  /* modo rosa: brilhos com pulse e fade por todo lado */
  if(rosa()){const ceu=document.createElement('div');ceu.className='brilhos';ceu.setAttribute('aria-hidden','true');
    for(let n=0;n<60;n++){const i=document.createElement('i');i.textContent='✦';
      i.style.cssText=`left:${Math.random()*97}%;top:${Math.random()*97}%;font-size:${8+Math.random()*18}px;color:${sorte(['#ffffff','#f0c987','#e79aac'])};animation-delay:-${Math.random()*3}s`;ceu.append(i);}
    document.body.append(ceu);desfazer.push(()=>ceu.remove());
    /* corações soltos pela tela */
    const soltos=document.createElement('div');soltos.className='coracoes';soltos.setAttribute('aria-hidden','true');
    for(let n=0;n<26;n++){const i=document.createElement('i');i.innerHTML=coracao();
      i.style.cssText=`left:${Math.random()*95}%;top:${Math.random()*95}%;width:${14+Math.random()*30}px;animation-delay:-${Math.random()*4}s;animation-duration:${2.4+Math.random()*2.4}s`;soltos.append(i);}
    document.body.append(soltos);desfazer.push(()=>soltos.remove());
    /* mini janela só com um coração a cada 6 s, no máximo 10 */
    relogios.push(setInterval(()=>{
      if(document.hidden||document.querySelectorAll('.mini-cor').length>=10||document.querySelector('.despertar'))return;
      const j=document.createElement('section');j.className='mini-cor';
      j.innerHTML=`<span class="cab"><span>♡</span><button type="button" aria-label="Close">×</button></span>${coracao()}`;
      j.style.left=`calc((100% - 112px) * ${Math.random().toFixed(3)})`;j.style.top=`calc((100% - 126px) * ${Math.random().toFixed(3)})`;
      j.querySelector('button').addEventListener('click',()=>j.remove());
      document.body.append(j);
    },6000));
  }
  /* sangue: gota de cor única, alongada para cima */
  const nav=document.querySelector('nav');
  relogios.push(setInterval(()=>{
    const r=nav.getBoundingClientRect();
    if(document.hidden||r.bottom<0||r.bottom>innerHeight)return;
    if(rosa()){const c=document.createElement('i');c.className='ouro';c.setAttribute('aria-hidden','true');
      c.style.cssText=`left:${r.left+Math.random()*(r.width-8)}px;top:${r.bottom}px;width:${4+Math.random()*4}px;height:${8+Math.random()*7}px;background:${sorte(['#f0c987','#d9a84e','#ffe9b0'])}`;
      document.body.append(c);
      c.animate([{transform:'translateY(0) rotate(0)',opacity:1},{opacity:1,offset:.7},{transform:`translateY(${innerHeight-r.bottom}px) rotate(${Math.random()*720}deg)`,opacity:0}],{duration:3000+Math.random()*2000}).onfinish=()=>c.remove();
      return;}
    const g=document.createElement('i'),w=7+Math.random()*7;g.className='gota';g.setAttribute('aria-hidden','true');
    g.style.cssText=`left:${r.left+Math.random()*(r.width-w)}px;top:${r.bottom-6}px;width:${w}px;height:${w*2}px`;
    document.body.append(g);
    g.animate([{transform:'translateY(0)'},{transform:'translateY(34px)',offset:.45,easing:'cubic-bezier(.55,0,1,.6)'},{transform:`translateY(${innerHeight-r.bottom+40}px)`}],
      {duration:2600+Math.random()*1800}).onfinish=()=>g.remove();
  },260));

  /* um pop-up a cada 8 s, no máximo 5 abertos */
  const avisos=['It sees you','It lingers','how do you like my site? 👉👈','puta.','thanks for staying here','I got your roblox account now muahahaha'];
  relogios.push(setInterval(()=>{
    if(document.hidden||document.querySelectorAll('.erro.solto-egg').length>=5||document.querySelector('.despertar'))return;
    const j=document.createElement('section');j.className='erro solto-egg';j.setAttribute('role','alertdialog');
    j.innerHTML=`<span class="cab"><span>/// ERROR ///</span><button type="button" aria-label="Close">×</button></span><div><span>${tecErro()}</span><p>${sorte(rosa()?doces:avisos)}</p></div>`;
    j.style.left=`calc((100% - min(300px,86vw)) * ${Math.random().toFixed(2)})`;j.style.top=`${5+Math.random()*65}%`;
    j.querySelector('button').addEventListener('click',()=>j.remove());
    document.body.append(j);
  },8000));
});
const parar=()=>{relogios.forEach(clearInterval);relogios=[];document.querySelectorAll('.erro.solto-egg,.mini-cor,.gota,.ouro').forEach(x=>x.remove());};
/* a janela clara: não fecha; só a imagem dentro dela traz o site de volta */
const despertar=()=>{
  if(document.querySelector('.despertar'))return;
  parar();dispatchEvent(new Event(rosa()?'musica-animada':'pausar-musica'));
  const falas=["you close your eyes, as you breath, you're brought back to reality, careful with what dwells in the Shadow, a Blight is more patient, than a Light.",'It now dwells on your heart','oh fuck you','You feel something under your skin','A piece of It is now within you','period season lmao','wadanohara is the best game, fight me.'];
  const d=document.createElement('div');d.className='despertar';d.setAttribute('role','dialog');d.setAttribute('aria-modal','true');
  d.innerHTML=`<div class="claro"><!-- IMAGEM DA JANELA CLARA: <img src="olho.png" alt=""> --><button type="button">(png here)</button><p>${sorte(rosa()?['going so early?','why you leaving me?','am I not enough?',"I'll miss you, darling"]:falas)}</p>${rosa()?'<span class="tec">♡▓▒░ DON’T_GO.EXE // HOT_EXIT ░▒▓♡</span><span class="tec">>> SPICY :: HORNY :: CORNY :: ▚▞▚▞ >></span><span class="tec">✦ HEART.BUFFER 99% // ∿∿∿ ✦</span>':''}</div>`;
  document.body.append(d);
  const fundo=document.querySelector('.wrap');fundo.inert=true;
  const b=d.querySelector('button');b.focus();
  b.addEventListener('click',()=>{
    const veu=document.createElement('div');veu.className='veu';document.body.append(veu);
    veu.animate([{opacity:0},{opacity:1}],{duration:1200,fill:'forwards'}).onfinish=()=>{
      d.remove();desfazer.forEach(f=>f());desfazer=[];dispatchEvent(new Event('calma'));
      veu.animate([{background:'#000'},{background:'#b9d18b'}],{duration:1200,fill:'forwards'}).onfinish=()=>
        veu.animate([{opacity:1},{opacity:0}],{duration:1400,fill:'forwards'}).onfinish=()=>{veu.remove();fundo.inert=false;dispatchEvent(new Event('musicas-normais'));};
    };
  },{once:true});
};
})();
