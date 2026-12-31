/* extras: abre, fecha e troca a tabela */
const extrasTopo=document.querySelector('.extras-topo'),extras=document.getElementById('extras');
extrasTopo.addEventListener('click',()=>{
  const abrir=extras.hidden;extras.hidden=!abrir;
  extrasTopo.setAttribute('aria-expanded',abrir);
  extrasTopo.querySelector('.extras-acao span').textContent=abrir?'COLLAPSE':'EXPAND';
});
/* uma linha por item, na ordem: Icon, Half body, Full body */
const linhas=['Full price','Extra char','Simple bg','Complex bg','Complexity'];
const valores={
  'Sketch':[['10$','15$','20$'],['—','8$','10$'],['—','8$','10$'],['—','10$','16$'],['—','5$','7$']],
  'Lineart':[['15$','20$','30$'],['—','10$','16$'],['—','10$','16$'],['—','18$','21$'],['—','6$','10$']],
  'Flat color':[['25$','35$','50$'],['—','20$','26$'],['—','20$','30$'],['—','26$','40$'],['—','11$','16$']],
  'Illustration':[['35$','50$','70$'],['—','26$','36$'],['—','30$','40$'],['—','40$','50$'],['—','20$','29$']]
};
const botoes=extras.querySelectorAll('.extras-tipos button');
botoes.forEach(b=>b.addEventListener('click',()=>{
  botoes.forEach(o=>o.setAttribute('aria-pressed',o===b));
  extras.querySelector('.extras-aviso').hidden=true;
  extras.querySelector('table').hidden=false;
  extras.querySelector('tbody').innerHTML=linhas.map((n,i)=>`<tr><th scope="row">${n}</th>${valores[b.dataset.k][i].map(v=>`<td>${v}</td>`).join('')}</tr>`).join('');
}));
