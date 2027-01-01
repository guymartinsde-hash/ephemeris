/* KOSMOS · leitura ao vivo com Claude
   Dentro da prévia do Claude usa o acesso do próprio app (claude.use).
   No site oficial (GitHub Pages) usa a chave da API Anthropic que a pessoa cola uma vez:
   a chave fica só no navegador dela (localStorage) e vai direto para api.anthropic.com.
   Expõe window.KosmosAI = { getAI, getDB, ready, mode, openSetup, call, db }.
   A função de leitura tem a mesma forma de claude.use('sample'):
     AI(promptOuMensagens, {modelTier, signal, onText:({text})=>{}, maxTokens}) -> Promise<{text}> */
(function(){
  if(window.KosmosAI)return;
  const LS='kosmos.ai',DBK='kosmos.db.';
  const MODELS=[
    ['auto','Automático (Sonnet; Opus nas consultas longas)'],
    ['claude-sonnet-5-5','Claude Sonnet 5.5 · equilíbrio'],
    ['claude-opus-5-5','Claude Opus 5.5 · mais profundo, mais caro'],
    ['claude-haiku-5-5','Claude Haiku 5.5 · rápido e barato']];
  const TIER={fast:'claude-haiku-5-5',default:'claude-sonnet-5-5',complex:'claude-opus-5-5'};
  const SYS='Você é o intérprete do KOSMOS, um software de leitura energética (astrologia mundana, mapa pessoal, trânsitos, Jyotish). '+
    'Os dados que chegam nas mensagens foram calculados com Swiss Ephemeris: trate posições, graus e datas como exatos e nunca invente outros. '+
    'Escreva em português brasileiro, sem enchimento, com imagens vivas, profundo sem ser hermético, acessível sem ser raso. '+
    'Acolha quem está reativo e quem está despertando sem rotular ninguém. Sempre a dualidade luz/sombra; nunca fatalista. '+
    'Quando a mensagem definir tom, tamanho e estrutura, ela manda: siga à risca. Em perguntas de continuação, responda à pergunta usando a leitura e os dados já dados na conversa.';
  const cfg=()=>{try{return JSON.parse(localStorage.getItem(LS)||'null')}catch(e){return null}};
  const setCfg=c=>{try{c?localStorage.setItem(LS,JSON.stringify(c)):localStorage.removeItem(LS)}catch(e){}};
  const hasRuntime=()=>{try{if(window.claude&&typeof window.claude.use==='function')return true;if(parent!==window&&parent.claude&&typeof parent.claude.use==='function')return true}catch(e){}return false};
  const ready=()=>{const c=cfg();return !!(c&&c.key)};
  const top_=()=>{try{if(window.top.document)return window.top}catch(e){}return window};

  function toast(msg){try{const T=top_(),d=T.document;let t=d.getElementById('kai-toast');if(!t){t=d.createElement('div');t.id='kai-toast';t.style.cssText='position:fixed;left:50%;bottom:22px;transform:translateX(-50%);z-index:99999;max-width:min(92vw,520px);background:#2a1a12;color:#ffe9d6;border:1px solid #a0522d;border-radius:12px;padding:12px 16px;font:14px/1.4 Inter,system-ui,sans-serif;box-shadow:0 8px 30px rgba(0,0,0,.5)';d.body.appendChild(t)}
    t.textContent=msg;t.style.display='block';clearTimeout(t._h);t._h=setTimeout(()=>{t.style.display='none'},7000)}catch(e){}}
  function errMsg(st,m){m=m||'';
    if(st===401)return 'A chave da API não foi aceita. Confira em ✦ IA no topo.';
    if(st===403)return 'A chave não tem permissão para esse modelo. Troque o modelo em ✦ IA.';
    if(st===404)return 'Modelo não encontrado ('+m+'). Escolha outro em ✦ IA.';
    if(st===429)return 'Muitos pedidos seguidos ou limite da conta. Espere um pouco e tente de novo.';
    if(st===400&&/credit|balance/i.test(m))return 'Sem créditos na conta da API Anthropic. Adicione créditos em console.anthropic.com.';
    if(st===529||st===503)return 'O Claude está sobrecarregado agora. Tente de novo em instantes.';
    return 'A leitura falhou'+(st?' ('+st+')':'')+(m?': '+m:'')+'.'}

  function norm(input){let ms=typeof input==='string'?[{role:'user',content:input}]:(input||[]).map(m=>({role:m.role==='assistant'?'assistant':'user',content:String(m.content==null?'':m.content)}));
    const out=[];ms.forEach(m=>{if(!m.content.trim())return;const l=out[out.length-1];if(l&&l.role===m.role)l.content+='\n\n'+m.content;else out.push({...m})});
    if(out.length&&out[0].role!=='user')out.unshift({role:'user',content:'(continuação)'});
    if(out.length&&out[out.length-1].role!=='user')out.push({role:'user',content:'Continue.'});
    return out}

  async function call(input,opts){opts=opts||{};const c=cfg();if(!c||!c.key){openSetup();throw new Error('sem chave')}
    const model=c.model&&c.model!=='auto'?c.model:(TIER[opts.modelTier]||TIER.default);
    let res;
    try{res=await fetch('https://api.anthropic.com/v1/messages',{method:'POST',signal:opts.signal,
      headers:{'content-type':'application/json','x-api-key':c.key,'anthropic-version':'2023-06-01','anthropic-dangerous-direct-browser-access':'true'},
      body:JSON.stringify({model,max_tokens:opts.maxTokens||(model.includes('haiku')?3000:6000),system:SYS,stream:true,messages:norm(input)})})}
    catch(e){if(e&&e.name==='AbortError')throw e;const off=!/github\.io$|^localhost$|^127\./.test(location.hostname);const msg=off?'Esta prévia do Claude bloqueia a conexão direta com a API, então a chave não funciona aqui. Use a chave no site oficial (github.io).':'Sem conexão com a API do Claude. Confira a internet.';toast(msg);const er=new Error(msg);er.cause=e;throw er}
    if(!res.ok){let m='';try{const j=await res.json();m=j&&j.error&&j.error.message||''}catch(e){}const msg=errMsg(res.status,m||model);toast(msg);const er=new Error(msg);er.status=res.status;throw er}
    const rd=res.body.getReader(),dec=new TextDecoder();let buf='',text='',stop=null;
    for(;;){const {value,done}=await rd.read();if(done)break;buf+=dec.decode(value,{stream:true});let i;
      while((i=buf.indexOf('\n'))>=0){const ln=buf.slice(0,i).trim();buf=buf.slice(i+1);if(!ln.startsWith('data:'))continue;let ev;try{ev=JSON.parse(ln.slice(5))}catch(e){continue}
        if(ev.type==='content_block_delta'&&ev.delta&&ev.delta.type==='text_delta'){text+=ev.delta.text;try{opts.onText&&opts.onText({text})}catch(e){}}
        else if(ev.type==='message_delta'&&ev.delta)stop=ev.delta.stop_reason;
        else if(ev.type==='error'){const msg=errMsg(0,ev.error&&ev.error.message);toast(msg);throw new Error(msg)}}}
    if(stop==='max_tokens')text+='\n\n_(a leitura foi cortada pelo limite de tamanho)_';
    return {text}}

  /* diário local: mesma forma mínima do db do app (doc().get/set/delete, collection().add/orderBy().limit().get()) */
  const rd=k=>{try{return JSON.parse(localStorage.getItem(DBK+k)||'null')}catch(e){return null}};
  const wr=(k,v)=>{try{localStorage.setItem(DBK+k,JSON.stringify(v))}catch(e){const er=new Error('cheio');er.code='quota_exceeded';throw er}};
  const db={doc(p){const [c,id]=p.split('/');return {async get(){const all=rd(c)||{},v=all[id];return {exists:!!v,id,data:()=>v}},async set(v){const all=rd(c)||{};all[id]=v;wr(c,all)},async delete(){const all=rd(c)||{};delete all[id];wr(c,all)}}},
    collection(c){const q={f:null,dir:'asc',n:1e9,orderBy(f,d){q.f=f;q.dir=d||'asc';return q},limit(n){q.n=n;return q},
      async get(){const all=rd(c)||{};let a=Object.entries(all).map(([id,v])=>({id,v}));if(q.f)a.sort((x,y)=>((x.v[q.f]||0)-(y.v[q.f]||0))*(q.dir==='desc'?-1:1));a=a.slice(0,q.n);return {docs:a.map(z=>({id:z.id,data:()=>z.v}))}},
      async add(v){const id=Date.now().toString(36)+Math.random().toString(36).slice(2,7),all=rd(c)||{};all[id]=v;wr(c,all);return {id}}};return q}};

  async function getAI(){if(hasRuntime()){try{const C=window.claude||parent.claude;return await C.use('sample')}catch(e){}}return ready()?call:null}
  async function getDB(){if(hasRuntime()){try{const C=window.claude||parent.claude;return await C.use('db')}catch(e){}}return ready()?db:null}
  const mode=()=>hasRuntime()?'app':ready()?'chave':'off';

  function openSetup(){const T=top_();if(T!==window&&T.KosmosAI&&T.KosmosAI.openSetup&&T.KosmosAI!==window.KosmosAI)return T.KosmosAI.openSetup();
    const d=document;let o=d.getElementById('kai-ov');if(o){o.remove()}
    const c=cfg()||{},rt=hasRuntime();
    o=d.createElement('div');o.id='kai-ov';
    o.innerHTML=`<style>#kai-ov{position:fixed;inset:0;z-index:99998;background:rgba(5,6,14,.72);display:flex;align-items:flex-end;justify-content:center;font:15px/1.5 Inter,system-ui,sans-serif;color:#efe6d2}
#kai-ov .bx{width:min(560px,100%);max-height:92vh;overflow:auto;background:#141a33;border:1px solid rgba(232,213,160,.25);border-radius:18px 18px 0 0;padding:20px 20px 26px;box-sizing:border-box}
@media(min-width:700px){#kai-ov{align-items:center}#kai-ov .bx{border-radius:18px}}
#kai-ov h3{margin:0 0 4px;font:400 24px 'Cormorant Garamond',Georgia,serif;color:#e8d5a0}#kai-ov p{margin:8px 0;color:#cfc6b2}#kai-ov small{color:#9d957f}
#kai-ov ol{margin:8px 0 12px;padding-left:20px;color:#cfc6b2}#kai-ov li{margin:4px 0}#kai-ov a{color:#e8c46a}
#kai-ov label{display:block;margin:12px 0 4px;font-weight:600;font-size:13px;color:#e8d5a0}
#kai-ov input,#kai-ov select{width:100%;box-sizing:border-box;background:#0c1024;color:#f3ead6;border:1px solid rgba(255,255,255,.18);border-radius:10px;padding:11px 12px;font:15px Inter,system-ui,sans-serif}
#kai-ov .row{display:flex;gap:8px;margin-top:16px;flex-wrap:wrap}#kai-ov button{flex:1;min-width:120px;border:0;border-radius:12px;padding:12px;font:700 14px Inter,system-ui,sans-serif;cursor:pointer}
#kai-ov .go{background:#e8d5a0;color:#1a1408}#kai-ov .sec{background:rgba(255,255,255,.07);color:#efe6d2;border:1px solid rgba(255,255,255,.15)}#kai-ov .rm{background:transparent;color:#e59b8a;border:1px solid rgba(229,155,138,.4)}
#kai-ov .st{margin-top:12px;font-size:14px;min-height:1.4em}#kai-ov .ok{color:#9fd49a}#kai-ov .bad{color:#f0a08c}#kai-ov .x{position:absolute;right:14px;top:10px;flex:0;min-width:0;background:none;color:#cfc6b2;font-size:26px;padding:4px 8px}</style>
<div class="bx" style="position:relative"><button class="x" aria-label="fechar">×</button>
<h3>✦ Leitura ao vivo com Claude</h3>
${rt?`<p class="ok">Você está dentro da prévia do Claude: as leituras ao vivo já funcionam aqui, sem chave.</p><p><small>A chave abaixo serve para o site oficial (github.io), onde o app do Claude não está por perto.</small></p>`:''}
<p>Com a leitura ao vivo, cada botão <b>✦ Leitura do Claude</b> / <b>Gerar leitura completa</b> / <b>Consulta</b> escreve o texto na hora, a partir dos dados exatos da Swiss Ephemeris, e você pode continuar perguntando.</p>
<ol><li>Crie uma chave em <a href="https://console.anthropic.com/settings/keys" target="_blank" rel="noopener">console.anthropic.com</a> (conta da API, separada da assinatura do claude.ai; cobra por uso, centavos por leitura).</li><li>Cole aqui. Ela fica <b>só neste navegador</b> e vai direto para a Anthropic; o KOSMOS não tem servidor.</li><li>Não use em computador compartilhado.</li></ol>
<label for="kai-k">Chave da API</label><input id="kai-k" type="password" autocomplete="off" spellcheck="false" placeholder="sk-ant-…" value="${c.key?'••••••••'+String(c.key).slice(-4):''}">
<label for="kai-m">Modelo</label><select id="kai-m">${MODELS.map(([v,n])=>`<option value="${v}" ${(c.model||'auto')===v?'selected':''}>${n}</option>`).join('')}</select>
<div class="st" id="kai-st">${c.key?'<span class="ok">● chave salva neste navegador</span>':''}</div>
<div class="row"><button class="go" id="kai-save">Testar e salvar</button>${c.key?'<button class="rm" id="kai-rm">Remover chave</button>':''}</div></div>`;
    d.body.appendChild(o);
    const st=o.querySelector('#kai-st'),kI=o.querySelector('#kai-k');
    kI.addEventListener('focus',()=>{if(kI.value.startsWith('••'))kI.value=''});
    o.addEventListener('click',e=>{if(e.target===o||e.target.closest('.x'))o.remove()});
    const rm=o.querySelector('#kai-rm');if(rm)rm.onclick=()=>{setCfg(null);st.innerHTML='Chave removida.';setTimeout(()=>location.reload(),600)};
    o.querySelector('#kai-save').onclick=async()=>{let k=kI.value.trim();const m=o.querySelector('#kai-m').value;
      if(k.startsWith('••')){if(c.key){setCfg({...c,model:m});st.innerHTML='<span class="ok">Modelo salvo.</span>';setTimeout(()=>location.reload(),500)}return}
      if(!/^sk-ant-/.test(k)){st.innerHTML='<span class="bad">Isso não parece uma chave da Anthropic (começa com sk-ant-).</span>';return}
      st.textContent='testando…';const old=cfg();setCfg({key:k,model:m});
      try{const r=await call('Responda apenas: ok',{modelTier:'fast',maxTokens:8});st.innerHTML='<span class="ok">Funcionou. Recarregando…</span>';setTimeout(()=>location.reload(),700)}
      catch(e){setCfg(old);st.innerHTML='<span class="bad">'+(e&&e.message||'falhou')+'</span>'}}}

  window.KosmosAI={getAI,getDB,ready,mode,openSetup,call,db,hasRuntime};
})();
