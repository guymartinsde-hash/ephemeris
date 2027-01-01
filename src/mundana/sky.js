// ═══ CÉU DO DIA · roda + energia + Lua + aspectos + posições (Mundana no celular) ═══
const ENER={
ARI:{t:'O dia pede começo.',p:'Muita energia de partida no céu: coragem, pressa, vontade de resolver na hora. Bom para dar o primeiro passo; ruim para quem precisa de paciência.',q:'O que você está adiando que só precisa de um começo?'},
TAU:{t:'O dia pede chão.',p:'O céu favorece o que é concreto e duradouro: corpo, dinheiro, rotina, prazer simples. Mudança forçada encontra resistência.',q:'O que merece ser cuidado devagar, em vez de trocado?'},
GEM:{t:'O dia pede conversa.',p:'Ideias, mensagens e encontros se multiplicam. Fácil aprender e conectar; fácil também se dispersar em mil assuntos.',q:'De todas as conversas de hoje, qual realmente importa?'},
CAN:{t:'O dia pede abrigo.',p:'O céu volta a atenção para casa, família e sentimento. As pessoas ficam mais sensíveis, e cuidar rende mais do que convencer.',q:'Quem ou o que precisa do seu cuidado agora, inclusive você?'},
LEO:{t:'O dia pede presença.',p:'Energia de brilho e expressão: mostrar o que se faz, liderar, criar. O risco é o orgulho falar mais alto que o coração.',q:'O que em você quer ser visto, sem precisar de aplauso?'},
VIR:{t:'O dia pede ajuste.',p:'O céu favorece organizar, corrigir e melhorar o que já existe. Detalhe vira virtude; perfeccionismo vira trava.',q:'Qual pequeno ajuste mudaria mais do que um grande plano?'},
LIB:{t:'O dia pede acordo.',p:'Relações, parcerias e equilíbrio entram em foco. Bom para negociar e aproximar; difícil para quem precisa decidir sozinho.',q:'Onde você cede demais, e onde não cede nada?'},
SCO:{t:'O dia pede profundidade.',p:'Energia intensa e reveladora: o que estava escondido tende a aparecer. Bom para cortar o que acabou; ruim para fingir que está tudo bem.',q:'O que você já sabe, mas ainda não admitiu?'},
SAG:{t:'O dia pede horizonte.',p:'O céu aponta longe: sentido, viagem, estudo, fé. Hoje o rumo importa mais que o próximo passo, e o otimismo pode atropelar os detalhes.',q:'Para onde você está indo, de verdade?'},
CAP:{t:'O dia pede estrutura.',p:'Energia de responsabilidade e longo prazo: trabalho, metas, compromisso. Rende quem constrói; pesa para quem foge da cobrança.',q:'O que você está construindo que ainda vai estar de pé daqui a dez anos?'},
AQU:{t:'O dia pede o novo.',p:'Ideias diferentes, grupos e causas ganham força. Bom para inovar e se libertar do automático; o risco é a frieza de quem só pensa.',q:'Que regra antiga você segue sem saber por quê?'},
PIS:{t:'O dia pede entrega.',p:'Energia sensível, intuitiva, sem bordas. Bom para arte, compaixão e silêncio; ruim para prazos e decisões frias.',q:'O que você sente e ainda não tem palavras para dizer?'}};
const ELN=['Fogo','Terra','Ar','Água'],ELK=['impulso, coragem, entusiasmo','corpo, trabalho, coisas concretas','ideias, conversas, conexões','emoção, intuição, memória'];
const MDN=['Cardinal','Fixo','Mutável'],MDK=['começar','sustentar','adaptar'];
const PCOL={Sol:'#f2c94c',Lua:'#dcd8f2',Mercurio:'#b9c6d4',Venus:'#f2a9c2',Marte:'#e3604f',Jupiter:'#dca060',Saturno:'#cdb575',Urano:'#6fd2da',Netuno:'#6a86e6',Plutao:'#a978c8',NodoN:'#a8b868',NodoS:'#c09878',Quiron:'#c79a6a',Lilith:'#bb6688'};
const PWT={Sol:3,Lua:3,Mercurio:2,Venus:2,Marte:2,Jupiter:1.5,Saturno:1.5,Urano:1,Netuno:1,Plutao:1,NodoN:0,NodoS:0,Quiron:0};
const SKEYS=['Sol','Lua','Mercurio','Venus','Marte','Jupiter','Saturno','Urano','Netuno','Plutao','NodoN','NodoS','Quiron','Lilith'];
const ORB={conj:8,opp:8,sq:7,trine:7,sext:5},TW={conj:1,opp:.95,sq:.9,trine:.7,sext:.55};
let OPT={tiers:1,map:'sticky',lua:'open'};const ASPN={conj:'conjunção',opp:'oposição',sq:'quadratura',trine:'trígono',sext:'sextil'};
let SOPEN=-1,SPAIR=null,LUAOPEN=false;
const FAMS=[['all','Todos'],['tens','Atritos'],['flu','Fluxos'],['fus','Fusões']];
let SY=Y,SD=0,skyOpen=false,SSEL=null,SFAM='all',SCX=null,SMORE=false;
const nrm=l=>((l%360)+360)%360;
const gm=l=>{const x=nrm(l)%30;let g=Math.floor(x),m=Math.round((x-g)*60);if(m===60){g++;m=0}return g+'°'+String(m).padStart(2,'0')+"'"};
function skyIsRx(a,i,N,k){if(k==='Sol'||k==='Lua'||k==='NodoN'||k==='NodoS'||k==='Lilith')return false;let v=a[Math.min(i+1,N-1)]-a[Math.max(i-1,0)];if(v>180)v-=360;if(v<-180)v+=360;return v<0}
function sep(a,b){const x=Math.abs(nrm(a-b));return x>180?360-x:x}
function skyAspects(d,i,N){const o=[],ks=SKEYS.filter(k=>d[k]&&k!=='NodoS'&&k!=='Lilith');
  for(let x=0;x<ks.length;x++)for(let y=x+1;y<ks.length;y++){const a=ks[x],b=ks[y];const s0=sep(d[a][i],d[b][i]);
    AT.forEach(([t,ang])=>{const orb=Math.abs(s0-ang);if(orb>ORB[t])return;
      const nx=i+1<N?Math.abs(sep(d[a][i+1],d[b][i+1])-ang):orb,ap=nx<orb;
      // procura o dia exato dentro do ano (para frente se aplicando, para trás se separando)
      let ex=null,best=orb,step=ap?1:-1;for(let j=i+step,n=0;j>=0&&j<N&&n<400;j+=step,n++){const v=Math.abs(sep(d[a][j],d[b][j])-ang);if(v<=best){best=v;ex=j}else break}
      if(ex!==null&&best>1)ex=null;if(orb<0.5&&(ex===null||Math.abs(ex-i)<1))ex=i;
      let w0=i,w1=i;while(w0>0&&Math.abs(sep(d[a][w0-1],d[b][w0-1])-ang)<=ORB[t])w0--;while(w1<N-1&&Math.abs(sep(d[a][w1+1],d[b][w1+1])-ang)<=ORB[t])w1++;
      const moon=a==='Lua'||b==='Lua',L=level(a,b),tier=moon||L===3?2:(L===1?0:1),f=1-orb/ORB[t];
      o.push({a,b,t,orb,ap,ex,L,f,tier,w0,w1,N,sc:[3,2,1][tier]*TW[t]*(.35+.65*f)+(ap?.08:0)})})}
  return o.sort((p,q)=>q.sc-p.sc)}
function skyEnergy(d,i){const E=[0,0,0,0],M=[0,0,0],who=[[],[],[],[]];SKEYS.forEach(k=>{if(!d[k]||!PWT[k])return;const c=sgOf(d[k][i]);E[c%4]+=PWT[k];M[c%3]+=PWT[k];who[c%4].push(PN[k][0])});
  const e=E.indexOf(Math.max(...E)),m=M.indexOf(Math.max(...M));let c=0;for(let k=0;k<12;k++)if(k%4===e&&k%3===m)c=k;return {E,M,e,m,c,who}}

const VERB={conj:'se fundem',opp:'se encaram',sq:'se cobram',trine:'fluem juntos',sext:'abrem portas'};
const VERBX={conj:'as duas forças agem como uma só',opp:'puxam para lados opostos e pedem equilíbrio',sq:'se atritam e pedem ajuste',trine:'se ajudam sem esforço',sext:'criam uma oportunidade, se alguém agir'};
let ZWP=null,VB=null;const VB0={x:15,y:73,w:1110};
function loadZW(){if(window.buildZodiacWheelSVG)return Promise.resolve();if(ZWP)return ZWP;ZWP=new Promise((ok,no)=>{const s=document.createElement('script');s.src='mundana-ceu.js?v='+(window.__BV||'1');s.charset='utf-8';s.onload=ok;s.onerror=()=>{ZWP=null;no()};document.head.appendChild(s)});return ZWP}
const KEP={Mercurio:[0.38709927,0.00000037,0.20563593,0.00001906,7.00497902,-0.00594749,252.25032350,149472.67411175,77.45779628,0.16047689,48.33076593,-0.12534081],
Venus:[0.72333566,0.00000390,0.00677672,-0.00004107,3.39467605,-0.00078890,181.97909950,58517.81538729,131.60246718,0.00268329,76.67984255,-0.27769418],
T:[1.00000261,0.00000562,0.01671123,-0.00004392,-0.00001531,-0.01294668,100.46457166,35999.37244981,102.93768193,0.32327364,0,0],
Marte:[1.52371034,0.00001847,0.09339410,0.00007882,1.84969142,-0.00813131,-4.55343205,19140.30268499,-23.94362959,0.44441088,49.55953891,-0.29257343],
Jupiter:[5.20288700,-0.00011607,0.04838624,-0.00013253,1.30439695,-0.00183714,34.39644051,3034.74612775,14.72847983,0.21252668,100.47390909,0.20469106],
Saturno:[9.53667594,-0.00125060,0.05386179,-0.00050991,2.48599187,0.00193609,49.95424423,1222.49362201,92.59887831,-0.41897216,113.66242448,-0.28867794],
Urano:[19.18916464,-0.00196176,0.04725744,-0.00004397,0.77263783,-0.00242939,313.23810451,428.48202785,170.95427630,0.40805281,74.01692503,0.04240589],
Netuno:[30.06992276,0.00026291,0.00859048,0.00005105,1.77004347,0.00035372,-55.12002969,218.45945325,44.96476227,-0.32241464,131.78422574,-0.00508664],
Plutao:[39.48211675,-0.00031596,0.24882730,0.00005170,17.14001206,0.00004818,238.92903833,145.20780515,224.06891629,-0.04062942,110.30393684,-0.01183482]};
function helio(k,T){const q=KEP[k],R=Math.PI/180,a=q[0]+q[1]*T,e=q[2]+q[3]*T,I=(q[4]+q[5]*T)*R,L=q[6]+q[7]*T,w=q[8]+q[9]*T,O=(q[10]+q[11]*T)*R;let M=((L-w)%360+540)%360-180;M*=R;let E=M+e*Math.sin(M);for(let j=0;j<8;j++)E-=(E-e*Math.sin(E)-M)/(1-e*Math.cos(E));
 const xp=a*(Math.cos(E)-e),yp=a*Math.sqrt(1-e*e)*Math.sin(E),ww=w*R-O,cw=Math.cos(ww),sw=Math.sin(ww),cO=Math.cos(O),sO=Math.sin(O),cI=Math.cos(I),sI=Math.sin(I);
 return [(cw*cO-sw*sO*cI)*xp+(-sw*cO-cw*sO*cI)*yp,(cw*sO+sw*cO*cI)*xp+(-sw*sO+cw*cO*cI)*yp,(sw*sI)*xp+(cw*sI)*yp]}
function realDist(ms){const T=(ms/864e5+2440587.5-2451545)/36525,t=helio('T',T),o={Sol:Math.hypot(...t)};['Mercurio','Venus','Marte','Jupiter','Saturno','Urano','Netuno','Plutao'].forEach(k=>{const p=helio(k,T);o[k]=Math.hypot(p[0]-t[0],p[1]-t[1],p[2]-t[2])});return o}


/* órbitas reais vistas da Terra: o caminho geocêntrico de cada planeta (Kepler, elementos JPL) */
function geoVec(k,ms){const T=(ms/864e5+2440587.5-2451545)/36525,t=helio('T',T);if(k==='Sol')return [-t[0],-t[1],-t[2]];const p=helio(k,T);return [p[0]-t[0],p[1]-t[1],p[2]-t[2]]}
const GSPAN={Sol:[1,5],Mercurio:[1.05,2],Venus:[8,4],Marte:[15.8,5],Jupiter:[11.9,6],Saturno:[29.5,12],Urano:[84,30],Netuno:[165,60],Plutao:[248,90]};
const GCACHE={};
function geoPaths(ms){const key=Math.round(ms/864e5);if(GCACHE.k===key)return GCACHE.v;const v={};
  Object.keys(GSPAN).forEach(k=>{const [yrs,st]=GSPAN[k],n=Math.round(yrs*365.25/st),a=ms-yrs*365.25*864e5/2,c=geoVec(k,ms),l0=Math.atan2(c[1],c[0])*180/Math.PI,pts=[];
    for(let j=0;j<=n;j++){const g=geoVec(k,a+j*st*864e5),l=Math.atan2(g[1],g[0])*180/Math.PI;pts.push([((l-l0)%360+540)%360-180,Math.hypot(g[0],g[1],g[2])])}
    v[k]={pts,d:Math.hypot(...c)}});
  GCACHE.k=key;GCACHE.v=v;return v}

