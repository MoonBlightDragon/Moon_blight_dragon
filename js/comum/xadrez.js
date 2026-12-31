/* coloca um xadrez no vão antes de cada caixa (menos a primeira do site e a divisória, que é colada) */
document.querySelectorAll('main>.box,[id^="pagina-"]>.box,#rodape').forEach(c=>{
  if(c.matches('.divisoria,nav'))return;
  const x=document.createElement('div');x.className='xadrez';x.setAttribute('aria-hidden','true');c.before(x);
});
