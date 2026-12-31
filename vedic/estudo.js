/* KOSMOS · Estudo — camada de navegação mobile-first sobre o livro de Nakshatras e a Matrix.
   Não altera nem remove conteúdo: reorganiza a navegação em cima do DOM existente.
   Prévia: os seletores "modo" deixam o Gui escolher entre as opções (fica salvo no aparelho). */
(function(){
if(window.__ESTUDO)return;window.__ESTUDO=1;
const $=s=>document.querySelector(s),LS=(k,v)=>{try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v)}catch(e){}};
const esc=t=>String(t==null?'':t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const pad=i=>String(i).padStart(2,'0');
const capa=i=>'img/nb'+pad(i)+'-capa.webp',mini=i=>'img/nb'+pad(i)+'-roda.webp',rmini=i=>'img/rishi-'+i+'-mini.webp';
const OW=[['#efc673','#9a6a10'],['#e6d1a8','#8a6c3a'],['#d9cfee','#6a5a94'],['#f1eefb','#8b80b8']];
let IDXMODE=LS('es.idx')||'onda',SECMODE=LS('es.sec')||'abas',MXMODE='pick',ONDA=+(LS('es.onda')||0);

/* ───────── CSS ───────── */
const css=`
.view#v-matrix.on{flex-direction:column;align-items:stretch}#v-matrix>.es-sub,#v-matrix>.es-pane{width:100%;box-sizing:border-box;flex:0 0 auto}#v-matrix>#esMxPane.on{flex:1 1 auto;display:flex;flex-direction:column;min-height:0}#v-matrix>#esMxPane>.app{flex:1 1 auto}
.es-sub{display:flex;gap:6px;padding:10px 12px 0;max-width:1100px;margin:0 auto}
.es-sub button{flex:1;border:1px solid #d9cfb8;background:#fff;color:#5b513e;border-radius:12px;padding:10px 8px;font:600 14px Inter,system-ui,sans-serif;cursor:pointer}
.es-sub button.on{background:#2b2416;color:#f3e6c4;border-color:#2b2416}
.es-pane{display:none}.es-pane.on{display:block}
.es-wrap{max-width:1100px;margin:0 auto;padding:12px}
.es-h{display:flex;align-items:flex-end;justify-content:space-between;gap:10px;margin:6px 2px 10px}
.es-h h2{font:600 1.5rem 'Crimson Pro',Georgia,serif;margin:0;color:#2b2416}.es-h p{margin:2px 0 0;color:#7a705c;font-size:.85rem}
.es-mode{display:flex;align-items:center;gap:6px;flex-wrap:wrap;margin:0 2px 12px;font:600 11px Inter,system-ui,sans-serif;color:#9a8f78;letter-spacing:.06em;text-transform:uppercase}
.es-mode .seg{display:inline-flex;background:#efe9db;border-radius:999px;padding:3px;gap:2px}
.es-mode .seg button{border:0;background:none;border-radius:999px;padding:6px 11px;font:600 12px Inter,system-ui,sans-serif;color:#6d6250;cursor:pointer;text-transform:none;letter-spacing:0}
.es-mode .seg button.on{background:#7a5c00;color:#fff}
.es-lnk{border:1px solid #d9cfb8;background:#fff;border-radius:999px;padding:7px 12px;font:600 12.5px Inter,system-ui,sans-serif;color:#7a5c00;cursor:pointer;white-space:nowrap}
/* índice: uma onda por vez */
.es-ondas{display:grid;grid-template-columns:repeat(4,1fr);gap:6px;margin-bottom:10px}
.es-ondas button{border:1px solid #e6dcc4;background:#fff;border-radius:12px;padding:8px 6px;text-align:left;cursor:pointer;font-family:inherit;color:inherit}
.es-ondas button .k{display:block;font:600 10px Inter,system-ui,sans-serif;letter-spacing:.1em;text-transform:uppercase;color:#a39a86}
.es-ondas button .n{display:block;font:600 1rem 'Crimson Pro',Georgia,serif;color:#2b2416;line-height:1.1}
.es-ondas button.on{border-color:#7a5c00;background:#fbf3dc;box-shadow:0 0 0 1px #7a5c00 inset}
.es-od{margin:-2px 2px 12px;color:#6d6250;font-size:.86rem;font-style:italic;font-family:'Crimson Pro',Georgia,serif}
.es-list{display:grid;gap:8px}
.es-row{display:grid;grid-template-columns:92px minmax(0,1fr);gap:8px;align-items:stretch}
.es-rs{border:0;background:#fff;border-left:4px solid var(--rc);border-radius:10px;padding:8px 6px;display:grid;justify-items:center;align-content:center;gap:3px;text-align:center;cursor:pointer;font-family:inherit;color:inherit}
.es-rs img{width:46px;height:46px;border-radius:50%;object-fit:cover;box-shadow:0 0 0 2px var(--rc)}
.es-rs b{font:700 .95rem 'Crimson Pro',Georgia,serif}.es-rs small{font-size:.68rem;color:var(--rc);font-weight:600;line-height:1.15}
.es-nk{border:1px solid #e6dcc4;background:#fff;border-radius:12px;padding:6px;display:grid;grid-template-columns:78px minmax(0,1fr);gap:10px;align-items:center;text-align:left;cursor:pointer;font-family:inherit;color:inherit}
.es-nk img{width:78px;height:78px;border-radius:12px;object-fit:contain;background:#f6efe0;padding:12px;box-sizing:border-box;display:block;box-shadow:inset 0 0 0 1px #eadfc6}
.es-nk.now img{background:#e8f0f8;box-shadow:inset 0 0 0 1px #b9cfe4}
.es-nk .no{font-size:.68rem;color:#8a6d1e;font-weight:600}.es-nk .nm{font:600 1.15rem 'Crimson Pro',Georgia,serif;color:#7a5c00;line-height:1.1}
.es-nk .ess{font-size:.78rem;color:#6d6250;line-height:1.35;margin-top:2px}
.es-nk.abh{background:linear-gradient(135deg,#fff8e2,#f3e3b0);border-style:dashed;border-color:#cfae5a}.es-nk.abh .st{width:78px;height:78px;border-radius:12px;background:#f6efe0;color:#4a3a12;box-shadow:inset 0 0 0 1px #e3cf96;display:grid;place-items:center;font-size:1.8rem}
.es-nk.now{box-shadow:0 0 0 2px #2d5f96 inset}.es-nk .nw{display:inline-block;margin-left:6px;background:#2d5f96;color:#fff;border-radius:999px;padding:1px 7px;font-size:.62rem;font-weight:700;vertical-align:2px}
/* índice: grade completa com coluna fixa */
.es-grid{overflow-x:auto;-webkit-overflow-scrolling:touch;border-radius:12px;padding-bottom:4px}
.es-gt{display:grid;grid-template-columns:86px repeat(4,112px);gap:6px;min-width:max-content}
.es-gt .hd{font:600 .8rem 'Crimson Pro',Georgia,serif;color:#2b2416;padding:2px 4px 6px;border-bottom:2px solid #e6dcc4}.es-gt .hd small{display:block;font:600 9px Inter,system-ui,sans-serif;letter-spacing:.1em;color:#a39a86;text-transform:uppercase}
.es-gt .cn{position:sticky;left:0;z-index:2;background:#f4f1ea}
.es-gt .es-rs{position:sticky;left:0;z-index:2;padding:6px 4px;box-shadow:4px 0 8px -6px #0003}
.es-gt .es-rs img{width:36px;height:36px}
.es-gt .es-nk{grid-template-columns:1fr;text-align:center;gap:4px;padding:4px}
.es-gt .es-nk img,.es-gt .es-nk.abh .st{width:100%;height:auto;aspect-ratio:1;padding:16%}
.es-gt .es-nk .ess{display:none}.es-gt .es-nk .nm{font-size:.92rem}
@media(min-width:1000px){.es-gt{grid-template-columns:150px repeat(4,minmax(0,1fr));min-width:0}.es-grid{overflow:visible}.es-gt .es-nk .ess{display:block}}
.es-ondas button{background:color-mix(in srgb,var(--of) 35%,#fff);border-color:color-mix(in srgb,var(--os) 35%,#fff)}
.es-ondas button .k{color:var(--os)}
.es-ondas button.on{background:var(--of);border-color:var(--os);box-shadow:0 0 0 1.5px var(--os) inset}
.es-nk{border-left:4px solid var(--os,#e6dcc4)}
.es-nk img,.es-nk.abh .st{background:var(--of,#f6efe0)!important;box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--os) 45%,transparent)!important}
.es-nk.now img{box-shadow:inset 0 0 0 2px #2d5f96!important}
.es-gt .hd{border-bottom:3px solid var(--os,#e6dcc4);background:color-mix(in srgb,var(--of,#fff) 40%,transparent);border-radius:8px 8px 0 0;padding-left:6px}
.es-gt .hd small{color:var(--os,#a39a86)}
.es-gt .hd.cn{background:#f4f1ea;border-bottom-color:#e6dcc4}
.es-gt .es-nk{border-left-width:1px;border-top:3px solid var(--os,#e6dcc4)}
.es-od{border-left:3px solid var(--os,#c9b58a);padding-left:8px}
/* página do nakshatra */
#nkModal .es-bar{position:sticky;top:0;z-index:30;margin:-4px -4px 12px;padding:8px 6px;background:rgba(244,241,234,.97);backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);border-bottom:1px solid #e6dcc4}
#nkModal .es-nav{display:grid;grid-template-columns:44px minmax(0,1fr) 44px;align-items:center;gap:6px}
#nkModal .es-nav button{height:40px;border-radius:12px;border:1px solid #d9cfb8;background:#fff;font-size:20px;color:#5b513e;cursor:pointer}
#nkModal .es-nav .t{text-align:center;line-height:1.1}#nkModal .es-nav .t b{font:600 1.1rem 'Crimson Pro',Georgia,serif;color:#2b2416}#nkModal .es-nav .t small{display:block;font-size:.7rem;color:#8a7f68}
#nkModal .es-chips{display:flex;gap:6px;overflow-x:auto;scrollbar-width:none;margin-top:8px;padding-bottom:2px}#nkModal .es-chips::-webkit-scrollbar{display:none}
#nkModal .es-chips button{flex:0 0 auto;border:1px solid #d9cfb8;background:#fff;color:#5b513e;border-radius:999px;padding:7px 12px;font:600 13px Inter,system-ui,sans-serif;cursor:pointer}
#nkModal .es-chips button.on{background:#2b2416;color:#f3e6c4;border-color:#2b2416}
#nkModal .es-pm{display:flex;justify-content:flex-end;gap:6px;align-items:center;margin-top:6px;font:600 10px Inter,system-ui,sans-serif;color:#9a8f78;letter-spacing:.06em;text-transform:uppercase}
#nkModal .es-pm .seg{display:inline-flex;background:#efe9db;border-radius:999px;padding:2px}
#nkModal .es-pm .seg button{border:0;background:none;border-radius:999px;padding:4px 9px;font:600 11px Inter,system-ui,sans-serif;color:#6d6250;cursor:pointer;text-transform:none;letter-spacing:0}
#nkModal .es-pm .seg button.on{background:#7a5c00;color:#fff}
/* hero compacto: imagem pequena ao lado do nome (toque amplia) */
#nkModal .nakbody.es-on .hero-x{display:grid;grid-template-columns:112px minmax(0,1fr);gap:12px;align-items:start}
#nkModal .nakbody.es-on .hero-x>.hx-img{grid-row:1;width:112px}#nkModal .nakbody.es-on .hero-x>.hx-img img{width:112px;height:112px;object-fit:cover;border-radius:12px;cursor:zoom-in}
#nkModal .nakbody.es-on .hero-x>.hx-img.big{grid-column:1/-1;width:auto}#nkModal .nakbody.es-on .hero-x>.hx-img.big img{width:100%;height:auto;cursor:zoom-out}
#nkModal .nakbody.es-on .hero-x>.hx-info{display:contents}
#nkModal .nakbody.es-on .hero-x .hx-head{grid-column:2;grid-row:1;margin:0;padding:10px 12px}
#nkModal .nakbody.es-on .hero-x .hx-head .hx-num{font-size:2.2rem}
#nkModal .nakbody.es-on .hero-x>.hx-info>.hx-box:not(.hx-head),#nkModal .nakbody.es-on .hero-x>.hx-chips{grid-column:1/-1}
@media(min-width:1000px){#nkModal .nakbody.es-on .hero-x{grid-template-columns:200px minmax(0,1fr)}#nkModal .nakbody.es-on .hero-x>.hx-img,#nkModal .nakbody.es-on .hero-x>.hx-img img{width:200px;height:200px}}
/* modos de seção */
#nkModal .nakbody.es-abas [data-es-g].es-hide{display:none!important}
#nkModal .nakbody.es-abas .grid,#nkModal .nakbody.es-sanf .grid{grid-template-columns:minmax(0,1fr)!important}
#nkModal .nakbody.es-abas .backbtn-inline,#nkModal .nakbody.es-sanf .backbtn-inline{display:none}
#nkModal .nakbody.es-sanf .card.es-sec>*:not(.es-h2):not(:has(.es-h2)){display:none}
#nkModal .nakbody.es-sanf .card.es-sec.es-open>*{display:revert}
#nkModal .nakbody.es-sanf .card.es-sec h2.es-h2{cursor:pointer;position:relative;padding-right:28px;margin-bottom:0}
#nkModal .nakbody.es-sanf .card.es-sec.es-open h2.es-h2{margin-bottom:12px}
#nkModal .nakbody.es-sanf .card.es-sec h2.es-h2::after{content:'▾';position:absolute;right:4px;top:50%;transform:translateY(-50%);font-size:.9rem;color:#a39a86;transition:transform .2s}
#nkModal .nakbody.es-sanf .card.es-sec.es-open h2.es-h2::after{transform:translateY(-50%) rotate(180deg)}
#nkModal .es-swipe{position:fixed;top:50%;z-index:40;width:44px;height:44px;border-radius:50%;background:#2b2416cc;color:#f3e6c4;display:none;place-items:center;font-size:22px;pointer-events:none}
/* matrix: tabela com coluna fixa */
#v-matrix.es-mxtab .mx-wrap{overflow-x:auto;-webkit-overflow-scrolling:touch;padding-left:0!important;padding-right:0!important}#v-matrix.es-mxtab .mx-wrap>.legend,#v-matrix.es-mxtab .mx-wrap>.es-mode{padding-left:12px;padding-right:12px;position:sticky;left:0}
#v-matrix.es-mxtab #mtx th.rh,#v-matrix.es-mxtab #prel th.rh{position:sticky;left:0;z-index:2;background:#efebe2;box-shadow:4px 0 8px -6px #0003}
#v-matrix.es-mxtab #mtx tr:first-child th:first-child,#v-matrix.es-mxtab #prel tr:first-child th:first-child{position:sticky;left:0;z-index:3;background:#f4f1ea}
#v-matrix.es-mxtab #mtx th.rh{min-width:120px;max-width:130px}
/* matrix: escolher planeta ou signo */
#v-matrix.es-mxpick #mtx,#v-matrix.es-mxpick #prel,#v-matrix.es-mxpick #prel~*,#v-matrix.es-mxpick .mx-wrap>h3{display:none!important}
.es-pk .tg{display:inline-flex;background:#efe9db;border-radius:999px;padding:3px;margin-bottom:10px}.es-pk .tg button{border:0;background:none;border-radius:999px;padding:7px 14px;font:600 13px Inter,system-ui,sans-serif;color:#6d6250;cursor:pointer}.es-pk .tg button.on{background:#2b2416;color:#f3e6c4}
.es-pk .ch{display:flex;gap:6px;overflow-x:auto;scrollbar-width:none;padding-bottom:4px;margin-bottom:10px}.es-pk .ch::-webkit-scrollbar{display:none}
.es-pk .ch button{flex:0 0 auto;border:1px solid #d9cfb8;background:#fff;border-radius:12px;padding:7px 10px;font:600 13px Inter,system-ui,sans-serif;color:#5b513e;cursor:pointer;text-align:center;line-height:1.15}.es-pk .ch button small{display:block;font-size:.66rem;color:#9a8f78;font-weight:500}
.es-pk .ch button.on{background:#7a5c00;color:#fff;border-color:#7a5c00}.es-pk .ch button.on small{color:#f3e6c4}
.es-pk .ls{display:grid;gap:6px}
.es-pk .it{display:grid;grid-template-columns:minmax(0,1fr) auto;border-left-width:6px!important;gap:10px;align-items:center;border:1px solid #e6dcc4;background:#fff;border-radius:12px;padding:8px 10px;cursor:pointer;text-align:left;font-family:inherit;color:inherit}
.es-pk .it .l b{font:600 1.02rem 'Crimson Pro',Georgia,serif;color:#2b2416}.es-pk .it .l small{display:block;font-size:.72rem;color:#8a7f68}
.es-pk .it .v{font:600 11.5px Inter,system-ui,sans-serif;letter-spacing:.04em;text-transform:lowercase;color:#7a705c;text-align:right}
.es-pk .it{--c:#b9b0a0;border-color:#e6dcc4;border-left-color:var(--c)}
.es-pk .it .v .ar{font-style:normal;letter-spacing:-1px;margin-right:2px}
.es-pk .it.dg-EX{--c:#e09a10;background:linear-gradient(90deg,#ffd75a,#f6c444);border-color:#eab83a;box-shadow:0 0 0 1px #fff0b0 inset,0 0 12px rgba(255,200,60,.55)}.es-pk .it.dg-EX .v{color:#4a2e00;font-weight:800}.es-pk .it.dg-EX b{color:#3a2500;font-size:1.12rem}
.es-pk .it.dg-DOM{--c:#d6aa2e;background:linear-gradient(90deg,#f2cf6a,#f7e09a);border-color:#e7c25a}.es-pk .it.dg-DOM .v{color:#4f3a00;font-weight:800}.es-pk .it.dg-DOM b{color:#3f2e00}
.es-pk .it.dg-AM{--c:#e2c77a;background:linear-gradient(90deg,#f8ecc4,#fbf4de);border-color:#efe0b2}.es-pk .it.dg-AM .v{color:#6b5310;font-weight:700}
.es-pk .it.dg-NEU{--c:#9aa0aa;background:#eceef1;border-color:#d5d9df}.es-pk .it.dg-NEU .v{color:#4a505a}
.es-pk .it.dg-PTR{--c:#c9ccd2;background:#f3f4f6;border-style:dashed;opacity:.8}
.es-pk .it.dg-INI{--c:#b9bec6;background:rgba(220,223,228,.55);border-color:rgba(200,204,210,.6);opacity:.72}.es-pk .it.dg-INI .v{color:#4a505a}
.es-pk .it.dg-DEB{--c:#c9cdd3;background:rgba(225,228,232,.4);border-color:rgba(205,209,215,.5);opacity:.5}.es-pk .it.dg-DEB .v{color:#3a3f48;font-weight:700}
.es-pk .it.sel{box-shadow:0 0 0 2px #7a5c00 inset}
.es-pk .es-ord{margin:0 2px 10px;font-size:.82rem;color:#7a705c;line-height:1.4}
.es-pk .sec{font:600 10.5px Inter,system-ui,sans-serif;letter-spacing:.1em;text-transform:uppercase;color:#9a8f78;margin:12px 2px 2px}
`;
const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);