let ORBM='real';
function orbOpts(i){const tg={ptag:wheelTags(SCX.d,i)};if(ORBM!=='real')return tg;try{const ms=Date.UTC(SY,0,1)+i*864e5+432e5,G=geoPaths(ms),D={};Object.keys(G).forEach(k=>D[k]=G[k].d);return {...tg,geo:G,dist:D}}catch(e){}const D=realDist(Date.UTC(SY,0,1)+i*864e5+432e5),ids=['Mercurio','Venus','Sol','Marte'].sort((a,b)=>D[a]-D[b]),rank={};ids.forEach((id,j)=>rank[id]=j+1);return {...tg,orbitRank:rank,dist:D}}

const DRANGE={Mercurio:[.53,1.47],Venus:[.26,1.74],Sol:[.983,1.017],Marte:[.37,2.68],Jupiter:[3.95,6.45],Saturno:[8,11.1],Urano:[17.3,21.1],Netuno:[28.8,31.3],Plutao:[28.6,50.3]};
const COMB={Lua:[12,12],Mercurio:[14,12],Venus:[10,8],Marte:[17,17],Jupiter:[11,11],Saturno:[15,15]};
const fUA=x=>x.toFixed(x<10?2:1).replace('.',',');
function phaseOf(k,i){const {d,N}=SCX;if(!d.Sol||!d[k]||k==='Sol'||k==='NodoN'||k==='NodoS'||k==='Lilith')return null;const e=((d[k][i]-d.Sol[i])%360+540)%360-180,ae=Math.abs(e),rx=skyIsRx(d[k],i,N,k),inner=k==='Mercurio'||k==='Venus';
  let D=null;try{D=realDist(Date.UTC(SY,0,1)+i*864e5+432e5)}catch(x){}
  const o={e,ae,rx,inner,dist:D&&D[k]!=null?D[k]:null,sun:D?D.Sol:null,tags:[]};
  if(k==='Lua'){if(ae<12)o.tags.push(['comb','combusta']);return o}
  if(ae<17/60)o.tags.push(['caz','cazimi']);else if(COMB[k]&&ae<COMB[k][rx?1:0])o.tags.push(['comb','combusto']);
  if(!inner&&ae>165&&['Marte','Jupiter','Saturno','Urano','Netuno','Plutao'].includes(k))o.tags.push(['opo','oposição']);
  if(rx)o.tags.push(['rx','℞ retrógrado']);
  if(ae>=17/60&&!(COMB[k]&&ae<COMB[k][rx?1:0])&&ae<=165)o.tags.push(['star',e<0?(inner?'★ estrela da manhã':'oriental'):(inner?'★ estrela da tarde':'ocidental')]);
  return o}
function phaseChips(k,i,short){const o=phaseOf(k,i);if(!o)return '';const t=o.tags.filter(x=>!short||x[0]!=='star');return t.map(([c,n])=>`<em class="phz phz-${c}">${n}</em>`).join('')}
function phaseBlock(k,i){const o=phaseOf(k,i);const P=PN[k][1];let h='';
  if(k==='Sol'){let D=null;try{D=realDist(Date.UTC(SY,0,1)+i*864e5+432e5)}catch(x){}return D?`<div class="phb"><h4>Distância</h4><p>O Sol está a <b>${fUA(D.Sol)} UA</b> da Terra. É o único corpo que quase não muda de distância: entre 0,983 (início de janeiro) e 1,017 UA (início de julho).</p></div>`:''}
  if(!o)return '';const g=o.ae.toFixed(o.ae<1?1:0).replace('.',',');
  const L=[];
  if(o.tags.some(x=>x[0]==='caz'))L.push(`<p><em class="phz phz-caz">cazimi</em> No <b>coração do Sol</b>, a menos de 17'. Em vez de queimar, ${P} é coroado: a função dele ganha força máxima e clareza, como um enviado direto do rei.</p>`);
  else if(o.tags.some(x=>x[0]==='comb'))L.push(`<p><em class="phz phz-comb">${k==='Lua'?'combusta':'combusto'}</em> A ${g}° do Sol (o limite clássico do BPHS pra ${P} é ${COMB[k][o.rx?1:0]}°). A luz solar ofusca: a função de ${P} age por trás da vontade e do ego, forte por dentro mas difícil de ver e de usar de fora.${k==='Lua'?' É a Lua perto de nova: semente, recolhimento.':''}</p>`);
  if(o.tags.some(x=>x[0]==='opo'))L.push(`<p><em class="phz phz-opo">oposição</em> Do lado oposto do céu ao Sol: ${P} está no <b>ponto mais próximo da Terra</b> no ciclo, no auge do brilho, visível a noite inteira. Volume máximo.</p>`);
  if(o.rx)L.push(`<p><em class="phz phz-rx">℞ retrógrado</em> A Terra está ${o.inner?'sendo ultrapassada por ele, que passa entre nós e o Sol':'ultrapassando ele por dentro'}. Retrógrado é quando o planeta fica <b>mais perto e mais brilhante</b>. No Jyotish ganha força máxima de movimento (cheshta bala); no Ocidente, a função se volta pra dentro: revisar, retomar, aprofundar.</p>`);
  const st=o.tags.find(x=>x[0]==='star');
  if(st)L.push(o.inner?(o.e<0?`<p><em class="phz phz-star">★ estrela da manhã</em> Nasce antes do Sol (oriental). Na tradição helenística, ${P} assim age de forma ativa, projetiva, toma a iniciativa.</p>`:`<p><em class="phz phz-star">★ estrela da tarde</em> Brilha depois do pôr do Sol (ocidental). ${P} age de forma receptiva, reflexiva: absorve antes de responder.</p>`)
    :(o.e<0?`<p><em class="phz phz-star">oriental</em> Nasce antes do Sol. Pros planetas de fora, a tradição considera essa a posição mais forte: ${P} age cedo, direto, com vigor.</p>`:`<p><em class="phz phz-star">ocidental</em> Nasce depois do Sol. ${P} age mais tarde e mais devagar: maturação, efeito que aparece com o tempo.</p>`));
  if(o.dist!=null){const r=DRANGE[k],pc=Math.max(0,Math.min(1,(o.dist-r[0])/(r[1]-r[0])));
    let side='';if(o.inner&&o.sun)side=o.dist<o.sun?` Está <b>entre a Terra e o Sol</b>, do nosso lado da órbita.`:` Está <b>do outro lado do Sol</b>, mais longe que ele.`;
    L.push(`<p><b>${fUA(o.dist)} UA</b> da Terra.${side}</p><div class="dbar"><span>perto ${fUA(r[0])}</span><i><b style="left:${(pc*100).toFixed(0)}%"></b></i><span>${fUA(r[1])} longe</span></div>`)}
  return L.length?`<div class="phb"><h4>Em relação ao Sol</h4>${L.join('')}</div>`:''}
function wheelTags(d,i){const o={};SKEYS.forEach(k=>{const p=phaseOf(k,i);if(!p)return;const t=p.tags.find(x=>x[0]==='caz'||x[0]==='comb'||x[0]==='opo');if(t)o[k]=t[0]});return o}


/* ── visor de órbitas + animação ── */
const OBODIES=[['Lua','☽','lua-esfera'],['Sol','☉','sol-esfera'],['Mercurio','☿','mercurio-esfera'],['Venus','♀','venus-esfera'],['Marte','♂','marte-esfera'],['Jupiter','♃','jupiter-esfera'],['Saturno','♄','saturno-esfera'],['Urano','♅','urano-esfera'],['Netuno','♆','netuno-esfera'],['Plutao','♇','plutao-esfera'],['NodoN','☊','rahu-medalha'],['NodoS','☋','ketu-medalha']];
const ONOTE={Lua:'A Lua dá uma volta em 27,3 dias, numa órbita levemente esticada: mais perto no perigeu, mais longe no apogeu. Junto com os nodos, mostra quando acontecem os eclipses.',
 Sol:'Visto daqui, o Sol dá uma volta por ano, quase um círculo: mais perto no começo de janeiro, mais longe em julho.',
 Mercurio:'Em um ano, Mercúrio faz 3 laços: cada laço é um retrógrado, quando ele passa entre a Terra e o Sol. Nunca se afasta mais de 28° do Sol.',
 Venus:'Em 8 anos, Vênus faz 5 laços e desenha a rosa de 5 pétalas: são as 5 conjunções inferiores (retrógrados), sempre quase nos mesmos 5 pontos do zodíaco.',
 Marte:'A cada ~26 meses Marte faz um laço: é a oposição, quando chega mais perto e fica retrógrado. Em ~16 anos os laços dão a volta e se repetem.',
 Jupiter:'Uma volta em 12 anos, um signo por ano. Os 11 laços pequenos são os retrógrados anuais, sempre na oposição ao Sol.',
 Saturno:'Uma volta em 29,5 anos: o retorno de Saturno. Os laços miúdos são os retrógrados de cada ano.',
 Urano:'Uma volta em 84 anos, uma vida. As ondinhas são os retrógrados anuais (uns 5 meses por ano).',
 Netuno:'Uma volta em 165 anos: ninguém vê Netuno voltar ao mesmo lugar. Retrógrado quase metade do ano.',
 Plutao:'Uma volta em 248 anos, numa órbita bem esticada: entre 28 e 50 UA. Por isso passa mais tempo em alguns signos que em outros.',
 NodoN:'Rahu e Ketu são os pontos onde a órbita da Lua cruza o caminho do Sol. Andam sempre pra trás, uma volta em 18,6 anos. Quando Lua nova ou cheia cai perto deles: eclipse.',
 NodoS:'Ketu é o ponto oposto a Rahu, sempre a 180°. O eixo dos dois gira pra trás em 18,6 anos.'};
const OSPEEDS=[[.25,'6 h/s'],[1,'1 dia/s'],[7,'1 semana/s'],[30,'1 mês/s'],[120,'4 meses/s'],[365,'1 ano/s'],[1825,'5 anos/s']];
const ODEF={Lua:1,NodoN:120,NodoS:120,Sol:30,Mercurio:7,Venus:30,Marte:30,Jupiter:120,Saturno:365,Urano:1825,Netuno:1825,Plutao:1825};
const OLOOP={Lua:27.32,NodoN:6798,NodoS:6798};
let OOPEN=(()=>{try{return localStorage.getItem('mm.oopen')==='1'}catch(e){return false}})();
let OLIN=(()=>{try{return localStorage.getItem('mm.olin')||'forte'}catch(e){return 'forte'}})();
const OSEL=new Set();let ORBSEL=null,OPLAY=null,OSPD=30,OT=0;
const PLI_=()=>window.__PLI||'vedic/img/planetas/';
function orbvHTML(){const n=OSEL.size,hd=`<button type="button" class="ov-tg${OOPEN?' open':''}" data-otg="1"><span class="ic">◎</span><span>simular órbitas</span>${n?`<em>${n}</em>`:''}${OPLAY?'<i class="ov-live">● rodando</i>':''}<b class="car">${OOPEN?'▴':'▾'}</b></button>`;if(!OOPEN)return hd;return hd+'<div class="ov-pan">'+orbvBody()+'</div>'}
const ONM={Lua:'Lua',Sol:'Sol',Mercurio:'Mercúrio',Venus:'Vênus',Marte:'Marte',Jupiter:'Júpiter',Saturno:'Saturno',Urano:'Urano',Netuno:'Netuno',Plutao:'Plutão',NodoN:'Rahu',NodoS:'Ketu'};
function orbvBody(){const b=OBODIES.map(([k,g,f])=>`<button type="button" data-ov="${k}" class="${OSEL.has(k)?'on':''}"><img src="${PLI_()}${f}.webp" alt=""><span>${g} ${ONM[k]}</span></button>`).join('');
  const all=OSEL.size===OBODIES.length;let h=`<div class="ov-hr"><span class="ov-h">toque pra ligar e desligar</span><button type="button" class="ov-all" data-oall="${all?0:1}">${all?'desmarcar todos':'marcar todos'}</button></div><div class="ov-b">${b}</div>`;
  if(OSEL.size){const ks=[...OSEL];h+=`${ks.length>3?'':`<div class="ov-n">${ks.length===1?ONOTE[ks[0]]||'':ks.map(k=>`<b>${PN[k]?PN[k][0]:''}</b> ${(ONOTE[k]||'').split(':')[0].split('.')[0]}.`).join(' ')}</div>`}<div class="ov-c"><button type="button" class="ov-play" data-op="1">${OPLAY?'<svg viewBox="0 0 20 20" width="18" height="18"><rect x="4" y="3" width="4" height="14" rx="1" fill="currentColor"/><rect x="12" y="3" width="4" height="14" rx="1" fill="currentColor"/></svg>':'<svg viewBox="0 0 20 20" width="18" height="18"><path d="M5 3l12 7-12 7z" fill="currentColor"/></svg>'}</button><div class="ov-s">${OSPEEDS.map(([v,l])=>`<button type="button" data-osp="${v}" class="${OSPD===v?'on':''}">${l}</button>`).join('')}</div></div><div class="ov-l"><span>linhas</span><button type="button" data-olin="forte" class="${OLIN==='forte'?'on':''}">bem visíveis</button><button type="button" data-olin="sutil" class="${OLIN==='sutil'?'on':''}">sutis</button></div><div class="ov-t" id="ovT">${OT?ovDate():'aperte ▶ pra ver o movimento'}</div>`}
  return h}
