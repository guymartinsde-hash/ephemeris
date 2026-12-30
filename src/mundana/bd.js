// ═══ ÍNDICE DECOMPOSTO (Barbault) · zoom, pares, conjunções, stellium, cesta, eclipses ═══
const BDP=[1,2,3,4,7,8,9,13,14,19];
const BDC=['#e6b422','#e07830','#d04040','#c03070','#40a060','#30a0a0','#4080d0','#8060c0','#a04090','#9aa8c0'];
const BDL=['Júp–Sat','Júp–Ura','Júp–Net','Júp–Plu','Sat–Ura','Sat–Net','Sat–Plu','Ura–Net','Ura–Plu','Net–Plu'];
const BDM=[
  ['Nova Ordem Social','Crescimento Ordenado','Expansão vs Contração','Prosperidade Estável','Ajuste Socioeconômico','Polarização Social'],
  ['Salto de Inovação','Oportunidade Tecnológica','Excesso vs Originalidade','Expansão Inventiva','Inquietação Progressista','Disrupção Amplificada'],
  ['Fé Renovada','Inspiração Coletiva','Inflação de Ilusões','Compaixão em Fluxo','Idealismo Desalinhado','Verdade vs Crença'],
  ['Poder Amplificado','Influência Estratégica','Ambição Desmedida','Transformação Próspera','Controle Sutil','Confronto de Poderes'],
  ['Reset Estrutural','Inovação Institucional','Tradição vs Ruptura','Modernização Estável','Rigidez sob Pressão','Velho vs Novo'],
  ['Dissolução de Estruturas','Idealismo Prático','Utopia vs Realidade','Sonho Materializado','Desilusão Estrutural','Verdade vs Ilusão'],
  ['Colapso e Reconstrução','Reconstrução Estratégica','Crise de Autoridade','Poder Consolidado','Tensão Oculta no Poder','Confronto de Forças'],
  ['Nova Consciência Coletiva','Despertar Criativo','Crise de Identidade Coletiva','Visão Integrada','Progresso vs Ilusão','Polarização Ideológica'],
  ['Revolução Radical','Inovação Transformadora','Ruptura e Resistência','Evolução Acelerada','Inquietação Profunda','Confronto Geracional'],
  ['Morte e Renascimento Civilizacional','Germinação da Nova Visão','Crise de Paradigma','Florescimento Cultural','Ajuste Civilizacional','Apogeu e Polarização']];