/* ───────── aba Estudo ───────── */
function setupEstudo(){
  const tab=[...document.querySelectorAll('.tabs .tab')].find(t=>/matrix/i.test(t.getAttribute('onclick')||''));if(tab)tab.textContent='📚 Estudo';
  const V=$('#v-matrix');if(!V||V.querySelector('.es-sub'))return;
  const app=V.querySelector(':scope>.app');
  const sub=document.createElement('div');sub.className='es-sub';sub.innerHTML='<button type="button" data-p="nak" class="on">✦ Nakshatras</button><button type="button" data-p="mx">▦ Planeta × Signo</button>';
  const pn=document.createElement('div');pn.className='es-pane on';pn.id='esNakPane';pn.innerHTML='<div class="es-wrap" id="esNak"></div>';
  const pm=document.createElement('div');pm.className='es-pane';pm.id='esMxPane';
  V.insertBefore(sub,app);V.insertBefore(pn,app);V.insertBefore(pm,app);pm.appendChild(app);
  const want=LS('es.pane')||'nak';
  sub.onclick=e=>{const b=e.target.closest('button[data-p]');if(!b)return;showPane(b.dataset.p)};
  function showPane(p){sub.querySelectorAll('button').forEach(x=>x.classList.toggle('on',x.dataset.p===p));pn.classList.toggle('on',p==='nak');pm.classList.toggle('on',p==='mx');LS('es.pane',p);if(p==='mx')setupMx()}
  showPane(want);renderIdx();
}

/* nakshatra da Lua agora (aproximação pelo cálculo já usado no app, se existir) */
let _mn=null,_mt=0;function moonNak(){if(Date.now()-_mt<60000&&_mn!=null)return _mn;_mt=Date.now();const L=nvLua(Date.now());_mn=L==null?-1:Math.floor((((L%360)+360)%360)/(360/27));return _mn}

/* ───────── índice: mapa único com lentes ───────── */
let LENS=LS('es.lens')||'onda',LF=null;
const LENSES=[['onda','Ondas'],['div','Divindade'],['gana','Gana × Guna'],['tat','Tattwa'],['yoni','Yoni'],['acao','Ação']];
const GUN={S:['○','Sattva','pureza, clareza'],R:['▲','Rajas','movimento, desejo'],T:['■','Tamas','peso, inércia, ancoragem']};
const LX={onda:'Os 27 em sequência: 4 ondas (colunas) que contam a viagem da alma, cruzadas por 7 Rishis (linhas), cada um com uma frequência. Toque no nome de um Rishi ou de uma onda pra entender.',
 div:'Quem rege cada estrela: a divindade é a intenção por trás da energia. Toque pra ver a força que ela traz.',
 gana:'Gana é o temperamento: como a energia se expressa (linhas). Guna é o combustível: a força que move por dentro (colunas). São independentes — um Deva pode ser Tamas (Pushya) e um Rakshasa pode ser Sattva (Ashlesha). Toque num cruzamento.',
 tat:'Os elementos não caem ao acaso: são cinco blocos seguidos, da matéria mais densa ao espaço mais sutil. As 27 contam a história da energia que nasce na forma e se liberta dela.',
 yoni:'O animal instintivo de cada estrela: o corpo, o desejo, a química. Cada animal tem um par macho/fêmea — toque num bicho da legenda pra acender o par.',
 acao:'Duas perguntas pra cada estrela: pra onde ela olha (↑ cima, → frente, ↓ baixo — a seta) e em que ritmo age (do fixo ao afiado — a cor). É a base do muhurta: escolher o momento certo. Toque numa intenção.'};

const GUNI={S:{n:'Sattva',g:'○',pt:'pureza',sub:'a força da luz',c:'#8a6d1c',bg:'#fffaea',ess:'Harmonia, pureza, luz, verdade e sabedoria. Movido por compaixão, dever moral, busca da verdade, cura, capacidade de sacrifício e purificação espiritual.',alta:'clareza, paciência, altruísmo e sabedoria',baixa:'idealismo paralisante, dependência de aprovação, fanatismo'},
 R:{n:'Rajas',g:'▲',pt:'paixão',sub:'a força do desejo',c:'#b0362a',bg:'#f8e3df',ess:'Ação, paixão, desejo, dinamismo e criação. Movido pela vida no mundo: criar, se relacionar, ambicionar, trocar e desfrutar da matéria.',alta:'ambição saudável, criação artística, empreendedorismo',baixa:'ganância, superficialidade, vaidade, manipulação'},
 T:{n:'Tamas',g:'■',pt:'inércia',sub:'a força da âncora',c:'#2b2838',bg:'#e6e3ec',ess:'Inércia, profundidade, preservação, resistência e dissolução. Não é "ruim": é a força que desacelera, ancora na matéria e destrói o que já caducou.',alta:'meditação profunda, paciência inabalável, resiliência, poder de destruir vícios',baixa:'preguiça, teimosia, apego ao passado, autodestruição'}};
const GGX={DS:['Luz Puríssima','Sabedoria que nasce limpa: paz, ordem cósmica, o divino sem esforço.'],DR:['Ação Inspirada','O céu em movimento: criar com propósito, servir com brilho.'],DT:['Repouso Sagrado','A quietude que guarda o divino: estabilidade, raiz, contemplação.'],
 MS:['Aspiração','O humano que olha pra cima: virtude, empatia, crescimento do espírito.'],MR:['Ambição Viva','A fome de mundo: desejo, esforço diário, conquista e prazer.'],MT:['Apego & Rotina','O peso do hábito: resistência à mudança, conforto que vira casca.'],
 RS:['Luz Disruptiva','A verdade que corta: purificar pelo confronto, iluminar quebrando.'],RR:['Intensidade Ativa','Paixão avassaladora: poder transformador que não pede licença.'],RT:['Sombra Fértil','A densidade máxima: onde a ilusão se quebra mais fundo e a alquimia começa.']};
const INTN=[['dura','Começar pra durar','d',['Dh']],['sobe','Crescer e subir','o',['U']],['fundo','Mergulhar fundo','o',['D']],['move','Mover e viajar','d',['C']],['rapido','Agir rápido','d',['K']],['encanta','Criar e encantar','d',['Md']],['corta','Cortar e encerrar','d',['Ug','T']]];
const GKUTA='Na prática: o Gana da Lua natal (ou do Ascendente) mostra a frequência padrão da pessoa. Na compatibilidade (Gana Kuta), mesmo Gana combina; Deva e Rakshasa juntos pedem mais consciência.';

const lighten=(c,a)=>`color-mix(in srgb,${c} ${a}%,#fff)`;
function yoniOf(i){const Y=(window.__LENS||{}).Y||[];for(const y of Y){if(y[3]===i)return [y,'m'];if(y[4]===i)return [y,'f']}return [null,'']}
const RGC9=['background:#9a6a4c;color:#fff','background:#f1b3cf;color:#4a1a33','background:#f08a24;color:#fff','background:#dfe2ec;color:#2a2c3a','background:#cf3f36;color:#fff','background:#5d6b86;color:#fff','background:#f2cf5b;color:#3a2a00','background:#34407a;color:#fff','background:#3a9d64;color:#fff'];
function lensCell(v){const L=window.__LENS||{};
  if(v==='abh')return `<button type="button" class="lz-c abh" data-abh="1"><span class="lz-s">✦</span><b>Abhijit</b></button>`;
  let st='',bd='',img=mini(v),key='';
  if(LENS==='onda'){const o=OW[Math.floor((v<=20?v:v+1)/7)];st=`background:${o[0]};border-color:${o[1]}`;key='o:'+Math.floor((v<=20?v:v+1)/7)}
  else if(LENS==='div'){img='img/nb'+pad(v)+'-deidade-mini.webp';st='background:#1d1b36;border-color:#3a3256'}
  else if(LENS==='gana'){const g=L.G[v],u=L.U[v],I=L.GINFO[g];st=`background:${I.bg};border-color:${I.c}`;bd=`<i class="lz-b" style="color:${I.c}">${GUN[u][0]}</i>`;key='g:'+g+' u:'+u+' x:'+g+u}
  else if(LENS==='tat'){const I=L.TINFO[L.T[v]];st=`background:${I.bg};border-color:${I.c}`;key='t:'+L.T[v]}
  else if(LENS==='yoni'){const [y,s]=yoniOf(v);st='background:#fbf8f1;border-color:#e2d6bd';bd=y?`<i class="lz-y">${esc(y[2])} ${s==='m'?'♂':'♀'}</i>`:'';key='y:'+(y?y[0]:'')}
  else if(LENS==='acao'){const d=L.DI.find(x=>x[0]===L.D[v]);st=`background:${lighten(d[3],22)};border-color:${d[3]}`;bd=`<i class="lz-b" style="color:${d[3]}">${L.OI[L.O[v]].g}</i>`;key='d:'+L.D[v]+' a:'+L.O[v]+' '+INTN.filter(n=>n[3].includes(n[2]==='d'?L.D[v]:L.O[v])).map(n=>'i:'+n[0]).join(' ')}
  const dim=LF&&!(' '+key+' ').includes(' '+LF+' ');
  return `<button type="button" class="lz-c${LENS==='div'?' dv':''}${dim?' dim':''}${v===moonNak()?' now':''}${natIdx().includes(v)?' me':''}" data-i="${v}" style="${st}"><span class="lz-rg" style="${RGC9[v%9]}">${['Ketu','Vênus','Sol','Lua','Marte','Rahu','Júpiter','Saturno','Mercúrio'][v%9]}</span>${bd}<img src="${img}" alt="" loading="lazy" decoding="async"><b>${esc(NAK27[v])}</b></button>`}
function lensLegend(){const L=window.__LENS||{},cnt=(arr,k)=>arr.filter(x=>x===k).length,b=(k,lab,c,n,sym)=>`<button type="button" data-lf="${k}" class="${LF===k?'on':''}" style="--lc:${c}">${sym?`<i>${sym}</i>`:'<s></s>'}${esc(lab)}<small>${n}</small></button>`,row=(t,x)=>`<div class="lz-lr"><span>${t}</span>${x}</div>`;
  if(LENS==='onda')return row('Onda',(L.CICLOS||[]).map((c,k)=>b('o:'+k,c.n,OW[k][1],k===3?6:7)).join(''));
  if(LENS==='gana'){let m=`<div class="lz-mx"><div class="c0"><small>Guna →</small><small>Gana ↓</small></div>${['S','R','T'].map(u=>`<button type="button" data-lf="u:${u}" class="hu${LF==='u:'+u?' on':''}" style="--lc:${GUNI[u].c};--lb:${GUNI[u].bg}"><i>${GUNI[u].g}</i><b>${GUNI[u].n}</b><small>${GUNI[u].pt}</small></button>`).join('')}`;
    ['D','M','R'].forEach(g=>{const I=L.GINFO[g];m+=`<button type="button" data-lf="g:${g}" class="hg${LF==='g:'+g?' on':''}" style="--lc:${I.c};--lb:${I.bg}"><b>${I.n}</b><small>${I.pt.toLowerCase()}</small></button>`;
      ['S','R','T'].forEach(u=>{const n=L.G.filter((x,i)=>x===g&&L.U[i]===u).length;m+=`<button type="button" data-lf="x:${g}${u}" class="xc${LF==='x:'+g+u?' on':''}" style="--lc:${I.c};--lb:${I.bg}"><i style="color:${GUNI[u].c}">${GUNI[u].g}</i><b>${GGX[g+u][0]}</b><small>${n}</small></button>`})});
    return m+'</div>'}
  if(LENS==='tat'){let k0=0;return `<div class="lz-flow">${['P','J','A','V','K'].map((t,j)=>{const I=L.TINFO[t],n=cnt(L.T,t),r=pad(k0+1)+'–'+pad(k0+n);k0+=n;return (j?'<span class="ar">›</span>':'')+`<button type="button" data-lf="t:${t}" class="${LF==='t:'+t?'on':''}" style="--lc:${I.c};--lb:${I.bg}"><b>${I.n}</b><small>${I.sk}</small><i>${r}</i></button>`}).join('')}</div><div class="lz-ax"><span>denso · forma</span><span>sutil · espaço</span></div>`}
  if(LENS==='yoni'){const YL='img';const sw=`<div class="lz-opt">prévia <span class="seg"><button type="button" data-yl="img" class="${YL==='img'?'on':''}">com bichos</button><button type="button" data-yl="txt" class="${YL==='txt'?'on':''}">só nomes</button></span></div>`;
    if(YL==='img')return `<div class="lz-ya">${L.Y.map(y=>`<button type="button" data-lf="y:${y[0]}" class="${LF==='y:'+y[0]?'on':''}"><img src="img/yoni-${y[0]}-m-mini.webp" alt="" loading="lazy"><b>${esc(y[2])}</b></button>`).join('')}</div>`;
    return sw+`<div class="lz-yt">${L.Y.map(y=>`<button type="button" data-lf="y:${y[0]}" class="${LF==='y:'+y[0]?'on':''}">${esc(y[2])}</button>`).join('')}</div>`}
  if(LENS==='acao')return lzNow()+row('Intenção',INTN.map(n=>b('i:'+n[0],n[1],'#7a5c00',L.D.filter((d,i)=>n[3].includes(n[2]==='d'?d:L.O[i])).length)).join(''))+row('Natureza',L.DI.map(d=>b('d:'+d[0],d[1],d[3],cnt(L.D,d[0]))).join(''))+row('Direção',['U','L','D'].map(o=>b('a:'+o,L.OI[o].n.replace('Voltado para','pra'),'#6d6250',cnt(L.O,o),L.OI[o].g)).join(''));
  return ''}

