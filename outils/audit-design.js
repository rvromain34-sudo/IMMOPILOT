// Usage : node outils/audit-design.js jeu1.json [jeu2.json…] (jeux de données de test, jamais de vraies données).
// À lancer après chaque modification de design. Attendu : TOTAL 0.
// Audit de design : 1) texte coloré (or, ko, ok, bl ou style color) collé après du texte gris sur la même ligne ; 2) bouton principal seul, pas en pleine largeur.
const {chromium}=require('playwright');const http=require('http');const fs=require('fs');const path=require('path');
const srv=http.createServer((q,r)=>{let p=decodeURIComponent(q.url.split('?')[0]);if(p.endsWith('/'))p+='index.html';fs.readFile(path.join(__dirname,'..',p),(e,d)=>{if(e){r.writeHead(404);r.end();return}r.writeHead(200,{'content-type':p.endsWith('.html')?'text/html':'text/javascript'});r.end(d)})}).listen(8798);
const seeds=process.argv.slice(2);if(!seeds.length){console.log('Donnez au moins un jeu de données de test.');process.exit(1)}
(async()=>{const b=await chromium.launch();const found=new Map();
for(const sd of seeds){const ctx=await b.newContext({viewport:{width:390,height:844},serviceWorkers:'block'});await ctx.addInitScript(s=>{if(!sessionStorage.s){localStorage.setItem('immopilot:v1',s);sessionStorage.s=1}},fs.readFileSync(sd,'utf8'));
const pg=await ctx.newPage();pg.on('dialog',d=>d.dismiss());await pg.goto('http://localhost:8798/');await pg.waitForTimeout(1200);
const tabs=await pg.evaluate(()=>Object.keys(TABS).filter(t=>t!=='Ajouter'));
const extra=[['Fiche bien',"tab='Biens';sel=db.biens[0].id;render()"],['Papiers',"db.baux[0]&&ecranPapiers(db.baux[0].id)"],['EDL',"db.baux[0]&&ecranEDL(db.baux[0].id)"],['MEL',"db.baux[0]&&ecranMEL(db.baux[0].id)"],['Annonce',"ecranAnnonce(db.biens[0].id)"],['Autres',"ecranAutres()"],['Form bail',"db.baux[0]&&form('baux',db.baux[0].id)"],['Form bien',"form('biens',db.biens[0].id)"]];
for(const [n,js] of [...tabs.map(t=>[t,`tab=${JSON.stringify(t)};sel=null;render()`]),...extra]){try{await pg.evaluate(js)}catch(e){continue}await pg.waitForTimeout(250);
 await pg.evaluate(()=>document.querySelectorAll('#app details').forEach(d=>d.open=true));
 const r=await pg.evaluate(()=>{const out=[],gris=getComputedStyle(document.querySelector('.m')||document.body).color;
  const blocs=new Set();document.querySelectorAll('#app span,#app b,#app small,#app div.or,#app div.ko').forEach(e=>{const cs=getComputedStyle(e);if(cs.display!=='inline'||e.closest('button,.bdg,select,label.sw>input'))return;
   const col=cs.color,par=e.parentElement,pc=getComputedStyle(par).color;if(col===pc)return;const c=col.match(/\d+/g).map(Number);const sat=Math.max(...c.slice(0,3))-Math.min(...c.slice(0,3));if(sat<60)return;
   // texte avant, dans le même parent
   let avant='';for(let n=e.previousSibling;n;n=n.previousSibling)avant=(n.textContent||'')+avant;if(avant.replace(/[\s·:,]/g,'').length<3)return;if(e.innerText.trim().length<=25)return;const rr=e.getClientRects()[0],pr=par.getBoundingClientRect(),pad=parseFloat(getComputedStyle(par).paddingLeft)||0;if(rr&&rr.left-(pr.left+pad)<3)return;
   const r1=e.getBoundingClientRect();out.push({ctx:par.innerText.replace(/\s+/g,' ').slice(0,110),col:e.innerText.replace(/\s+/g,' ').slice(0,60),cl:e.className||e.tagName})});
  // bouton principal seul
  document.querySelectorAll('#app p>button:only-child:not(.s):not(.big), #app p>button:not(.s):not(.big)').forEach(bt=>{const p=bt.parentElement;if(p.innerText.trim()!==bt.innerText.trim())return;const w=bt.getBoundingClientRect().width,pw=p.getBoundingClientRect().width;if(w<pw*0.9)out.push({btn:bt.innerText.trim().slice(0,60),w:Math.round(w),pw:Math.round(pw)})});
  document.querySelectorAll('#app .grh>span').forEach(e=>{if(e.scrollWidth>e.clientWidth+1||e.scrollHeight>e.clientHeight+2)out.push({btn:'COUPÉ '+e.textContent.trim().slice(0,70),w:0,pw:0})});
  return out});
 for(const x of r){const k=n+' | '+(x.btn?'BOUTON '+x.btn:x.col+' ⟵ '+x.ctx);if(!found.has(k))found.set(k,x)}}
await ctx.close()}
for(const k of found.keys())console.log(k);console.log('TOTAL',found.size);await b.close();srv.close()})();
