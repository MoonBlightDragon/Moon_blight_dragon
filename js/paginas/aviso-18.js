/* aviso +18: aparece no primeiro clique em NSFW */
(()=>{
const botao=document.querySelector('.cats button[data-k="NSFW"]');
let liberado=!!guarda.ler('maior');
document.querySelector('.cats')?.addEventListener('click',e=>{
  if(liberado||e.target.closest('button')!==botao)return;
  e.stopPropagation();
  const d=document.createElement('dialog');d.className='aviso18';
  d.innerHTML='<p class="selo">+18</p><p>careful! you might stumble upon something you don’t like, so beware</p><div><button type="button">proceed</button><button type="button">go back</button></div>';
  const [seguir,voltar]=d.querySelectorAll('button');
  seguir.addEventListener('click',()=>{liberado=true;guarda.gravar('maior',true);d.close();botao.click();});
  voltar.addEventListener('click',()=>d.close());
  d.addEventListener('close',()=>d.remove());
  document.body.append(d);d.showModal();voltar.focus();
},true);
})();