function natIdx(){try{if(typeof NATAL==='undefined'||!NATAL.Lua)return [];const r=[nvNk(((NATAL.Lua.deg%360)+360)%360)];if(NATAL.ASC!=null)r.push(nvNk(((NATAL.ASC%360)+360)%360));return r}catch(e){return []}}
function natRow(){const n=natIdx();if(!n.length)return '';let who='mapa ativo';try{who=String(NATAL_LBL).split('·').pop().trim()||who}catch(e){}
  return `<div class="lz-me"><span>No mapa de ${esc(who)}:</span><button type="button" data-i="${n[0]}">☽ Lua · ${esc(NAK27[n[0]])}</button>${n[1]!=null?`<button type="button" data-i="${n[1]}">ASC · ${esc(NAK27[n[1]])}</button>`:''}</div>`}
function lzNow(){try{const t=Date.now(),Lm=nvLua(t);if(Lm==null)return '';const i=nvNk(Lm),L=window.__LENS,d=L.DI.find(x=>x[0]===L.D[i]),o=L.OI[L.O[i]];let e=t;for(let k=0;k<200;k++){e+=600000;const l=nvLua(e);if(l==null||nvNk(l)!==i)break}
  return `<button type="button" class="lz-now" data-i="${i}" style="--lc:${d[3]}"><small>☽ Lua agora · até ${nvHm(e)}</small><b>${esc(NAK27[i])} · ${o.g} ${esc(d[1])}</b><span>bom pra ${esc(d[5])}</span></button>`}catch(e){return ''}}
function lzDet(){if(!LF)return '';const L=window.__LENS,[k,v]=LF.split(':');let c='#7a5c00',h='';
  if(k==='o'){const C=L.CICLOS[+v];c=OW[+v][1];h=`<h4>Onda ${+v+1} · ${esc(C.n)} <small>${esc(C.r)}</small></h4><p><i>${esc(C.s)}</i> — ${esc(C.d)}</p>`}
  else if(k==='g'){const I=L.GINFO[v];c=I.c;h=`<h4>${esc(I.n)} <small>${esc(I.pt)} · ${esc(I.sub)}</small></h4><p>${esc(I.ess)}</p><p class="mu">${esc(GKUTA)}</p>`}
  else if(k==='u'){const I=GUNI[v];c=I.c;h=`<h4>${I.g} ${I.n} <small>${I.pt} · ${I.sub}</small></h4><p>${esc(I.ess)}</p><div class="lz-vb"><div><b>vibe alta</b>${esc(I.alta)}</div><div><b>vibe baixa</b>${esc(I.baixa)}</div></div>`}
  else if(k==='x'){const g=L.GINFO[v[0]],u=GUNI[v[1]];c=g.c;h=`<h4>${esc(GGX[v][0])} <small>${esc(g.n)} × ${u.g} ${u.n}</small></h4><p>${esc(GGX[v][1])}</p>`}
  else if(k==='t'){const I=L.TINFO[v];c=I.c;h=`<h4>${esc(I.n)} <small>${esc(I.sk)} Tattwa · ${esc(I.sub)}</small></h4><p>${esc(I.ess)}</p>`}
  else if(k==='y'){const y=L.Y.find(z=>z[0]===v),en=L.Y.find(z=>z[0]===y[5]),nm=x=>x==='abh'?'Abhijit':NAK27[x];c='#8a6c3a';
    h=`<div class="lz-yh"><img src="img/yoni-${v}-m-mini.webp" alt=""><img src="img/yoni-${v}-f-mini.webp" alt=""><h4>${esc(y[2])} <small>${esc(y[1])} Yoni</small></h4></div><p>${esc(y[6])}</p><p><b>Na intimidade:</b> ${esc(y[7])}</p>
     <p><b>♂ ${esc(nm(y[3]))}</b> — ${esc(y[8])}</p><p><b>♀ ${esc(nm(y[4]))}</b> — ${esc(y[9])}</p>${en?`<p class="mu"><b>Inimigo natural:</b> ${esc(en[2])} (${[en[3],en[4]].map(nm).map(esc).join(', ')}). No Yoni Kuta esse encontro vale 0 de 4.</p>`:''}`}
  else if(k==='d'){const d=L.DI.find(x=>x[0]===v);c=d[3];h=`<h4>${esc(d[1])} <small>${esc(d[2])}</small></h4><p>${esc(d[4])}</p><p><b>Bom pra:</b> ${esc(d[5])}.</p>`}
  else if(k==='a'){const o=L.OI[v];c='#6d6250';h=`<h4>${o.g} ${esc(o.n)} <small>${esc(o.sk)}</small></h4><p>${esc(o.t)}</p><p><b>Bom pra:</b> ${esc(o.bom)}.</p>`}
  else if(k==='i'){const n=INTN.find(x=>x[0]===v);h=`<h4>${esc(n[1])}</h4>`+(n[2]==='o'?n[3].map(x=>{const o=L.OI[x];return `<p><b>${o.g} ${esc(o.n)}</b> — ${esc(o.t)}</p>`}):n[3].map(x=>{const d=L.DI.find(z=>z[0]===x);return `<p><b style="color:${d[3]}">${esc(d[1])} · ${esc(d[2])}</b> — ${esc(d[4])} Bom pra ${esc(d[5])}.</p>`})).join('')+'<p class="mu">É a lógica do muhurta: escolher o dia pela estrela onde a Lua está.</p>'}
  return `<div class="lz-det" style="--lc:${c}"><button type="button" class="lz-dx" data-lf="${LF}" aria-label="fechar">×</button>${h}</div>`}
const POLB='<details class="lz-pol"><summary>♂ / ♀ — o que significa a polaridade?</summary><div><p><b>♂ Macho · polo que inicia.</b> Busca, projeta, conquista, direciona o apetite do animal. A força instintiva aparece de forma direta, física, ostensiva.</p><p><b>♀ Fêmea · polo que atrai.</b> Envolve, atrai, sustenta, acolhe. A mesma força aparece de forma sutil, magnética, charmosa, mais interna.</p><p class="mu">Não é o sexo da pessoa: é a polaridade da energia instintiva.</p></div></details>';
function kuta(){const L=window.__LENS,n=natIdx(),a0=n[0]!=null?n[0]:0,opt=v=>NAK27.map((x,i)=>{const [y,s]=yoniOf(i);return `<option value="${i}"${i===v?' selected':''}>${pad(i+1)} · ${esc(x)} — ${y?esc(y[2])+(s==='m'?' ♂':' ♀'):''}</option>`}).join('');
  return `<div class="lz-kt"><h4>Yoni Kuta · compare duas Luas</h4><div class="r"><select id="lzKa">${opt(a0)}</select><span>×</span><select id="lzKb">${opt(3)}</select></div><div id="lzKr" class="res"></div><p class="mu">No Ashta Kuta (os 8 testes de compatibilidade), o Yoni vale até 4 pontos e usa o nakshatra da Lua de cada pessoa.</p></div>`}
function kutaRes(){const a=$('#lzKa'),b=$('#lzKb'),r=$('#lzKr');if(!a||!b||!r)return;const [ya,sa]=yoniOf(+a.value),[yb,sb]=yoniOf(+b.value);let t,c;
  if(ya[0]===yb[0]){c='#3d7d3d';t=`<b>4/4</b> Mesmo animal (${esc(ya[2])}). `+(sa!==sb?'♂ + ♀: o encaixe magnético perfeito. Um polo caça, o outro atrai, e a química flui sozinha.':'Mesma polaridade: mesma linguagem instintiva, mas dois polos iguais. Pode virar disputa de ritmo — ou espelho.')}
  else if(ya[5]===yb[0]||yb[5]===ya[0]){c='#8c1c2c';t=`<b>0/4</b> ${esc(ya[2])} × ${esc(yb[2])}: inimigos naturais. A atração pode existir, mas o instinto de um aciona a defesa do outro.`}
  else{c='#8a6c3a';t=`<b>1–3</b> ${esc(ya[2])} × ${esc(yb[2])}: nem par nem inimigos. A nota exata sai da tabela completa do Yoni Kuta (amigo, neutro ou hostil).`}
  r.style.setProperty('--lc',c);r.innerHTML=t}
document.addEventListener('change',e=>{if(e.target.closest('#lzKa,#lzKb'))kutaRes()});

function renderIdx(){
  const box=$('#esNak');if(!box)return;const L=window.__LENS||{},R=L.RISHIS||[],C=L.CICLOS||[];if(!L.G){box.innerHTML='<p>carregando…</p>';return}
  const SEQ=[];for(let i=0;i<27;i++){SEQ.push(i);if(i===20)SEQ.push('abh')}
  let h=`<div class="es-h"><div><h2>Os 27 Nakshatras</h2><p>escolha uma lente · toque numa estrela</p></div></div>
  <div class="lz-tabs">${LENSES.map(([k,n])=>`<button type="button" data-lens="${k}" class="${k===LENS?'on':''}">${n}</button>`).join('')}</div>
  <p class="lz-x">${esc(LX[LENS])}</p>${LENS==='yoni'?POLB:''}<div class="lz-leg">${lensLegend()}</div>${lzDet()}${natRow()}
  <div class="lz-g"><div class="lz-hc"></div>${C.map((c,k)=>`<button type="button" class="lz-h" data-ow="${k}" style="--os:${OW[k][1]};--of:${OW[k][0]}"><small>${k+1}</small>${esc(c.n)}</button>`).join('')}`;
  for(let ri=0;ri<7;ri++){const r=R[ri]||{};h+=`<button type="button" class="lz-r" data-r="${ri}" style="--rc:${r.c||'#999'}"><img src="${rmini(ri)}" alt="" loading="lazy"><b>${esc(r.n||'')}</b></button>`;for(let k=0;k<4;k++)h+=lensCell(SEQ[k*7+ri])}
  h+=`</div>${LENS==='yoni'?kuta():''}<details class="lz-gal"><summary>🖼 Galeria · símbolos, divindades e Rishis</summary>
   <h4>Símbolos</h4><div class="lz-st">${NAK27.map((n,i)=>`<button type="button" data-i="${i}"><img src="img/nb${pad(i)}-mini.webp" loading="lazy" alt=""><span>${esc(n)}</span></button>`).join('')}</div>
   <h4>Divindades</h4><div class="lz-st">${NAK27.map((n,i)=>`<button type="button" data-i="${i}"><img src="img/nb${pad(i)}-deidade-mini.webp" loading="lazy" alt=""><span>${esc(n)}</span></button>`).join('')}</div>
   <h4>Rishis</h4><div class="lz-st">${R.map((r,i)=>`<button type="button" data-r="${i}"><img src="img/rishi-${i}.webp" loading="lazy" alt=""><span>${esc(r.n)}</span></button>`).join('')}</div></details>`;
  box.innerHTML=h;if(LENS==='yoni')kutaRes()}
/* gaveta */
function sheet(html){let s=$('#lzSheet');if(!s){s=document.createElement('div');s.id='lzSheet';s.innerHTML='<div class="lz-bk"></div><div class="lz-sh"><button type="button" class="lz-x0" aria-label="fechar">×</button><div class="lz-in"></div></div>';document.body.appendChild(s);
  s.querySelector('.lz-bk').onclick=s.querySelector('.lz-x0').onclick=()=>s.classList.remove('on');
  let y0=null;const sh=s.querySelector('.lz-sh');sh.addEventListener('touchstart',e=>{if(sh.scrollTop<=0)y0=e.touches[0].clientY},{passive:true});sh.addEventListener('touchend',e=>{if(y0!=null&&e.changedTouches[0].clientY-y0>80)s.classList.remove('on');y0=null},{passive:true})}
  s.querySelector('.lz-in').innerHTML=html;s.querySelector('.lz-sh').scrollTop=0;s.classList.add('on')}
function nkDeity(i){const nb=document.getElementById('nb'+i);if(!nb)return['',''];const c=[...nb.querySelectorAll('.card')].find(c=>/divindade/i.test((c.querySelector('h2')||{}).textContent||''));
  return [(nb.querySelector('.hx-sub .hx-t')||{}).textContent||'',c&&c.querySelector('.deity-energia')?c.querySelector('.deity-energia').textContent.replace(/^\s*Energia\s*/,''):'']}
function nkSheet(i){const L=window.__LENS,R=L.RISHIS,s=i<=20?i:i+1,ri=s%7,k=Math.floor(s/7),r=R[ri],c=L.CICLOS[k],q=NAKS[i]||{},rs=NK_RESUMO[i]||['',''];
  let body='';
  if(LENS==='onda')body=`<div class="lz-k" style="--lc:${OW[k][1]}"><small>Onda ${k+1} · ${esc(c.n)}</small><p>${esc(c.d)}</p></div><div class="lz-k" style="--lc:${r.c}"><small>Rishi ${esc(r.n)} · ${esc(r.vt)}</small><p>${esc(r.mo)}. Aqui: ${esc(r.sg[k]||'')}.</p></div>`;
  else if(LENS==='div'){const [n,e]=nkDeity(i);body=`<div class="lz-dv"><img src="img/nb${pad(i)}-deidade.webp" alt=""><div><b>${esc(n)}</b><p>${esc(e)}</p></div></div>`}
  else if(LENS==='gana'){const g=L.GINFO[L.G[i]],u=GUN[L.U[i]];body=`<div class="lz-k" style="--lc:${g.c}"><small>Gana · ${esc(g.n)} (${esc(g.pt)}) — ${esc(g.sub)}</small><p>${esc(g.ess)}</p></div><div class="lz-k" style="--lc:#6d6250"><small>Guna · ${u[0]} ${u[1]} — ${u[2]}</small><p>Em ${esc(NAK27[i])}: ${esc(L.UONE[i])}.</p></div>`}
  else if(LENS==='tat'){const t=L.TINFO[L.T[i]];body=`<div class="lz-k" style="--lc:${t.c}"><small>${esc(t.n)} · ${esc(t.sk)} — ${esc(t.sub)}</small><p>Em ${esc(NAK27[i])}: ${esc(L.TONE[i])}.</p><p>${esc(t.t)}</p></div>`}
  else if(LENS==='yoni'){const [y,sx]=yoniOf(i);if(y){const pi=sx==='m'?y[4]:y[3],en=L.Y.find(z=>z[0]===y[5]);body=`<div class="lz-dv"><img src="img/yoni-${y[0]}-${sx}.webp" alt=""><div><b>${esc(y[2])} ${sx==='m'?'♂ macho':'♀ fêmea'}</b><small>${esc(y[1])}</small><p>${esc(sx==='m'?y[8]:y[9])}</p></div></div><div class="lz-k" style="--lc:#8a6c3a"><small>o bicho</small><p>${esc(y[6])} ${esc(y[7])}</p></div><div class="lz-k" style="--lc:#3d7d3d"><small>par</small><p>${pi==='abh'?'Abhijit (a 28ª estrela)':esc(NAK27[pi])} — o mesmo animal, ${sx==='m'?'fêmea':'macho'}.</p></div>${en?`<div class="lz-k" style="--lc:#8c1c2c"><small>inimigo natural</small><p>${esc(en[2])} (${[en[3],en[4]].filter(x=>x!=='abh').map(x=>esc(NAK27[x])).join(', ')})</p></div>`:''}`}}
  else if(LENS==='acao'){const d=L.DI.find(x=>x[0]===L.D[i]),o=L.OI[L.O[i]];body=`<div class="lz-k" style="--lc:${d[3]}"><small>Natureza · ${esc(d[1])} (${esc(d[2])})</small><p>${esc(d[4])}</p><p><b>Bom pra:</b> ${esc(d[5])}.</p></div><div class="lz-k" style="--lc:#6d6250"><small>Direção · ${o.g} ${esc(o.n)} (${esc(o.sk)})</small><p>${esc(o.t)}</p><p><b>Bom pra:</b> ${esc(o.bom)}.</p></div>`}
  sheet(`<div class="lz-hd"><img src="${mini(i)}" alt="" style="background:${OW[k][0]}"><div><small>${pad(i+1)} · ${q.rs||''}\uFE0E ${esc(q.r||'')}</small><h3>${esc(NAK27[i])}</h3><p>${esc(rs[1])}</p></div></div>${body}
   <div class="lz-nav"><button type="button" data-sn="${(i+26)%27}">‹</button><button type="button" class="go" data-open="${i}">abrir página →</button><button type="button" data-sn="${(i+1)%27}">›</button></div>`)}
