/* ampliar a imagem grande */
const zoom=document.getElementById('zoom');
const ampliar=(origem,texto)=>{const alvo=zoom.querySelector('.zoom-img'),img=origem.querySelector('img');
  if(img){const c=img.cloneNode();c.style.cssText='max-width:100%;max-height:100%;object-fit:contain';alvo.replaceChildren(c);}else alvo.textContent=texto;};
zoom.querySelector('.cw-x').addEventListener('click',()=>zoom.close());
zoom.addEventListener('click',e=>{if(e.target===zoom)zoom.close();});
addEventListener('hashchange',()=>zoom.close());
