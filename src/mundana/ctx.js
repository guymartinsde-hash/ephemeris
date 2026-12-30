// ═══ "NESTE CÉU" · contexto real de um aspecto: signos, dignidade, casas entre si, elemento/modo, drishti védico ═══
window.__CTX=(function(){
const SKs=['ARI','TAU','GEM','CAN','LEO','VIR','LIB','SCO','SAG','CAP','AQU','PIS'];
// onde o planeta age no mundo (c) e na vida (i)
const PD={
Sol:{c:"liderança, governos, figuras públicas",i:"identidade, vitalidade, propósito"},
Lua:{c:"humor coletivo, população, alimentação",i:"emoções, família, segurança"},
Mercurio:{c:"comunicação, comércio, mídia, transportes",i:"pensamento, conversas, estudos, contratos"},
Venus:{c:"diplomacia, mercados, arte, moda, alianças",i:"afeto, prazer, autoestima, dinheiro"},
Marte:{c:"conflitos, forças armadas, esporte, indústria",i:"energia, desejo, raiva, iniciativa"},
Jupiter:{c:"economia, leis, religião, ensino, expansão",i:"fé, crescimento, sorte, mentores"},
Saturno:{c:"instituições, regras, governo, crises estruturais",i:"responsabilidade, limites, tempo, trabalho duro"},
Urano:{c:"tecnologia, revoluções, rupturas, inovação",i:"liberdade, mudanças súbitas, originalidade"},
Netuno:{c:"ideologias, religião, mídia de massa, saúde, ilusões",i:"sonhos, intuição, espiritualidade, fuga"},
Plutao:{c:"poder oculto, finanças pesadas, crises, transformação",i:"intensidade, controle, morte e renascimento"},
NodoN:{c:"rumo coletivo, o que vem do estrangeiro, disrupção",i:"desejo de crescer, obsessão, o novo que assusta"},
NodoS:{c:"o que o coletivo já sabe e precisa soltar",i:"passado, desapego, talentos antigos"},
Quiron:{c:"feridas coletivas, saúde, exclusão, cura",i:"ferida pessoal, vulnerabilidade, dom de curar"}};
// arena do signo: no mundo (c) e na vida (i)
const SA={
ARI:{c:"iniciativas, disputas, pioneirismo",i:"coragem, autonomia, começos"},
TAU:{c:"dinheiro, terra, alimentos, recursos",i:"segurança, corpo, posses"},
GEM:{c:"informação, mídia, comércio, redes",i:"conversas, aprendizado, vizinhança"},
CAN:{c:"nação, lar, família, território",i:"casa, família, raízes"},
LEO:{c:"liderança, espetáculo, elites",i:"expressão, criatividade, filhos, romance"},
VIR:{c:"saúde pública, trabalho, serviços",i:"rotina, saúde, trabalho diário"},
LIB:{c:"diplomacia, acordos, justiça, estética",i:"relações, parcerias, equilíbrio"},
SCO:{c:"finanças ocultas, crises, poder, segredos",i:"intimidade, crises, recursos partilhados"},
SAG:{c:"religião, leis, ensino, relações exteriores",i:"crenças, viagens, estudos, sentido"},
CAP:{c:"governos, estruturas, empresas, status",i:"carreira, metas, reputação"},
AQU:{c:"tecnologia, coletivos, causas, redes",i:"amigos, grupos, ideais"},
PIS:{c:"espiritualidade, mares, saúde, ilusões coletivas",i:"intuição, retiro, compaixão"}};
// dignidades (domicílio, exaltação, exílio, queda)
const DG={Sol:{d:['LEO'],e:'ARI',x:['AQU'],q:'LIB'},Lua:{d:['CAN'],e:'TAU',x:['CAP'],q:'SCO'},Mercurio:{d:['GEM','VIR'],e:'VIR',x:['SAG','PIS'],q:'PIS'},
Venus:{d:['TAU','LIB'],e:'PIS',x:['SCO','ARI'],q:'VIR'},Marte:{d:['ARI','SCO'],e:'CAP',x:['LIB','TAU'],q:'CAN'},Jupiter:{d:['SAG','PIS'],e:'CAN',x:['GEM','VIR'],q:'CAP'},
Saturno:{d:['CAP','AQU'],e:'LIB',x:['CAN','LEO'],q:'ARI'}};
function dig(k,s){const g=DG[k];if(!g)return null;if(g.d.includes(s))return['no próprio signo','forte, à vontade, age com autoridade'];if(g.e===s)return['exaltado','no auge, dá o melhor de si'];if(g.x.includes(s))return['em exílio','fora de casa, age com desconforto'];if(g.q===s)return['em queda','enfraquecido, precisa de esforço extra'];return null}
// casa de um em relação ao outro (signos inteiros) → tema
const HR={0:"no mesmo signo: as duas forças dividem o mesmo palco",
1:"em signos vizinhos (2ª/12ª um do outro): um mexe com os recursos, o outro com o que está escondido",
2:"na 3ª/11ª um do outro: comunicação, esforço e redes de apoio",
3:"na 4ª/10ª um do outro: vida privada × vida pública, casa × carreira",
4:"na 5ª/9ª um do outro: criatividade, sorte e sentido se apoiam",
5:"na 6ª/8ª um do outro: trabalho, dívidas e crises, uma relação difícil de ajustar",
6:"em signos opostos (7ª um do outro): eu × outro, espelho e negociação"};
const MOD=['cardinal','fixo','mutável'],ELE=['Fogo','Terra','Ar','Água'];
const MP={'0-0':"Os dois em signos cardinais: crise que pede ação imediata e decisão.",'1-1':"Os dois em signos fixos: teimosia, impasse, ninguém quer ceder; quando resolve, dura.",'2-2':"Os dois em signos mutáveis: instabilidade, dispersão, mudança de ideia; pede flexibilidade."};
const EP={'0-0':"fogo com fogo: muito impulso",'1-1':"terra com terra: tudo concreto",'2-2':"ar com ar: muita ideia",'3-3':"água com água: muita emoção",
'0-2':"fogo e ar: um alimenta o outro",'1-3':"terra e água: um dá forma ao outro",'0-1':"fogo e terra: pressa contra calma",'0-3':"fogo e água: impulso contra sentimento",'1-2':"terra e ar: prática contra ideia",'2-3':"ar e água: razão contra emoção"};
// drishti védico (casas contadas a partir do planeta; todos olham a 7ª)
const DR={Marte:[4,7,8],Jupiter:[5,7,9],Saturno:[3,7,10],NodoN:[5,7,9],NodoS:[5,7,9]};
const looks=(k,h)=>(DR[k]||[7]).includes(h);
const VED={NodoN:"Rahu é a fome que nunca se sacia: amplia, obceca, traz o estrangeiro e o novo, e cria Maya (a ilusão de que mais resolveria).",
NodoS:"Ketu é o corte: solta, desapega, espiritualiza e esvazia aquilo que toca.",
Saturno:"Shani é o carma em ação: atrasa para amadurecer.",Jupiter:"Guru é o mestre: protege e amplia o que olha.",Marte:"Mangala é o guerreiro: aquece e acelera o que olha."};
function build(x,d,A,PN,SG,nn){const la=((d[x.a][x.i]%360)+360)%360,lb=((d[x.b][x.i]%360)+360)%360,ca=Math.floor(la/30),cb=Math.floor(lb/30),sa=SKs[ca],sb=SKs[cb];
  const da=dig(x.a,sa),db=dig(x.b,sb),dist=((cb-ca)%12+12)%12,hr=HR[Math.min(dist,12-dist)];
  const ma=ca%3,mb=cb%3,ea=ca%4,eb=cb%4,mk=ma===mb?MP[ma+'-'+ma]:null,ek=EP[Math.min(ea,eb)+'-'+Math.max(ea,eb)];
  const na=PN[x.a][1],nb=PN[x.b][1],pa=PD[x.a]||{},pb=PD[x.b]||{};
  const L=[];
  L.push(`<b>${na} em ${SG[ca]}</b>${da?` (${da[0]}: ${da[1]})`:''} × <b>${nb} em ${SG[cb]}</b>${db?` (${db[0]}: ${db[1]})`:''}.`);
  const EXP={conj:[0],sext:[2,10],sq:[3,9],trine:[4,8],opp:[6]};const oos=!(EXP[x.t]||[]).includes(dist);
  L.push(`Estão ${hr}.`);
  if(oos)L.push('<b>Aspecto fora de signo:</b> pelo grau o encontro é real, mas os signos não combinam com esse tipo de aspecto; ele age de forma torta, menos óbvia.');
  if(mk)L.push(mk);else if(ek)L.push(`Elementos: ${ek}.`);
  let v='';if(A==='lahiri'){const hab=dist+1,hba=((ca-cb)%12+12)%12+1,ab=looks(x.a,hab),ba=looks(x.b,hba);
    if(ab||ba)v=`<p class="ved"><b>Jyotish:</b> ${ab&&ba?`${na} e ${nb} se olham (drishti mútuo)`:ab?`${na} lança drishti sobre ${nb}`:`${nb} lança drishti sobre ${na}`}, então o encontro pesa também pela leitura védica. ${VED[x.a]||''} ${VED[x.b]||''}</p>`;
    else if(VED[x.a]||VED[x.b])v=`<p class="ved"><b>Jyotish:</b> ${VED[x.a]||''} ${VED[x.b]||''}</p>`}
  const PS=window.__PS||{},A1=PS[x.a+'_'+sa]||{},B1=PS[x.b+'_'+sb]||{};
  const J={ten:{c:"O atrito acontece onde essas duas agendas se cruzam: ou uma cede, ou as duas travam até alguém agir.",i:"Uma parte de você quer uma coisa, outra parte quer outra, e a vida cobra escolha."},
   flu:{c:"Aqui as duas agendas se reforçam: o que um busca, o outro facilita.",i:"As duas partes de você trabalham juntas; vale aproveitar."},
   conj:{c:"Aqui as duas agendas viram uma só, com toda a força e todos os riscos.",i:"As duas forças agem como uma só dentro de você."}}[x.t==='conj'?'conj':(x.t==='trine'||x.t==='sext')?'flu':'ten'];
  const col=(A1.c||B1.c)?`<li><b>${na} em ${SG[ca]}:</b> ${A1.c||pa.c}</li><li><b>${nb} em ${SG[cb]}:</b> ${B1.c||pb.c}</li><li>${J.c}</li>`:`<li>${pa.c} (${na}) × ${pb.c} (${nb}).</li>`;
  const ind=(A1.i||B1.i)?`<li><b>${na} em ${SG[ca]}:</b> ${A1.i||pa.i}</li><li><b>${nb} em ${SG[cb]}:</b> ${B1.i||pb.i}</li><li>${J.i}</li>`:`<li>${pa.i} × ${pb.i}.</li>`;
  return {head:`<div class="ctx"><h4>Neste céu</h4><p>${L.map(nn).join(' ')}</p>${v}</div>`,col,ind}}
return {build,dig};
})();