function rishiSheet(ri){const L=window.__LENS,r=L.RISHIS[ri],SEQ=[];for(let i=0;i<27;i++){SEQ.push(i);if(i===20)SEQ.push('abh')}
  sheet(`<div class="lz-hd"><img src="img/rishi-${ri}.webp" alt="" style="border-radius:50%;box-shadow:0 0 0 3px ${r.c}"><div><small style="color:${r.c}">${esc(r.fq)}</small><h3>${esc(r.n)} <span>${esc(r.dv)}</span></h3><p><i>${esc(r.vt)}</i> · ${esc(r.vb)}: ${esc(r.vbd)}</p></div></div>
  <div class="lz-k" style="--lc:${r.c}"><small>a frequência</small><p>${esc(r.ess)}</p></div>
  <div class="lz-k" style="--lc:${r.c}"><small>o comando</small><p>${esc(r.cmd)}</p></div>
  <div class="lz-k" style="--lc:${r.c}"><small>a linha de ${esc(r.n)} nas 4 ondas</small>${[0,1,2,3].map(k=>{const v=SEQ[k*7+ri];return `<p><b>${v==='abh'?'Abhijit':esc(NAK27[v])}</b> — ${esc(r.sg[k]||'')}</p>`}).join('')}</div>
  <div class="lz-k" style="--lc:#9a8f78"><small>polaridade</small><p>${esc(r.par)}</p></div>`)}
function ondaSheet(k){const L=window.__LENS,c=L.CICLOS[k],SEQ=[];for(let i=0;i<27;i++){SEQ.push(i);if(i===20)SEQ.push('abh')}
  sheet(`<div class="lz-hd"><span class="lz-on" style="background:${OW[k][0]};color:${OW[k][1]}">${k+1}</span><div><small>Onda ${k+1} · ${esc(c.r)}</small><h3>${esc(c.n)}</h3><p><i>${esc(c.s)}</i></p></div></div>
  <div class="lz-k" style="--lc:${OW[k][1]}"><p>${esc(c.d)}</p></div><div class="lz-k" style="--lc:${OW[k][1]}"><small>as estrelas desta onda</small>${SEQ.slice(k*7,k*7+7).map((v,ri)=>`<p><b>${v==='abh'?'Abhijit':esc(NAK27[v])}</b> · ${esc(L.RISHIS[ri].n)} — ${v==='abh'?'a vitória fora do tempo':esc((NK_RESUMO[v]||['',''])[1])}</p>`).join('')}</div>`)}
document.addEventListener('click',e=>{
  const s=e.target.closest('#lzSheet button');if(s){if(s.dataset.sn!=null)return nkSheet(+s.dataset.sn);if(s.dataset.open!=null){$('#lzSheet').classList.remove('on');return openNk(+s.dataset.open)}return}
  const b=e.target.closest('#esNak button');if(!b)return;
  if(b.dataset.lens){LENS=b.dataset.lens;LF=null;LS('es.lens',LENS);return renderIdx()}
  if(b.dataset.lf){LF=LF===b.dataset.lf?null:b.dataset.lf;return renderIdx()}
  if(b.dataset.yl){LS('es.yl',b.dataset.yl);return renderIdx()}
  if(b.closest('.lz-gal')){if(b.dataset.i!=null)return openNk(+b.dataset.i);if(b.dataset.r!=null)return rishiSheet(+b.dataset.r)}
  if(b.dataset.i!=null)return nkSheet(+b.dataset.i);
  if(b.dataset.r!=null)return rishiSheet(+b.dataset.r);
  if(b.dataset.ow!=null)return ondaSheet(+b.dataset.ow);
  if(b.dataset.abh)return sheet(`<div class="lz-hd"><span class="lz-on" style="background:#f1eefb;color:#8b80b8">✦</span><div><small>a 28ª estrela · intercalar, sem regente</small><h3>Abhijit</h3><p><i>Vega · a vitória fora do tempo</i></p></div></div><div class="lz-k" style="--lc:#8b80b8"><p>Na tradição de 28 estrelas, Abhijit fica entre U.Ashadha e Shravana e abre a onda da Transcendência. Não entra na conta dos 27 nem tem regente: é o instante fora do tempo em que a vitória acontece.</p></div>`);
});
const lzCSS=`
.lz-tabs{display:flex;gap:6px;overflow-x:auto;scrollbar-width:none;margin:0 -12px 8px;padding:0 12px}.lz-tabs::-webkit-scrollbar{display:none}
.lz-tabs button{flex:0 0 auto;border:1px solid #d9cfb8;background:#fff;border-radius:999px;padding:8px 13px;font:600 13px Inter,system-ui,sans-serif;color:#5b513e;cursor:pointer}
.lz-tabs button.on{background:#2b2416;border-color:#2b2416;color:#f3e6c4}
.lz-x{margin:4px 2px 8px;font-size:.86rem;line-height:1.45;color:#6d6250}
.lz-leg{margin:0 0 10px}.lz-lr{display:flex;flex-wrap:wrap;row-gap:5px;gap:5px;overflow-x:auto;scrollbar-width:none;align-items:center;padding:2px 0}.lz-lr::-webkit-scrollbar{display:none}
.lz-lr>span{flex:0 0 auto;font:600 10px Inter,sans-serif;letter-spacing:.08em;text-transform:uppercase;color:#9a8f78;margin-right:2px}
.lz-lr button{flex:0 0 auto;display:inline-flex;align-items:center;gap:5px;border:1px solid #e2d8c2;background:#fff;border-radius:999px;padding:5px 9px;font:600 12px Inter,sans-serif;color:#3a3224;cursor:pointer}
.lz-lr button s{width:10px;height:10px;border-radius:50%;background:var(--lc)}.lz-lr button i{font-style:normal;color:var(--lc)}.lz-lr button small{color:#9a8f78;font-weight:500}
.lz-lr button.on{background:var(--lc);border-color:var(--lc);color:#fff}.lz-lr button.on small,.lz-lr button.on i{color:#fff}.lz-lr button.on s{background:#fff}
.lz-g{display:grid;grid-template-columns:52px repeat(4,minmax(0,1fr));gap:9px 5px}
.lz-hc{}.lz-h{border:0;border-bottom:3px solid var(--os);background:none;padding:2px 2px 5px;font:600 11.5px/1.15 'Crimson Pro',Georgia,serif;color:#2b2416;text-align:left;cursor:pointer;min-width:0;overflow:hidden;text-overflow:ellipsis}
.lz-h small{display:block;font:700 9.5px Inter,sans-serif;color:var(--os)}
.lz-r{border:0;background:none;padding:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;cursor:pointer;min-width:0}
.lz-r img{width:38px;height:38px;border-radius:50%;object-fit:cover;box-shadow:0 0 0 2px var(--rc)}.lz-r b{font:600 9.5px Inter,sans-serif;color:var(--rc);max-width:52px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.lz-c{position:relative;border:1.5px solid #e2d6bd;border-radius:12px;padding:6px 3px 5px;display:flex;flex-direction:column;align-items:center;gap:3px;cursor:pointer;min-width:0;transition:opacity .2s,transform .2s;font-family:inherit}
.lz-c img{width:58%;aspect-ratio:1;object-fit:contain;display:block}.lz-c b{font:600 10.5px/1.1 Inter,sans-serif;color:#2b2416;max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.lz-c.dv{padding:3px 3px 5px}.lz-c.dv img{width:100%;border-radius:9px;object-fit:cover}.lz-c.dv b{color:#efe6d2}
.lz-c.dim{opacity:.18;transform:scale(.94)}.lz-c.now{box-shadow:0 0 0 2px #fff,0 0 0 4px #c9a24a}
.lz-c.abh{background:#f7f5fc;border-style:dashed;border-color:#c9c1e4;justify-content:center}.lz-c.abh .lz-s{font-size:20px;color:#8b80b8}.lz-c.abh b{color:#8b80b8}
.lz-rg{position:absolute;top:0;left:50%;transform:translate(-50%,-55%);background:#cfc6ea;color:#2a2440;font:600 8.1px/1.5 Inter,system-ui,sans-serif;padding:0 5.4px;border-radius:999px;white-space:nowrap;box-shadow:0 0 0 1.5px #f4f1ea;pointer-events:none;z-index:1}.lz-c.dim .lz-rg{opacity:.6}@media(min-width:700px){.lz-rg{font-size:9.5px}}
.lz-b{position:absolute;top:3px;right:5px;font-style:normal;font:700 12px Inter,sans-serif}
.lz-y{position:absolute;left:0;right:0;bottom:19px;font-style:normal;font:600 9px Inter,sans-serif;color:#8a6c3a;text-align:center;white-space:nowrap;overflow:hidden}
.lz-c:has(.lz-y) img{width:46%;margin-bottom:10px}
@media(min-width:700px){.lz-g{grid-template-columns:110px repeat(4,minmax(0,1fr));gap:8px;max-width:820px}.lz-r{flex-direction:row;justify-content:flex-start;gap:8px}.lz-r b{font-size:12px;max-width:none}.lz-c img{width:40%}.lz-c b{font-size:13px}.lz-h{font-size:15px}.lz-c.dv img{width:70%}.lz-y{font-size:11px;bottom:22px}}
.lz-gal{margin-top:18px;border-top:1px solid #e6dcc4;padding-top:10px}.lz-gal summary{cursor:pointer;font:600 13px Inter,sans-serif;color:#7a5c00;list-style:none}.lz-gal summary::-webkit-details-marker{display:none}
.lz-gal h4{font:600 1.05rem 'Crimson Pro',Georgia,serif;margin:12px 0 6px}.lz-st{display:flex;gap:8px;overflow-x:auto;scroll-snap-type:x mandatory;padding-bottom:6px;scrollbar-width:thin}
.lz-st button{flex:0 0 150px;scroll-snap-align:start;border:0;background:none;padding:0;cursor:pointer;text-align:center}.lz-st img{width:150px;height:150px;object-fit:cover;border-radius:14px;display:block}.lz-st span{font:600 12px Inter,sans-serif;color:#3a3224}
#lzSheet{position:fixed;inset:0;z-index:9999;pointer-events:none}#lzSheet .lz-bk{position:absolute;inset:0;background:rgba(20,16,10,.45);opacity:0;transition:opacity .2s}
#lzSheet .lz-sh{position:absolute;left:0;right:0;bottom:0;max-height:82vh;overflow-y:auto;background:#fffdf8;border-radius:20px 20px 0 0;padding:22px 16px 18px;transform:translateY(100%);transition:transform .25s ease;box-shadow:0 -8px 30px rgba(0,0,0,.18);max-width:640px;margin:0 auto;box-sizing:border-box;color:#2b2416;font-family:Inter,system-ui,sans-serif}
#lzSheet .lz-sh::before{content:'';position:absolute;top:8px;left:50%;width:40px;height:4px;margin-left:-20px;border-radius:2px;background:#d9cfb8}
#lzSheet.on{pointer-events:auto}#lzSheet.on .lz-bk{opacity:1}#lzSheet.on .lz-sh{transform:none}
.lz-x0{position:absolute;top:10px;right:12px;border:0;background:#f1ebdc;border-radius:50%;width:32px;height:32px;font-size:18px;cursor:pointer;color:#5b513e}
.lz-hd{display:grid;grid-template-columns:64px minmax(0,1fr);gap:12px;align-items:center;margin:0 34px 10px 0}.lz-hd img{width:64px;height:64px;border-radius:14px;object-fit:contain;padding:8px;box-sizing:border-box}
.lz-hd small{font:600 10.5px Inter,sans-serif;letter-spacing:.06em;text-transform:uppercase;color:#9a8f78}.lz-hd h3{font:600 1.55rem/1.1 'Crimson Pro',Georgia,serif;margin:2px 0}.lz-hd h3 span{font-size:1rem;color:#8a7f68;font-weight:400}.lz-hd p{margin:0;font-size:.88rem;color:#6d6250}
.lz-on{width:64px;height:64px;border-radius:14px;display:grid;place-items:center;font:600 1.8rem 'Crimson Pro',Georgia,serif}
.lz-k{border-left:3px solid var(--lc);background:color-mix(in srgb,var(--lc) 8%,#fff);border-radius:0 12px 12px 0;padding:9px 12px;margin:8px 0}.lz-k small{font:600 10.5px Inter,sans-serif;letter-spacing:.05em;text-transform:uppercase;color:var(--lc)}.lz-k p{margin:5px 0 0;font-size:.93rem;line-height:1.5;color:#3a3224}
.lz-dv{display:grid;grid-template-columns:110px minmax(0,1fr);gap:12px;align-items:center;margin:8px 0}.lz-dv img{width:110px;height:110px;border-radius:14px;object-fit:cover}.lz-dv b{font:600 1.15rem 'Crimson Pro',Georgia,serif}.lz-dv small{display:block;color:#9a8f78;font-size:.8rem}.lz-dv p{margin:4px 0 0;font-size:.92rem;line-height:1.45;color:#3a3224}
.lz-nav{display:flex;gap:8px;margin-top:14px}.lz-nav button{border:1px solid #d9cfb8;background:#fff;border-radius:12px;padding:11px 14px;font:700 15px Inter,sans-serif;cursor:pointer;color:#5b513e}.lz-nav .go{flex:1;background:#2b2416;border-color:#2b2416;color:#f3e6c4;font-size:14px}
`;
{const st3=document.createElement('style');st3.textContent=lzCSS+'\n.lz-opt{display:flex;align-items:center;gap:6px;margin:0 0 6px;font:600 10px Inter,sans-serif;letter-spacing:.06em;text-transform:uppercase;color:#9a8f78}.lz-opt .seg{display:inline-flex;background:#efe9db;border-radius:999px;padding:3px;gap:2px}.lz-opt .seg button{border:0;background:none;border-radius:999px;padding:5px 10px;font:600 11.5px Inter,sans-serif;color:#6d6250;cursor:pointer;text-transform:none;letter-spacing:0}.lz-opt .seg button.on{background:#7a5c00;color:#fff}\n.lz-ya{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:4px 2px}\n.lz-ya button{border:0;background:none;padding:2px 0;display:flex;flex-direction:column;align-items:center;gap:2px;cursor:pointer;min-width:0;font-family:inherit;transition:opacity .2s}\n.lz-ya img{width:100%;max-width:48px;aspect-ratio:1;border-radius:50%;object-fit:cover;box-shadow:0 0 0 1.5px #e2d6bd}\n.lz-ya b{font:600 9.5px Inter,sans-serif;color:#5b513e;max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.lz-ya button.on img{box-shadow:0 0 0 3px #8a6c3a}.lz-ya button.on b{color:#8a6c3a}\n.lz-ya:has(button.on) button:not(.on){opacity:.45}\n.lz-yt{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:5px}\n.lz-yt button{border:1px solid #e2d8c2;background:#fff;border-radius:999px;padding:6px 4px;font:600 12px Inter,sans-serif;color:#3a3224;cursor:pointer;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n.lz-yt button.on{background:#8a6c3a;border-color:#8a6c3a;color:#fff}\n@media(min-width:700px){.lz-ya,.lz-yt{max-width:820px}.lz-ya b{font-size:11.5px}.lz-yt{grid-template-columns:repeat(7,minmax(0,1fr))}}\n'+"\n.lz-mx{display:grid;grid-template-columns:72px repeat(3,minmax(0,1fr));gap:4px;margin:2px 0 8px}\n.lz-mx .c0{display:flex;flex-direction:column;justify-content:space-between;padding:4px 2px;font:600 9.5px Inter,sans-serif;color:#9a8f78;text-transform:uppercase;letter-spacing:.05em}\n.lz-mx button{border:1px solid color-mix(in srgb,var(--lc) 35%,#fff);background:var(--lb);border-radius:10px;padding:6px 5px;text-align:left;cursor:pointer;font-family:inherit;color:#2b2416;min-width:0;display:flex;flex-direction:column;gap:1px;position:relative}\n.lz-mx button b{font:600 12px/1.15 'Crimson Pro',Georgia,serif}.lz-mx button small{font:500 10px Inter,sans-serif;color:#7a705c}\n.lz-mx .hu{align-items:flex-start}.lz-mx .hu i{font-style:normal;color:var(--lc);font-weight:700}.lz-mx .hg b{color:var(--lc)}\n.lz-mx .xc i{position:absolute;top:4px;right:6px;font-style:normal;font-size:11px;font-weight:700}.lz-mx .xc small{font-weight:700;color:var(--lc)}\n.lz-mx button.on{outline:2px solid var(--lc);outline-offset:1px;box-shadow:0 2px 10px rgba(0,0,0,.12)}\n.lz-flow{display:flex;align-items:stretch;gap:2px}.lz-flow .ar{align-self:center;color:#b9ad92;font-size:14px}\n.lz-flow button{flex:1;min-width:0;border:1px solid color-mix(in srgb,var(--lc) 45%,#fff);background:var(--lb);border-radius:10px;padding:6px 3px;cursor:pointer;display:flex;flex-direction:column;align-items:center;gap:1px;font-family:inherit}\n.lz-flow b{font:600 12.5px 'Crimson Pro',Georgia,serif;color:var(--lc)}.lz-flow small{font:500 9.5px Inter,sans-serif;color:#7a705c}.lz-flow i{font-style:normal;font:600 9.5px Inter,sans-serif;color:#9a8f78}\n.lz-flow button.on{background:var(--lc)}.lz-flow button.on *{color:#fff}\n.lz-ax{display:flex;justify-content:space-between;font:600 9.5px Inter,sans-serif;letter-spacing:.06em;text-transform:uppercase;color:#b0a58c;margin:4px 2px 0;background:linear-gradient(90deg,#3d7d3d,#2d5f96,#d4952e,#5495bd,#6b4f9e) bottom/100% 2px no-repeat;padding-bottom:5px}\n.lz-det{position:relative;border-left:3px solid var(--lc);background:color-mix(in srgb,var(--lc) 9%,#fff);border-radius:0 14px 14px 0;padding:10px 38px 10px 12px;margin:4px 0 12px;animation:lzIn .2s ease}\n@keyframes lzIn{from{opacity:0;transform:translateY(-4px)}to{opacity:1;transform:none}}\n.lz-det h4{margin:0 0 4px;font:600 1.15rem/1.2 'Crimson Pro',Georgia,serif;color:var(--lc)}.lz-det h4 small{font:500 .78rem Inter,sans-serif;color:#7a705c;margin-left:4px}\n.lz-det p{margin:5px 0;font-size:.9rem;line-height:1.5;color:#3a3224}.lz-det .mu,.lz-kt .mu,.lz-pol .mu{color:#8a7f69;font-size:.8rem}\n.lz-dx{position:absolute;top:6px;right:6px;border:0;background:rgba(0,0,0,.06);border-radius:50%;width:26px;height:26px;cursor:pointer;color:#5b513e}\n.lz-vb{display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-top:6px}.lz-vb div{background:#fff;border-radius:10px;padding:7px 9px;font-size:.82rem;line-height:1.4}.lz-vb b{display:block;font:600 10px Inter,sans-serif;text-transform:uppercase;letter-spacing:.06em;color:#9a8f78}\n.lz-yh{display:flex;align-items:center;gap:6px}.lz-yh img{width:44px;height:44px;border-radius:50%;object-fit:cover}.lz-yh h4{margin-left:4px}\n.lz-me{display:flex;flex-wrap:wrap;gap:6px;align-items:center;margin:0 0 10px;font:500 12px Inter,sans-serif;color:#7a705c}.lz-me button{border:1.5px solid #7a5c00;background:#fff8e6;color:#5b4300;border-radius:999px;padding:4px 10px;font:600 12px Inter,sans-serif;cursor:pointer}\n.lz-c.me::after{content:'';position:absolute;inset:-4px;border:1.5px dashed #7a5c00;border-radius:15px;pointer-events:none}\n.lz-now{display:block;width:100%;text-align:left;border:0;border-left:3px solid var(--lc);background:color-mix(in srgb,var(--lc) 10%,#fff);border-radius:0 12px 12px 0;padding:8px 12px;margin:0 0 8px;cursor:pointer;font-family:inherit}\n.lz-now small{display:block;font:600 10px Inter,sans-serif;letter-spacing:.06em;text-transform:uppercase;color:var(--lc)}.lz-now b{display:block;font:600 1.05rem 'Crimson Pro',Georgia,serif;color:#2b2416}.lz-now span{font-size:.82rem;color:#6d6250}\n.lz-pol{margin:0 0 8px}.lz-pol summary{cursor:pointer;font:600 12.5px Inter,sans-serif;color:#7a5c00;list-style:none}.lz-pol summary::-webkit-details-marker{display:none}.lz-pol>div{background:#fbf8f1;border-radius:12px;padding:6px 12px;margin-top:6px}.lz-pol p{font-size:.86rem;line-height:1.45;margin:6px 0}\n.lz-kt{margin-top:16px;border:1px solid #e9dfca;border-radius:14px;padding:12px;background:#fff}.lz-kt h4{margin:0 0 8px;font:600 1.1rem 'Crimson Pro',Georgia,serif}\n.lz-kt .r{display:flex;align-items:center;gap:6px}.lz-kt select{flex:1;min-width:0;border:1px solid #d9cfb8;border-radius:10px;padding:8px;font:13px Inter,sans-serif;background:#fbf8f1}\n.lz-kt .res{border-left:3px solid var(--lc,#8a6c3a);background:color-mix(in srgb,var(--lc,#8a6c3a) 9%,#fff);border-radius:0 10px 10px 0;padding:8px 10px;margin:10px 0 4px;font-size:.9rem;line-height:1.45}.lz-kt .res b{font:700 1.1rem 'Crimson Pro',Georgia,serif;color:var(--lc);margin-right:4px}\n@media(min-width:700px){.lz-mx{grid-template-columns:110px repeat(3,minmax(0,1fr));max-width:820px}.lz-mx button b{font-size:14px}.lz-flow,.lz-ax,.lz-det,.lz-kt{max-width:820px}}\n";document.head.appendChild(st3)}
/* troca de onda deslizando a lista */
(()=>{let x0=null,y0=0;document.addEventListener('touchstart',e=>{if(!e.target.closest('#esList'))return;x0=e.touches[0].clientX;y0=e.touches[0].clientY},{passive:true});
  document.addEventListener('touchend',e=>{if(x0==null)return;const dx=e.changedTouches[0].clientX-x0,dy=e.changedTouches[0].clientY-y0;x0=null;if(Math.abs(dx)>70&&Math.abs(dy)<45){ONDA=(ONDA+(dx<0?1:3))%4;LS('es.onda',ONDA);renderIdx()}},{passive:true})})();

