/* elemento compartilhado: edite o HTML abaixo, vale para todas as páginas */
document.currentScript.insertAdjacentHTML('beforebegin',`
<div hidden>
<div class="ferr">
<button type="button" class="ico" aria-label="Settings / Configurações" aria-expanded="false" aria-controls="cfg"><!-- seu ícone: <img src="config.png" alt=""> -->(img here)</button>
<button type="button" class="ico" aria-label="Music / Música" aria-expanded="false" aria-controls="som"><!-- seu ícone: <img src="musica.png" alt=""> -->(img here)</button>
</div>
<div class="gaveta" id="cfg" hidden><span>idioma</span><button type="button" id="idioma">english</button></div>
<div class="gaveta player" id="som" hidden>
<span class="tec" aria-hidden="true">/// AUDIO_DECK v1.0 // MOSS.FM ///</span>
<p class="faixa-nome" aria-live="polite"></p>
<div class="cw-orn" aria-hidden="true"><i></i><span class="star">✦</span><i></i></div>
<div class="ctl"><button type="button" id="ant" aria-label="Previous">◀◀</button><button type="button" id="play" aria-label="Play / Pause">▶</button><button type="button" id="prox" aria-label="Next">▶▶</button></div>
<div class="vol-linha"><span>vol.</span><div class="volume" role="group" aria-label="Volume"></div></div>
</div>
</div>
`);
