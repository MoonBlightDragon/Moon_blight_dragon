/* menu compartilhado: edite o HTML abaixo, vale para todas as páginas */
document.currentScript.insertAdjacentHTML('beforebegin',`
<nav class="box" aria-label="Principal">
<a href="${RAIZ}index.html#top" id="top-link" data-pag="inicio">top</a><a href="${RAIZ}paginas/art/art.html" data-pag="art">art</a><a href="${RAIZ}paginas/characters/characters.html" data-pag="characters">characters</a><a href="${RAIZ}paginas/prices/prices.html" data-pag="prices">prices</a><a href="${RAIZ}paginas/tos/tos.html" data-pag="tos">tos</a>
</nav>
`);