/* ───────── página do nakshatra ───────── */
const GROUPS=[['ess','Essência'],['ceu','Céu'],['mundo','Mundo'],['voce','Você'],['padas','Padas'],['pratica','Prática'],['ficha','Ficha']];
function grpOf(t){t=(t||'').toLowerCase();
  if(/divindade|ess[eê]ncia/.test(t))return 'ess';if(/no c[eé]u/.test(t))return 'ceu';if(/coletivo|manchete/.test(t))return 'mundo';if(/individual/.test(t))return 'voce';
  if(/pada/.test(t))return 'padas';if(/ficha/.test(t))return 'ficha';if(/profiss|atividade|exemplo|rem[eé]dio/.test(t))return 'pratica';return 'ess'}
let CUR=0,ACT={};
function openNk(i){openNkAshwini(i)}
function prep(nb){if(nb.dataset.es)return;nb.dataset.es='1';nb.classList.add('es-on');
  nb.querySelectorAll('.grid>.main>.card,.grid>.side>.card').forEach(c=>{const h=c.querySelector('h2');c.dataset.esG=grpOf(h&&h.textContent);if(h){c.classList.add('es-sec');h.classList.add('es-h2')}});
  const hx=nb.querySelector('.hero-x');if(hx){hx.querySelectorAll(':scope>.hx-info>.hx-box:not(.hx-head)').forEach(b=>b.dataset.esG='ess');const ch=hx.querySelector(':scope>.hx-chips');if(ch)ch.dataset.esG='ficha';
    const im=hx.querySelector(':scope>.hx-img');if(im)im.addEventListener('click',()=>im.classList.toggle('big'))}
  const bar=document.createElement('div');bar.className='es-bar';nb.insertBefore(bar,nb.firstChild);
  nb.querySelectorAll('.card.es-sec h2.es-h2').forEach(h=>h.addEventListener('click',()=>{if(SECMODE==='sanf')h.parentElement.classList.toggle('es-open')}));
}
function present(nb,i){
  const groups=GROUPS.filter(([g])=>nb.querySelector(`[data-es-g="${g}"]`));
  const act=ACT[i]&&groups.some(([g])=>g===ACT[i])?ACT[i]:'ess';ACT[i]=act;
  const q=(typeof NAKS!=='undefined'&&NAKS[i])||{};
  nb.querySelector('.es-bar').innerHTML=`<div class="es-nav"><button type="button" data-nv="-1" aria-label="anterior">‹</button><div class="t"><b>${pad(i+1)} · ${esc(NAK27[i])}</b><small>${q.rs||''}\uFE0E ${esc(q.r||'')} · ${matchMedia('(hover:hover)').matches?'setas ← → do teclado trocam':'deslize pro lado pra trocar'}</small></div><button type="button" data-nv="1" aria-label="próximo">›</button></div>
    <div class="es-chips">${groups.map(([g,n])=>`<button type="button" data-g="${g}" class="${SECMODE!=='sanf'&&g===act?'on':''}">${n}</button>`).join('')}</div>
    <div class="es-pm">seções (prévia) <span class="seg"><button type="button" data-sm="abas" class="${SECMODE==='abas'?'on':''}">abas</button><button type="button" data-sm="sanf" class="${SECMODE==='sanf'?'on':''}">sanfona</button><button type="button" data-sm="rola" class="${SECMODE==='rola'?'on':''}">rolagem</button></span></div>`;
  nb.classList.toggle('es-abas',SECMODE==='abas');nb.classList.toggle('es-sanf',SECMODE==='sanf');nb.classList.toggle('es-rola',SECMODE==='rola');
  nb.querySelectorAll('[data-es-g]').forEach(el=>el.classList.toggle('es-hide',SECMODE==='abas'&&el.dataset.esG!==act));
  if(SECMODE==='sanf'){const secs=[...nb.querySelectorAll('.card.es-sec')];if(!secs.some(s=>s.classList.contains('es-open'))&&secs[0])secs[0].classList.add('es-open')}
}
function enhance(){const i=(typeof currentNakIdx==='number')?currentNakIdx:0;CUR=i;const nb=document.getElementById('nb'+i);if(!nb)return;prep(nb);if(NV_SET.has(i))return nvPresent(nb,i);present(nb,i)}
const _go=window.goCard;if(typeof _go==='function'){window.goCard=function(i){const r=_go.apply(this,arguments);try{enhance()}catch(e){console.error(e)}return r}}
const scTop=()=>{const m=$('#nkModal');if(m)m.scrollTop=0;const s=m&&m.querySelector('.nk-scroll');if(s)s.scrollTop=0;window.scrollTo(0,0)};
const go=d=>{const n=(CUR+d+27)%27;goCard(n);scTop()};
document.addEventListener('click',e=>{const bar=e.target.closest('#nkModal .es-bar');if(!bar)return;const b=e.target.closest('button');if(!b)return;const nb=document.getElementById('nb'+CUR);
  if(b.dataset.nv)return go(+b.dataset.nv);
  if(b.dataset.sm){SECMODE=b.dataset.sm;LS('es.sec',SECMODE);return present(nb,CUR)}
  if(b.dataset.g){const g=b.dataset.g;
    if(SECMODE==='abas'){ACT[CUR]=g;present(nb,CUR);bar.scrollIntoView({block:'start'});return}
    const el=nb.querySelector(`[data-es-g="${g}"]${SECMODE==='sanf'?'.card':''}`);if(!el)return;
    if(SECMODE==='sanf'){nb.querySelectorAll('.card.es-sec').forEach(c=>c.classList.toggle('es-open',c.dataset.esG===g))}
    const y=el.getBoundingClientRect().top-bar.getBoundingClientRect().height-14;const sc=$('#nkModal');sc.scrollBy({top:y,behavior:'smooth'})}
});
/* deslizar pro lado troca de nakshatra (fora de áreas que já arrastam) */
(()=>{let x0=null,y0=0,t0=0;document.addEventListener('touchstart',e=>{const nb=e.target.closest('#nkModal .nakbody.es-on');if(!nb||e.target.closest('.es-chips,.chiprow,.hx-chips,[style*="overflow-x"],table,input,select,textarea'))return;x0=e.touches[0].clientX;y0=e.touches[0].clientY;t0=Date.now()},{passive:true});
  document.addEventListener('touchend',e=>{if(x0==null)return;const dx=e.changedTouches[0].clientX-x0,dy=e.changedTouches[0].clientY-y0;x0=null;if(Math.abs(dx)>80&&Math.abs(dy)<50&&Date.now()-t0<700)go(dx<0?1:-1)},{passive:true})})();

document.addEventListener('keydown',e=>{const m=$('#nkModal');if(!m||!m.classList.contains('on')||!$('#view-card.on')||/input|textarea|select/i.test(e.target.tagName))return;if(e.key==='ArrowRight')go(1);else if(e.key==='ArrowLeft')go(-1)});
/* ───────── Matrix planeta × signo ───────── */
let PK={by:'pl',i:0,sel:null};
const RANK={EX:0,DOM:1,AM:2,NEU:3,VAR:4,EIXO:5,INI:6,DEB:7,PTR:8};const ARW={EX:'▲▲▲',DOM:'▲▲',AM:'▲',INI:'▼',DEB:'▼▼'};const vlab=v=>(ARW[v]?'<i class="ar">'+ARW[v]+'</i> ':'')+esc((LBL[v]||v).toLowerCase());const rk=v=>v in RANK?RANK[v]:5;
addEventListener('resize',()=>{const V=$('#v-matrix');if(V&&$('#esMxPane.on')){const want=innerWidth>=1000?'tab':'pick';if(want!==MXMODE)setupMx()}});
function setupMx(){const V=$('#v-matrix');if(!V)return;const w=V.querySelector('.mx-wrap');if(!w)return;
  let md=w.querySelector('.es-mode');if(!md){md=document.createElement('div');md.className='es-mode';w.insertBefore(md,w.firstChild)}
  md.remove&&md.remove();const desk=innerWidth>=1000;MXMODE=desk?'tab':'pick';
  V.classList.toggle('es-mxpick',MXMODE==='pick');V.classList.toggle('es-mxtab',MXMODE==='tab');
  let pk=w.querySelector('.es-pk');if(!pk){pk=document.createElement('div');pk.className='es-pk';w.insertBefore(pk,w.querySelector('#mtx'))}
  pk.style.display=MXMODE==='pick'?'':'none';document.body.classList.toggle('es-mxpick',MXMODE==='pick');if(MXMODE==='pick'){renderPick(pk);mxTidy(pk)}else{const lg=document.querySelector('.es-howto .legend'),w=document.querySelector('#esMxPane .mx-wrap');if(lg&&w)w.prepend(lg);mxSheet(false)}}
function mxTidy(pk){const app=pk.closest('.app');if(!app)return;const lg=app.querySelector('.legend');let d=app.querySelector('.es-howto');
  if(!d){d=document.createElement('details');d.className='es-howto';d.innerHTML='<summary>ⓘ como ler · legenda e notas</summary><div class="es-howin"><p class="es-arw"><b style="color:#b8860b">▲▲▲</b> exaltação · <b style="color:#c9a24a">▲▲</b> domicílio · <b style="color:#d9bd78">▲</b> amigo · <span style="color:#9a8f78">neutro</span> · <span style="color:#a39a8a">▼</span> inimigo · <span style="color:#b9b2a6">▼▼</span> debilitação — quanto mais dourado, mais forte; quanto mais apagado, mais fraco.</p></div>'}
  if(pk.nextSibling!==d)pk.after(d);if(lg&&lg.parentElement!==d.querySelector('.es-howin'))d.querySelector('.es-howin').appendChild(lg);
  const side=app.querySelector('.side');if(side&&!side.querySelector('.es-shx')){const x=document.createElement('button');x.type='button';x.className='es-shx';x.textContent='×';x.onclick=()=>mxSheet(false);side.prepend(x)}
  if(!$('#esMxBk')){const bk=document.createElement('div');bk.id='esMxBk';bk.onclick=()=>mxSheet(false);document.body.appendChild(bk)}}
