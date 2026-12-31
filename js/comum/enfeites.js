document.querySelectorAll('.band,nav,.screen,.toast,.gal-in').forEach(el=>{const t=document.createElement('span');t.className='tint';t.setAttribute('aria-hidden','true');el.append(t);});
/* bounce em dominó: a próxima sobe quando a atual desce */
document.querySelectorAll('.trail b').forEach(b=>{
  const n=[...b.textContent].length,dur=500,step=dur*.7,total=(n-1)*step+dur;
  b.textContent='';
  for(let k=0;k<n;k++){
    const s=document.createElement('i');s.textContent='✦';s.style.opacity=(k+.6)/(n-.4);b.append(s);
    const at=(f,y)=>({offset:Math.min(1,(k*step+dur*f)/total),transform:`translateY(${y}px)`});
    s.animate([{offset:0,transform:'translateY(0px)'},at(0,0),at(.35,-11),at(.7,5),at(1,0),{offset:1,transform:'translateY(0px)'}],{duration:total,iterations:Infinity});
  }
});
/* textos decorativos com vibe tech */
const tec=(sel,txt,antes)=>document.querySelectorAll(sel).forEach((el,i)=>{
  const s=document.createElement('span');s.className='tec';s.setAttribute('aria-hidden','true');
  s.textContent=txt.replace('#',String(i*7+3).padStart(2,'0'));
  antes?el.prepend(s):el.append(s);
});
tec('.screen','/// SYS_LOG: 0x3F // NODE # /// SYNC OK ///',true);
tec('.screen','>> RX.BUFFER 88% :: CH-07 ///');
tec('.band div','/// MOSS_OS v0.# :: ROOT ///');
tec('.two > div:last-child','/// SEED: 41-B // GRID # ///',true);
tec('.two > div:last-child','::: DATA.VINE /// 7.2 Hz :::');
tec('#trio .three > div','// UNIT_# /// IDLE');
tec('.panel','/// ARCHIVE # :: DECRYPT 100% ///');
tec('.links','<< PORT # // LINK.STABLE >>');
tec('.rod','/// END.OF.SIGNAL // 00:00:# ///');
/* botões de filtro (art e characters) */
const marcar=(sel,aoMarcar)=>{const todos=document.querySelectorAll(sel);todos.forEach(b=>b.addEventListener('click',()=>{
  todos.forEach(o=>o.setAttribute('aria-pressed',o===b));
  if(aoMarcar)aoMarcar(b);
}));};