const OAR={rx:{},last:{},ecl:''};
function ovDate(){const ms=orbMs0()+OT*864e5,dt=new Date(ms),dd=Math.round(OT),sg=dd>=0?'+':'−',ad=Math.abs(dd),yy=Math.floor(ad/365.25),mm=Math.floor((ad-yy*365.25)/30.44),dz=Math.round(ad-yy*365.25-mm*30.44);
  const rx=Object.keys(OAR.rx).filter(k=>OAR.rx[k]&&OSEL.has(k)&&k!=='NodoN'&&k!=='NodoS');
  return `${dt.toLocaleDateString('pt-BR',{day:'2-digit',month:'short',year:'numeric'})} <small>${sg}${yy?yy+'a ':''}${mm?mm+'m ':''}${!yy?dz+'d':''}</small>${rx.length?` <b class="ovrx">℞ ${rx.map(k=>PN[k][1]).join(', ')}</b>`:''}${OAR.ecl?` <b class="ovecl">${OAR.ecl}</b>`:''}`}
function orbMs0(){return Date.UTC(SY,0,1)+SCX.i*864e5+432e5}
function renderOrbv(){const el=$('orbv');if(el)el.innerHTML=orbvHTML()}
function orbSel(k){if(OSEL.has(k))OSEL.delete(k);else OSEL.add(k);ORBSEL=OSEL.size?[...OSEL][OSEL.size-1]:null;const was=!!OPLAY;orbStop();if(!was){OT=0;OSPD=OSEL.size?Math.min(...[...OSEL].map(x=>ODEF[x]||30)):30}renderOrbv();selOverlay();if(was&&OSEL.size)orbPlay()}
function orbStop(){if(OPLAY){cancelAnimationFrame(OPLAY);OPLAY=null}const s=$('zw')&&$('zw').querySelector('svg');const m=s&&s.querySelector('#ovm');if(m)m.remove();if(s)s.querySelectorAll('[data-pl]').forEach(e=>e.style.display='');OAR.last={};OAR.rx={};OAR.ecl=''}
/* posições aproximadas: Lua (termos principais) e nodo médio */
function moonAt(ms){const D=ms/864e5+2440587.5-2451545,R=Math.PI/180,L=218.316+13.176396*D,M=(134.963+13.064993*D)*R,F=(93.272+13.229350*D)*R,Ms=(357.529+0.98560028*D)*R,Dm=(297.85+12.190749*D)*R;
  return {lon:L+6.289*Math.sin(M)+1.274*Math.sin(2*Dm-M)+0.658*Math.sin(2*Dm)-0.186*Math.sin(Ms),dist:385001-20905*Math.cos(M)}}
const nodeAt=ms=>{const D=ms/864e5+2440587.5-2451545;return 125.04452-0.0529538083*D};
function bodyLon(k,ms){if(k==='Lua')return moonAt(ms).lon;if(k==='NodoN')return nodeAt(ms);if(k==='NodoS')return nodeAt(ms)+180;const g=geoVec(k,ms);return Math.atan2(g[1],g[0])*180/Math.PI}
function bodyR(k,ms,Z){if(k==='Lua')return Z.moonR*(moonAt(ms).dist/385001);if(k==='NodoN'||k==='NodoS')return Z.nodeR;const g=geoVec(k,ms);return Z.gR(Math.hypot(g[0],g[1],g[2]))}
function orbPlay(){if(OPLAY){cancelAnimationFrame(OPLAY);OPLAY=null;if(Math.abs(OT)>=.5){const dt=new Date(orbMs0()+OT*864e5),y=dt.getUTCFullYear();SY=y;SD=Math.round((Date.UTC(y,dt.getUTCMonth(),dt.getUTCDate())-Date.UTC(y,0,1))/864e5);OT=0;SMORE=false;const sc=$('skb').scrollTop;drawSky().then(()=>{$('skb').scrollTop=sc});return}renderOrbv();return}const Z=window.__ZWG;if(!OSEL.size||!Z||!Z.gR)return;const s=$('zw').querySelector('svg');if(!s)return;
  let m=s.querySelector('#ovm');if(m)m.remove();const ks=[...OSEL];
  s.insertAdjacentHTML('beforeend',`<g id="ovm" style="pointer-events:none">${ks.includes('NodoN')||ks.includes('NodoS')?'<line id="ovax" stroke="#b9c8ff" stroke-opacity=".8" stroke-width="2.2" stroke-dasharray="8,6"/>':''}${ks.map(k=>{const f=(OBODIES.find(x=>x[0]===k)||[])[2],nd=k==='NodoN'||k==='NodoS',sz=k==="Lua"?30:nd?44:52;return `<g data-m="${k}"><line class="ovl" stroke="#fff" stroke-opacity=".35" stroke-width="1.2" stroke-dasharray="4,4"/><line class="ovr" stroke="#fff" stroke-opacity=".35" stroke-width="1.2" stroke-dasharray="4,4"/><circle class="ovd" r="3" fill="#fff" fill-opacity=".6"/><circle r="${sz*.6}" fill="none" stroke="#fff" stroke-width="2.2" stroke-opacity=".9"><animate attributeName="r" values="${sz*.56};${sz*.66};${sz*.56}" dur="1.6s" repeatCount="indefinite"/></circle><image href="${PLI_()}${f}.webp" x="${-sz/2}" y="${-sz/2}" width="${sz}" height="${sz}"/></g>`}).join('')}</g>`);
  m=s.querySelector('#ovm');s.querySelectorAll('[data-pl]').forEach(e=>{e.style.display=OSEL.has(e.dataset.pl)?'none':''});const ms0=orbMs0(),base={},l0={};ks.forEach(k=>{base[k]=Z.base[k];l0[k]=bodyLon(k,ms0)});
  const span=Math.max(...ks.map(k=>OLOOP[k]||((GSPAN[k]||[1])[0]*365.25)));let tp=null;
  const step=ts=>{if(tp==null)tp=ts;const dt=Math.min(.1,(ts-tp)/1000);tp=ts;OT+=OSPD*dt;if(OT>span/2)OT=-span/2;const ms=ms0+OT*864e5;
    ks.forEach(k=>{const l=bodyLon(k,ms),dl=((l-l0[k])%360+540)%360-180,[x,y]=Z.xy(base[k]+dl,bodyR(k,ms,Z)),g=m.querySelector(`[data-m="${k}"]`);if(!g)return;g.setAttribute('transform',`translate(${x.toFixed(1)},${y.toFixed(1)})`);const ln=g.querySelector('.ovl');ln.setAttribute('x1',(Z.cx-x).toFixed(1));ln.setAttribute('y1',(Z.cy-y).toFixed(1));ln.setAttribute('x2',0);ln.setAttribute('y2',0);const [rx,ry]=Z.xy(base[k]+dl,Z.nodeR+44),lr=g.querySelector('.ovr'),dt_=g.querySelector('.ovd');if(k==='NodoN'||k==='NodoS'){lr.setAttribute('x2',(rx-x).toFixed(1));lr.setAttribute('y2',(ry-y).toFixed(1))}else{lr.setAttribute('x2',(rx-x).toFixed(1));lr.setAttribute('y2',(ry-y).toFixed(1))}lr.setAttribute('x1',0);lr.setAttribute('y1',0);dt_.setAttribute('cx',(rx-x).toFixed(1));dt_.setAttribute('cy',(ry-y).toFixed(1));
      if(OAR.last[k]!=null){const d=((l-OAR.last[k])%360+540)%360-180;if(Math.abs(d)>1e-7)OAR.rx[k]=d<0}OAR.last[k]=l});
    const ax=m.querySelector('#ovax');if(ax){const kn=ks.includes('NodoN')?'NodoN':'NodoS',ln=nodeAt(ms),b0=base[kn]+(kn==='NodoS'?0:0),dn=((ln-nodeAt(ms0))%360+540)%360-180,bn=Z.base.NodoN!=null?Z.base.NodoN:base[kn]-(kn==='NodoS'?180:0),[x1,y1]=Z.xy(bn+dn,Z.nodeR),[x2,y2]=Z.xy(bn+dn+180,Z.nodeR);ax.setAttribute('x1',x1.toFixed(1));ax.setAttribute('y1',y1.toFixed(1));ax.setAttribute('x2',x2.toFixed(1));ax.setAttribute('y2',y2.toFixed(1))}
    OAR.ecl='';if(ks.includes('Lua')&&(ks.includes('NodoN')||ks.includes('NodoS'))){const mo=moonAt(ms).lon,sg=geoVec('Sol',ms),su=Math.atan2(sg[1],sg[0])*180/Math.PI,nn=nodeAt(ms),el=((mo-su)%360+540)%360-180;const ds=Math.min(Math.abs(((su-nn)%360+540)%360-180),Math.abs(((su-nn-180)%360+540)%360-180));if(Math.abs(el)<7&&ds<18)OAR.ecl='🌑 eclipse solar';else if(Math.abs(el)>173&&ds<17)OAR.ecl='🌕 eclipse lunar'}
    const t=$('ovT');if(t)t.innerHTML=ovDate();OPLAY=requestAnimationFrame(step)};
  OPLAY=requestAnimationFrame(step);renderOrbv()}
document.addEventListener('click',e=>{const b=e.target.closest('#orbv button');if(!b)return;if(b.dataset.otg){OOPEN=!OOPEN;try{localStorage.setItem('mm.oopen',OOPEN?'1':'0')}catch(x){}return renderOrbv()}if(b.dataset.ov)return orbSel(b.dataset.ov);if(b.dataset.op)return orbPlay();if(b.dataset.oall){const was=!!OPLAY;orbStop();if(b.dataset.oall==='1'){OBODIES.forEach(x=>OSEL.add(x[0]));if(!was){OT=0;OSPD=Math.min(...[...OSEL].map(x=>ODEF[x]||30))}}else{OSEL.clear();OT=0}ORBSEL=OSEL.size?[...OSEL][OSEL.size-1]:null;renderOrbv();selOverlay();if(was&&OSEL.size)orbPlay();return}if(b.dataset.olin){OLIN=b.dataset.olin;try{localStorage.setItem('mm.olin',OLIN)}catch(x){}document.querySelectorAll('#orbv [data-olin]').forEach(x=>x.classList.toggle('on',x===b));selOverlay();return}if(b.dataset.oclr){OSEL.clear();ORBSEL=null;orbStop();OT=0;renderOrbv();selOverlay();return}if(b.dataset.osp){OSPD=+b.dataset.osp;document.querySelectorAll('#orbv [data-osp]').forEach(x=>x.classList.toggle('on',x===b))}});


/* chips da lista: dignidade, estrela própria, fase solar, estacionário, gandanta, vargottama */
const DGN_S={EX:'exaltado',DOM:'domicílio',AM:'amigo',INI:'inimigo',DEB:'debilitado'},DGN_T={EX:'exaltado',DOM:'domicílio',AM:'triplicidade',INI:'exílio',DEB:'queda'};
const NKLORD=['NodoS','Venus','Sol','Lua','Marte','NodoN','Jupiter','Saturno','Mercurio'];
const STV={Mercurio:.12,Venus:.08,Marte:.05,Jupiter:.015,Saturno:.008,Urano:.004,Netuno:.0025,Plutao:.002,Quiron:.004};

