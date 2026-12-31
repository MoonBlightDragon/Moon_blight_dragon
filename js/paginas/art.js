/* art: categorias e tags */
/* cada categoria tem a sua própria lista: nada se repete entre elas */
const obras={};
['artwork','commissions','pixelart','concept art','NSFW'].forEach(c=>obras[c]=Array.from({length:10},(_,i)=>({nome:`${c} ${i+1}`,tipo:['Furry', 'Creature', 'Human', 'Dragons', 'Robot/Cyborg', 'Halfling'][i%6],origem:['cellphone', 'laptop', 'tablet'][i%3]})));
let categoria='',filtro='All';
const POR_PAGINA=9;
const mostrar=(pag=0)=>{
  const lista=(categoria?obras[categoria]:Object.entries(obras).filter(([c])=>c!=='NSFW').flatMap(([,l])=>l)).filter(o=>filtro==='All'||o.tipo===filtro||o.origem===filtro);
  const itens=document.querySelector('.itens'),paginas=document.querySelector('.paginas');
  itens.hidden=false;
  itens.replaceChildren(...lista.slice(pag*POR_PAGINA,(pag+1)*POR_PAGINA).map(({nome})=>{
    const d=document.createElement('button');d.type='button';d.className='ph';d.innerHTML=`<span>(img here)<br>${nome}</span>`;return d;
  }));
  paginas.replaceChildren(...Array.from({length:Math.ceil(lista.length/POR_PAGINA)},(_,p)=>{
    const b=document.createElement('button');b.type='button';b.textContent=p+1;
    if(p===pag)b.setAttribute('aria-current','page');
    b.addEventListener('click',()=>{mostrar(p);paginas.children[p].focus();});
    return b;
  }));
};
marcar('.cats button',b=>{categoria=b.dataset.k;document.querySelector('.palco h2').textContent=categoria;mostrar();});
marcar('#pagina-art .tg',b=>{filtro=b.dataset.k;
  if(!categoria)document.querySelector('.palco h2').textContent='all categories';
  mostrar();
});
