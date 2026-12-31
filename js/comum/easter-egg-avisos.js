/* EASTER EGG: 10 avisos seguidos de "already here" */
(()=>{
const nav=document.querySelector('nav'),aviso=document.querySelector('.toast');
let seguidas=0,ativo=false;
nav.addEventListener('click',()=>aviso.classList.remove('on'),true);
nav.addEventListener('click',e=>{
  if(!e.target.closest('a')||ativo)return;
  seguidas=aviso.classList.contains('on')?seguidas+1:0;
  if(seguidas>=10){ativo=true;aviso.classList.remove('on');erros();}
});
const linhas=['>> ROT.SPREAD // SECTOR_07 >>',':: IT LINGERS IN THE CACHE ::','/// IT SEES THROUGH NODE_13 ///','>> ROT_LEVEL RISING :: 0x0F >>','[ SOMETHING LINGERS // PID ??? ]','/// EYE.PROTOCOL :: IT SEES ///','>> ROOTS DECAYING.. ROT OK >>',':: LINGER.EXE WILL NOT CLOSE ::','/// IT SEES YOUR CURSOR ///','>> MEMORY ROT // UNRECOVERABLE >>'];
const quentes=['>> SPICY.LOG // TEMP RISING ♡ >>',':: HORNY_DETECTOR :: BEEP ▓▒░ ::','/// CORNY.DLL LOADED ✦ ///','>> HOT_SIGNAL // 96% ♡♡ >>','[ BLUSH.PROTOCOL // ACTIVE ]','/// SPICE_LEVEL :: ▚▞▚▞ ///','>> THIRST.EXE NOT RESPONDING >>',':: HEARTBEAT.SYNC ♡ ∿∿∿ ::'];
window.tecErro=()=>document.body.classList.contains('rosa')?quentes[Math.floor(Math.random()*quentes.length)]:Math.random()<.03?'>> 67% PROGRESS OF DOWNLOADING CONSCIOUSNESS >>':linhas[Math.floor(Math.random()*linhas.length)];
const frases=['can you just stop?',"you're doing this on purpose",'how mature','what? you want to break it?','STOP'];
const rosa=()=>document.body.classList.contains('rosa');
const doces=window.doces=['hey handsome','careful, I might suck ya','are you that horny? how cute','you have that fetish? ew, brother ew, cousin ew','hey, how big is that dick?'];
let cliques=0;
document.querySelector('.cats')?.addEventListener('click',e=>{
  const b=e.target.closest('button');if(!b||ativo)return;
  cliques=b.dataset.k==='NSFW'?cliques+1:0;
  if(cliques>=5){cliques=0;ativo=true;document.body.classList.add('rosa');erros();}
});
/* rodapés dos pop-ups rosa: um sorteado por janela */
const rodapes=[
  '♡▓▒░ SPICY.EXE // HOT_CACHE ░▒▓♡<br>✦ HORNY_LEVEL :: CORNY.SYS ▚▞▚ ✦',
  '♡▓▒░ THIRST.DLL // OVERHEAT ░▒▓♡<br>✦ BLUSH_LEVEL :: MAX.SYS ▚▞▚ ✦',
  '♡▓▒░ TEASE.BAT // LEWD_MODE ░▒▓♡<br>✦ BODY_TEMP :: RISING.LOG ▚▞▚ ✦',
  '♡▓▒░ KISS.EXE // WET_SIGNAL ░▒▓♡<br>✦ SELF_CONTROL :: 404.SYS ▚▞▚ ✦',
  '♡▓▒░ BITE.ME // NAUGHTY_NODE ░▒▓♡<br>✦ DESIRE_BUFFER :: FULL ▚▞▚ ✦'
];
const erros=()=>{
  const fundo=document.createElement('div');fundo.className='erros';document.body.append(fundo);
  const total=10;let fechadas=0;
  for(let n=0;n<total;n++)setTimeout(()=>{
    const j=document.createElement('section');j.className='erro';j.setAttribute('role','alertdialog');
    j.innerHTML=`<span class="cab"><span>/// ERROR_0x${(n*37+19).toString(16).toUpperCase()} ///</span><button type="button" aria-label="Close">×</button></span><div><span>${tecErro()}</span><p>${(rosa()?doces:frases)[n%5]}</p><span>${rosa()?rodapes[Math.floor(Math.random()*rodapes.length)]:'/// STACK.TRACE ▓▓▒▒░░ FAIL ///<br>:: MOSS_CORE UNSTABLE // '+(90+n)+'% ::'}</span></div>`;
    j.style.left=`calc((100% - min(300px,86vw)) * ${Math.random().toFixed(2)})`;
    j.style.top=`${5+Math.random()*60}%`;
    j.querySelector('button').addEventListener('click',()=>{j.remove();if(++fechadas===total)susto(fundo);});
    fundo.append(j);
  },n*180);
};
const susto=fundo=>{
  dispatchEvent(new Event('pausar-musica'));
  /* IMAGEM DO SUSTO: troque o texto por <img src="susto.png" alt=""> */
  fundo.innerHTML='<div class="susto">(png here)</div>';
  setTimeout(()=>{fundo.remove();apagar();},2000);
};
const apagar=()=>{
  const e=document.createElement('div');e.className='estatica';document.body.append(e);
  /* 2 s de estática preta, depois fica vermelha e some em fade out por mais 2 s */
  setTimeout(()=>{
    enfurecer();
    e.classList.add('rubra');
    Array.from({length:192},()=>{const p=document.createElement('i');e.append(p);return p;});
    e.animate([{opacity:1},{opacity:0}],{duration:1600,delay:400,easing:'ease-in-out',fill:'forwards'});
  },2000);
  setTimeout(()=>{e.remove();
    if(!rosa()){dispatchEvent(new Event('musicas-secretas'));return;}
    /* easter egg 2: a música volta 3 s depois que a estática some */
    setTimeout(()=>{if(rosa()&&!document.querySelector('.despertar'))dispatchEvent(new Event('musica-animada'));},3000);
  },4000);
};
/* troca a paleta: laranja avermelhado, preto, salmão e estrelas vermelhas */
const cores={f4efc4:'e8846c',fbf8dc:'ffa08a',efffd9:'ffa08a',f1ecc0:'ffa08a',f7e59a:'ffa08a',d9e9b4:'f4907a',b9d18b:'e8674a','96ad68':'d9431f','7f9c4a':'d9431f','6f8c3c':'b83214','4f6232':'8f1f0c','465a2b':'6e1a0c','34551f':'3a0a04','1f4d14':'3a0a04','2c3a1c':'160504','1b2412':'0d0303','283319':'230806',e0bb4c:'ff5a36',b8901f:'d93a1a','6e5200':'4a0d04',ffd85c:'ff7a50','5dffb4':'ffa08a','2ee65c':'ff5a36'};
const rgb={'44,58,28':'22,5,4','79,98,50':'143,31,12','185,209,139':'232,103,74','127,156,74':'217,67,31','224,187,76':'255,70,40','239,255,217':'255,160,138'};
const cores2={f4efc4:'f7e1e5',fbf8dc:'fff6f7',efffd9:'fff6f7',f1ecc0:'fff6f7',f7e59a:'ffe9c9',d9e9b4:'f6dbe0',b9d18b:'e8b4bc','96ad68':'c9818f','7f9c4a':'c47c8c','6f8c3c':'a85d6e','4f6232':'9c5566','465a2b':'7d4252','34551f':'5e2c3a','1f4d14':'5e2c3a','2c3a1c':'4a2430','1b2412':'6b3345','283319':'7d4252',e0bb4c:'f0c987',b8901f:'c9955a','6e5200':'7a4a2a',ffd85c:'ffd9a0','5dffb4':'ffd6de','2ee65c':'ffd6de'};
const rgb2={'44,58,28':'74,36,48','79,98,50':'156,85,102','185,209,139':'232,180,188','127,156,74':'196,124,140','224,187,76':'240,201,135','239,255,217':'255,246,247'};
const pintar=t=>{const cor=rosa()?cores2:cores,alfa=rosa()?rgb2:rgb;t=t.replace(/#([0-9a-f]{6})/gi,(m,c)=>cor[c.toLowerCase()]?'#'+cor[c.toLowerCase()]:m);
  for(const k in alfa)t=t.split(`rgba(${k},`).join(`rgba(${alfa[k]},`);return t;};
let guardado=[],extra;
const enfurecer=()=>{
  guardado=[];
  const tema=document.createElement('link');tema.rel='stylesheet';tema.href=noSite(`css/tema-${rosa()?'rosa':'raiva'}.css`);
  document.head.append(tema);guardado.push(()=>tema.remove());
  guarda.gravar('raiva',rosa()?'rosa':'raiva');
  document.querySelectorAll('[style]').forEach(el=>{const v=el.getAttribute('style'),n=pintar(v);if(n!==v){guardado.push(()=>el.setAttribute('style',v));el.setAttribute('style',n);}});
  extra=document.createElement('style');
  extra.textContent=rosa()?':root{--bg:#fbeaec!important}.sky{color:#d98c9c!important}':':root{--bg:#3a0503!important}.marca{color:#ffa08a!important}.sky{color:#ff8fb0!important}.star,.trail b,.linha,.cw-ceu,.ab-ceu,.cw-orn{color:#ff1f14!important}';
  document.head.append(extra);
  dispatchEvent(new Event('raiva'));
};
/* se o easter egg estava ativo na página anterior, continua nesta */
window.retomarRaiva=()=>{const m=guarda.ler('raiva');if(!m)return;if(m==='rosa')document.body.classList.add('rosa');ativo=true;enfurecer();};
addEventListener('calma',()=>{guarda.gravar('raiva',null);guardado.forEach(f=>f());extra.remove();ativo=false;seguidas=0;document.body.classList.remove('rosa');});
})();