function PLX(){const sid=A!=='tropical';return `<details class="plx"><summary>ⓘ o que significam as etiquetas</summary><div>
<p><em class="phz dgz dgz-EX">▲▲▲ exaltado</em><em class="phz dgz dgz-DOM">▲▲ domicílio</em><em class="phz dgz dgz-AM">▲ ${sid?'amigo':'triplicidade'}</em><em class="phz dgz dgz-INI">▼ ${sid?'inimigo':'exílio'}</em><em class="phz dgz dgz-DEB">▼▼ ${sid?'debilitado':'queda'}</em> <b>Dignidade</b>: quanto o signo ajuda ou atrapalha o planeta. Quanto mais dourado, mais à vontade; quanto mais apagado, mais travado.</p>
${sid?`<p><em class="phz phz-own">★ estrela própria</em> O planeta está num nakshatra que ele mesmo rege: age puro, sem filtro de outro dono.</p>`:''}
<p><em class="phz phz-caz">cazimi</em> No coração do Sol (menos de 17'): coroado, força máxima. <em class="phz phz-comb">combusto</em> Perto demais do Sol: ofuscado, age por trás do ego. <em class="phz phz-opo">oposição</em> Do lado oposto ao Sol: mais perto da Terra e no auge do brilho.</p>
<p><em class="phz phz-st">◉ estacionário</em> Quase parado no céu, virando de direção (entrando ou saindo do retrógrado). Um dos momentos mais intensos do planeta: a energia se concentra num grau só.</p>
${sid?`<p><em class="phz phz-gd">⟳ gandanta</em> Nó entre um signo de água e um de fogo (fim de Câncer, Escorpião ou Peixes; início de Leão, Sagitário ou Áries). Zona de passagem: crise que transforma, o fim de um ciclo emocional e o começo de um impulso novo.</p>
<p><em class="phz phz-vg">◈ vargottama</em> Mesmo signo no mapa principal e no navamsha (D9): o planeta fala a mesma língua por fora e por dentro. Força e coerência.</p>`:''}</div></details>`}

function listChips(k,i){const {d,N}=SCX,l=d[k][i],c=sgOf(l),out=[],sid=A!=='tropical';
  try{const g=dig(k,c);if(g&&g!=='NEU')out.push(`<em class="phz dgz dgz-${g}">${DGA[g]} ${(sid?DGN_S:DGN_T)[g]}</em>`)}catch(e){}
  if(sid){const nk=nkOf(l);if(NKLORD[nk%9]===k)out.push(`<em class="phz phz-own">★ estrela própria</em>`)}
  const ph=phaseOf(k,i);if(ph)ph.tags.filter(x=>x[0]==='caz'||x[0]==='comb'||x[0]==='opo').forEach(([cc,n])=>out.push(`<em class="phz phz-${cc}">${n}</em>`));
  if(STV[k]&&i>0&&i<N-1){const v=Math.abs(((d[k][i+1]-d[k][i-1])%360+540)%360-180)/2;if(v<STV[k])out.push(`<em class="phz phz-st">◉ estacionário</em>`)}
  if(sid){const p=((l%360)+360)%360,w=p%120;if(w>=116.6667||w<3.3333)out.push(`<em class="phz phz-gd">⟳ gandanta</em>`);const nav=Math.floor(p/(10/3))%12;if(nav===c)out.push(`<em class="phz phz-vg">◈ vargottama</em>`)}
  return out.length?`<span class="phs">${out.join('')}</span>`:''}

function zwPlanets(d,i,N){const o={};SKEYS.forEach(k=>{if(d[k])o[k]={deg:nrm(d[k][i]),rx:skyIsRx(d[k],i,N,k)}});return o}
function setVB(){const z=$('zw'),s=z.querySelector('svg');if(s&&VB)s.setAttribute('viewBox',`${VB.x.toFixed(1)} ${VB.y.toFixed(1)} ${VB.w.toFixed(1)} ${VB.w.toFixed(1)}`);if(VB&&VB0)z.style.touchAction=VB.w<VB0.w*.98?'none':'pan-y'}
function clampVB(){VB.w=Math.max(260,Math.min(VB0.w,VB.w));const mx=VB0.x+VB0.w-VB.w,my=VB0.y+VB0.w-VB.w;VB.x=Math.max(VB0.x,Math.min(mx,VB.x));VB.y=Math.max(VB0.y,Math.min(my,VB.y))}
function zoomAt(f,cx,cy){const nw=Math.max(260,Math.min(VB0.w,VB.w/f)),k=nw/VB.w;VB.x=cx-(cx-VB.x)*k;VB.y=cy-(cy-VB.y)*k;VB.w=nw;clampVB();setVB()}
function selOverlay(){[$('zw'),$('mini')].forEach(r=>{const s=r&&r.querySelector('svg');if(s)ovl(s)})}
function ovl(s){ovl0(s);const SKS=SSEL?[SSEL]:[...OSEL],SK=SKS.length?(SSEL||'multi'):'';s.setAttribute('data-sel',SPAIR?'':SK);if(SPAIR||!SK)return;let g=s.querySelector('#selg');const pth=SKS.flatMap(k=>[...s.querySelectorAll('.orbp-'+k)]);if(!pth.length)return;let ref=null;if(!g){s.insertAdjacentHTML('beforeend','<g id="selg" style="pointer-events:none"></g>');g=s.querySelector('#selg')}else ref=g.firstElementChild?g.firstElementChild.nextSibling:null;pth.forEach(p=>{const c=p.cloneNode();c.setAttribute('class','orbp-hi');c.setAttribute('fill','none');c.setAttribute('stroke-width',OLIN==='sutil'?'0.9':'2.2');c.setAttribute('stroke-opacity',OLIN==='sutil'?'.32':'.95');c.setAttribute('stroke-linejoin','round');g.insertBefore(c,ref)});const om=s.querySelector('#ovm');if(om)s.appendChild(om)}
function ovl0(s){let g=s.querySelector('#selg');if(g)g.remove();if(!window.__ZWG)return;const Z=__ZWG,P=Z.posNatal;
  if(SPAIR){const x=SPAIR,A=P[x.a],B=P[x.b];if(!A||!B)return;const t=AT.find(z=>z[0]===x.t);s.insertAdjacentHTML('beforeend',`<g id="selg"><circle cx="${Z.cx}" cy="${Z.cy}" r="${Z.R.disk}" fill="#03040c" opacity=".5"/><line x1="${A.x}" y1="${A.y}" x2="${B.x}" y2="${B.y}" stroke="${t[3]}" stroke-width="9" stroke-linecap="round"/><circle cx="${A.x}" cy="${A.y}" r="32" fill="none" stroke="#fff" stroke-width="5"/><circle cx="${B.x}" cy="${B.y}" r="32" fill="none" stroke="#fff" stroke-width="5"/></g>`);return}
  if(!SSEL)return;const me=P[SSEL];if(!me)return;
  let h=`<g id="selg"><circle cx="${Z.cx}" cy="${Z.cy}" r="${Z.R.disk}" fill="#03040c" opacity=".45"/>`;
  SCX.AS.filter(x=>x.a===SSEL||x.b===SSEL).forEach(x=>{const o=P[x.a===SSEL?x.b:x.a];if(!o)return;const t=AT.find(z=>z[0]===x.t);
    h+=`<line x1="${me.x}" y1="${me.y}" x2="${o.x}" y2="${o.y}" stroke="${t[3]}" stroke-width="${3+5*x.f}" stroke-linecap="round" opacity=".9"/><circle cx="${o.x}" cy="${o.y}" r="26" fill="none" stroke="${t[3]}" stroke-width="4"/>`});
  h+=`<circle cx="${me.x}" cy="${me.y}" r="32" fill="none" stroke="#fff" stroke-width="4"/></g>`;
  s.insertAdjacentHTML('beforeend',h)}
function wireZW(){const el=$('zw');const pts=new Map();let st0=null,moved=0;
  const svgPt=(cx,cy)=>{const r=el.getBoundingClientRect();return [VB.x+(cx-r.left)/r.width*VB.w,VB.y+(cy-r.top)/r.height*VB.w]};
  el.addEventListener('pointerdown',e=>{el.setPointerCapture(e.pointerId);pts.set(e.pointerId,[e.clientX,e.clientY]);moved=0;st0={vb:{...VB},pts:new Map(pts)}});
  el.addEventListener('pointermove',e=>{if(!pts.has(e.pointerId))return;pts.set(e.pointerId,[e.clientX,e.clientY]);const r=el.getBoundingClientRect(),u=VB.w/r.width;
    if(pts.size===1&&st0.pts.size===1){const [x0,y0]=[...st0.pts.values()][0],[x1,y1]=[...pts.values()][0];moved=Math.max(moved,Math.hypot(x1-x0,y1-y0));if(VB.w<VB0.w){VB.x=st0.vb.x-(x1-x0)*st0.vb.w/r.width;VB.y=st0.vb.y-(y1-y0)*st0.vb.w/r.width;clampVB();setVB()}}
    else if(pts.size>=2&&st0.pts.size>=2){const a=[...st0.pts.values()],b=[...pts.values()],d0=Math.hypot(a[0][0]-a[1][0],a[0][1]-a[1][1]),d1=Math.hypot(b[0][0]-b[1][0],b[0][1]-b[1][1]);moved=99;
      const mx=(a[0][0]+a[1][0])/2,my=(a[0][1]+a[1][1])/2,sx=st0.vb.x+(mx-r.left)/r.width*st0.vb.w,sy=st0.vb.y+(my-r.top)/r.height*st0.vb.w;VB={...st0.vb};zoomAt(d1/d0,sx,sy)}});
  const up=e=>{if(!pts.has(e.pointerId))return;const single=pts.size===1&&st0&&st0.pts.size===1;pts.delete(e.pointerId);
    if(single&&moved<8){const [sx,sy]=svgPt(e.clientX,e.clientY),P=(window.__ZWG||{}).posNatal||{};let best=null,bd=80*Math.max(.45,VB.w/VB0.w);for(const k in P){if(!SKEYS.includes(k))continue;const dd=Math.hypot(P[k].x-sx,P[k].y-sy);if(dd<bd){bd=dd;best=k}}selectPl(best||null)}
    st0={vb:{...VB},pts:new Map(pts)}};
  el.addEventListener('pointerup',up);el.addEventListener('pointercancel',up);
  el.addEventListener('wheel',e=>{e.preventDefault();const [sx,sy]=svgPt(e.clientX,e.clientY);zoomAt(e.deltaY<0?1.15:1/1.15,sx,sy)},{passive:false});
  el.addEventListener('dblclick',e=>{const [sx,sy]=svgPt(e.clientX,e.clientY);if(VB.w<VB0.w*.7){VB={...VB0};setVB()}else zoomAt(2.2,sx,sy)})}
function selectPl(k,noCard){SSEL=k;SPAIR=null;selOverlay();$('rail').querySelectorAll('button').forEach(b=>b.classList.toggle('on',b.dataset.k===k));$('selp').classList.remove('on');if(k&&!noCard)ficha(k)}
function ficha(k){const {d,N,AS,i}=SCX,l=d[k][i],c=sgOf(l),rx=skyIsRx(d[k],i,N,k),rel=AS.map((x,j)=>[x,j]).filter(([x])=>x.a===k||x.b===k);
  const ex=`<div class="rel"><h4>Conversa hoje com</h4>${rel.length?rel.map(([x,j])=>{const o=x.a===k?x.b:x.a,t=AT.find(z=>z[0]===x.t);return `<button class="sr" data-j="${j}"><span class="sd" style="background:${t[3]}"></span><b>${PN[o][0]} ${PN[o][1]}</b><span>${VERB[x.t]} <small class="atag" style="color:${t[3]};border-color:${t[3]}">${t[2]} ${ASPN[x.t]}</small></span><em>${x.orb<1?'forte':x.ap?'chegando':'saindo'} ›</em></button>`}).join(''):'<p>Hoje não faz contato forte com ninguém: age mais sozinho.</p>'}</div>`;
  signCard(k,i,i,c,{d,N,Y:SY,ficha:1,sub:`${gm(l)} · ${NK[nkOf(l)]}${rx?' · retrógrado':''}`,phase:phaseBlock(k,i),extra:ex})}
function selPanel(k){const {d,N,AS,i}=SCX,l=d[k][i],c=sgOf(l),PS=(window.__PS||{})[k+'_'+SK[c]],rx=skyIsRx(d[k],i,N,k),rel=AS.map((x,j)=>[x,j]).filter(([x])=>x.a===k||x.b===k);
  return `<div class="sp-hd" style="--c:${ELC[c%4]}"><span class="sp-ic">${SGH(c).replace('h3i','sp-img')}</span><div><b>${PN[k][1]} em ${SG[c]}</b><small>${gm(l)} · ${NK[nkOf(l)]}${rx?' · andando para trás (retrógrado)':''}</small>${(()=>{const c=phaseChips(k,i,false).replace(/<em class="phz phz-rx">[^<]*<\/em>/,'');return c?`<span class="phs">${c}</span>`:''})()}${PS?`<i>${esc(PS.t)}</i>`:''}</div></div>
  ${rel.length?`<div class="sp-rel"><small>Conversa hoje com</small>${rel.map(([x,j])=>{const o=x.a===k?x.b:x.a,t=AT.find(z=>z[0]===x.t);return `<button class="sr" data-j="${j}"><span class="sd" style="background:${t[3]}"></span><b style="color:${PCOL[o]}">${PN[o][0]} ${PN[o][1]}</b><span>${VERB[x.t]} <small class="atag" style="color:${t[3]};border-color:${t[3]}">${t[2]} ${ASPN[x.t]}</small></span><em>${x.orb<1?'forte':x.ap?'chegando':'saindo'} ›</em></button>`}).join('')}</div>`:'<p class="hint">Hoje não faz contato forte com ninguém: age mais sozinho.</p>'}
  <button class="lk lk2" data-k="${k}">ler ${PN[k][1]} em ${SG[c]} ›</button>`}