const BDA=[[0,'☌','conjunção'],[60,'⚹','sextil'],[90,'□','quadratura'],[120,'△','trígono'],[150,'⚻','quincúncio'],[180,'☍','oposição']];
const bdAspI=d=>d<45?0:d<75?1:d<105?2:d<135?3:d<165?4:5;
const BDIJ=[[0,1],[0,2],[0,3],[0,4],[1,2],[1,3],[1,4],[2,3],[2,4],[3,4]];
let BASES=null,BYF=null,BDCOL=null,BDCJ=null,BDCJA=null,BDIMG={};
function bdConj(){if(BDCJ&&BDCJA===A)return BDCJ;BDCJA=A;BDCJ=BDP.map(id=>ED.ev.filter(e=>e[0]===id&&e[1]===0).map(e=>{const yy=Math.floor(e[2]),l=((e[3]-eAy(Math.max(ED.y0,Math.min(ED.y1,yy))))%360+360)%360;return {y:e[2],s:Math.floor(l/30)}}));return BDCJ}
function bdNV(){let n=0;for(let p=0;p<10;p++)if(!BDOFF.has(p))n++;return n}
function bdCol(){return BDCOL||(bdNV()<=3?'el':'par')}
function bdEl(p,y){const L=bdConj()[p];let lo=0,hi=L.length-1,r=-1;while(lo<=hi){const m=(lo+hi)>>1;if(L[m].y<=y){r=m;lo=m+1}else hi=m-1}return r<0?null:L[r].s}
function bdImg(s){const key=SK[s];if(BDIMG[key])return BDIMG[key];const im=new Image();im.onload=()=>bdDraw();im.src=(window.KG_GLYPH||{})[key]||'';BDIMG[key]=im;return im}
let BD=null,BDV={a:null,b:null},BDMODE='stack',BDOFF=new Set(),BDCUR=null,BDOV={st:1,ce:1,ecl:1};
function bdBuild(){if(BD)return;const N=ED.y1-ED.y0+1,P=BDP.map(()=>new Uint8Array(N)),ST=new Float32Array(N),CE=new Float32Array(N),VO=new Float32Array(N),T=new Uint16Array(N),L=new Float64Array(5);
  for(let i=0;i<N;i++){for(let b=0;b<5;b++)L[b]=ED.pos[EKEY[b]][i]||0;let t=0;
    for(let p=0;p<10;p++){let d=Math.abs(L[BDIJ[p][0]]-L[BDIJ[p][1]])%360;if(d>180)d=360-d;P[p][i]=Math.round(d);t+=d}T[i]=Math.round(t);
    const s=[...L].sort((a,b)=>a-b);let m=360;for(let k=0;k<5;k++){const a=((s[(k+4)%5]-s[k])%360+360)%360;if(a<m)m=a}ST[i]=Math.max(0,Math.min(1,(120-m)/120));
    let o=0,tr=0,sx=0;for(let p=0;p<10;p++){const v=P[p][i];if(v>=160)o++;else if(v>=110&&v<=140)tr++;else if(v>=50&&v<=80)sx++}
    CE[i]=o>=1&&tr>=2&&sx>=2?1:o>=1&&(tr>=1&&sx>=2||tr>=2&&sx>=1)?.7:o>=1&&tr+sx>=3?.4:0;
    if(CE[i]>=.4){const ob=[];for(let p=0;p<10;p++){const v=P[p][i];if(v>=165)ob.push(Math.abs(v-180));else if(v>=112&&v<=128)ob.push(Math.abs(v-120));else if(v>=52&&v<=68)ob.push(Math.abs(v-60))}if(ob.length>=4){ob.sort((a,b)=>a-b);VO[i]=Math.max(0,Math.min(1,1-ob[3]/10))}}}
  BD={P,ST,CE,VO,T,N}}
const bdVis=p=>!BDOFF.has(p);
function eLevel(e,y){const z=SAR&&SAR[e.k+e.S];if(!z)return 1;const f=(y-z.ea)/Math.max(1,z.eb-z.ea),sol=e.k==='s',tot=e.t==='t'||e.t==='h',ann=e.t==='a',mat=f>.22&&f<.78,pk=f>.35&&f<.65,ap=f>.42&&f<.58,val=y>=ED.y0&&y<=ED.y1&&bN(y)<25;
  if(sol&&tot&&pk&&val)return 5;if(!sol&&tot&&ap&&val)return 5;if(sol&&tot&&mat)return 4;if(tot&&mat&&val)return 4;if(sol&&tot)return 3;if(sol&&ann&&mat)return 3;if(!sol&&tot&&pk)return 3;if(!sol&&tot)return 2;if(sol&&ann)return 2;if(pk)return 2;return 1}