function mxSheet(on){const side=document.querySelector('#esMxPane .side');if(side)side.classList.toggle('es-open',on);const bk=$('#esMxBk');if(bk)bk.classList.toggle('on',on);if(on&&side)side.scrollTop=0}
const mxCSS=`
body.es-mxpick #esMxPane .side{position:fixed;left:0;right:0;bottom:0;top:auto;width:auto;max-width:640px;margin:0 auto;max-height:80vh;overflow-y:auto;z-index:9999;background:#fffdf8;border-radius:20px 20px 0 0;box-shadow:0 -8px 30px rgba(0,0,0,.18);transform:translateY(105%);transition:transform .25s ease;padding-top:14px;box-sizing:border-box}
body.es-mxpick #esMxPane .side.es-open{transform:none}
body.es-mxpick #esMxPane .side .cdx{display:none}
body.es-mxpick #esMxPane .side .side-head{padding-right:44px}
.es-shx{display:none}body.es-mxpick .es-shx{display:block;position:absolute;top:10px;right:12px;border:0;background:#f1ebdc;border-radius:50%;width:32px;height:32px;font-size:18px;cursor:pointer;color:#5b513e;z-index:2}
#esMxBk{position:fixed;inset:0;background:rgba(20,16,10,.45);z-index:9998;opacity:0;pointer-events:none;transition:opacity .2s}#esMxBk.on{opacity:1;pointer-events:auto}
body:not(.es-mxpick) .es-howto>summary{display:none}body:not(.es-mxpick) .es-howto .es-arw{display:none}
body.es-mxpick .es-howto{margin:14px 12px 20px;border-top:1px solid #e6dcc4;padding-top:10px}body.es-mxpick .es-howto>summary{cursor:pointer;font:600 13px Inter,sans-serif;color:#7a5c00;list-style:none}body.es-mxpick .es-howto>summary::-webkit-details-marker{display:none}
body.es-mxpick .es-howto .legend{margin-top:8px}.es-arw{font-size:.86rem;line-height:1.5;color:#5b513e;margin:8px 0}
`;{const st4=document.createElement('style');st4.textContent=mxCSS;document.head.appendChild(st4)}
function renderPick(pk){const byPl=PK.by==='pl';
  const chips=byPl?MPL.map((p,i)=>`<button type="button" data-pi="${i}" class="${i===PK.i?'on':''}">${p.s} ${esc(p.n)}</button>`).join(''):SIGNS.map((s,i)=>`<button type="button" data-pi="${i}" class="${i===PK.i?'on':''}">${NAV_S[i]} ${esc(s.pt)}<small>${s.rs} ${esc(s.ruler)}</small></button>`).join('');
  let ls='';
  const hd=v=>`<div class="sec">${esc(LBL[v]||v)}</div>`;
  if(byPl){const p=MPL[PK.i];let last=null;SIGNS.map((s,si)=>si).sort((a,b)=>rk(MDATA[PK.i][a])-rk(MDATA[PK.i][b])||a-b).forEach(si=>{const s=SIGNS[si],v=MDATA[PK.i][si];ls+=`<button type="button" class="it dg-${v}${PK.sel===si?' sel':''}" data-p="${PK.i}" data-s="${si}"><span class="l"><b>${NAV_S[si]} ${esc(s.pt)}</b><small>regido por ${s.rs} ${esc(s.ruler)} · ${esc(s.md)}</small></span><span class="v">${v==='PTR'?'segue '+s.rs:vlab(v)}</span></button>`})}
  else{let sep='';const gOf=p=>p.node?1:p.gen?2:0;MPL.map((p,pi)=>pi).sort((a,b)=>gOf(MPL[a])-gOf(MPL[b])||rk(MDATA[a][PK.i])-rk(MDATA[b][PK.i])||a-b).forEach(pi=>{const p=MPL[pi],v=MDATA[pi][PK.i],s=SIGNS[PK.i];const grp=p.node?'Nodos · seguem o regente':p.gen?'Geracionais · fora do sistema clássico':'Os sete clássicos · do mais forte ao mais fraco';if(grp!==sep){ls+=`<div class="sec">${grp}</div>`;sep=grp}
    ls+=`<button type="button" class="it dg-${v}${PK.sel===pi?' sel':''}" data-p="${pi}" data-s="${PK.i}"><span class="l"><b>${p.s} ${esc(p.n)}</b></span><span class="v">${v==='PTR'?'segue '+s.rs+' '+esc(s.ruler):vlab(v)}</span></button>`})}
  pk.innerHTML=`<p class="es-ord">${byPl?'Do signo onde '+esc(MPL[PK.i].n)+' fica mais forte (exaltação) até onde fica mais fraco (debilitação, a "queda").':'Planetas do mais forte ao mais fraco neste signo.'}</p><div class="tg"><button type="button" data-by="pl" class="${byPl?'on':''}">por planeta</button><button type="button" data-by="sg" class="${byPl?'':'on'}">por signo</button></div><div class="ch">${chips}</div><div class="ls">${ls}</div>`}
document.addEventListener('click',e=>{const V=e.target.closest('#v-matrix');if(!V)return;const b=e.target.closest('button');if(!b)return;
  if(b.dataset.mx){MXMODE=b.dataset.mx;LS('es.mx',MXMODE);return setupMx()}
  const pk=b.closest('.es-pk');if(!pk)return;
  if(b.dataset.by){PK.by=b.dataset.by;PK.i=0;PK.sel=null;return renderPick(pk)}
  if(b.dataset.pi!=null){PK.i=+b.dataset.pi;PK.sel=null;return renderPick(pk)}
  if(b.dataset.p!=null){const pi=+b.dataset.p,si=+b.dataset.s;PK.sel=PK.by==='pl'?si:pi;renderPick(pk);showMx(pi,si);if(MXMODE==='pick')mxSheet(true)}
});