function moonIc(ph){return ['🌑','🌒','🌓','🌔','🌕','🌖','🌗','🌘'][Math.floor(nrm(ph+22.5)/45)%8]}
function moonName(ph){return ['nova','crescente (início)','quarto crescente','crescente gibosa','cheia','minguante gibosa','quarto minguante','minguante (fim)'][Math.floor(nrm(ph+22.5)/45)%8]}
const MOONTX=['Começo de ciclo: semear intenção, recolher antes do impulso.','A semente brota: dar forma ao que foi decidido.','Hora de agir e enfrentar o primeiro obstáculo.','Quase lá: ajustar, insistir, refinar.','Culminação: algo amadurece, vem à tona ou se revela.','Colher e partilhar o que veio.','Soltar, revisar, limpar o que não serve.','Descanso antes do próximo ciclo: silêncio e balanço.'];
// ═══ RITMO: soma das distâncias entre 5 corpos (lentos = Barbault; rápidos = pulso do dia) ═══
const RTP={ano:['Lentos · 12 meses',300,65,200,'s','month','12 meses'],sem:['Lentos · 6 meses',150,33,190,'s','week','6 meses'],mes:['Rápidos · 30 dias',24,6,180,'f','day3','30 dias'],wk:['Rápidos · 7 dias',5,2,170,'f','day','7 dias']};
const RSET={s:['Jupiter','Saturno','Urano','Netuno','Plutao'],f:['Lua','Mercurio','Venus','Sol','Marte']};
let RTK='wk',RTENV={};
async function rtData(){const p=(await load(SY-1,A)).d,n=(await load(SY+1,A)).d;return {p,c:SCX.d,n,N:SCX.N}}
function rtLon(D,k,day){const N=D.N,di=Math.floor(day),f=day-di,get=j=>{if(j<0){const a=D.p&&D.p[k];return a?a[a.length+j]:null}if(j>=N){const a=D.n&&D.n[k];return a?a[j-N]:null}return D.c[k]?D.c[k][j]:null};const a=get(di),b=get(di+1);if(a==null)return null;if(b==null||!f)return a;const dd=((b-a+540)%360)-180;return (a+dd*f+360)%360}
function rtIdx(D,set,day){const L=[];for(const k of set){const v=rtLon(D,k,day);if(v==null)return null;L.push(v)}let s=0;for(let i=0;i<5;i++)for(let j=i+1;j<5;j++){let d=Math.abs(L[i]-L[j])%360;if(d>180)d=360-d;s+=d}return s}
function rtEnv(D,t){const key=SY+t+A;if(RTENV[key])return RTENV[key];let mn=1e9,mx=-1e9;for(let d=0;d<D.N;d+=(t==='f'?1:3)){const v=rtIdx(D,RSET[t],d);if(v==null)continue;if(v<mn)mn=v;if(v>mx)mx=v}return RTENV[key]=mx>mn?{mn,mx}:null}
async function drawRitmo(){const w=$('rtw');if(!w||!SCX)return;const sy=SY,sd=SD,D=await rtData();if(sy!==SY||sd!==SD||!$('rtw'))return;
  const P=RTP[RTK],set=RSET[P[4]],d0=SCX.i,a=d0-P[1],b=d0+P[2],W=Math.max(300,w.clientWidth||340),H=150,L=44,R=10,T=20,B=24;
  const pts=[];for(let n=0;n<P[3];n++){const day=a+(b-a)*n/(P[3]-1),v=rtIdx(D,set,day);if(v!=null)pts.push([day,v])}
  if(pts.length<2){w.innerHTML='<div class="msg">sem dados para este trecho</div>';return}
  const env=rtEnv(D,P[4]);let lo=Math.min(...pts.map(p=>p[1])),hi=Math.max(...pts.map(p=>p[1]));if(env){lo=Math.min(lo,env.mn);hi=Math.max(hi,env.mx)}const rg=(hi-lo)||1;
  const X=d=>L+(d-a)/(b-a)*(W-L-R),Y=v=>H-B-(v-lo)/rg*(H-T-B);let g='';
  if(env){g+=`<rect x="${L}" y="${Y(env.mx).toFixed(1)}" width="${W-L-R}" height="${(Y(env.mn)-Y(env.mx)).toFixed(1)}" fill="rgba(232,207,143,.05)"/>`;[[env.mx,'#6ad09a','máx do ano'],[env.mn,'#e8804a','mín do ano']].forEach(([v,c,t])=>{g+=`<line x1="${L}" x2="${W-R}" y1="${Y(v).toFixed(1)}" y2="${Y(v).toFixed(1)}" stroke="${c}" stroke-dasharray="5 4" opacity=".6"/><text x="${L-5}" y="${(Y(v)+3).toFixed(1)}" font-size="10" font-weight="700" fill="${c}" text-anchor="end">${Math.round(v)}°</text>`})}
  // eixo de datas
  const tk=[];if(P[5]==='month'){for(let m=-1;m<=13;m++){const di=Math.round((Date.UTC(SY,m,1)-Date.UTC(SY,0,1))/864e5);if(di>=a&&di<=b)tk.push([di,MON[(m+12)%12],1])}}else{const st=P[5]==='week'?7:1;for(let di=Math.ceil(a);di<=b;di+=st){const dd=dOf(SY,di),lb=P[5]==='day3'?((di-d0)%3===0?String(dd.getUTCDate()):''):P[5]==='week'?(Math.round((di-Math.ceil(a))/7)%2===0?dd.getUTCDate()+'/'+MON[dd.getUTCMonth()]:''):dd.getUTCDate()+'/'+MON[dd.getUTCMonth()];tk.push([di,lb,!!lb])}}
  tk.forEach(([di,lb,mj])=>{const x=X(di);g+=`<line x1="${x.toFixed(1)}" x2="${x.toFixed(1)}" y1="${T}" y2="${H-B}" stroke="rgba(255,255,255,${mj?.08:.04})"/>`;if(lb)g+=`<text x="${x.toFixed(1)}" y="${H-B+14}" font-size="10" fill="#8088a8" text-anchor="middle">${lb}</text>`});
  const path=pts.map((p,n)=>(n?'L':'M')+X(p[0]).toFixed(1)+' '+Y(p[1]).toFixed(1)).join('');
  g+=`<defs><linearGradient id="rtg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e8cf8f" stop-opacity=".3"/><stop offset="1" stop-color="#e8cf8f" stop-opacity="0"/></linearGradient></defs><path d="${path}L${X(pts[pts.length-1][0]).toFixed(1)} ${H-B}L${X(pts[0][0]).toFixed(1)} ${H-B}Z" fill="url(#rtg)"/><path d="${path}" fill="none" stroke="#e8cf8f" stroke-width="2.4" stroke-linejoin="round"/>`;
  const v0=rtIdx(D,set,d0),x0=X(d0),y0=Y(v0),pc=env?Math.round((v0-env.mn)/(env.mx-env.mn)*100):null,lb=`este dia ${Math.round(v0)}°${pc!=null?' · '+pc+'% da faixa do ano':''}`,bw=Math.max(90,lb.length*6.2),bx=Math.min(W-R-bw,Math.max(L,x0-bw/2));
  g+=`<line x1="${x0}" x2="${x0}" y1="${T}" y2="${H-B}" stroke="#fff" stroke-dasharray="4 3"/><circle cx="${x0}" cy="${y0.toFixed(1)}" r="5.5" fill="#f2c94c" stroke="#fff" stroke-width="2"/><rect x="${bx.toFixed(1)}" y="1" width="${bw.toFixed(0)}" height="17" rx="5" fill="#1a2040"/><text x="${(bx+bw/2).toFixed(1)}" y="13" font-size="10.5" font-weight="700" fill="#f1e6cc" text-anchor="middle">${lb}</text>`;
  w.innerHTML=`<svg viewBox="0 0 ${W} ${H}" width="100%" height="${H}" id="rts">${g}</svg>`;$('rtt').textContent='Ritmo · '+P[0];
  const slow=P[4]==='s',band=pc==null?1:pc<25?0:pc>75?2:1;
  const TX=slow?['Os lentos estão concentrados: o pano de fundo aperta. Pressão estrutural, decisões coletivas pesadas, pouco espaço para adiar.','Os lentos estão numa faixa intermediária: nem aperto máximo nem folga total.','Os lentos estão espalhados: muitas frentes abertas, mais fôlego para crescer, menos pressão num ponto só.']:['Os pessoais estão agrupados: dias de foco e intensidade, tudo puxando para o mesmo ponto.','Os pessoais estão numa faixa intermediária: ritmo comum.','Os pessoais estão espalhados: dias dispersos, muitos assuntos ao mesmo tempo, atenção fragmentada.'];
  $('rtx').innerHTML=`<p>${TX[band]}</p><p class="how">${slow?'Júpiter, Saturno, Urano, Netuno e Plutão (índice de Barbault)':'Lua, Mercúrio, Vênus, Sol e Marte'}: soma das distâncias entre os 5. Linha baixa = juntos; alta = espalhados. Faixa entre as tracejadas = mínimo e máximo do ano. Toque no gráfico para ir àquele dia.</p>`;
  $('rts').onclick=e=>{const r=e.currentTarget.getBoundingClientRect(),day=a+((e.clientX-r.left)/r.width*W-L)/(W-L-R)*(b-a);SD=Math.round(day);drawSky()}}
async function openSky(y,i){SY=y;SD=i;SSEL=null;if(!skyOpen){skyOpen=true;$('sky').classList.add('on');document.body.style.overflow='hidden';try{history.pushState({sky:1},'')}catch(e){}}await drawSky()}
function closeSky(fromPop){if(!skyOpen)return;if(shOpen)close(!!fromPop);skyOpen=false;CUR={y:SY,i:SD};{const ch=Y!==SY;Y=SY;const ws=windows(leap(Y)?366:365),wi=ws.findIndex(([a,b])=>SD>=a&&SD<=b);if(ch||(wi>=0&&wi!==WI)){if(wi>=0)WI=wi;draw()}else placeCur()}$('sky').classList.remove('on');document.body.style.overflow='';if(!fromPop){try{SKIP++;history.back()}catch(e){SKIP=0}}}
async function drawSky(){const B=$('skb');if(!B.innerHTML)B.innerHTML='<div class="msg">decifrando o kosmos...</div>';
  let {d,ecl}=await load(SY,A);if(!d){B.innerHTML=`<div class="msg">Sem dados para ${SY}.</div>`;return}
  let N=d.Sol.length;if(SD>=N){SY++;SD=0;return drawSky()}if(SD<0){SY--;const L=(leap(SY)?366:365);SD=L-1;return drawSky()}
  const i=SD,AS=skyAspects(d,i,N),EN=skyEnergy(d,i);SCX={d,N,AS,i};SOPEN=-1;SPAIR=null;
  const dd=dOf(SY,i);$('skd').textContent=`${dd.getUTCDate()} ${MON[dd.getUTCMonth()]} ${SY}`;$('ski').value=`${String(SY).padStart(4,'0')}-${String(dd.getUTCMonth()+1).padStart(2,'0')}-${String(dd.getUTCDate()).padStart(2,'0')}`;
  drawScr(N);const isT=SY===now.getFullYear()&&i===doy(SY,now.getMonth(),now.getDate());$('skh').classList.toggle('on',isT);
  const ph=nrm(d.Lua[i]-d.Sol[i]),mi=Math.floor(nrm(ph+22.5)/45)%8,L=d.Lua[i],en=ENER[SK[EN.c]],tot=EN.E.reduce((a,b)=>a+b,0),mt=EN.M.reduce((a,b)=>a+b,0);
  let h=`<div class="skL"><div id="orbv"></div><div class="zw-wrap"><div class="zw" id="zw"><div class="msg">abrindo o céu…</div></div><div class="zb"><button data-z="out" aria-label="afastar">−</button><button data-z="0" aria-label="ver tudo">○</button><button data-z="in" aria-label="aproximar">+</button></div></div>
  <p class="hint ctr">pinça ou dois toques para aproximar · toque num planeta</p>
  <div class="rail" id="rail">${SKEYS.filter(k=>d[k]).map(k=>{const c=sgOf(d[k][i]);return `<button data-k="${k}">${pimg(k)?`<img src="${pimg(k)}" alt="">`:`<i style="background:${PCOL[k]}">${PN[k][0]}</i>`}<span>${PN[k][0]} ${PN[k][1]}<small>${SG[c]}${skyIsRx(d[k],i,N,k)?' ℞':''}</small></span></button>`}).join('')}</div>
  <div class="selp" id="selp"></div></div><div class="skR">`;
  h+=dayCard(d,i,N,AS,EN,ph,L,dd,ecl);
  h+=`<section class="sk-card en" style="--c:${ELC[EN.e]}"><div class="en-hd"><div class="en-ic">${SGH(EN.c).replace('h3i','en-img')}</div><div><small>Energia do dia</small><h3>${SG[EN.c]}</h3><div class="en-sub">${ELN[EN.e]} ${MDN[EN.m].toLowerCase()} · ${ELK[EN.e]} · ${MDK[EN.m]}</div></div></div>
    <p class="en-t">${en.t}</p><p>${en.p}</p>
    <div class="bars">${EN.E.map((v,e)=>`<div class="br"><span>${ELN[e]}</span><i><b style="width:${tot?v/tot*100:0}%;background:${ELC[e]}"></b></i><em>${EN.who[e].join(' ')}</em></div>`).join('')}</div>
    <div class="mods">${EN.M.map((v,m)=>`<span class="${m===EN.m?'on':''}">${MDN[m]} <b>${mt?Math.round(v/mt*100):0}%</b></span>`).join('')}</div>
    <p class="qq2">${en.q}</p><p class="how">Calculado pelo peso de cada planeta no seu elemento e modo: Sol e Lua pesam mais, os lentos menos.</p></section>`;
  h+=`<section class="sk-card"><h4>Lua do dia</h4><div class="moon"><span>${moonIc(ph)}</span><div><b>Lua ${moonName(ph)}</b> em ${SG[sgOf(L)]} · ${NK[nkOf(L)]}<br><small>${MOONTX[mi]}</small></div></div></section>`;
  h+=`<section class="sk-card rtc" id="rtc"><div class="rt-h"><h4 id="rtt">Ritmo</h4><div class="rt-tabs">${Object.keys(RTP).map(p=>`<button data-rt="${p}" class="${RTK===p?'on':''}">${RTP[p][6]}</button>`).join('')}</div></div><div class="rt-w" id="rtw"><div class="msg">calculando…</div></div><div class="rt-x" id="rtx"></div></section>`;
  h+=listHTML();
  h+=`<section class="sk-card"><h4>Onde está cada planeta</h4><div class="pl">${SKEYS.filter(k=>d[k]).map(k=>{const l=d[k][i],c=sgOf(l);return `<button class="pr" data-k="${k}"><span class="pn"><i style="color:${PCOL[k]}">${PN[k][0]}</i> ${PN[k][1]}</span><span class="ps"><img src="${(window.KG_GLYPH||{})[SK[c]]||''}" alt="" style="background:${ELC[c%4]}">${SG[c]} ${gm(l)}</span><span class="pk">${NK[nkOf(l)]}${skyIsRx(d[k],i,N,k)?' <b>℞</b>':''}</span>${listChips(k,i)}</button>`}).join('')}</div>${PLX()}</section>`;
  h+='</div>';B.innerHTML=h;wireAI(B);drawRitmo();{const dr=$('dayr');if(dr)wireDeep(dr)}
  const keep=SSEL;try{await loadZW()}catch(e){$('zw').innerHTML='<div class="msg">Não consegui abrir a roda.</div>';return}
  if(!VB)VB={...VB0};$('zw').innerHTML=buildZodiacWheelSVG({mode:'today',planets:zwPlanets(d,i,N),title:'',subtitle:'',dateLabel:null,...orbOpts(i)});const sv=$('zw').querySelector('svg');sv.removeAttribute('width');sv.removeAttribute('height');setVB();buildMini();
  if(!$('zw').dataset.w){$('zw').dataset.w=1}wireZW();SSEL=null;if(keep&&d[keep])selectPl(keep,true);if(OPLAY){cancelAnimationFrame(OPLAY);OPLAY=null}OT=0;renderOrbv();selOverlay()}
