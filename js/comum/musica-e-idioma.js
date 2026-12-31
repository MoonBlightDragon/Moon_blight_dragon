/* gavetas: engrenagem e disco, uma aberta por vez */
(()=>{
const icos=document.querySelectorAll('.ico');
icos.forEach(b=>b.addEventListener('click',()=>{const abre=b.getAttribute('aria-expanded')!=='true';
  icos.forEach(o=>{const on=o===b&&abre;o.setAttribute('aria-expanded',on);document.getElementById(o.getAttribute('aria-controls')).hidden=!on;});}));

/* MÚSICAS: troque src:'' pelo seu arquivo, ex.: src:'musica1.mp3' (na mesma pasta do site) */
const faixas=[
  {nome:'faixa 01 · moss',src:'',notas:[262,330,392,330]},
  {nome:'faixa 02 · fern',src:'',notas:[220,294,349,440]},
  {nome:'faixa 03 · bloom',src:'',notas:[392,494,587,494]}
];
/* som de demonstração, usado só enquanto a faixa não tem arquivo */
const demo=notas=>{const hz=8000,n=hz*8;let d='';
  for(let i=0;i<n;i++){const f=notas[Math.floor(i/(hz/2))%notas.length],t=(i%(hz/2))/hz;
    d+=String.fromCharCode(128+Math.round(50*Math.sin(2*Math.PI*f*i/hz)*Math.exp(-4*t)*Math.min(1,t*200)));}
  const le=(v,b)=>Array.from({length:b},(_,k)=>String.fromCharCode(v>>8*k&255)).join('');
  return 'data:audio/wav;base64,'+btoa('RIFF'+le(36+n,4)+'WAVEfmt '+le(16,4)+le(1,2)+le(1,2)+le(hz,4)+le(hz,4)+le(1,2)+le(8,2)+'data'+le(n,4)+d);};
const audio=new Audio(),play=document.getElementById('play'),volume=document.querySelector('.volume');
let atual=0;audio.volume=.5;
const carregar=(i,tocar)=>{atual=(i+faixas.length)%faixas.length;const f=faixas[atual];
  audio.src=f.src?noSite(f.src):demo(f.notas);document.querySelector('.faixa-nome').textContent=f.nome;if(tocar)audio.play().catch(()=>{});};
const estado=()=>{play.textContent=audio.paused?'▶':'❚❚';document.querySelector('[aria-controls="som"]').classList.toggle('tocando',!audio.paused);};
audio.addEventListener('play',estado);audio.addEventListener('pause',estado);
audio.addEventListener('ended',()=>carregar(atual+1,true));
play.addEventListener('click',()=>audio.paused?audio.play().catch(()=>{}):audio.pause());
document.getElementById('ant').addEventListener('click',()=>carregar(atual-1,!audio.paused));
document.getElementById('prox').addEventListener('click',()=>carregar(atual+1,!audio.paused));
/* volume: 10 barrinhas de 10% cada; tocar de novo na primeira silencia */
let nivel=5;
const pintar=()=>[...volume.children].forEach((b,i)=>b.setAttribute('aria-pressed',i<nivel));
for(let i=1;i<=10;i++){const b=document.createElement('button');b.type='button';b.setAttribute('aria-label',`Volume ${i*10}%`);b.style.height=`${8+i*2.4}px`;
  b.addEventListener('click',()=>{nivel=i===1&&nivel===1?0:i;audio.volume=nivel/10;pintar();});volume.append(b);}
pintar();carregar(0);
/* MÚSICAS SECRETAS: preencha src com os seus arquivos */
const secretas=[
  {nome:'??? · rot',src:'',notas:[110,117,104,156]},
  {nome:'??? · hollow',src:'',notas:[82,87,123,82]},
  {nome:'??? · it sees you',src:'',notas:[147,208,139,196]}
];
addEventListener('pausar-musica',()=>audio.pause());
const originais=[...faixas];
let modo='normal';
addEventListener('musicas-normais',()=>{modo='normal';faixas.splice(0,faixas.length,...originais);carregar(0,true);});
/* FAIXA SECRETA 2: preencha src com o seu arquivo */
addEventListener('musica-animada',()=>{modo='animada';if(!audio.paused&&faixas[atual].nome.startsWith('??? 2'))return;faixas.splice(0,faixas.length,{nome:'??? 2 · sweet rush',src:'',notas:[523,659,784,1047]},{nome:'??? 2 · rose pop',src:'',notas:[587,880,740,988]});carregar(0,true);});
addEventListener('musicas-secretas',()=>{modo='secretas';faixas.splice(0,faixas.length,...secretas);carregar(0,true);});
/* a música continua de onde parou ao trocar de página */
const salvo=guarda.ler('musica');
if(salvo){
  nivel=salvo.nivel;audio.volume=nivel/10;pintar();
  if(salvo.modo!=='normal')dispatchEvent(new Event(salvo.modo==='animada'?'musica-animada':'musicas-secretas'));
  audio.pause();carregar(salvo.atual,false);
  audio.addEventListener('loadedmetadata',()=>audio.currentTime=salvo.tempo,{once:true});
}
addEventListener('pagehide',()=>guarda.gravar('musica',{modo,atual,tempo:audio.currentTime,tocando:!audio.paused,nivel}));
/* na primeira visita começa após 5 s; se o navegador bloquear, começa no primeiro clique ou toque */
if(!salvo||salvo.tocando)setTimeout(()=>{if(!audio.paused)return;audio.play().catch(()=>{
  const ev=['click','keydown','touchend'];
  const tentar=e=>{ev.forEach(n=>removeEventListener(n,tentar,true));if(!e.target.closest('#som'))audio.play().catch(()=>{});};
  ev.forEach(n=>addEventListener(n,tentar,true));});},salvo?0:5000);
/* imagens da aba art abrem ampliadas */
document.querySelector('.itens')?.addEventListener('click',e=>{const q=e.target.closest('.ph');if(!q)return;
  const z=document.getElementById('zoom');z.querySelector('.zoom-img').textContent=q.textContent;z.showModal();});

/* IDIOMA: edite os textos em português aqui (esquerda = inglês, direita = português) */
const PT={'Welcome!':'Boas-vindas!','To my personal hell ;w;':'Ao meu inferno pessoal ;w;','Sorry for the columns, I find It appealing lol':'Desculpa pelas colunas, eu acho atraente kkk',"2026 was hellish, but I'll always look up, upon better days!":'2026 foi infernal, mas sempre vou olhar para cima, esperando dias melhores!',"Moon's Favorites":'Favoritos da Moon','This is just my brother :3':'Esse é meu irmão que me adotou das periferias da internet kkkkk','Heyo!':'Oie!','Here you can check out my prices and some references of what I do!':'Aqui você pode ver meus preços e algumas referências do que eu faço!','Cristal is a gender fluid unicorn. She sacrificed her horn in order to get power':'Cristal é um unicórnio de gênero fluido. Ela sacrificou o próprio chifre para conseguir poder','careful! you might stumble upon something you don’t like, so beware':'cuidado! você pode encontrar algo insalubre adiante, esteja avisado','proceed':'prosseguir','go back':'voltar','hey handsome':'e aí, gato','careful, I might suck ya':'cuidado, eu posso te chupar','are you that horny? how cute':'está com tanto tesão assim? que fofo','you have that fetish? ew, brother ew, cousin ew':'você tem esse fetiche? ewwww caralho nem eu sou tão louca assim ewwwwww','hey, how big is that dick?':'ei, qual o tamanho desse pau?','going so early?':'já vai tão cedo?','why you leaving me?':'por que está me deixando?','am I not enough?':'eu não sou o bastante?',"I'll miss you, darling":'vou sentir saudade, meu bem','It sees you':'Aquilo te vê','It lingers':'Aquilo permanece','how do you like my site? 👉👈':'o que achou do meu site? 👉👈','thanks for staying here':'obrigado por ficar aqui','I got your roblox account now muahahaha':'agora peguei sua conta do roblox muahahaha',
"you close your eyes, as you breath, you're brought back to reality, careful with what dwells in the Shadow, a Blight is more patient, than a Light.":'você fecha os olhos e, ao respirar, é trazido de volta à realidade. cuidado com o que habita na Shadow: uma Blight é mais paciente que uma Luz.',
'It now dwells on your heart':'Agora Aquilo habita o seu coração','oh fuck you':'ah, vai se ferrar','You feel something under your skin':'Você sente algo debaixo da pele','A piece of It is now within you':'Um pedaço Daquilo agora está em você','period season lmao':'temporada de menstruação kkk','why you here?':'por que você está aqui?','curiosity killed the cat':'a curiosidade matou o gato',"yes i'm a fan of horror, stfu":'sim, eu amo terror, cala a boca','wadanohara is the best game, fight me.':'wadanohara é o melhor jogo, vem brigar.','can you just stop?':'dá pra parar?',"you're doing this on purpose":'você está fazendo isso de propósito','how mature':'que maturidade','what? you want to break it?':'o quê? quer quebrar o site?','STOP':'PARE','contact me':'fale comigo','I’ll draw':'Eu desenho','I’ll':'Eu','NOT':'NÃO','draw':'desenho','Humans':'Humanos','Feral':'Feral','Monster':'Monstros','Robots':'Robôs','Most OCs are fine':'A maioria dos OCs é aceita','NSFW / Pornography':'NSFW / Pornografia','Morally offensive themes (racism, LGBTphobia, sexism, hate symbols, etc)':'Temas moralmente ofensivos (racismo, LGBTfobia, sexismo, símbolos de ódio etc.)','shit':'merda','more about me':'mais sobre mim','Contacts':'Contatos','support me here':'suporte-me','TRELLO QUEUE BOARD':'QUADRO DA FILA NO TRELLO','→ VIEW QUEUE':'→ VER A FILA','Check the current commission queue, estimated wait times, and slot availability — updated regularly.':'Confira a fila atual de comissões, o tempo de espera estimado e as vagas disponíveis. Atualizado regularmente.','top':'topo','art':'arte','characters':'personagens','prices':'preços','tos':'termos','TOS':'Termos','Contact':'Contato',
'game design':'design de jogos','commissions':'comissões','scroll':'role',
'Headline':'Título temporário','Tagline':'Slogan temporário','FAQs':'Perguntas','Question text?':'Pergunta temporária?','Projects':'Projetos','Project name':'Nome do projeto','Stats':'Estatísticas','Stat label':'Nome da estatística','Button text':'Texto do botão',
'artwork':'ilustrações','pixelart':'pixel art','concept art':'arte conceitual','what would you like to see? click above':'o que você quer ver? clique acima','all categories':'todas as categorias',
'✧ category':'✧ categoria','✧ from':'✧ origem','All':'Todos','Furry':'Furry','Creature':'Criatura','Human':'Humano','Dragons':'Dragões','Robot/Cyborg':'Robô/Ciborgue','Halfling':'Halfling','cellphone':'celular','laptop':'notebook','tablet':'tablet',
'Characters':'Personagens','Prices':'Preços','Terms Of Service':'Termos de Serviço',
'● OPEN':'● ABERTO','Sketch':'Esboço','Lineart':'Contorno','Flat color':'Cor chapada','Illustration':'Ilustração','Icon':'Ícone','Half body':'Meio corpo','Full body':'Corpo inteiro',
'EXPAND':'ABRIR','COLLAPSE':'FECHAR','click one of the above!':'clique em uma das opções acima!',
'Full price':'Preço cheio','Extra char':'Personagem extra','Simple bg':'Fundo simples','Complex bg':'Fundo complexo','Complexity':'Complexidade',
'Stickers':'Adesivos','Art page':'Página de arte','sketch':'esboço','line':'linha','color':'cor','illus':'ilust.','Ref sheet':'Folha de ref.',
'✓ PERMITTED':'✓ PERMITIDO','✕ PROHIBITED':'✕ PROIBIDO','ℹ ARTIST RIGHTS':'ℹ DIREITOS DO ARTISTA','PAYMENT':'PAGAMENTO','↻ REFUNDS':'↻ REEMBOLSOS',
'personal use only':'uso pessoal apenas','Neglect credit when asked.':'Deixar de dar crédito quando solicitado.','To deny any commission request.':'Recusar qualquer pedido de comissão.','PayPal':'PayPal','Trello page':'página do Trello',
'age':'idade','text':'texto','backstory':'história',"It seems you're already here!":'Parece que você já está aqui!'};
const INICIO=[
['Text placeholder','Texto temporário. Texto texto texto texto texto texto texto texto.'],
['Answer text','Resposta temporária. Texto texto texto texto texto texto.'],
['Hello! Welcome','Olá! Boas-vindas, este é o meu painel de comissões, fique à vontade para olhar e falar comigo em qualquer rede social em'],
['Before soliciting','Antes de pedir um trabalho, leia os meus'],
['to prevent further','para evitar dores de cabeça. Mas, se você for corajoso e não quiser ler, começo após o pagamento. Envio atualizações em cada etapa: esboço, contorno, cores e finalização. Pequenos ajustes são aceitos, mas depois de avançar de etapa há uma taxa para mudar etapas anteriores, como pedir correções de contorno durante as cores.'],
['Question pricing','Questionar o preço, se o valor informado não for o mesmo do anunciado. Preços mudam de tempos em tempos, e erros acontecem.'],
['Print your commission','Imprimir sua comissão para'],
['Repost your commission','Repostar sua comissão nas suas redes pessoais, com os devidos créditos.'],
['Receive artwork','Receber a arte antes do pagamento.'],
['Repost without','Repostar sem dar créditos (manter a assinatura visível conta como crédito).'],
['Redistribute or','Redistribuir ou monetizar meu trabalho sem consentimento explícito.'],
['To distribute and','Distribuir e usar as artes para autopromoção, salvo combinação diferente antes do pagamento.'],
['To set and change','Definir e alterar preços a qualquer momento, por qualquer motivo.'],
['To add, discontinue','Adicionar, descontinuar ou oferecer produtos e serviços a meu critério.'],
['To alter these','Alterar estes Termos de Serviço a qualquer momento.'],
['Note: clients','Nota: clientes têm o direito de cumprir apenas a versão que leram no momento do pagamento.'],
['Payment is processed','O pagamento é feito exclusivamente via'],
['Full refund within','Reembolso total em até 7 dias se o trabalho não tiver começado. 60% após 7 dias.'],
['Refund if sketch','Reembolso se o esboço começou e você não gostou, somente em até 7 dias após ser o primeiro da fila.'],
['Full refund if 80','Reembolso total se passarem 80 dias sem o trabalho começar.'],
['No refund after','Sem reembolso após a aprovação do esboço.'],
['To avoid the necessity','Para evitar a necessidade de reembolso, confira a fila, atualizada na minha'],
['. Make sure you','. Confirme que você está confortável com a espera antes de pedir.'],
['Copyright ©','Copyright © Moon Blight Dragon | Todos os direitos reservados.']];
let pt=false;
const traduz=v=>{const t=v.trim();if(!t)return v;
  let r=Object.hasOwn(PT,t)?PT[t]:(INICIO.find(p=>t.startsWith(p[0]))||[])[1];
  if(r===undefined){let m;
    if((m=t.match(/^(\d+)\$$/)))r='R$'+m[1]*3;
    else if((m=t.match(/^character (\d+)$/)))r='personagem '+m[1];
    else return v;}
  return v.replace(t,()=>r);};
const no=n=>{
  if(n.nodeType===3){if(n.parentElement.closest('script,style,#idioma'))return;
    if(pt){if(n.nodeValue===n.pt)return;n.en=n.nodeValue;const r=traduz(n.en);if(r!==n.en){n.pt=r;n.nodeValue=r;}}
    else if(n.pt!==undefined&&n.nodeValue===n.pt){n.nodeValue=n.en;n.pt=undefined;}}
  else n.childNodes.forEach(no);};
document.querySelectorAll('button').forEach(b=>b.dataset.k=b.textContent);
new MutationObserver(ms=>{if(pt)ms.forEach(m=>m.type==='characterData'?no(m.target):m.addedNodes.forEach(no));}).observe(document.body,{subtree:true,childList:true,characterData:true});
const confete=()=>{for(let i=0;i<240;i++){const c=document.createElement('i');c.setAttribute('aria-hidden','true');
  c.style.cssText=`position:fixed;top:-14px;left:${Math.random()*100}%;width:${4+Math.random()*5}px;height:${8+Math.random()*8}px;z-index:90;pointer-events:none;background:${['#e0bb4c','#b8901f','#f7e59a'][i%3]}`;
  document.body.append(c);
  c.animate([{transform:'translateY(0) rotate(0)',opacity:1},{opacity:1,offset:.7},{transform:`translateY(${innerHeight*(.6+Math.random()*.45)}px) rotate(${Math.random()*720}deg)`,opacity:0}],
    {duration:1600+Math.random()*1400,delay:Math.random()*400,easing:'ease-in',fill:'backwards'}).onfinish=()=>c.remove();}};
const bi=document.getElementById('idioma');
bi.addEventListener('click',()=>{pt=!pt;bi.textContent=pt?'português (Brasil)':'english';document.documentElement.lang=pt?'pt-BR':'en';no(document.body);guarda.gravar('pt',pt);if(pt)confete();});
if(guarda.ler('pt')){pt=true;bi.textContent='português (Brasil)';document.documentElement.lang='pt-BR';no(document.body);}
})();