function bdView(){const now=new Date().getFullYear();if(BDV.a==null){BDV={a:now-250,b:Math.min(ED.y1,now+74)}}return BDV}
function bdClamp(a,b){let s=Math.max(20,Math.min(ED.y1-ED.y0,b-a));if(a<ED.y0){a=ED.y0}if(a+s>ED.y1)a=ED.y1-s;BDV={a,b:a+s}}
function bdHTML(){const v=bdView(),s=Math.round(v.b-v.a);
  const R=[['50','50a'],['200','200a'],['500','500a'],['2000','2 mil'],['all','tudo']];
  return `<section class="sk-card bdk"><div class="bd-h"><h4>Índice decomposto</h4><span>${fYr(Math.round(v.a))} → ${fYr(Math.round(v.b))} · ${s} anos</span></div>
  <div class="egr bd-r">${R.map(([k,n])=>`<button data-bdr="${k}">${n}</button>`).join('')}<button data-bdr="now">hoje</button><span class="bd-sp"></span>${[['stack','Empilhado'],['lines','Ciclos']].map(([k,n])=>`<button data-bdm="${k}" class="${BDMODE===k?'on':''}">${n}</button>`).join('')}</div><div class="egr bd-r"><span class="bd-lb">cor:</span>${[['el','elemento do signo'],['par','um por par']].map(([k,n])=>`<button data-bdcol="${k}" class="${bdCol()===k?'on':''}">${n}</button>`).join('')}${BDCOL?'':'<span class="bd-lb">(automático: elemento com até 3 pares)</span>'}</div>
  <div class="bd-w"><canvas id="bdc"></canvas></div>
  <div class="bd-lg">${BDL.map((n,p)=>`<button data-bdp="${p}" class="${bdVis(p)?'on':''}" style="--c:${BDC[p]}"><i></i>${n}</button>`).join('')}</div>
  <div class="egr bd-o"><button data-bdq="all">todos</button><button data-bdq="heavy">só os 3 pesados</button><button data-bdq="none">limpar</button><span class="bd-sp"></span>${[['st','⚠ Stellium'],['ce','✦ Cesta'],['ecl','☀☾ Eclipses']].map(([k,n])=>`<button data-bdo="${k}" class="${BDOV[k]?'on':''}">${n}</button>`).join('')}</div>
  <div id="bdi" class="bdi">${bdInfo()}</div>
  <p class="how">Arraste para andar no tempo; pinça, roda do mouse ou os botões para aproximar. Toque num ponto para ver o ano. ${BDMODE==='stack'?'Empilhado: cada camada é a distância de um par (contorno na cor do par); a altura total é o índice. Vales = planetas juntos. Com "cor: elemento", cada ciclo fica pintado com o elemento do signo onde nasceu a conjunção, e o signo aparece no ponto exato do encontro.':'Ciclos: cada linha é a distância entre dois planetas, de 0° (conjunção, embaixo) a 180° (oposição, em cima).'} Marcas na base: conjunções dos pares ligados (●) e oposições (○); de longe só aparecem as dos ciclos mais lentos. Segunda linha: eclipses mais fortes, ☀ laranja e ☾ azul (⚡ = gatilho: total no auge da família num ano de vale). Faixas no topo: <b style="color:#e8804a">stellium</b> (lentos aglomerados) e <b style="color:#e8c04a">cesta</b> (oposição amparada por trígonos e sextis).</p></section>`}
function bdInfo(){if(BDCUR==null)return '<p class="how">Toque no gráfico para ler um ano.</p>';const y=BDCUR,i=y-ED.y0,v=bN(y);
  const it=[];for(let p=0;p<10;p++){if(!bdVis(p))continue;const d=BD.P[p][i],b=BDA.reduce((q,m)=>Math.abs(m[0]-d)<Math.abs(q[0]-d)?m:q);it.push({p,d,b,o:Math.abs(b[0]-d)})}
  it.sort((a,b)=>a.o-b.o);
  const fl=[];if(BD.ST[i]>.3)fl.push(`<span class="bdf st">⚠ stellium ${Math.round(BD.ST[i]*100)}%</span>`);if(BD.CE[i]>0)fl.push(`<span class="bdf ce">✦ cesta${BD.VO[i]>=.7?' · alta voltagem':''}</span>`);
  const E=SAR?eclY(y).map(e=>({e,l:eLevel(e,y)})).filter(x=>x.l>=3):[];if(E.length)fl.push(...E.map(x=>`<span class="bdf ec">${x.e.k==='s'?'☀':'☾'} ${TNM[x.e.t]} ${x.l===5?'⚡':x.l===4?'★':'●'}</span>`));
  return `<div class="bdi-h"><b>${fYr(y)}</b><span style="color:${bCol(v)}">índice ${v} · ${bWord(v)}</span><button class="efy" data-y="${y}">abrir o ano ›</button></div>${fl.length?`<div class="bdi-f">${fl.join('')}</div>`:''}
  <div class="bdi-l">${it.map(x=>`<div><i style="background:${BDC[x.p]}"></i><b>${BDL[x.p]}</b><span>${x.d}°</span><em>${x.o<8?x.b[1]+(x.o<3?' exato':''):''}</em><small>${BDM[x.p][bdAspI(x.d)]}</small></div>`).join('')}</div>`}
