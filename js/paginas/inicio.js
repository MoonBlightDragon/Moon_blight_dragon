const tabs=document.querySelectorAll('.tab');
tabs.forEach(tab=>tab.addEventListener('click',()=>{
  const open=tab.getAttribute('aria-expanded')!=='true';
  tabs.forEach(t=>{
    const on=t===tab&&open;
    t.setAttribute('aria-expanded',on);
    document.getElementById(t.getAttribute('aria-controls')).hidden=!on;
  });
}));
{const b=document.getElementById('bro');
document.getElementById('zaphier').addEventListener('click',()=>b.showModal());
b.addEventListener('click',e=>{if(e.target===b||e.target.closest('.cw-x'))b.close();});}