function skyAspCard(j){const {d,AS,i}=SCX,x=AS[j];aspCore({a:x.a,b:x.b,t:x.t,L:x.L,i:x.ex!=null?x.ex:i,ri:i,noex:x.ex==null},d,SY,`Neste dia: orbe de ${x.orb.toFixed(1).replace('.',',')}° · ${x.orb<0.5?'exato':x.ap?'chegando (fica mais forte)':'saindo (perdendo força)'}${x.ex!=null&&x.ex!==i?' · exato em '+dt(SY,x.ex):''}`)}
$('skb').addEventListener('click',e=>{const rt=e.target.closest('[data-rt]');if(rt){RTK=rt.dataset.rt;document.querySelectorAll('[data-rt]').forEach(x=>x.classList.toggle('on',x===rt));drawRitmo();return}const rb=e.target.closest('.rail button');if(rb)return selectPl(rb.dataset.k);const zb=e.target.closest('[data-z]');if(zb){const z=zb.dataset.z,c=VB.x+VB.w/2,cy=VB.y+VB.w/2;if(z==='0'){VB={...VB0};setVB()}else zoomAt(z==='in'?1.6:1/1.6,c,cy);return}const sr=e.target.closest('.sr');if(sr)return skyAspCard(+sr.dataset.j);
  const lk=e.target.closest('.lk,.pr');if(lk){const k=lk.dataset.k,{d,N,i}=SCX,c=sgOf(d[k][i]);return signCard(k,i,i,c,{d,N,Y:SY,phase:phaseBlock(k,i)})}
  const f=e.target.closest('[data-fam]');if(f){SFAM=f.dataset.fam;SOPEN=-1;return rerList()}if(e.target.closest('[data-more]')){SMORE=true;const y=$('sky').scrollTop;return drawSky().then(()=>$('sky').scrollTop=y)}
  const a=e.target.closest('.ar');if(a)return skyAspCard(+a.dataset.j)});
$('skx').onclick=()=>closeSky();$('skp').onclick=()=>{SD--;SMORE=false;drawSky()};$('skn').onclick=()=>{SD++;SMORE=false;drawSky()};
$('skh').onclick=()=>{SY=now.getFullYear();SD=doy(SY,now.getMonth(),now.getDate());SSEL=null;drawSky()};
$('ski').addEventListener('change',()=>{const v=$('ski').value;if(!v)return;const [yy,mm,dd]=v.split('-').map(Number);SY=yy;SD=doy(yy,mm-1,dd);SSEL=null;drawSky()});
$('sb').onclick=()=>{const c=st.ctx;openSky(Y,c&&c.TD>=c.a0&&c.TD<=c.a1?c.TD:(Y===now.getFullYear()?doy(Y,now.getMonth(),now.getDate()):(c?c.a0:0)))};

function drawScr(N){const el=$('scr');const L=leap(SY)?366:365;let h='<div class="tr"></div>';for(let m=0;m<12;m++){const i=doy(SY,m,15);h+=`<span class="mo" style="left:${(i+.5)/L*100}%">${MON[m][0].toUpperCase()}</span>`}
  if(SY===now.getFullYear()){const t=doy(SY,now.getMonth(),now.getDate());h+=`<i class="td" style="left:${(t+.5)/L*100}%"></i>`}
  h+=`<i class="mk" style="left:${(SD+.5)/L*100}%"></i>`;el.innerHTML=h}
(function(){const el=$('scr');let down=false;const at=e=>{const r=el.getBoundingClientRect(),L=leap(SY)?366:365;SD=Math.max(0,Math.min(L-1,Math.floor((e.clientX-r.left)/r.width*L)));
    el.querySelector('.mk').style.left=(SD+.5)/L*100+'%';const dd=dOf(SY,SD);$('skd').textContent=`${dd.getUTCDate()} ${MON[dd.getUTCMonth()]} ${SY}`};
  el.addEventListener('pointerdown',e=>{down=true;el.setPointerCapture(e.pointerId);at(e)});el.addEventListener('pointermove',e=>{if(down)at(e)});
  const up=()=>{if(!down)return;down=false;drawSky()};el.addEventListener('pointerup',up);el.addEventListener('pointercancel',up)})();

const TIERN=[['Os grandes do momento','duram meses ou anos: o pano de fundo do mundo'],['Do mês','duram semanas: um lento puxando um pessoal'],['De hoje','passam em horas ou poucos dias']];
function durTxt(x){const ds=x.w1-x.w0+1,a=x.w0===0?'vem de '+(SY-1):dt(SY,x.w0),b=x.w1===x.N-1?'segue em '+(SY+1):'até '+dt(SY,x.w1);
  if(x.tier===2&&ds<=4){const left=x.w1-SD;return left<=0?'passa hoje':left===1?'passa amanhã':'passa em '+left+' dias'}
  return `${x.w0===0&&x.w1===x.N-1?'ativo o ano inteiro':x.w0===0?a+' · '+b:dt(SY,x.w0)+' '+(x.w1===x.N-1?'→ '+b:'a '+dt(SY,x.w1))}${x.ex!=null&&x.ex!==SD?' · auge '+dt(SY,x.ex):x.orb<0.5?' · no auge agora':''}`}
function drDeep(x,j){return (()=>{if(!AI){const xi={a:x.a,b:x.b,t:x.t,L:x.L,i:x.ex!=null?x.ex:SD,noex:x.ex==null},inf=aspCtx(xi,SCX.d,SY,`Neste dia (${dt(SY,SD)}): orbe ${x.orb.toFixed(1)}°, ${x.orb<0.5?'exato':x.ap?'chegando':'saindo'}; ativo de ${dt(SY,x.w0)} a ${dt(SY,x.w1)}.`);return extBtns('aspect',inf.ctxT,inf.heavy)}const xi={a:x.a,b:x.b,t:x.t,L:x.L,i:x.ex!=null?x.ex:SD,noex:x.ex==null},mt=`Neste dia (${dt(SY,SD)}): orbe ${x.orb.toFixed(1)}°, ${x.orb<0.5?'exato':x.ap?'chegando':'saindo'}; ativo de ${dt(SY,x.w0)}${x.w0===0?' (ou antes)':''} a ${dt(SY,x.w1)}${x.w1===x.N-1?' (ou depois)':''}.`,inf=aspCtx(xi,SCX.d,SY,mt);return deepBox(inf.key,'aspect',inf.ctxT,inf.heavy)})()}

/* ── linha do tempo do trânsito: começo, auges, hoje, fim, força ── */
const TLC={};
const dtY=(y,i)=>{const d=dOf(y,i);return d.getUTCDate()+' '+MON[d.getUTCMonth()]+' '+String(d.getUTCFullYear()).slice(2)};
async function tlData(x){const key=x.a+'|'+x.b+'|'+x.t+'|'+SY+'|'+SD;if(TLC[key])return TLC[key];
  const ang=AT.find(z=>z[0]===x.t)[1],lim=ORB[x.t],Y0=SY-3,Y1=SY+3,AA=[],BB=[],YI=[];
  for(let y=Y0;y<=Y1;y++){let r=null;try{r=await load(y,A)}catch(e){}if(!r||!r.d||!r.d[x.a]||!r.d[x.b]){if(y<SY){AA.length=0;BB.length=0;YI.length=0;continue}break}const n=r.d[x.a].length;for(let k=0;k<n;k++){AA.push(r.d[x.a][k]);BB.push(r.d[x.b][k]);YI.push([y,k])}}
  const c=YI.findIndex(v=>v[0]===SY&&v[1]===SD);if(c<0)return null;const orb=k=>Math.abs(sep(AA[k],BB[k])-ang);
  let s0=c,s1=c;while(s0>0&&orb(s0-1)<=lim)s0--;while(s1<AA.length-1&&orb(s1+1)<=lim)s1++;
  const ser=[];for(let k=s0;k<=s1;k++)ser.push(orb(k));
  const ex=[];for(let k=1;k<ser.length-1;k++)if(ser[k]<=ser[k-1]&&ser[k]<ser[k+1]&&ser[k]<0.4)ex.push(k);
  const o={ser,s0,s1,c:c-s0,YI,ex,lim,openL:s0===0,openR:s1===AA.length-1};TLC[key]=o;return o}