function bdDraw(){const cv=$('bdc');if(!cv||!BD)return;const wr=cv.parentNode,W=wr.clientWidth,H=wr.clientHeight,dpr=window.devicePixelRatio||1;cv.width=W*dpr;cv.height=H*dpr;cv.style.width=W+'px';cv.style.height=H+'px';
  const c=cv.getContext('2d');c.setTransform(dpr,0,0,dpr,0,0);c.clearRect(0,0,W,H);const ML=34,MR=8,MT=16,MB=46,pW=W-ML-MR,pH=H-MT-MB,{a,b}=bdView(),s=b-a,X=y=>ML+(y-a)/s*pW;
  c.fillStyle='#070a16';c.fillRect(0,0,W,H);
  // amostras: 1 por pixel (no máximo 1 por ano); em cada coluna pega o ano mais concentrado
  const xs=[],n=Math.min(pW,Math.ceil(s)+1);for(let k=0;k<=n;k++){const y0=a+k/n*s,y1=a+(k+1)/n*s;let best=-1,bv=1e9;for(let y=Math.floor(y0);y<=Math.max(Math.floor(y0),Math.ceil(y1)-1);y++){const i=y-ED.y0;if(i<0||i>=BD.N)continue;let t=0;for(let p=0;p<10;p++)if(bdVis(p))t+=BD.P[p][i];if(t<bv){bv=t;best=i}}if(best>=0)xs.push([ML+k/n*pW,best])}
  c.font='9px Inter,sans-serif';c.textAlign='right';c.textBaseline='middle';
  if(BDMODE==='stack'){let mx=0;for(const [,i] of xs){let t=0;for(let p=0;p<10;p++)if(bdVis(p))t+=BD.P[p][i];if(t>mx)mx=t}mx=Math.max(60,mx*1.06);const Y=v=>MT+pH-v/mx*pH;
    const st=mx>900?300:mx>400?100:mx>150?50:30;for(let v=0;v<=mx;v+=st){c.strokeStyle='rgba(255,255,255,.05)';c.beginPath();c.moveTo(ML,Y(v));c.lineTo(W-MR,Y(v));c.stroke();c.fillStyle='#5a6080';c.fillText(v+'°',ML-4,Y(v))}
    const base=new Float32Array(xs.length);BASES={};for(let p=0;p<10;p++){if(!bdVis(p))continue;BASES[p]=base.slice();
      if(bdCol()==='el'){const el=xs.map(([,i])=>{const s=bdEl(p,ED.y0+i);return s==null?-1:s%4});let k0=0;while(k0<xs.length){let k1=k0;while(k1+1<xs.length&&el[k1+1]===el[k0])k1++;const ke=Math.min(xs.length-1,k1+1);c.beginPath();for(let k=k0;k<=ke;k++){const y=Y(base[k]+BD.P[p][xs[k][1]]);k===k0?c.moveTo(xs[k][0],y):c.lineTo(xs[k][0],y)}for(let k=ke;k>=k0;k--)c.lineTo(xs[k][0],Y(base[k]));c.closePath();c.fillStyle=(el[k0]<0?'#666666':ELC[el[k0]])+'d8';c.fill();k0=k1+1}
        c.beginPath();xs.forEach(([x,i],k)=>{const y=Y(base[k]+BD.P[p][i]);k?c.lineTo(x,y):c.moveTo(x,y)});c.strokeStyle=BDC[p];c.lineWidth=1.2;c.stroke();c.lineWidth=1}
      else{c.beginPath();xs.forEach(([x,i],k)=>{const y=Y(base[k]+BD.P[p][i]);k?c.lineTo(x,y):c.moveTo(x,y)});for(let k=xs.length-1;k>=0;k--)c.lineTo(xs[k][0],Y(base[k]));c.closePath();c.fillStyle=BDC[p]+'c8';c.fill()}
      xs.forEach(([,i],k)=>base[k]+=BD.P[p][i])}BYF=Y;
    c.beginPath();xs.forEach(([x],k)=>{const y=Y(base[k]);k?c.lineTo(x,y):c.moveTo(x,y)});c.strokeStyle='rgba(255,240,200,.85)';c.lineWidth=1.2;c.stroke();c.lineWidth=1}
  else{const Y=v=>MT+pH-v/180*pH;BDA.forEach(([d,g])=>{c.strokeStyle=d%180?'rgba(255,255,255,.05)':'rgba(255,255,255,.12)';c.beginPath();c.moveTo(ML,Y(d));c.lineTo(W-MR,Y(d));c.stroke();c.fillStyle='#8088a8';c.font='11px serif';c.fillText(g,ML-6,Y(d))});
    for(let p=0;p<10;p++){if(!bdVis(p))continue;c.lineWidth=p>=7?2.2:1.5;if(bdCol()==='el'){let prev=null;xs.forEach(([x,i],k)=>{const s=bdEl(p,ED.y0+i),col=s==null?'#888':ELC[s%4],y=Y(BD.P[p][i]);if(prev){c.beginPath();c.moveTo(prev[0],prev[1]);c.lineTo(x,y);c.strokeStyle=col;c.stroke()}prev=[x,y]})}else{c.beginPath();xs.forEach(([x,i],k)=>{const y=Y(BD.P[p][i]);k?c.lineTo(x,y):c.moveTo(x,y)});c.strokeStyle=BDC[p];c.stroke()}}c.lineWidth=1;BASES=null;BYF=Y}
  // faixas do topo: stellium e cesta
  if(BDOV.st||BDOV.ce)xs.forEach(([x,i],k)=>{const w=(xs[k+1]?xs[k+1][0]:x+1)-x+.5;if(BDOV.st&&BD.ST[i]>.15){c.fillStyle=`rgba(232,128,74,${BD.ST[i]})`;c.fillRect(x,2,w,5)}if(BDOV.ce&&BD.CE[i]>0){c.fillStyle=BD.VO[i]>=.7?'#ffd84a':`rgba(232,192,74,${BD.CE[i]*.8})`;c.fillRect(x,8,w,4)}});
  // eixo de anos
  const yb=H-MB;c.strokeStyle='rgba(255,255,255,.15)';c.beginPath();c.moveTo(ML,yb);c.lineTo(W-MR,yb);c.stroke();
  const tk=[1,2,5,10,20,25,50,100,200,250,500,1000,2000].find(t=>pW/(s/t)>=58)||5000;c.textAlign='center';c.textBaseline='top';c.font='10px Inter,sans-serif';c.fillStyle='#7a80a0';
  for(let y=Math.ceil(a/tk)*tk;y<=b;y+=tk){const x=X(y);c.fillRect(x,yb,1,3);c.fillText(y<0?(-y)+' a.C.':String(y),x,yb+30)}
  // conjunções dos pares ligados
  const GL=[];ED.ev.forEach(e=>{if(e[2]<a||e[2]>b)return;const p=BDP.indexOf(e[0]);if(p<0||!bdVis(p))return;if(bdNV()>3&&p<(s>3000?9:s>1000?7:s>150?4:0))return;if(e[1]&&s>600)return;const x=X(e[2]),r=p>=7?4:p>=4?3:2.2,yy=Math.floor(e[2]),sg=Math.floor((((e[3]-eAy(Math.max(ED.y0,Math.min(ED.y1,yy))))%360+360)%360)/30),ec=ELC[sg%4];c.beginPath();c.arc(x,yb+9,r,0,7);if(e[1]){c.strokeStyle=ec;c.stroke()}else{c.fillStyle=ec;c.fill();GL.push({x,p,s:sg,y:e[2]})}});
  // signo no ponto exato da conjunção
  {GL.sort((u,v)=>u.x-v.x);let lx=-99;const R=11;GL.forEach(g=>{if(g.x-lx<2*R+2)return;let yy;if(BASES&&BASES[g.p]){let kk=0,bd=1e9;xs.forEach(([x],k)=>{const d=Math.abs(x-g.x);if(d<bd){bd=d;kk=k}});yy=BYF(BASES[g.p][kk])}else yy=BYF(0);yy=Math.min(yb-R-1,Math.max(MT+R,yy-R-2));
    c.beginPath();c.arc(g.x,yy,R,0,7);c.fillStyle=ELC[g.s%4];c.fill();c.strokeStyle='#fff';c.lineWidth=1.2;c.stroke();c.lineWidth=1;const im=bdImg(g.s);if(im.complete&&im.naturalWidth)c.drawImage(im,g.x-R+2,yy-R+2,2*R-4,2*R-4);else{c.fillStyle='#fff';c.font='bold 9px Inter';c.textAlign='center';c.textBaseline='middle';c.fillText(SG[g.s].slice(0,3),g.x,yy)}
    if(pW/(s)>3){c.fillStyle='#e8e2cc';c.font='10px Inter,sans-serif';c.textAlign='center';c.textBaseline='bottom';c.fillText(SG[g.s],g.x,yy-R-1)}lx=g.x})}
  // eclipses (só com zoom)
  if(BDOV.ecl&&SAR&&s<=600){const th=s<=40?2:s<=100?3:s<=150?4:5;for(let y=Math.ceil(a);y<=b;y++){eclY(y).forEach(e=>{const l=eLevel(e,y);if(l<th)return;const x=X(y+(e.m-.5)/12);c.fillStyle=e.k==='s'?'#ffb040':'#8aa0ff';c.globalAlpha=.35+l*.13;c.beginPath();c.arc(x,yb+20,l>=4?2.6:1.7,0,7);c.fill();c.globalAlpha=1;if(l===5){c.fillStyle='#ffd84a';c.font='bold 12px sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText('⚡',x,yb+20)}})}}
  // hoje e cursor
  const now=new Date().getFullYear();if(now>=a&&now<=b){c.strokeStyle='#f2c94c';c.lineWidth=1.2;c.beginPath();c.moveTo(X(now),MT);c.lineTo(X(now),yb);c.stroke();c.lineWidth=1}
  if(BDCUR!=null&&BDCUR>=a&&BDCUR<=b){const x=X(BDCUR);c.setLineDash([3,3]);c.strokeStyle='rgba(255,255,255,.6)';c.beginPath();c.moveTo(x,MT);c.lineTo(x,yb);c.stroke();c.setLineDash([]);c.fillStyle='#fff';c.font='bold 10px Inter,sans-serif';c.textAlign='center';c.textBaseline='bottom';c.fillText(fYr(BDCUR),Math.max(ML+14,Math.min(W-MR-14,x)),MT-2)}
  if(!SAR&&BDOV.ecl&&s<=600)eclLoad().then(()=>bdDraw());
  const hd=document.querySelector('.bd-h span');if(hd)hd.textContent=`${fYr(Math.round(a))} → ${fYr(Math.round(b))} · ${Math.round(s)} anos`}
function bdMount(){const cv=$('bdc');if(!cv)return;bdBuild();bdDraw();const pts=new Map();let st=null,moved=0;
  const yAt=cx=>{const r=cv.getBoundingClientRect(),ML=34,pW=r.width-42,{a,b}=BDV;return a+(cx-r.left-ML)/pW*(b-a)};
  const setCur=cx=>{const y=Math.round(yAt(cx));if(y<ED.y0||y>ED.y1)return;BDCUR=y;$('bdi').innerHTML=bdInfo();bdDraw()};
  cv.addEventListener('pointerdown',e=>{cv.setPointerCapture(e.pointerId);pts.set(e.pointerId,e.clientX);moved=0;st={v:{...BDV},p:new Map(pts)}});
  cv.addEventListener('pointermove',e=>{if(!pts.has(e.pointerId)){if(e.pointerType==='mouse')setCur(e.clientX);return}pts.set(e.pointerId,e.clientX);const r=cv.getBoundingClientRect(),pW=r.width-42;
    if(pts.size===1&&st.p.size===1){const dx=e.clientX-[...st.p.values()][0];moved=Math.max(moved,Math.abs(dx));if(moved>6){const sp=st.v.b-st.v.a;bdClamp(st.v.a-dx/pW*sp,st.v.b-dx/pW*sp);bdDraw()}}
    else if(pts.size>=2&&st.p.size>=2){moved=99;const A0=[...st.p.values()],A1=[...pts.values()],d0=Math.abs(A0[0]-A0[1])||1,d1=Math.abs(A1[0]-A1[1])||1,mid=(A0[0]+A0[1])/2,sp=st.v.b-st.v.a,ym=st.v.a+(mid-r.left-34)/pW*sp,ns=sp*d0/d1,f=(ym-st.v.a)/sp;bdClamp(ym-f*ns,ym-f*ns+ns);bdDraw()}});
  const up=e=>{if(!pts.has(e.pointerId))return;const single=pts.size===1&&st&&st.p.size===1;pts.delete(e.pointerId);if(single&&moved<6)setCur(e.clientX);st={v:{...BDV},p:new Map(pts)}};
  cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);
  cv.addEventListener('wheel',e=>{e.preventDefault();const ym=yAt(e.clientX),{a,b}=BDV,k=e.deltaY<0?1/1.25:1.25,f=(ym-a)/(b-a),ns=(b-a)*k;bdClamp(ym-f*ns,ym-f*ns+ns);bdDraw()},{passive:false})}
addEventListener('resize',()=>{if($('bdc'))bdDraw()});
$('erb').addEventListener('click',e=>{const t=e.target;
  const r=t.closest('[data-bdr]');if(r){const k=r.dataset.bdr,now=new Date().getFullYear(),{a,b}=bdView(),m=BDCUR!=null&&BDCUR>=a&&BDCUR<=b?BDCUR:(a+b)/2;
    if(k==='all')BDV={a:ED.y0,b:ED.y1};else if(k==='now'){const s=b-a;bdClamp(now-s*.75,now+s*.25)}else{const s=+k;bdClamp(m-s/2,m+s/2)}bdDraw();return}
  const cl=t.closest('[data-bdcol]');if(cl){BDCOL=cl.dataset.bdcol;return drawIndice()}
  const m=t.closest('[data-bdm]');if(m){BDMODE=m.dataset.bdm;return drawIndice()}
  const p=t.closest('[data-bdp]');if(p){const v=+p.dataset.bdp;BDOFF.has(v)?BDOFF.delete(v):BDOFF.add(v);if(!BDCOL){const sy=$('eras').scrollTop;drawIndice();$('eras').scrollTop=sy;return}p.classList.toggle('on',bdVis(v));if(BDCUR!=null)$('bdi').innerHTML=bdInfo();bdDraw();return}
  const q=t.closest('[data-bdq]');if(q){const v=q.dataset.bdq;BDOFF=new Set(v==='all'?[]:v==='heavy'?[0,1,2,3,4,5,6]:[0,1,2,3,4,5,6,7,8,9]);return drawIndice()}
  const o=t.closest('[data-bdo]');if(o){const v=o.dataset.bdo;BDOV[v]=BDOV[v]?0:1;o.classList.toggle('on',!!BDOV[v]);if(v==='ecl'&&BDOV.ecl)eclLoad().then(bdDraw);bdDraw();return}});