/* ───────── Formato novo da página (prévia: Ashlesha) ───────── */
const NV_SET={has:()=>true};
const nvDAY=86400000;
function nvLua(t){try{if(typeof transitFor!=='function'||typeof TR_START==='undefined')return null;const d=Math.floor((t-TR_START-nvDAY/2)/nvDAY),a=transitFor(TR_START+d*nvDAY),b=transitFor(TR_START+(d+1)*nvDAY);if(!a||!b||!a.Lua||!b.Lua)return null;const f=(t-(TR_START+d*nvDAY+nvDAY/2))/nvDAY,L0=a.Lua.deg,dl=((b.Lua.deg-L0)%360+360)%360;return (L0+dl*f)%360}catch(e){return null}}
const nvNk=deg=>Math.floor(deg/(360/27));
const nvHm=ms=>{const d=new Date(ms);return ['dom','seg','ter','qua','qui','sex','sáb'][d.getDay()]+' '+String(d.getHours()).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0')};
const NKF={"0": {"regK": "o raio que vem do passado", "reg": "Ketu aqui é velocidade sem deliberação: age antes de pensar porque já sabe — é instinto herdado de outras vidas. Corta caminho, ignora o protocolo, chega primeiro. A cura vem rápida porque não passa pela burocracia da mente.", "divK": "os médicos gêmeos do céu", "soma": "Um instinto que não espera, servindo médicos que chegam galopando: daí o poder de alcançar rápido — e curar no ato."}, "1": {"regK": "o desejo que encara a morte", "reg": "Vênus aqui não é o enfeite: é o desejo cru, a fertilidade, o corpo que quer viver justamente porque sabe que vai acabar. Prazer e responsabilidade andam juntos — o que você deseja, você carrega.", "divK": "o juiz do ciclo", "soma": "Um desejo que gera vida, sob o olhar de quem cobra o fim de cada ciclo: daí o poder de carregar embora o que já cumpriu sua parte."}, "2": {"regK": "a autoridade que queima", "reg": "O Sol aqui é a luz que corta: diz a verdade sem anestesia, separa o puro do impuro, não negocia com a mediocridade. É a autoestima que vira lâmina — protege quem nutre, fere quem mente.", "divK": "o fogo que leva as oferendas", "soma": "Uma luz que não aceita sombra, a serviço do fogo que transforma tudo que toca: daí o poder de queimar o excesso e cozinhar a experiência até virar alimento."}, "3": {"regK": "a mente que nutre o que deseja", "reg": "A Lua aqui está exaltada: emoção fértil, sensual, magnética. Sente o que quer e faz crescer só de dar atenção. O perigo é o mesmo do dom — se apegar ao que cresceu e não deixar ir.", "divK": "o criador", "soma": "Uma sensibilidade que faz brotar, nas mãos de quem cria mundos: daí o poder de crescer, multiplicar e dar corpo ao desejo."}, "4": {"regK": "o caçador gentil", "reg": "Marte aqui não ataca: persegue. É a energia da busca, a coragem de ir atrás de um rastro sem saber onde vai dar. Inquieto, curioso, nunca satisfeito por muito tempo — a caça importa mais que a presa.", "divK": "o néctar da Lua", "soma": "Uma vontade que não para de procurar, guiada pelo sabor do néctar: daí o poder de encontrar prazer e satisfação no caminho."}, "5": {"regK": "a fome que atravessa a tempestade", "reg": "Rahu aqui é a mente obsessiva, inquieta, que precisa desmontar tudo pra entender. Pensa demais, sente demais, chora — e é desse caos que vem a lucidez. Ama tecnologia, crise e o que ninguém ainda explicou.", "divK": "o rugido que limpa", "soma": "Uma fome de entender que não respeita limite, unida à tempestade que derruba o falso: daí o poder do esforço que transforma a dor em obra."}, "6": {"regK": "a fé que volta pra casa", "reg": "Júpiter aqui é generosidade e otimismo de quem já perdeu e reencontrou. Não precisa de muito: precisa de sentido. Sempre acredita que dá pra recomeçar — e geralmente dá.", "divK": "a mãe sem limites", "soma": "Uma fé que expande, no colo de quem não tem fronteira: daí o poder de devolver as coisas ao seu estado original, renovadas."}, "7": {"regK": "a disciplina que nutre", "reg": "Saturno aqui perde a dureza e vira estrutura que sustenta: rotina, dever, compromisso com quem depende de você. Cuida devagar, mas cuida sempre. O risco é o rigor virar controle moral.", "divK": "o mestre dos deuses", "soma": "Uma constância que não falha, aconselhada pela sabedoria do guru: daí o poder de nutrir o espírito até ele dar fruto."}, "8": {"regK": "a mente que se enrosca", "reg": "Mercúrio aqui não é o mensageiro leve de Gêmeos: é a inteligência que desce pro instinto. Lê a intenção antes da palavra, calcula em silêncio, convence pelo encanto — o hipnotismo. Afiada, estratégica, difícil de ler.", "divK": "os guardiões do oculto", "soma": "Uma mente que penetra tudo, a serviço de quem guarda o que está enterrado: daí nasce o poder de lidar com o veneno — tirar ou inocular.", "div": "Os Nagas, serpentes celestes, guardam tesouros enterrados fundo demais pra qualquer olhar casual: rios subterrâneos, câmaras secretas, o próprio inconsciente. Não são vilãs — são guardiãs. Mas guardar bem demais, por tempo demais, vira prender."}, "9": {"regK": "a herança no sangue", "reg": "Ketu aqui abre o arquivo dos antepassados: autoridade que já vem pronta, memória de trono, dignidade que não se aprende. Ao mesmo tempo pede desapego — o trono é emprestado, não é seu.", "divK": "os ancestrais", "soma": "Um passado que fala alto, honrando quem veio antes: daí o poder de deixar o corpo e o ego — e ascender pelo mérito herdado."}, "10": {"regK": "o prazer como direito", "reg": "Vênus aqui é o descanso depois da guerra: charme, romance, arte, celebração. Sabe aproveitar sem culpa. A sombra é a preguiça e a vaidade — achar que o prazer dispensa o esforço.", "divK": "o deus da boa sorte", "soma": "Um gosto pela beleza da vida, distribuído pelo deus da fortuna: daí o poder de criar, procriar e prosperar pela união."}, "11": {"regK": "o sol que serve", "reg": "O Sol aqui brilha pra fora: liderança pela confiabilidade, honra nos acordos, generosidade organizada. Não quer só ser visto, quer ser útil. O risco é se definir só pelo que entrega.", "divK": "o guardião dos contratos", "soma": "Uma luz que assume responsabilidade, sob o deus da palavra dada: daí o poder de acumular e repartir com a comunidade."}, "12": {"regK": "a mão que sente", "reg": "A Lua aqui mora nos dedos: habilidade manual, tato, humor rápido, inteligência emocional prática. Sente o momento e agarra. A sombra é a ansiedade de controlar tudo com as próprias mãos.", "divK": "o sol que desperta", "soma": "Uma sensibilidade que vira gesto, inspirada pelo sol que acorda o mundo: daí o poder de pegar o que se deseja e colocar na própria mão."}, "13": {"regK": "a força que esculpe", "reg": "Marte aqui é o artesão com martelo: energia aplicada à forma, ao detalhe, à obra que impressiona. Quer construir algo bonito e forte. A sombra é a vaidade e a briga pelo reconhecimento.", "divK": "o arquiteto celeste", "soma": "Uma força que molda, guiada por quem desenha universos: daí o poder de acumular mérito pelo brilho da obra."}, "14": {"regK": "o vento sem dono", "reg": "Rahu aqui é independência radical: precisa de espaço, de mudança, de negociar a própria rota. Adapta-se a qualquer ambiente e não pertence a nenhum. A sombra é a dispersão e a inquietação sem raiz.", "divK": "o senhor do vento", "soma": "Uma fome de liberdade, soprada pelo próprio vento: daí o poder de dispersar o que estagnou e mudar de direção."}, "15": {"regK": "a fé no alvo", "reg": "Júpiter aqui não é contemplativo: é a convicção que mira e vai. Expande pela ambição, pelo propósito, pela meta a cumprir. A sombra é a obsessão que justifica qualquer meio.", "divK": "o rei e o fogo", "soma": "Uma fé que precisa de um alvo, sob a aliança do poder com o zelo: daí o poder de alcançar resultados em todos os planos."}, "16": {"regK": "a lealdade que atravessa", "reg": "Saturno aqui é persistência na escuridão: amizade que dura décadas, disciplina devocional, organização de grupo. Aguenta o que poucos aguentam. A sombra é o ciúme e o medo de ser abandonado.", "divK": "o deus da amizade", "soma": "Uma constância que não desiste, sob o deus dos laços: daí o poder da devoção que une pessoas e mantém o grupo vivo."}, "17": {"regK": "a astúcia do mais velho", "reg": "Mercúrio aqui é a mente estratégica de quem protege o território: perspicaz, sarcástica, rápida em perceber ameaças. Lidera pela inteligência. A sombra é a desconfiança e o jogo de poder.", "divK": "o rei dos deuses", "soma": "Uma inteligência que calcula cada movimento, sob o comando do rei: daí o poder de se elevar acima dos rivais e assumir o lugar do mais velho."}, "18": {"regK": "o corte na raiz", "reg": "Ketu aqui é desapego em estado bruto: vai até o fundo, arranca o que é falso, não se contenta com a superfície. Pesquisa, investiga, destrói ilusões — inclusive as próprias.", "divK": "a deusa da dissolução", "soma": "Um impulso de ir ao fundo, sob a deusa que desmancha o que apodreceu: daí o poder de arruinar pra reconstruir a partir da base."}, "19": {"regK": "o desejo que não se rende", "reg": "Vênus aqui é orgulho e encanto que convencem: carisma, persuasão, a certeza de que vai vencer. Purifica pelo prazer e pela emoção. A sombra é a teimosia de quem não aceita perder nem quando deveria.", "divK": "as águas", "soma": "Um desejo invencível, lavado pelas águas que dissolvem: daí o poder de revigorar e vencer pela purificação."}, "20": {"regK": "a autoridade que dura", "reg": "O Sol aqui é integridade a longo prazo: liderança ética, compromisso com o coletivo, vitória construída devagar. Não quer ganhar uma vez — quer ganhar de forma que não precise repetir.", "divK": "os deuses universais", "soma": "Uma luz que serve à verdade, sob os guardiões da lei de todos: daí o poder da vitória que ninguém consegue contestar."}, "21": {"regK": "a mente que escuta", "reg": "A Lua aqui é receptividade pura: aprende ouvindo, guarda o que ouviu, transmite com cuidado. Sente o que está por trás das palavras. A sombra é a sensibilidade à fofoca e à crítica alheia.", "divK": "o preservador", "soma": "Uma escuta que absorve tudo, a serviço de quem preserva o mundo: daí o poder de conectar — pessoas, saberes, tradições."}, "22": {"regK": "o ritmo que conquista", "reg": "Marte aqui marca o compasso: energia rítmica, ambição, talento pra música, esporte e movimento coordenado. Faz os outros dançarem no seu ritmo. A sombra é a arrogância de quem acha que manda na festa.", "divK": "os deuses da luz", "soma": "Uma força com cadência, sob os oito deuses da abundância: daí o poder de dar fama e riqueza — e de fazer o mundo vibrar junto."}, "23": {"regK": "o mistério que cura", "reg": "Rahu aqui é o curador excêntrico: mente inovadora, solitária, atraída pelo oculto, pela ciência e pelo que ninguém explica. Enxerga padrões invisíveis. A sombra é o isolamento e o segredo que vira veneno.", "divK": "o senhor das águas cósmicas", "soma": "Uma mente que vai além do conhecido, sob o guardião da ordem do cosmos: daí o poder de curar por meios que poucos entendem."}, "24": {"regK": "a fé que queima", "reg": "Júpiter aqui é idealismo radical: sacrifício por uma causa, visão espiritual intensa, disposição de queimar tudo pela verdade. A sombra é o fanatismo e a dupla face — pregar um e viver outro.", "divK": "o dragão de um pé só", "soma": "Uma fé sem meio-termo, sob o fogo que sobe em espiral: daí o poder de elevar a consciência pelo sacrifício."}, "25": {"regK": "a disciplina das profundezas", "reg": "Saturno aqui é sabedoria silenciosa: contém, sustenta, medita. Força que não precisa aparecer. Aguenta o peso dos outros com calma. A sombra é a preguiça e o recolhimento que vira fuga.", "divK": "a serpente do fundo", "soma": "Uma paciência que tudo aguenta, sob a serpente adormecida das águas profundas: daí o poder de trazer a chuva — abundância que cai sobre todos."}, "26": {"regK": "a mente que guia", "reg": "Mercúrio aqui fala a língua da compaixão: intuição que encontra caminhos, palavra que conforta, cuidado com o detalhe de cada alma. É o guia que conhece a estrada. A sombra é a confusão e a ingenuidade.", "divK": "o protetor dos viajantes", "soma": "Uma inteligência que acolhe, sob o deus que leva cada um até o destino: daí o poder de nutrir e conduzir a travessia final."}};
const PTN={Sol:'Sol',Lua:'Lua',Mercurio:'Mercúrio',Venus:'Vênus',Marte:'Marte',Jupiter:'Júpiter',Saturno:'Saturno',Urano:'Urano',Netuno:'Netuno',Plutao:'Plutão',Rahu:'Rahu',Ketu:'Ketu',ASC:'Ascendente'};
const T=(el)=>el?el.textContent.replace(/\s+/g,' ').trim():'';
function cardBy(nb,re){return [...nb.querySelectorAll('.grid .card')].find(c=>re.test(T(c.querySelector('h2'))))}
function paras(c){return c?[...c.querySelectorAll(':scope>p, :scope .deity-cap>p:not(.deity-energia), :scope>.txt>p')].map(T).filter(Boolean):[]}
function md(t){const e=x=>esc(x).replace(/\*\*(.+?)\*\*/g,'<b>$1</b>').replace(/\*(.+?)\*/g,'<i>$1</i>');let h='',ul=0;t.split('\n').forEach(l=>{l=l.trim();if(/^[-•]\s+/.test(l)){if(!ul){h+='<ul>';ul=1}h+='<li>'+e(l.replace(/^[-•]\s+/,''))+'</li>';return}if(ul){h+='</ul>';ul=0}if(!l)return;const m=/^#+\s*(.+)/.exec(l);h+=m?'<h4>'+e(m[1])+'</h4>':'<p>'+e(l)+'</p>'});return h+(ul?'</ul>':'')}
window.__nvData=(...a)=>nvData(...a);
function nvData(nb,i){
  const hd=nb.querySelector('.hx-head'),box=lb=>[...nb.querySelectorAll('.hero-x .hx-box')].find(b=>new RegExp(lb,'i').test(T(b.querySelector('.hx-lb'))));
  const sim=box('Símbolo'),ast=box('Asterismo'),sh=box('Shakti');const shSub=sh&&sh.querySelector('.hx-sub');
  const chips={};nb.querySelectorAll('.hx-chips .chip').forEach(c=>{chips[T(c.querySelector('span')).replace(':','')]=T(c.querySelector('b'))});
  const dc=cardBy(nb,/divindade/i),ceu=cardBy(nb,/no c[eé]u/i),ess=cardBy(nb,/ess[eê]ncia/i),col=cardBy(nb,/coletivo/i),man=cardBy(nb,/manchete/i),ind=cardBy(nb,/individual/i),pad=(nb.querySelector('.grid .padagrid')||{}).closest?nb.querySelector('.grid .padagrid').closest('.card'):null,fic=cardBy(nb,/ficha/i),pro=cardBy(nb,/profiss/i),atv=cardBy(nb,/atividade/i),exm=cardBy(nb,/exemplo/i),rem=cardBy(nb,/rem[eé]dio/i);
  const tb=k=>ind&&T(ind.querySelector('.tribox.'+k+' p'));
  return {num:T(hd&&hd.querySelector('.hx-num')),lb:T(hd&&hd.querySelector('.hx-lb')),name:NAK27[i],dv:T(hd&&hd.querySelector('.dv')),rng:T(hd&&hd.querySelector('.hx-rng')),clima:T(hd&&hd.querySelector('.hx-clima')),tag:T(hd&&hd.querySelector('.hx-tag')),
    sim:[T(sim&&sim.querySelector('.hx-t')),T(sim&&sim.querySelector('.hx-d'))],ast:[T(ast&&ast.querySelector('.hx-t')),T(ast&&ast.querySelector('.hx-d'))],
    sh:[T(sh&&sh.querySelector(':scope>.hx-t')),T(sh&&sh.querySelector(':scope>.hx-d')),T(sh&&sh.querySelector(':scope>.hx-x'))],
    dv2:[T(shSub&&shSub.querySelector('.hx-t')),T(shSub&&shSub.querySelector('.hx-d'))],dEn:T(dc&&dc.querySelector('.deity-energia')).replace(/^Energia\s*/,''),dP:paras(dc),dImg:dc&&dc.querySelector('img')?dc.querySelector('img').getAttribute('src'):'',
    ceu:paras(ceu),ess:paras(ess),col:paras(col),man:paras(man),indI:ind?T(ind.querySelector(':scope>p')):'',som:tb('sombra'),integ:tb('integ'),luz:tb('luz'),close:T(ind&&ind.querySelector('.closing')),
    padas:pad?[...pad.querySelectorAll('.pada')].map(x=>[T(x.querySelector('.pn')),T(x.querySelector('.pr')),T(x.querySelector('.pd'))]):[],
    ficha:fic?[...fic.querySelectorAll('.factrow')].map(r=>[T(r.querySelector('.k')),T(r.querySelector('.v'))]):[],chips,
    pro:pro?[...pro.querySelectorAll('.tag2')].map(T):[],atvS:atv?[...atv.querySelectorAll('.taglist .tag2')].map(T):[],atvN:atv?[...atv.querySelectorAll('.avoid')].map(x=>T(x).replace(/^✕\s*/,'')):[],
    exm:paras(exm),rem:rem?[...rem.querySelectorAll('.remedy-cap p')].map(T):[],mantras:rem?[...rem.querySelectorAll('.mantra')].map(T):[]}}
function agora(i){const out={inNow:[],moon:'',natal:[]};const lo=i*360/27,hi=lo+360/27,inn=d=>d>=lo&&d<hi;
  try{const tr=transitFor(Date.now());if(tr)Object.keys(tr).forEach(k=>{if(PTN[k]&&inn(tr[k].deg))out.inNow.push(PTN[k]+(tr[k].rx?' ℞':''))})}catch(e){}
  try{const L=nvLua(Date.now());if(L!=null){if(nvNk(L)===i){let e=Date.now();for(let q=0;q<60;q++){e+=1800000;const m=nvLua(e);if(m==null||nvNk(m)!==i)break}out.moon='A Lua está aqui agora — sai '+nvHm(e)}else{let t=Date.now();for(let k=0;k<24*31;k++){t+=3600000;const l=nvLua(t);if(l!=null&&nvNk(l)===i){while(nvNk(nvLua(t-300000))===i)t-=300000;let e=t;for(let q=0;q<400;q++){e+=300000;const m=nvLua(e);if(m==null||nvNk(m)!==i)break}out.moon='A Lua passa aqui de '+nvHm(t)+' a '+nvHm(e)+' ('+new Date(t).toLocaleDateString('pt-BR',{day:'2-digit',month:'short'})+')';break}}}}}catch(e){}
  try{const MY=['gui','esposa','filha','irmao','irma','sams','prima','gisele','berbs'];Object.keys(NATAL_PROFILES).filter(k=>MY.includes(k)).map(k=>NATAL_PROFILES[k]).forEach(P=>{if(!P.data)return;const hit=Object.keys(P.data).filter(k=>PTN[k]&&inn(typeof P.data[k]==='number'?P.data[k]:P.data[k].deg)).map(k=>PTN[k]);if(hit.length)out.natal.push([P.label,hit])})}catch(e){}
  return out}
const NVS=[['capa','Capa'],['formula','Fórmula'],['voce','Você'],['mundo','Mundo'],['padas','Padas'],['agora','Agora'],['ficha','Ficha']];
function nvRender(nb,i){const D=nvData(nb,i),F=NKF[i]||{},q=NAKS[i]||{},o=OW[Math.floor((i<=20?i:i+1)/7)],A=agora(i),onda=D.chips.Onda||'';
  const ficha=[['Classificação',[['Gana',D.chips.Gana],['Guna',D.chips.Guna],['Tattwa (elemento)',D.chips.Tattwa],['Gênero',D.chips['Gênero']],['Orientação',D.chips['Orientação']],['Tipo simbólico (yoni)',(D.ficha.find(f=>/tipo/i.test(f[0]))||[])[1]],['Alta afinidade',(D.ficha.find(f=>/afinidade/i.test(f[0]))||[])[1]]]],
    ['Linhagem',[['Rishi / Gotra',(D.ficha.find(f=>/gotra/i.test(f[0]))||[])[1]||D.chips.Rishi],['Onda',onda]]],
    ['Tempo e som',[['Mês / Tithi lunar',(D.ficha.find(f=>/m[eê]s/i.test(f[0]))||[])[1]],['Sílabas das padas',(D.ficha.find(f=>/sons/i.test(f[0]))||[])[1]]]]];
  const el=document.createElement('div');el.className='nv';el.style.cssText=`--of:${o[0]};--os:${o[1]}`;
  el.innerHTML=`
  <section class="nv-s nv-capa" data-nv="capa"><div class="nv-sym"><img src="img/nb${pad(i)}-roda.webp" alt=""></div>
    <div class="nv-hd"><small>${esc(D.lb)}</small><h1>${esc(D.name)} <span>${esc(D.dv)}</span></h1><div class="nv-rng">${esc(D.rng)}</div></div>
    <p class="nv-tag">${esc(D.tag)}</p><div class="nv-kc"><span>${q.rs||''}\uFE0E ${esc(q.r||'')}</span><span>${esc(D.clima.split(' · ')[0])}</span><span class="ow">${esc(onda)}</span></div>
    ${D.ess.length?`<details class="nv-more"><summary>a essência</summary>${D.ess.map(t=>`<p>${esc(t)}</p>`).join('')}</details>`:''}</section>
  <section class="nv-s" data-nv="formula"><h2>A fórmula</h2><p class="nv-lead">Três forças fazem ${esc(D.name)}. Toque em cada uma pra aprofundar.</p>
    <details class="nv-f nv-st"><summary><i>⭐</i><span><small>As estrelas · o palco</small><b>${esc(D.ast[0])}</b><em>${esc(D.ast[1])}</em></span></summary>${D.ceu.map(t=>`<p>${esc(t)}</p>`).join('')}</details>
    <div class="nv-plus">+</div>
    <details class="nv-f nv-rg"><summary><i>${q.rs||''}\uFE0E</i><span><small>O regente · o jeito de agir</small><b>${esc(q.r||'')}${F.regK?' — '+esc(F.regK):''}</b><em>${esc(F.reg?F.reg.split('. ')[0]+'.':'')}</em></span></summary>${F.reg?`<p>${esc(F.reg)}</p>`:'<p class="nv-soon">texto do regente em breve</p>'}</details>
    <div class="nv-plus">+</div>
    <details class="nv-f nv-dv"><summary>${D.dImg?`<img src="${esc(D.dImg)}" alt="">`:'<i>✦</i>'}<span><small>A divindade · a intenção</small><b>${esc(F.divK?D.dv2[0].split(',')[0].replace(/\s*\([^)]*\)/g,'').trim():D.dv2[0])}${F.divK?' — '+esc(F.divK):''}</b><em>${esc(D.dEn||D.dv2[1])}</em></span></summary>${F.div?`<p>${esc(F.div)}</p>`:''}${D.dP.filter(t=>!F.div||!t.startsWith(F.div.slice(0,25))).map(t=>`<p>${esc(t)}</p>`).join('')}</details>
    <div class="nv-eq">=</div>
    <div class="nv-sh"><small>A Shakti · o poder que nasce</small><b>${esc(D.sh[0])}</b><p>${esc(D.sh[1])}</p>${F.soma?`<p class="nv-soma">${esc(F.soma)}</p>`:''}<div class="nv-simb"><small>Símbolo</small> <b>${esc(D.sim[0])}</b> — ${esc(D.sim[1])}</div></div></section>
  <section class="nv-s" data-nv="voce"><h2>Em você</h2>${D.indI?`<p>${esc(D.indI)}</p>`:''}
    <div class="nv-md nv-auto"><small>🌑 no automático</small><p>${esc(D.som)}</p></div>
    <div class="nv-md nv-vir"><small>◑ a virada</small><p>${esc(D.integ)}</p></div>
    <div class="nv-md nv-nav"><small>☀️ navegando</small><p>${esc(D.luz)}</p></div>${D.close?`<p class="nv-close">${esc(D.close)}</p>`:''}</section>
  <section class="nv-s" data-nv="mundo"><h2>No mundo</h2>${D.col.map(t=>`<p>${esc(t)}</p>`).join('')}${D.man.length?`<div class="nv-man"><small>além das manchetes</small>${D.man.map(t=>`<p>${esc(t)}</p>`).join('')}</div>`:''}</section>
  <section class="nv-s" data-nv="padas"><h2>As 4 padas</h2><p class="nv-lead">O caminho por dentro de ${esc(D.name)}, em quatro passos de 3°20'.</p><div class="nv-pd">${D.padas.map((p,k)=>`<div class="nv-p"><b>${k+1}</b><small>${esc(p[1])}</small><span>${esc(p[2])}</span></div>`).join('')}</div></section>
  <section class="nv-s" data-nv="agora"><h2>Agora</h2>
    <div class="nv-now"><small>no céu hoje</small><p>${A.inNow.length?'Em '+esc(D.name)+' agora: <b>'+A.inNow.map(esc).join(', ')+'</b>.':'Nenhum planeta em '+esc(D.name)+' hoje.'}</p>${A.moon?`<p>${esc(A.moon)}.</p>`:''}</div>
    ${A.natal.length?`<div class="nv-now"><small>nos mapas do seu círculo</small>${A.natal.map(([n,h])=>`<p><b>${esc(n)}</b>: ${h.map(esc).join(', ')}</p>`).join('')}</div>`:''}
    <button type="button" class="nv-ai">✦ Perguntar ao Claude sobre ${esc(D.name)}</button><div class="nv-aiout"></div></section>
  <section class="nv-s" data-nv="ficha"><details class="nv-fi"><summary><h2>Ficha técnica</h2><span>referência · toque pra abrir</span></summary>
    ${ficha.map(([g,rows])=>`<div class="nv-fg"><small>${g}</small>${rows.filter(r=>r[1]).map(r=>`<div class="nv-fr"><span>${esc(r[0])}</span><b>${esc(r[1])}</b></div>`).join('')}</div>`).join('')}
    ${D.pro.length?`<div class="nv-fg"><small>Profissões</small><div class="nv-tags">${D.pro.map(t=>`<span>${esc(t)}</span>`).join('')}</div></div>`:''}
    ${D.atvS.length?`<div class="nv-fg"><small>Bom pra</small><div class="nv-tags">${D.atvS.map(t=>`<span>${esc(t)}</span>`).join('')}</div>${D.atvN.length?`<small style="margin-top:8px">Evitar</small><div class="nv-tags nv-no">${D.atvN.map(t=>`<span>${esc(t)}</span>`).join('')}</div>`:''}</div>`:''}
    ${D.exm.length?`<div class="nv-fg"><small>Exemplos</small>${D.exm.map(t=>`<p>${esc(t)}</p>`).join('')}</div>`:''}
    ${D.rem.length||D.mantras.length?`<div class="nv-fg"><small>Remédios</small>${D.rem.map(t=>`<p>${esc(t)}</p>`).join('')}${D.mantras.length?`<div class="nv-tags nv-mt">${D.mantras.map(t=>`<span>${esc(t)}</span>`).join('')}</div>`:''}</div>`:''}
  </details></section>`;
  return {el,D,A}}
function nvPresent(nb,i){
  if(!nb.querySelector(':scope>.nv')){const {el,D,A}=nvRender(nb,i);nb.appendChild(el);nb.classList.add('nv-on');
    el.querySelector('.nv-ai').onclick=()=>nvAsk(el,D,A,i)}
  const bar=nb.querySelector('.es-bar');const q=NAKS[i]||{};
  bar.innerHTML=`<div class="es-nav"><button type="button" data-nv="-1" aria-label="anterior">‹</button><div class="t"><b>${pad(i+1)} · ${esc(NAK27[i])}</b><small>${q.rs||''}\uFE0E ${esc(q.r||'')}</small></div><button type="button" data-nv="1" aria-label="próximo">›</button></div>
  <div class="es-chips nv-prog">${NVS.map(([k,n])=>`<button type="button" data-goto="${k}">${n}</button>`).join('')}</div>`;
  nvSpy(nb)}
function nvSpy(nb){const sc=$('#nkModal');const bar=nb.querySelector('.es-bar');const upd=()=>{const bh=bar.getBoundingClientRect().bottom+20;let cur='capa';nb.querySelectorAll('.nv-s').forEach(s=>{if(s.getBoundingClientRect().top<bh+40)cur=s.dataset.nv});bar.querySelectorAll('[data-goto]').forEach(b=>{const on=b.dataset.goto===cur;b.classList.toggle('on',on);if(on&&b.scrollIntoView)b.parentElement.scrollLeft=b.offsetLeft-40})};
  if(!sc.__nvspy){sc.__nvspy=1;sc.addEventListener('scroll',()=>{const n=document.getElementById('nb'+CUR);if(n&&n.classList.contains('nv-on'))(n.__upd||(()=>{}))()},{passive:true})}nb.__upd=upd;upd()}
document.addEventListener('click',e=>{const b=e.target.closest('#nkModal .es-bar [data-goto]');if(!b)return;const nb=document.getElementById('nb'+CUR),s=nb&&nb.querySelector(`.nv-s[data-nv="${b.dataset.goto}"]`);if(!s)return;if(b.dataset.goto==='ficha'){const d=s.querySelector('details');if(d)d.open=true}
  const bar=nb.querySelector('.es-bar');$('#nkModal').scrollBy({top:s.getBoundingClientRect().top-bar.getBoundingClientRect().bottom-10,behavior:'smooth'})});
async function nvAsk(el,D,A,i){const out=el.querySelector('.nv-aiout'),btn=el.querySelector('.nv-ai');let AI=null;try{AI=window.KosmosAI?await KosmosAI.getAI():null}catch(e){}
  if(!AI){out.innerHTML='<p class="nv-soon">Ligue a leitura ao vivo em <b>✦ IA</b> no topo do KOSMOS pra conversar com o Claude aqui.</p>'+(window.KosmosAI?'<button type="button" class="nv-ai2">✦ Ligar leitura ao vivo</button>':'');const b2=out.querySelector('.nv-ai2');if(b2)b2.onclick=()=>KosmosAI.openSetup();return}
  const F=NKF[i]||{},q=NAKS[i]||{};
  const ctx=`Nakshatra ${i+1} ${D.name} (${D.lb}). Clima: ${D.clima}. Frase: ${D.tag}\nEstrelas: ${D.ast.join(' — ')}\nRegente: ${q.r}. ${F.reg||''}\nDivindade: ${D.dv2.join(' — ')}. ${F.div||D.dEn}\nShakti: ${D.sh.join(' — ')}\nSímbolo: ${D.sim.join(' — ')}\nSombra: ${D.som}\nIntegração: ${D.integ}\nLuz: ${D.luz}\nPadas: ${D.padas.map(p=>p.join(' ')).join(' | ')}\nHoje no céu (Swiss Ephemeris, sideral Lahiri): ${A.inNow.length?A.inNow.join(', ')+' em '+D.name:'nenhum planeta em '+D.name}. ${A.moon}\nMapas natais: ${A.natal.map(([n,h])=>n+': '+h.join(', ')).join('; ')||'nenhum'}`;
  const P=`Você é o astrólogo védico do KOSMOS (Jyotish, sideral Lahiri; nodos = Rahu e Ketu). Use só os dados abaixo. Escreva em português brasileiro, linguagem simples com profundidade, imagens vivas, nunca fatalista.\n\nDADOS:\n${ctx}\n\nTAREFA: explique como ${D.name} está vivo AGORA. 1) Um parágrafo ligando estrelas + regente + divindade numa imagem só. 2) "Hoje": o que os planetas que estão (ou não estão) aqui agora e a passagem da Lua ativam, em situações concretas. 3) Se houver mapas natais com planetas aqui, uma linha pra cada pessoa sobre como ela sente isso hoje. 4) No automático × navegando, um parágrafo curto cada. Use ## para títulos. Máximo 350 palavras. Termine com uma pergunta em itálico.`;
  const M=[{role:'user',content:P}];btn.disabled=true;out.innerHTML='<p class="nv-soon">✦ decifrando…</p>';
  const run=async(box)=>{try{const r=await AI(M.slice(),{modelTier:'default',onText:({text})=>{box.innerHTML=md(text)}});box.innerHTML=md(r.text);M.push({role:'assistant',content:r.text});return true}catch(e){box.innerHTML='<p class="nv-soon">Não consegui agora. Tente de novo.</p>';return false}};
  const first=document.createElement('div');first.className='nv-ans';out.innerHTML='';out.appendChild(first);const ok=await run(first);btn.disabled=false;btn.textContent='↻ perguntar de novo';
  if(ok&&!out.querySelector('form')){const f=document.createElement('form');f.className='nv-chat';f.innerHTML='<input type="text" placeholder="Pergunte mais sobre '+esc(D.name)+'…"><button type="submit">↑</button>';out.appendChild(f);
    f.onsubmit=async ev=>{ev.preventDefault();const inp=f.querySelector('input'),qq=inp.value.trim();if(!qq)return;inp.value='';const u=document.createElement('p');u.className='nv-q';u.textContent=qq;out.insertBefore(u,f);const a=document.createElement('div');a.className='nv-ans';a.innerHTML='<p class="nv-soon">✦ …</p>';out.insertBefore(a,f);M.push({role:'user',content:qq});const k=await run(a);if(!k)M.pop()}}}
const nvCSS=`
#nkModal .nakbody.nv-on>.hero-x,#nkModal .nakbody.nv-on>.grid,#nkModal .nakbody.nv-on>.backbtn-inline,#nkModal .nakbody.nv-on>*:not(.es-bar):not(.nv){display:none!important}
.nv{--ink:#2b2416;color:var(--ink);font-family:Inter,system-ui,sans-serif;max-width:760px;margin:0 auto;padding-bottom:40px}
.nv-s{background:#fff;border:1px solid #eadfc8;border-radius:16px;padding:18px 16px;margin:0 0 14px;scroll-margin-top:140px}
.nv-s h2{font:600 1.45rem 'Crimson Pro',Georgia,serif;margin:0 0 6px;color:#2b2416}
.nv-s p{line-height:1.55;margin:8px 0;font-size:.97rem;color:#3a3224}
.nv-lead{color:#7a705c!important;font-size:.88rem!important;margin-top:0!important}
.nv-capa{display:grid;grid-template-columns:96px minmax(0,1fr);gap:4px 14px;align-items:center;background:linear-gradient(160deg,color-mix(in srgb,var(--of) 55%,#fff),#fff 70%);border-color:color-mix(in srgb,var(--os) 40%,#fff)}
.nv-sym{width:96px;height:96px;border-radius:20px;background:var(--of);display:grid;place-items:center;box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--os) 45%,transparent)}.nv-sym img{width:66%;height:66%;object-fit:contain}
.nv-hd small{font:600 10px Inter,sans-serif;letter-spacing:.08em;text-transform:uppercase;color:var(--os)}.nv-hd h1{font:600 2rem/1.05 'Crimson Pro',Georgia,serif;margin:2px 0}.nv-hd h1 span{font-size:1.1rem;color:#8a7f68;font-weight:400}.nv-rng{font-style:italic;color:#6d6250;font-family:'Crimson Pro',Georgia,serif;font-size:1.05rem}
.nv-tag{grid-column:1/-1;font:italic 1.15rem/1.4 'Crimson Pro',Georgia,serif!important;color:#2b2416!important;margin:10px 0 4px!important}
.nv-kc{grid-column:1/-1;display:flex;flex-wrap:wrap;gap:6px}.nv-kc span{background:#fff;border:1px solid #e6dcc4;border-radius:999px;padding:4px 10px;font:600 12px Inter,sans-serif;color:#5b513e}.nv-kc .ow{background:var(--of);border-color:var(--os);color:#2b2416}
.nv-more{grid-column:1/-1;margin-top:6px}.nv-more summary,.nv-fi summary{cursor:pointer;list-style:none;font:600 13px Inter,sans-serif;color:#7a5c00}.nv-more summary::before{content:'▸ '}.nv-more[open] summary::before{content:'▾ '}
.nv-f{border:1px solid #e9dfca;border-radius:14px;background:#fbf8f1;overflow:hidden}
.nv-f summary{list-style:none;display:grid;grid-template-columns:52px minmax(0,1fr);gap:12px;align-items:center;padding:12px;cursor:pointer}.nv-f summary::-webkit-details-marker,.nv-more summary::-webkit-details-marker,.nv-fi summary::-webkit-details-marker{display:none}
.nv-f summary>i,.nv-f summary>img{width:52px;height:52px;border-radius:50%;display:grid;place-items:center;font-style:normal;font-size:24px;background:#fff;box-shadow:inset 0 0 0 1px #e6dcc4;object-fit:cover;font-family:'Noto Sans Symbols 2','Segoe UI Symbol',sans-serif}
.nv-f summary small{display:block;font:600 10px Inter,sans-serif;letter-spacing:.08em;text-transform:uppercase;color:#9a8f78}.nv-f summary b{display:block;font:600 1.08rem/1.2 'Crimson Pro',Georgia,serif;color:#2b2416;margin:1px 0 2px}.nv-f summary em{display:block;font-style:normal;font-size:.85rem;color:#6d6250;line-height:1.4}
.nv-f[open] summary em{display:none}
.nv-f[open] summary{border-bottom:1px solid #eee3cd}.nv-f>p{padding:0 14px;margin:10px 0}.nv-f>p:last-child{margin-bottom:14px}
.nv-st summary>i{background:#1d1b36;color:#f6d77a;box-shadow:none}.nv-rg summary>i{background:#fff4d6;color:#7a5c00}
.nv-plus,.nv-eq{text-align:center;font:600 1.2rem 'Crimson Pro',Georgia,serif;color:#b9ad92;margin:2px 0;line-height:1.2}
.nv-sh{border-radius:14px;padding:14px;background:linear-gradient(135deg,#2a2240,#1b1730);color:#efe6d2}.nv-sh small{display:block;font:600 10px Inter,sans-serif;letter-spacing:.08em;text-transform:uppercase;color:#bfae86}.nv-sh b{font:600 1.25rem 'Crimson Pro',Georgia,serif;color:#f6d77a}.nv-sh p{color:#e2d8c2!important}.nv-soma{font-style:italic;border-left:2px solid #f6d77a;padding-left:10px}
.nv-simb{margin-top:10px;padding-top:10px;border-top:1px solid #3a3256;font-size:.9rem;color:#d6ccb6}.nv-simb small{display:inline;color:#bfae86}.nv-simb b{font-size:1rem}
.nv-md{border-radius:12px;padding:10px 12px;margin:8px 0}.nv-md small{font:600 11px Inter,sans-serif;letter-spacing:.06em;text-transform:uppercase}.nv-md p{margin:4px 0 0!important}
.nv-auto{background:#f1eff3;border-left:3px solid #8b8796}.nv-auto small{color:#5d5966}.nv-vir{background:#faf5e6;border-left:3px solid #c9a24a}.nv-vir small{color:#8a6a1a}.nv-nav{background:#fff6d8;border-left:3px solid #e0a91b}.nv-nav small{color:#8a5c00}
.nv-close{font:italic 1.1rem/1.4 'Crimson Pro',Georgia,serif!important;color:#2b2416!important;text-align:center;margin-top:14px!important}
.nv-man{margin-top:12px;padding:12px;border-radius:12px;background:#1d1b36}.nv-man small{font:600 10px Inter,sans-serif;letter-spacing:.08em;text-transform:uppercase;color:#bfae86}.nv-man p{color:#e2d8c2!important;font-style:italic}
.nv-pd{display:grid;grid-auto-flow:column;grid-auto-columns:minmax(150px,1fr);gap:8px;overflow-x:auto;scrollbar-width:none;padding-bottom:4px}.nv-pd::-webkit-scrollbar{display:none}
.nv-p{border:1px solid #e9dfca;border-radius:12px;padding:10px;background:linear-gradient(180deg,color-mix(in srgb,var(--of) 45%,#fff),#fff)}.nv-p b{font:600 1.6rem 'Crimson Pro',Georgia,serif;color:var(--os)}.nv-p small{display:block;font-size:.72rem;color:#8a7f68}.nv-p span{display:block;font-weight:600;font-size:.86rem;margin-top:4px}
.nv-now{border-radius:12px;background:#f4f7fb;border:1px solid #dbe5f0;padding:10px 12px;margin:8px 0}.nv-now small{font:600 10px Inter,sans-serif;letter-spacing:.08em;text-transform:uppercase;color:#2d5f96}.nv-now p{margin:4px 0!important}
.nv-ai,.nv-ai2{margin-top:10px;width:100%;border:0;border-radius:12px;padding:12px;background:#2b2416;color:#f3e6c4;font:700 14px Inter,sans-serif;cursor:pointer}.nv-ai:disabled{opacity:.6}
.nv-aiout h4{font:600 1.1rem 'Crimson Pro',Georgia,serif;margin:14px 0 4px;color:#7a5c00}.nv-ans ul{padding-left:18px}.nv-soon{color:#9a8f78!important;font-style:italic}
.nv-q{margin:12px 0 6px auto!important;width:fit-content;max-width:85%;background:#2b2416;color:#f3e6c4!important;border-radius:14px 14px 4px 14px;padding:8px 12px}
.nv-chat{display:flex;gap:6px;margin-top:10px}.nv-chat input{flex:1;min-width:0;border:1px solid #d9cfb8;border-radius:12px;padding:10px 12px;font:15px Inter,sans-serif}.nv-chat button{flex:0 0 44px;border:0;border-radius:12px;background:#2b2416;color:#fff;font-size:18px}
.nv-fi summary{display:flex;align-items:baseline;justify-content:space-between;gap:10px}.nv-fi summary h2{margin:0}.nv-fi summary span{font:500 12px Inter,sans-serif;color:#9a8f78}.nv-fi[open] summary span{display:none}
.nv-fg{margin-top:14px}.nv-fg>small{display:block;font:600 10.5px Inter,sans-serif;letter-spacing:.1em;text-transform:uppercase;color:#9a8f78;margin-bottom:6px}
.nv-fr{display:flex;justify-content:space-between;gap:10px;padding:7px 0;border-bottom:1px solid #f1ead9;font-size:.9rem}.nv-fr span{color:#7a705c}.nv-fr b{text-align:right;font-weight:600}
.nv-tags{display:flex;flex-wrap:wrap;gap:6px}.nv-tags span{background:#f6f1e4;border:1px solid #e9dfca;border-radius:999px;padding:4px 10px;font-size:.82rem}.nv-no span{background:#f3f1f1;color:#7a6f6f;text-decoration:line-through;text-decoration-color:#c9b8b8}.nv-mt span{font-family:'Crimson Pro',Georgia,serif;font-size:1rem;background:#fff4d6}
#nkModal .nv-prog button.on{background:var(--os,#2b2416);border-color:var(--os,#2b2416);color:#fff}
@media(min-width:1000px){.nv-capa{grid-template-columns:140px minmax(0,1fr)}.nv-sym{width:140px;height:140px}}
`;
{const st2=document.createElement('style');st2.textContent=nvCSS;document.head.appendChild(st2)}

/* o mapa antigo saiu: "voltar ao mapa" e qualquer goMap() levam pro Estudo */
(function(){const og=window.goMap;window.goMap=function(){try{closeNkModal()}catch(e){if(og)og()}try{const v=document.getElementById('v-matrix');if(!v||!v.classList.contains('on'))switchTab('matrix')}catch(e){}window.scrollTo&&window.scrollTo({top:0,behavior:'instant'})};
  const fix=()=>{const b=document.getElementById('backBtn')||document.querySelector('#nkModal .backbtn');if(b&&!b.__es){b.__es=1;b.textContent='← Estudo'}};fix();setTimeout(fix,1500);document.addEventListener('click',()=>setTimeout(fix,50),true)})();

const boot=()=>{try{setupEstudo()}catch(e){console.error('estudo',e)}};
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else setTimeout(boot,0);
})();
