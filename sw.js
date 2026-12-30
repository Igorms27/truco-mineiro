/* Truco mineiro. © 2026 Igor (Igorms27). Todos os direitos reservados.
   Faz o jogo instalar como app. Com internet, busca sempre a versão que está no site;
   a cópia guardada só entra quando a rede falha ou demora. Por isso não tem número de
   versão pra trocar aqui: publicou no site, o app pega sozinho. */
const COPIA='truco-app',LETRAS='truco-letras',ESPERA=4000;
const ARQUIVOS=['./','manifest.webmanifest','peerjs.min.js','zap3d.js','favicon.png','favicon.svg','icone.png','icone-192.png'];

addEventListener('install',e=>e.waitUntil((async()=>{
  await (await caches.open(COPIA)).addAll(ARQUIVOS.map(a=>new Request(a,{cache:'reload'})));await skipWaiting()})()));
addEventListener('activate',e=>e.waitUntil(clients.claim()));

addEventListener('fetch',e=>{
  const r=e.request,u=new URL(r.url);if(r.method!=='GET')return;
  if(/^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname))return e.respondWith(letra(e));
  if(r.url.startsWith(registration.scope))e.respondWith(doSite(e,u));
});

/* arquivos do jogo: primeiro o site, depois a cópia */
async function doSite(e,u){
  u.hash=u.search='';if(u.pathname.endsWith('/index.html'))u.pathname=u.pathname.slice(0,-10);
  const c=await caches.open(COPIA),
    rede=fetch(u.href,{cache:'no-cache'}).then(async r=>{if(r.ok)await c.put(u.href,r.clone());return r}); // no-cache: pergunta pro site se mudou, sem os 10 minutos de cache do GitHub
  e.waitUntil(rede.catch(()=>{})); // demorou? continua baixando, pra próxima vez já estar novo
  const tem=await c.match(u.href);if(!tem)return rede;
  const r=await Promise.race([rede.catch(()=>null),new Promise(ok=>setTimeout(ok,ESPERA))]);
  return r&&r.status<500?r:tem;
}

/* letras do Google: quase nunca mudam, então a cópia vem primeiro */
async function letra(e){
  const c=await caches.open(LETRAS),tem=await c.match(e.request);
  const rede=()=>fetch(e.request).then(async r=>{if(r.ok)await c.put(e.request,r.clone());return r});
  if(!tem)return rede();
  if(e.request.url.includes('googleapis'))e.waitUntil(rede().catch(()=>{}));
  return tem;
}