function tlSVG(o,col){const W=320,Hb=60,Ht=14,X0=12,X1=W-12,n=o.ser.length,X=k=>X0+(n<2?0:k/(n-1))*(X1-X0),Yv=v=>Hb-(1-Math.min(1,v/o.lim))*(Hb-Ht);
  let d='',ar='';const st=Math.max(1,Math.floor(n/240));for(let k=0;k<n;k+=st){d+=(k?'L':'M')+X(k).toFixed(1)+' '+Yv(o.ser[k]).toFixed(1)}d+='L'+X(n-1).toFixed(1)+' '+Yv(o.ser[n-1]).toFixed(1);ar=d+`L${X(n-1).toFixed(1)} ${Hb}L${X(0).toFixed(1)} ${Hb}Z`;
  const yi=k=>o.YI[o.s0+k],lab=k=>{const v=yi(k);return dtY(v[0],v[1])};
  let ex='',lastX=-99;o.ex.forEach(k=>{const x=X(k);ex+=`<path d="M${x.toFixed(1)} ${Ht-5}l3.5 4-3.5 4-3.5-4z" fill="${col}"/>`;if(x-lastX>46){ex+=`<text x="${x.toFixed(1)}" y="${Ht-8}" text-anchor="middle" class="tl-xl">exato ${lab(k)}</text>`;lastX=x}});
  const cx=X(o.c),cy=Yv(o.ser[o.c]);
  return `<svg viewBox="0 0 ${W} 92" class="tl-svg" preserveAspectRatio="xMidYMid meet"><defs><linearGradient id="tlg${col.slice(1)}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${col}" stop-opacity=".55"/><stop offset="1" stop-color="${col}" stop-opacity=".04"/></linearGradient></defs>
   <line x1="${X0}" y1="${Hb}" x2="${X1}" y2="${Hb}" stroke="#ffffff22"/><line x1="${X0}" y1="${Ht}" x2="${X1}" y2="${Ht}" stroke="#ffffff12" stroke-dasharray="2,4"/>
   <path d="${ar}" fill="url(#tlg${col.slice(1)})" class="tl-ar"/><path d="${d}" fill="none" stroke="${col}" stroke-width="1.8" stroke-linejoin="round" class="tl-ln" pathLength="1"/>
   <line x1="${X0}" y1="${Hb-14}" x2="${X0}" y2="${Hb+4}" stroke="#ffffff88" stroke-width="1.4"/><line x1="${X1}" y1="${Hb-14}" x2="${X1}" y2="${Hb+4}" stroke="#ffffff88" stroke-width="1.4"/>
   ${ex}
   <line x1="${cx.toFixed(1)}" y1="${Ht-2}" x2="${cx.toFixed(1)}" y2="${Hb+4}" stroke="#fff" stroke-opacity=".7" stroke-dasharray="2,2"/>
   <circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="7" fill="${col}" opacity=".35" class="tl-pu"/><circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="3.6" fill="#fff" stroke="${col}" stroke-width="1.6"/>
   <text x="${X0}" y="${Hb+16}" class="tl-lb">${o.openL?'antes de ':'início '}${lab(0)}</text><text x="${X1}" y="${Hb+16}" text-anchor="end" class="tl-lb">${o.openR?'depois de ':'fim '}${lab(n-1)}</text>
   <text x="${Math.min(X1-30,Math.max(X0+30,cx)).toFixed(1)}" y="${Hb+29}" text-anchor="middle" class="tl-hj">hoje</text></svg>`}
function tlInfo(o){const k=o.c,v=o.ser[k],nx=o.ser[k+1]!=null?o.ser[k+1]:v,ap=nx<v,f=Math.round((1-v/o.lim)*100),g=Math.floor(v),m=Math.round((v-g)*60);
  const nextEx=o.ex.find(e=>e>k),lastEx=[...o.ex].reverse().find(e=>e<=k),yi=e=>o.YI[o.s0+e],L=e=>dtY(yi(e)[0],yi(e)[1]);
  const left=o.ser.length-1-k,tot=o.ser.length,pct=Math.round(k/(tot-1||1)*100);
  return `<div class="tl-in"><span><b>${f}%</b> de força</span><span>orbe <b>${g}°${String(m).padStart(2,'0')}'</b></span><span>${v<0.5?'<b class="tl-ex">no auge</b>':ap?'↗ chegando':'↘ saindo'}</span><span>${nextEx!=null?'próximo exato <b>'+L(nextEx)+'</b>':lastEx!=null?'último exato '+L(lastEx):''}</span>${o.ex.length>1?`<span>${o.ex.length} passagens exatas${o.ex.length===3?' (vai, volta no ℞, vai)':''}</span>`:''}<span>${pct}% do caminho · ${o.openR?'segue':left+' dias até o fim'}</span></div>`}
async function tlScan(){const els=[...document.querySelectorAll('.tl[data-tl]:not([data-ok])')];for(const el of els){el.dataset.ok=1;const j=+el.dataset.tl,x=(SCX.AS||[])[j];if(!x)continue;const col=AT.find(z=>z[0]===x.t)[3];el.innerHTML='<div class="tl-ld">desenhando o período…</div>';try{const o=await tlData(x);el.innerHTML=o&&o.ser.length>2?tlSVG(o,col)+tlInfo(o):''}catch(e){el.innerHTML=''}}}

function rowHTML(x,j){const t=AT.find(z=>z[0]===x.t),PXa=(window.__PX||{})[x.a+'|'+x.b]||(window.__PX||{})[x.b+'|'+x.a],PX=PXa&&PXa[x.t==='conj'?'conj':(x.t==='trine'||x.t==='sext')?'flu':'ten'],PA=(window.__PA||{})[x.a+'|'+x.b]||(window.__PA||{})[x.b+'|'+x.a]||{},TY=(window.__PTY||{})[x.t]||{},F=(window.__PAF||{})[x.t]||{},op=SOPEN===j;
  let h=`<div class="ax${op?' op':''}" data-j="${j}"><button class="axr" data-j="${j}"><span class="axs" style="background:${t[3]}"></span><span class="axn"><b><i style="color:${PCOL[x.a]}">${PN[x.a][0]}</i> ${PN[x.a][1]} <em style="color:${t[3]}">${VERB[x.t]}</em> <i style="color:${PCOL[x.b]}">${PN[x.b][0]}</i> ${PN[x.b][1]}</b><small><span class="atag" style="color:${t[3]};border-color:${t[3]}">${t[2]} ${ASPN[x.t]}</span> ${esc(PA.n||'')} · ${durTxt(x)}</small></span><span class="axf"><i><b style="width:${Math.round(x.f*100)}%;background:${t[3]}"></b></i><small>${x.orb<0.5?'no auge':x.ap?'chegando':'saindo'}</small></span><span class="axc">${op?'▴':'▾'}</span></button>`;
  if(op&&x.tier!==2)setTimeout(tlScan,0);const TLH=op&&x.tier!==2?`<div class="tl" data-tl="${j}"></div>`:'';
  const RDX=null; // gaveta = resumo pronto + leitura aprofundada ao vivo
  if(op&&RDX)h+=`<div class="dr">${PX?`<p class="dr-t">${esc(PX.t)}</p>`:''}${rdBox(RDX)}${drDeep(x,j,true)}</div>`;
  else if(op&&PX)h+=`<div class="dr">${TLH}<p class="dr-t">${esc(PX.t)}</p><p>${esc(PX.m)}</p><h5>No coletivo</h5><p>${esc(PX.c)}</p>${PX.o?`<p class="oc2">${esc(PX.o)}</p>`:''}<h5>Na sua vida</h5><p>${esc(PX.i)}</p>
    <div class="tri2"><div>🌑 <b>Sombra</b> ${esc(PX.s)}</div><div>◑ <b>Integração</b> ${esc(PX.g)}</div><div>☀️ <b>Luz</b> ${esc(PX.l)}</div></div><p class="dr-q">${esc(PX.q)}</p>
    ${drDeep(x,j)}</div>`;
  else if(op)h+=`<div class="dr">${TLH}<p class="dr-t">${esc(F.t||'')}</p>${PA.c?`<h5>No coletivo</h5><p>${esc(PA.c)}</p>`:''}${PA.o&&x.tier===0&&(x.t==='sq'||x.t==='opp'||x.t==='conj')?`<p class="oc2">${esc(PA.o)}</p>`:''}${PA.i?`<h5>Na sua vida</h5><p>${esc(PA.i)}</p>`:''}
    <div class="two2"><div>☀️ ${esc(TY.l||'')}</div><div>🌑 ${esc(TY.s||'')}</div></div>
    ${drDeep(x,j)}</div>`;
  return h+'</div>'}
function listHTML(){const AS=SCX.AS,fam=x=>SFAM==='all'||(SFAM==='tens'&&(x.t==='sq'||x.t==='opp'))||(SFAM==='flu'&&(x.t==='trine'||x.t==='sext'))||(SFAM==='fus'&&x.t==='conj');
  const cnt=k=>AS.filter(x=>k==='all'||(k==='tens'&&(x.t==='sq'||x.t==='opp'))||(k==='flu'&&(x.t==='trine'||x.t==='sext'))||(k==='fus'&&x.t==='conj')).length;
  let h=`<section class="sk-card"><h4>Quem conversa com quem · ${AS.length}</h4><p class="hint">em ordem de impacto · toque para ler</p><div class="fam">${FAMS.map(([k,n])=>`<button data-fam="${k}" class="${SFAM===k?'on':''}">${n} <small>${cnt(k)}</small></button>`).join('')}</div>`;
  const items=AS.map((x,j)=>[x,j]).filter(([x])=>fam(x));
  if(OPT.tiers){[0,1,2].forEach(T=>{const it=items.filter(([x])=>x.tier===T);if(!it.length)return;const closed=T===2&&OPT.lua==='closed'&&!LUAOPEN;
      h+=`<div class="tier"><div class="tier-h"${T===2&&OPT.lua==='closed'?' data-lua="1"':''}><b>${TIERN[T][0]} <small>${it.length}</small></b><span>${TIERN[T][1]}</span>${T===2&&OPT.lua==='closed'?`<em>${closed?'mostrar ▾':'esconder ▴'}</em>`:''}</div>${closed?'':it.map(([x,j])=>rowHTML(x,j)).join('')}</div>`})}
  else{let it=items;const moon=it.filter(([x])=>x.tier===2);if(OPT.lua==='closed'&&!LUAOPEN)it=it.filter(([x])=>x.tier!==2);h+=it.map(([x,j])=>rowHTML(x,j)).join('');if(OPT.lua==='closed'&&moon.length)h+=`<button class="more" data-lua="1">${LUAOPEN?'esconder':'mostrar'} as ${moon.length} conversas rápidas de hoje</button>`}
  if(!items.length)h+='<p class="hint">Nenhuma conversa nessa família hoje.</p>';
  return h+'</section>'}
function rerList(){const sec=$('skb').querySelector('.ax, .tier, [data-fam]');const card=$('skb').querySelector('[data-fam]').closest('.sk-card');card.outerHTML=listHTML()}
function buildMini(){let m=$('mini');if(!m){m=document.createElement('div');m.id='mini';m.className='mini';$('sky').appendChild(m)}const sv=$('zw').querySelector('svg');m.innerHTML='';if(!sv)return;const c=sv.cloneNode(true);c.setAttribute('viewBox',`${VB0.x} ${VB0.y} ${VB0.w} ${VB0.w}`);m.appendChild(c);m.insertAdjacentHTML('beforeend','<button type="button" class="mx" aria-label="desligar a rodinha">×</button><span class="mr" aria-hidden="true"></span>');miniPlace();
  miniCheck()}
let MINI={x:null,y:null,s:150,off:0};try{Object.assign(MINI,JSON.parse(localStorage.getItem('mm.mini')||'{}'))}catch(e){}
const miniSave=()=>{try{localStorage.setItem('mm.mini',JSON.stringify({x:MINI.x,y:MINI.y,s:MINI.s,off:MINI.off}))}catch(e){}};
function miniPlace(){const m=$('mini');if(!m)return;const W=innerWidth,H=innerHeight;MINI.s=Math.max(90,Math.min(MINI.s,Math.min(W,H)-24));
  if(MINI.x==null){MINI.x=W-MINI.s-10;MINI.y=H-MINI.s-24}MINI.x=Math.max(4,Math.min(MINI.x,W-MINI.s-4));MINI.y=Math.max(60,Math.min(MINI.y,H-MINI.s-4));
  m.style.cssText=`left:${MINI.x}px;top:${MINI.y}px;width:${MINI.s}px;height:${MINI.s}px`}
function miniCheck(){const m=$('mini'),z=$('zw');if(!m||!z)return;const r=z.getBoundingClientRect(),out=OPT.map==='sticky'&&skyOpen&&r.bottom<innerHeight*.35;m.classList.toggle('on',out&&!MINI.off);
  let b=$('minion');if(!b){b=document.createElement('button');b.id='minion';b.type='button';b.className='minion';b.title='mostrar a rodinha flutuante';b.textContent='◎';b.onclick=()=>{MINI.off=0;miniSave();miniCheck()};$('sky').appendChild(b)}b.classList.toggle('on',out&&!!MINI.off)}
addEventListener('resize',()=>{miniPlace();miniCheck()});
(()=>{const P=new Map();let mode=null,st=null,moved=0;
  document.addEventListener('pointerdown',e=>{const m=e.target.closest('#mini');if(!m)return;if(e.target.closest('.mx')){e.preventDefault();MINI.off=1;miniSave();miniCheck();return}
    if(e.isPrimary)P.clear();P.set(e.pointerId,{x:e.clientX,y:e.clientY});try{m.setPointerCapture(e.pointerId)}catch(_){}moved=0;
    if(P.size===2){const [a,b]=[...P.values()];mode='pinch';st={d:Math.hypot(a.x-b.x,a.y-b.y),s:MINI.s,x:MINI.x,y:MINI.y}}
    else{mode=e.target.closest('.mr')?'size':'drag';st={px:e.clientX,py:e.clientY,x:MINI.x,y:MINI.y,s:MINI.s}}e.preventDefault()});
  document.addEventListener('pointermove',e=>{if(!mode||!P.has(e.pointerId))return;P.set(e.pointerId,{x:e.clientX,y:e.clientY});
    if(mode==='pinch'&&P.size===2){const [a,b]=[...P.values()],d=Math.hypot(a.x-b.x,a.y-b.y),ns=Math.round(st.s*d/st.d);MINI.x=st.x-(ns-st.s)/2;MINI.y=st.y-(ns-st.s)/2;MINI.s=ns;moved=1}
    else if(mode==='size'){MINI.s=Math.round(st.s+Math.max(e.clientX-st.px,e.clientY-st.py));moved=1}
    else if(mode==='drag'){const dx=e.clientX-st.px,dy=e.clientY-st.py;if(Math.abs(dx)+Math.abs(dy)>6)moved=1;MINI.x=st.x+dx;MINI.y=st.y+dy}
    miniPlace()});
  const up=e=>{if(!P.has(e.pointerId))return;P.delete(e.pointerId);if(P.size)return;if(mode){if(!moved&&mode==='drag')$('zw').scrollIntoView({behavior:'smooth',block:'center'});miniSave()}mode=null};
  document.addEventListener('pointerup',up);document.addEventListener('pointercancel',up)})();
