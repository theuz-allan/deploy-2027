// ===== ATALHOS =====
// $('id') pega um elemento, rnd() sorteia um item e quem() retorna o nome digitado (ou "dev")
const $=id=>document.getElementById(id), rnd=a=>a[Math.random()*a.length|0], quem=()=>$('nome').value.trim()||'dev';

// ===== CONTAGEM REGRESSIVA =====
// Calcula os segundos que faltam para 01/01/2027 (no JavaScript, o mês 0 é janeiro)
function tick(){let s=Math.floor((new Date(2027,0,1)-Date.now())/1000);
// Quando o tempo acaba, mostra a mensagem
if(s<=0){$('count').textContent='Feliz 2027!';return}
// d = dias; f() coloca o zero à esquerda (ex.: 07)
const d=s/86400|0,f=n=>String(n).padStart(2,'0');
// Monta o texto: dias, horas, minutos e segundos
$('count').textContent=(d?d+'d ':'')+f(s/3600%24|0)+':'+f(s/60%60|0)+':'+f(s%60)}
// Roda agora e depois a cada 1 segundo
tick();setInterval(tick,1000);

// ===== ROLETA =====
// Opções: [nome na roleta, previsão]
const R=[['Promoção','Ano de promoção: seu primeiro (ou próximo) crachá de dev vem aí.'],['Bugs','Muitos bugs, mas você resolve todos e sai mais forte.'],['Deploy','Seu projeto vai ao ar, e não numa sexta-feira.'],['Aprender','Uma nova linguagem entra no seu stack.'],['Freela','Um freela aparece quando você menos esperar.'],['Café','Produtividade alta. O estoque de café, nem tanto.'],['Open source','Seu primeiro pull request aceito em um projeto de outra pessoa.'],['Descanso','Você finalmente aprende a fechar o notebook.']];
// c = pincel do canvas, N = número de fatias, A = ângulo de cada fatia
const c=$('w').getContext('2d'),N=R.length,A=Math.PI*2/N;
// Desenha cada fatia com sua cor
R.forEach((r,i)=>{const a=-Math.PI/2+i*A;c.beginPath();c.moveTo(320,320);c.arc(320,320,316,a,a+A);c.fillStyle=['#ffc857','#ff6b9a','#6fe7d2','#b9a7ff'][i%4];c.fill();
// Escreve o nome dentro da fatia
c.save();c.translate(320,320);c.rotate(a+A/2);c.fillStyle='#17123a';c.font='600 30px sans-serif';c.textAlign='right';c.fillText(r[0],295,10);c.restore()});
// rot guarda o quanto a roleta já girou
let rot=0;
// Ao clicar: sorteia uma fatia, gira até ela e desativa o botão
$('spin').onclick=e=>{const i=Math.random()*N|0;rot+=1800+((360-(i+.5)*360/N-rot%360)+360)%360;$('w').style.transform=`rotate(${rot}deg)`;e.target.disabled=true;$('sorte').textContent='compilando futuro...';
// Espera o giro terminar para mostrar o resultado e soltar fogos
setTimeout(()=>{$('sorte').textContent=R[i][0]+': '+R[i][1];e.target.disabled=false;festa()},matchMedia('(prefers-reduced-motion:reduce)').matches?0:4100)};

// ===== MENSAGENS DE ANO NOVO =====
// Para adicionar frases, coloque mais itens nesta lista
const M=['Que em 2027 seus bugs sejam fáceis de reproduzir.','git commit -m "fim de 2026" && git push origin 2027','Que seu código compile de primeira e seus testes passem de verdade.','while (ano == 2027) { aprender(); criar(); descansar(); }','Menos "na minha máquina funciona", mais deploy tranquilo.','SELECT * FROM vida WHERE ano = 2027 AND felicidade = TRUE;'];
// Mostra a próxima mensagem com o nome da pessoa
let k=-1;function nova(){k=(k+1)%M.length;$('msg').textContent='Feliz ano novo, '+quem()+'!\n'+M[k]}
// Mostra a primeira e atualiza o nome enquanto a pessoa digita
nova();$('nome').oninput=()=>{k--;nova()};
// Copia a mensagem e muda o texto do botão por 2 segundos
function copiar(b,id){const t=$(id).textContent;(navigator.clipboard?navigator.clipboard.writeText(t):Promise.reject()).then(()=>b.textContent='Copiada',()=>b.textContent='Selecione o texto para copiar').finally(()=>setTimeout(()=>b.textContent='Copiar mensagem',2000))}

