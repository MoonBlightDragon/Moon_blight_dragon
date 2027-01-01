/* LISTA DE MÚSICAS
   nome    = o que aparece no player
   arquivo = mp3 dentro de assets/musicas, ex.: 'assets/musicas/moss.mp3'
   capa    = imagem dentro de assets/capas, ex.: 'assets/capas/moss.png'
   notas   = som de teste, só usado enquanto "arquivo" estiver vazio */
const PLAYLISTS={
  normal:[
    {nome:'faixa 01 · moss',arquivo:'',capa:'',notas:[262,330,392,330]},
    {nome:'faixa 02 · fern',arquivo:'',capa:'',notas:[220,294,349,440]},
    {nome:'faixa 03 · bloom',arquivo:'',capa:'',notas:[392,494,587,494]}
  ],
  /* easter egg */
  secretas:[
    {nome:'??? · rot',arquivo:'',capa:'',notas:[110,117,104,156]},
    {nome:'??? · hollow',arquivo:'',capa:'',notas:[82,87,123,82]},
    {nome:'??? · it sees you',arquivo:'',capa:'',notas:[147,208,139,196]}
  ],
  /* easter egg 2 */
  animada:[
    {nome:'??? 2 · sweet rush',arquivo:'',capa:'',notas:[523,659,784,1047]},
    {nome:'??? 2 · rose pop',arquivo:'',capa:'',notas:[587,880,740,988]}
  ]
};