$('sky').addEventListener('scroll',miniCheck,{passive:true});
function selPair(j){const x=SCX.AS[j];SPAIR={a:x.a,b:x.b,t:x.t};SSEL=null;$('rail').querySelectorAll('button').forEach(b=>b.classList.remove('on'));$('selp').classList.remove('on');selOverlay()}
$('skb').addEventListener('click',e=>{const r=e.target.closest('.axr');if(r){const j=+r.dataset.j;SOPEN=SOPEN===j?-1:j;if(SOPEN>=0)selPair(j);else{SPAIR=null;selOverlay()}const y=r.getBoundingClientRect().top;rerList();const n=$('skb').querySelector(`.ax[data-j="${j}"]`);if(n){$('sky').scrollTop+=n.getBoundingClientRect().top-y;if(SOPEN>=0)wireDeep(n)}return}
  const mp=e.target.closest('.dmap');if(mp){selPair(+mp.dataset.j);$('zw').scrollIntoView({behavior:'smooth',block:'center'});return}
  const cp=e.target.closest('.dcopy');if(cp){const t=deepPrompt('aspect',cp.dataset.ctx,cp.dataset.heavy==='1');const ok=()=>{cp.textContent='✓ Copiado! Cole no chat do Claude'};try{navigator.clipboard.writeText(t).then(ok,()=>{fallbackCopy(t);ok()})}catch(er){fallbackCopy(t);ok()}return}
  const fl=e.target.closest('.dfull');if(fl)return skyAspCard(+fl.dataset.j);
  if(e.target.closest('[data-lua]')){LUAOPEN=!LUAOPEN;rerList();return}},true);

window.__setOpt=o=>{Object.assign(OPT,o);try{localStorage.setItem('mm.opt',JSON.stringify(OPT))}catch(e){}SOPEN=-1;if(skyOpen&&SCX){rerList();miniCheck()}};

$('sh').addEventListener('click',e=>{const r=e.target.closest('.rel .sr');if(r&&SCX)skyAspCard(+r.dataset.j)});

function fallbackCopy(t){const ta=document.createElement('textarea');ta.value=t;ta.style.position='fixed';ta.style.opacity='0';document.body.appendChild(ta);ta.select();try{document.execCommand('copy')}catch(e){}ta.remove()}

// ── Leitura do dia: síntese de todo o céu, gerada pelo Claude ──
const VARA=[['domingo','Sol'],['segunda','Lua'],['terça','Marte'],['quarta','Mercúrio'],['quinta','Júpiter'],['sexta','Vênus'],['sábado','Saturno']];
const TITHI=['Pratipada','Dwitiya','Tritiya','Chaturthi','Panchami','Shashthi','Saptami','Ashtami','Navami','Dashami','Ekadashi','Dwadashi','Trayodashi','Chaturdashi'];
function tithiOf(ph){const n=Math.floor(nrm(ph)/12);return (n<15?'Shukla (crescente) ':'Krishna (minguante) ')+(n===14?'Purnima (cheia)':n===29?'Amavasya (nova)':TITHI[n%15])+` · tithi ${n+1} de 30`}
function dayCtx(d,i,N,AS,EN,ph,L,dd,ecl){const ks=SKEYS.filter(k=>d[k]),wd=VARA[dd.getUTCDay()],an=t=>((T.ASP_GL||{})[t]||{}).n||t,ln=[];
  ln.push(`Data: ${VARA[dd.getUTCDay()][0]}, ${dd.getUTCDate()} de ${MONF[dd.getUTCMonth()].toLowerCase()} de ${SY}. Zodíaco: ${A==='tropical'?'tropical':A==='lahiri'?'sideral Lahiri':'sideral Fagan-Bradley'}.`);
  ln.push(`Energia dominante do dia: ${SG[EN.c]} (${ELN[EN.e]}, ${MDN[EN.m]}). Peso por elemento: ${EN.E.map((v,e)=>ELN[e]+' '+Math.round(v*10)/10).join(', ')}.`);
  ln.push(`Lua: ${moonName(ph)}, em ${SG[sgOf(L)]} ${gm(L)}, nakshatra ${NK[nkOf(L)]}. Ângulo Sol–Lua ${Math.round(nrm(ph))}°.`);
  if(A==='lahiri')ln.push(`Panchanga: vara ${wd[0]} (regido por ${wd[1]}), ${tithiOf(ph)}.`);
  ln.push('Posições: '+ks.map(k=>`${PN[k][1]} ${SG[sgOf(d[k][i])]} ${gm(d[k][i])} (${NK[nkOf(d[k][i])]})${skyIsRx(d[k],i,N,k)?' retrógrado':''}`).join('; ')+'.');
  const ev=[];ks.forEach(k=>{if(k==='NodoS')return;for(let j=Math.max(1,i-2);j<=Math.min(N-1,i+3);j++){if(sgOf(d[k][j])!==sgOf(d[k][j-1])&&(k!=='Lua'||(j>=i&&j<=i+1)))ev.push(`${PN[k][1]} entra em ${SG[sgOf(d[k][j])]} em ${dt(SY,j)}${j===i?' (hoje)':''}`);
    if(!['Sol','Lua','NodoN','NodoS'].includes(k)&&j<N-1&&skyIsRx(d[k],j,N,k)!==skyIsRx(d[k],j-1,N,k))ev.push(`${PN[k][1]} estaciona e fica ${skyIsRx(d[k],j,N,k)?'retrógrado':'direto'} por volta de ${dt(SY,j)}${Math.abs(j-i)<=1?' (agora)':''}`)}});
  if(ev.length)ln.push('Mudanças destes dias: '+ev.join('; ')+'.');
  const ec=(ecl||[]).map(e=>({i:doy(SY,e.m-1,e.d),e})).filter(z=>Math.abs(z.i-i)<=20);
  if(ec.length)ln.push('Eclipses próximos: '+ec.map(z=>`${z.e.k==='s'?'solar':'lunar'} ${z.e.t==='t'?'total':z.e.t==='a'?'anular':'parcial'} em ${dt(SY,z.i)} (${z.i===i?'hoje':z.i>i?'daqui a '+(z.i-i)+' dias':'há '+(i-z.i)+' dias'})`).join('; ')+'.');
  const top=AS.slice(0,10);
  ln.push('Aspectos em ordem de impacto (rápidos mudam em horas/dias; lentos são o pano de fundo de meses/anos):\n'+top.map((x,n)=>`${n+1}. ${PN[x.a][1]} ${an(x.t)} ${PN[x.b][1]} — orbe ${x.orb.toFixed(1)}°, ${x.ex===i?'exato hoje':(x.ap?'chegando':'saindo')+(x.ex!=null?', exato em '+dt(SY,x.ex):'')}; ${['lento × lento (pano de fundo)','lento × pessoal','rápido × rápido (só hoje)'][x.L-1]}; ${SG[sgOf(d[x.a][i])]} × ${SG[sgOf(d[x.b][i])]}`).join('\n'));
  return ln.join('\n')}
function dayPrompt(ctx){const sys=A==='tropical'?'Atue como um astrólogo especialista em astrologia ocidental tropical (chame os nodos de Nodo Norte e Nodo Sul).':A==='lahiri'?'Atue como um astrólogo especialista em Astrologia Védica (Jyotish, zodíaco sideral Lahiri; use sempre os nomes Rahu e Ketu para os nodos lunares).':'Atue como um astrólogo especialista em astrologia sideral Fagan-Bradley.';
  return `${sys}

Sua missão é escrever a **Leitura Completa do Dia** com base EXCLUSIVAMENTE nos dados astronômicos fornecidos abaixo. Não invente graus, datas, aspectos ou trânsitos que não estejam na lista.

### Diretrizes de Tom e Estilo:
- **Público:** Leitor inteligente que pode não saber nada de astrologia.
- **Linguagem:** Simples, cotidiana, direta e com imagens vivas, mas mantendo alta profundidade psicológica e filosófica.
- **Proibições:** Zero "horóscopo de jornal", zero fatalismo, zero jargão técnico sem tradução imediata para a vida real.
- **Como usar os trânsitos:** Os aspectos e posições planetárias devem aparecer sempre como pano de fundo e justificativa sutil (ex.: "efeito da Lua junto com Marte em Leão"), enquanto o foco principal é ler os acontecimentos concretos, o clima emocional e até os pensamentos típicos da pessoa naquele dia.
- **Síntese:** Costure os trânsitos rápidos (Lua, Sol, Mercúrio, Vênus, Marte) ativando o cenário de fundo dos lentos, dando peso especial aos aspectos que estão ficando exatos hoje ou nos próximos 2 dias.

### Estrutura Obrigatória da Resposta:

1. **Abertura (Uma Imagem Síntese):** 1 parágrafo curto definindo o clima central do dia através de uma metáfora forte e visual.
2. **### 1. O Mundo Lá Fora (Nível Coletivo):** 3 tópicos mostrando como esses trânsitos se manifestam na política, economia/mercados, consumo e clima social, traduzindo os aspectos para fatos reconhecíveis.
3. **### 2. Dentro da Sua Cabeça e do Seu Dia (Nível Individual):** 4 tópicos detalhando o impacto na rotina, no corpo, nas emoções, nos impulsos e nos pensamentos internos do leitor (incluindo o Panchanga/fase da Lua e os aspectos de cura ou tensão).
4. **### 3. Como Você Pode Viver Esse Dia:** Divida estritamente em **APENAS 2 BLOCOS DE TEXTO CORRIDO** (não use tabelas nem listas de suposições):
   - **#### Modo Reativo (No Piloto Automático):** Um parágrafo fluido narrando como age, pensa e termina o dia quem apenas reage impulsivamente aos gatilhos dos trânsitos de hoje.
   - **#### Modo Não Reativo (Com Clareza e Maestria):** Um parágrafo fluido narrando como navega o mesmo céu quem age com consciência, usando os trânsitos como ferramenta a seu favor.

Detalhes técnicos do app (não mudam o estilo): nos tópicos use "- " começando com o título em negrito; quando citar um aspecto da lista numerada, você pode pôr logo depois a marca [[n]] com o número dele (vira um botãozinho que abre aquele trânsito; nunca em títulos). Termine no Modo Não Reativo: não ofereça mais leituras nem peça signo, ascendente ou outros dados ao leitor (ele pode perguntar no campo abaixo da leitura).

---
**DADOS DO CÉU DE HOJE:**
${ctx}`}
function dayCard(d,i,N,AS,EN,ph,L,dd,ecl){const wd=VARA[dd.getUTCDay()],ctx=dayCtx(d,i,N,AS,EN,ph,L,dd,ecl),an=t=>((T.ASP_GL||{})[t]||{}).n||t;
  const nav=AS.slice(0,6).map((x,j)=>{const t=AT.find(z=>z[0]===x.t);return `<button class="drn" data-goj="${j}"><span style="background:${t?t[3]:'#888'}"></span>${PN[x.a][0]} ${an(x.t)} ${PN[x.b][0]}</button>`}).join('');
  return `<section class="sk-card dayr" id="dayr"><h4>✦ Leitura do dia</h4><p class="dr-sub">${wd[0]}, ${dd.getUTCDate()} ${MON[dd.getUTCMonth()]} ${SY} · Lua ${moonName(ph)} em ${SG[sgOf(L)]} · energia de ${SG[EN.c]}</p>
  ${deepBox('dia_'+A+'_'+SY+'_'+i,'dia',ctx,true).replace('class="deep"','class="deep" data-lbl="✦ Ler o dia completo"')}
  <div class="dr-nav"><small>depois, trânsito por trânsito ↓</small><div>${nav}</div></div></section>`}
function goAsp(j){SFAM='all';SOPEN=j;const open=()=>{rerList();const n=$('skb').querySelector(`.ax[data-j="${j}"]`);if(!n)return false;try{selPair(j)}catch(e){}n.scrollIntoView({behavior:'smooth',block:'start'});wireDeep(n);return true};if(!open()){SMORE=true;drawSky().then(()=>{SOPEN=j;open()})}}
$('skb').addEventListener('click',e=>{const g=e.target.closest('[data-goj]');if(g){e.stopPropagation();goAsp(+g.dataset.goj)}},true);