// ===== COMMITS =====
// Lista do histórico
const logs=[];
// Cria um código aleatório (como no Git) e coloca o commit no topo
function add(m){logs.unshift(Math.random().toString(16).slice(2,9)+' '+m);$('log').textContent='$ git log --oneline\n'+logs.join('\n')}
// Transforma a meta digitada em um commit
function commit(){const m=$('meta').value.trim();if(!m){$('meta').focus();return}add('feat(meta): '+m);$('meta').value=''}

// ===== JOGO DE COMPLETAR O CÓDIGO =====
// Fases: [linguagem, código, resposta, dica, 1 = aceita maiúsculas ou minúsculas]
const F=[['JavaScript','function somar(a, b) {\n  ___ a + b;\n}','return','A palavra que devolve um valor.'],
['Python','for mes in ___(1, 13):\n    print(mes)','range','Gera uma sequência de números.'],
['SQL','SELECT * FROM metas\n___ ano = 2027;','where','Filtra as linhas.',1],
['HTML','<a ___="https://github.com">GitHub</a>','href','Atributo com o destino do link.',1],
['CSS','.vidro {\n  ___-filter: blur(12px);\n}','backdrop','Aplica o efeito no que está atrás.',1],
['Git','git commit ___ "feliz 2027"','-m','Opção curta de message.']];
// f = fase atual (começa em 0)
let f=0;
// Mostra a fase atual ou a tela final
function fase(){const q=F[f];$('fase').textContent=q?'Bug '+(f+1)+' de '+F.length+' em '+q[0]:'Todos os bugs resolvidos';$('code').textContent=q?q[1]:'$ git push origin 2027\nDeploy concluído. Feliz ano novo!';$('resp').value='';$('resp').hidden=$('dica').hidden=!q;$('ok').textContent=q?'Fazer commit':'Jogar de novo'}
// Botão principal: se o jogo acabou, reinicia
$('ok').onclick=()=>{const q=F[f];if(!q){f=0;logs.length=0;$('log').textContent='$ git log\nnenhum commit ainda';$('aviso').textContent='';fase();return}
// Lê a resposta
let r=$('resp').value.trim();if(q[4])r=r.toLowerCase();
// Se errou, avisa e para
if(r!==q[2]){$('aviso').textContent='Build falhou. Tente de novo ou veja a dica.';return}
// Se acertou, faz o commit e avança; na última fase, solta fogos
add('fix('+q[0].toLowerCase()+'): bug '+(f+1)+' resolvido');$('aviso').textContent='Testes passaram. Commit feito.';f++;fase();if(f==F.length)festa()};
// Botão de dica
$('dica').onclick=()=>$('aviso').textContent=F[f][3];
// A tecla Enter também confirma a resposta
$('resp').onkeydown=e=>{if(e.key==='Enter')$('ok').click()};
// Inicia o jogo
fase();

// ===== FOGOS =====
// P = partículas na tela, on = se a animação está rodando
const fx=$('fx'),x=fx.getContext('2d');let P=[],on=false;
// Cria as explosões (não roda se o usuário pediu menos animações)
function festa(){if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;fx.width=innerWidth;fx.height=innerHeight;
// 4 explosões em posições e cores aleatórias
for(let b=0;b<4;b++){const px=Math.random()*fx.width,py=Math.random()*fx.height*.6,cor=rnd(['#ffc857','#ff6b9a','#6fe7d2']);
// Cada uma tem 36 símbolos de código
for(let i=0;i<36;i++){const a=Math.random()*6.28,v=1+Math.random()*4;P.push({x:px,y:py,dx:Math.cos(a)*v,dy:Math.sin(a)*v,t:80,cor,s:rnd(['{','}',';','<','/>','0','1'])})}}
// Começa a animação se ela estiver parada
if(!on){on=true;anima()}}
// Desenha um quadro: limpa a tela e remove as partículas que já sumiram
function anima(){x.clearRect(0,0,fx.width,fx.height);x.font='16px monospace';P=P.filter(p=>p.t-->0);
// Move cada símbolo, puxa para baixo (gravidade) e vai apagando
for(const p of P){p.x+=p.dx;p.y+=p.dy;p.dy+=.05;x.globalAlpha=p.t/80;x.fillStyle=p.cor;x.fillText(p.s,p.x,p.y)}
// Continua enquanto houver partículas
if(P.length)requestAnimationFrame(anima);else on=false}