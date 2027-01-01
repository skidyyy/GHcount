const $=i=>document.getElementById(i);
let sb=null,noms={a:"Moi",b:"Mon coloc"},habs={},hist=[],items=[],total=null,tid=null;
const eur=c=>(c/100).toFixed(2).replace(".",",")+" €";
const cle=s=>String(s).toUpperCase().normalize("NFD").replace(/[^A-Z0-9]+/g,"-").replace(/^-|-$/g,"").slice(0,80)||"X";
const DICO=[[/JUS\b/,"Jus de fruits"],[/CRUESL/,"Cruesly"],[/PEPITO/,"Pépito"],[/E[VU]IAN/,"Eau Evian"],[/EDA[MN]/,"Edam"],[/PD[MN]/,"Pain de mie"],[/KNACKI/,"Knacki végétales"],[/MOUCHOIR/,"Mouchoirs"],[/LAIT/,"Lait"],[/OEUF/,"Œufs"],[/BEUR/,"Beurre"],[/YAO?U?R|YRT/,"Yaourts"],[/FROMAGE BL|FRO?M BLC/,"Fromage blanc"],[/EMMENT|EMMTL/,"Emmental"],[/MOZZA/,"Mozzarella"],[/CAMEMB/,"Camembert"],[/COMTE/,"Comté"],[/CHEVRE/,"Fromage de chèvre"],[/CREME FR|CR FRAI/,"Crème fraîche"],[/JAMB|JBON/,"Jambon"],[/POULET|PLT/,"Poulet"],[/STEAK|STK|HACHE/,"Steak haché"],[/SAUCIS/,"Saucisses"],[/LARDON/,"Lardons"],[/THON/,"Thon"],[/SAUMON|SAUM/,"Saumon"],[/PATE[S ]|SPAGH|PENNE|COQUIL|FUSIL/,"Pâtes"],[/\bRIZ\b/,"Riz"],[/FARINE/,"Farine"],[/SUCRE/,"Sucre"],[/HUILE/,"Huile"],[/CAFE/,"Café"],[/\bTHE\b/,"Thé"],[/CEREAL|MUESLI/,"Céréales"],[/CHOCO|CHOC\b/,"Chocolat"],[/BISC|BN\b/,"Biscuits"],[/CHIPS/,"Chips"],[/COMPOTE/,"Compote"],[/CONFIT/,"Confiture"],[/NUTELLA/,"Nutella"],[/BAGUET|BAGT/,"Baguette"],[/BRIOCHE|BRIOC/,"Brioche"],[/TORTIL|WRAP/,"Tortillas"],[/PIZZA|PIZ\b/,"Pizza"],[/SOUPE/,"Soupe"],[/TOMAT|TOM\b/,"Tomates"],[/POMME.? ?DE ?T|PDT/,"Pommes de terre"],[/POMME/,"Pommes"],[/BANANE|BANAN/,"Bananes"],[/CAROT/,"Carottes"],[/OIGNON/,"Oignons"],[/SALADE|SAL\b/,"Salade"],[/COURGET/,"Courgettes"],[/CONCOMB/,"Concombre"],[/AVOCAT/,"Avocats"],[/CHAMPIG/,"Champignons"],[/CITRON/,"Citrons"],[/CLEMENT/,"Clémentines"],[/ORANGE/,"Oranges"],[/COCA/,"Coca-Cola"],[/BIERE/,"Bière"],[/\bVIN\b/,"Vin"],[/CRISTAL|VOLVIC|CONTREX|EAU\b/,"Eau"],[/PQ\b|PAP.? ?TOIL|HYG/,"Papier toilette"],[/ESSUIE|SOPAL/,"Essuie-tout"],[/LESSIV/,"Lessive"],[/VAISSEL|LIQ.? ?V/,"Liquide vaisselle"],[/EPONGE/,"Éponges"],[/SAC.? ?POUB/,"Sacs poubelle"],[/SHAMP|SHP\b/,"Shampoing"],[/DOUCHE|GEL DCH/,"Gel douche"],[/DENTIF/,"Dentifrice"],[/DEO\b/,"Déodorant"],[/BAD PROTEC|PANSEM/,"Pansements"]];
function courant(b){const d=DICO.find(([r])=>r.test(b.toUpperCase()));if(d)return d[1];const t=b.replace(/\*/g,"").replace(/\b\d+([.,]\d+)?\s?(X\s?\d+|KG|G|CL|ML|L)\b|\b\d{3}6\b|\bX\d+\b/gi,"").trim().toLowerCase()||b;return t[0].toUpperCase()+t.slice(1)}
const el=(t,txt,c)=>{const e=document.createElement(t);if(txt!=null)e.textContent=txt;if(c)e.className=c;return e};
let mt;const msg=t=>{$("msg").textContent=t;clearTimeout(mt);if(!t.includes("…"))mt=setTimeout(()=>$("msg").textContent="",9000)};
function calc(){const p=$("payeur").value,o=p=="a"?"b":"a";let s=0,x=0,tot=0;
for(const i of items){tot+=i.c;if(i.q=="p")s+=i.c;else if(i.q==o)x+=i.c}
return{p,o,tot,du:x+Math.trunc(s/2)}}
function bilan(){const r=calc();let t=`${noms[r.o]} doit ${eur(r.du)} à ${noms[r.p]} (total ${eur(r.tot)}).`;
if(total!=null&&total!=r.tot)t+=` Attention : le ticket affiche ${eur(total)}, vérifie les lignes.`;
if(items.some(i=>!i.q))t="Choisis qui prend chaque article surligné.";
$("bilan").textContent=t}
function dessine(){$("items").replaceChildren(...items.map((it,n)=>{
const d=el("div",null,"art"+(it.sur?"":" doute")),h=el("div",null,"tete"),nom=el("input",null,"nom"),prix=el("input",null,"prix"),sup=el("button","✕");
nom.value=it.nom;nom.placeholder="Article";nom.setAttribute("aria-label","Article");nom.onchange=()=>it.nom=nom.value;
const f=()=>(it.c/100).toFixed(2).replace(".",",");prix.value=f();prix.type="text";prix.inputMode="decimal";prix.setAttribute("aria-label","Prix en euros");prix.onfocus=()=>prix.select();
prix.oninput=()=>{it.c=Math.round(parseFloat(prix.value.replace(",","."))*100)||0;bilan()};prix.onblur=()=>prix.value=f();
sup.setAttribute("aria-label","Supprimer");sup.onclick=()=>{items.splice(n,1);dessine()};h.append(nom,prix,el("span","€"),sup);
const g=el("div",null,"seg");for(const[q,l]of[["a",noms.a],["p","Partagé"],["b",noms.b]]){const b=el("button",l,q+(it.q==q?" on":""));b.onclick=()=>{it.q=q;it.sur=true;dessine()};g.append(b)}
d.append(h);if(it.brut){const s=el("small",it.brut+" · ","m"),a=el("a","Chercher sur Google");a.href="https://www.google.com/search?q="+encodeURIComponent(it.brut+" Carrefour");a.target="_blank";a.rel="noopener";s.append(a);d.append(s)}d.append(g);return d}));bilan()}
function voir(v){for(const k of["add","hist","set"])$("v-"+k).hidden=k!=v;for(const b of document.querySelectorAll("nav button"))b.className=b.dataset.v==v?"on":"";scrollTo(0,0)}
for(const b of document.querySelectorAll("nav button"))b.onclick=()=>voir(b.dataset.v);
let date=null;
function ouvre(){date=null;tid=Date.now().toString(36);$("ticket").hidden=false;dessine()}
function selects(){const v=$("payeur").value||"a";$("payeur").replaceChildren(...["a","b"].map(k=>{const o=el("option",noms[k]);o.value=k;return o}));$("payeur").value=v;for(const id of["qpayeur","qpour"]){const e=$(id),w=e.value,L=(id=="qpour"?[["p","nous deux"]]:[]).concat([["a",noms.a],["b",noms.b]]);e.replaceChildren(...L.map(([k,n])=>{const o=el("option",n);o.value=k;return o}));e.value=w||L[0][0]}$("na").value=noms.a;$("nb").value=noms.b}
function deux(b,f){let arm=false;b.onclick=()=>{if(arm)return f();arm=true;b.textContent="Confirmer ?"}}
async function charge(discret){const{data,error}=await sb.from("docs").select("path,data");if(error)return discret||msg(error.code=="PGRST205"||error.code=="42P01"?"La table n’existe pas : exécute base.sql dans Supabase.":"Impossible de charger les données.");
hist=[];habs={};for(const l of data){const[c,id]=l.path.split("/");if(c=="tickets")hist.push({...l.data,id});else if(c=="habitudes")habs[id]=l.data;else if(id=="noms")noms=l.data}
selects();rendu()}
async function ecris(path,data){if(!sb)return false;const{error}=await(data?sb.from("docs").upsert({path,data}):sb.from("docs").delete().eq("path",path));if(error){msg(error.code=="42501"?"Refusé par Supabase : exécute le nouveau base.sql avec vos deux e-mails exacts.":error.code=="PGRST205"||error.code=="42P01"?"La table n’existe pas : exécute base.sql dans Supabase.":`Erreur Supabase ${error.code||""} : ${error.message}`);return false}await charge();return true}
function rendu(){let s=0;for(const h of hist)s+=h.p=="a"?h.du:-h.du;
$("solde").textContent=s==0?"Vous êtes quittes":s>0?`${noms.b} doit ${eur(s)} à ${noms.a}`:`${noms.a} doit ${eur(-s)} à ${noms.b}`;
const r=$("remb");r.hidden=!s;r.textContent="Marquer comme remboursé";
deux(r,()=>ecris("tickets/r"+Date.now().toString(36),{titre:"Remboursement",p:s>0?"b":"a",du:Math.abs(s),t:Date.now()}));
$("histo").replaceChildren(...[...hist].sort((x,y)=>y.t-x.t).map(h=>{const d=el("details"),x=el("button","Supprimer"),r=el("div",null,"row");
d.append(el("summary",`${new Date(h.t).toLocaleDateString("fr-FR")}, ${h.titre} : ${eur(h.du)} pour ${noms[h.p]}`));
if(h.items){d.append(el("p",`Payé par ${noms[h.p]}`,"m"),...h.items.map(i=>el("div",`${i.nom||"Article"} : ${eur(i.c)} (${i.q=="p"?"partagé":noms[i.q]})`)));
const m=el("button","Modifier");m.onclick=()=>{items=h.items.map(i=>({...i}));total=null;$("payeur").value=h.p;$("titre").value=h.titre;ouvre();tid=h.id;date=h.t;voir("add")};r.append(m)}
r.append(x);d.append(r);deux(x,()=>ecris("tickets/"+h.id));return d}));
if(!hist.length)$("histo").textContent="Aucune liste enregistrée pour l’instant.";
const ouverts=[...$("habs").querySelectorAll("details[open]")].map(d=>d.dataset.q);
$("habs").replaceChildren(...[["p","Articles partagés"],["a",`Articles de ${noms.a}`],["b",`Articles de ${noms.b}`]].map(([q,titre])=>{const L=Object.entries(habs).filter(([,h])=>h.q==q),g=el("details");g.dataset.q=q;g.open=ouverts.includes(q);
g.append(el("summary",`${titre} (${L.length})`),...L.map(([k,h])=>{const d=el("div",null,"it row"),x=el("button","Oublier");d.append(el("span",h.brut&&h.brut!=h.nom?`${h.nom} (${h.brut})`:h.nom),x);x.onclick=()=>ecris("habitudes/"+k);return d}));return g}))}
async function reduit(f,seuil){const i=await createImageBitmap(f,{imageOrientation:"from-image"}),k=Math.min(2,1500/i.width,3600/i.height),c=el("canvas"),W=c.width=Math.round(i.width*k),H=c.height=Math.round(i.height*k),x=c.getContext("2d");
x.drawImage(i,0,0,W,H);if(!seuil)return c;const im=x.getImageData(0,0,W,H),d=im.data,g=new Uint8Array(W*H),S=new Float64Array((W+1)*(H+1));
for(let y=0;y<H;y++){let l=0;for(let u=0;u<W;u++){const p=y*W+u;g[p]=.3*d[4*p]+.59*d[4*p+1]+.11*d[4*p+2];l+=g[p];S[(y+1)*(W+1)+u+1]=S[y*(W+1)+u+1]+l}}
for(let y=0;y<H;y++)for(let u=0;u<W;u++){const a=Math.max(0,u-20),b=Math.min(W,u+21),h=Math.max(0,y-20),e=Math.min(H,y+21),m=(S[e*(W+1)+b]-S[h*(W+1)+b]-S[e*(W+1)+a]+S[h*(W+1)+a])/((b-a)*(e-h)),p=4*(y*W+u);d[p]=d[p+1]=d[p+2]=g[y*W+u]<m*.85?0:255}
x.putImageData(im,0,0);return c}
function ecart(a,b){let r=[...Array(b.length+1).keys()];for(let i=1;i<=a.length;i++){let d=r[0];r[0]=i;for(let j=1;j<=b.length;j++){const t=r[j];r[j]=Math.min(r[j]+1,r[j-1]+1,d+(a[i-1]!=b[j-1]));d=t}}return r[b.length]}
function connu(b){const k=cle(b);return habs[k]||Object.entries(habs).find(([x])=>k.length>6&&ecart(k,x)<=2)?.[1]}
function analyse(txt){let L=[],tot=null;for(const l of txt.split("\n")){
if(/DESCRIPTION|MONTANT|QTE ?[xX]/i.test(l)){L=[];continue}
const m=l.match(/^(.*?)\s*(-?\d{1,3})\s?[.,]\s?(\d{2})(?!\d)[^\d]{0,5}$/),c=m?Math.round(parseFloat(m[2]+"."+m[3])*100):0;
if(/T[O0]TA|PAYER|ARTICLE|SANS CONTACT|\bCB\b|TAUX|HORS TAXE|===/i.test(l)){if(m&&tot==null)tot=c;if(L.length)break;continue}
const tva=/^\W*[5-8]\s+.*[A-Z]{3}/.test(l);if(!m&&!tva)continue;
const brut=(m?m[1]:l.replace(/\s+\S*,?\s?\d{2}\s?€.*$/,"")).replace(/^\W*\d\s+/,"").replace(/^[^A-Z0-9]+|\s+\S?$/gi,"").trim();
if((brut.match(/[A-Z]/gi)||[]).length>2&&!/TVA|CARTE|TEL ?:|OUVERT|BIENVENUE/i.test(brut))L.push({brut,c})}
const n=L.length;if(n>1&&L[n-1].c==L.slice(0,-1).reduce((a,x)=>a+x.c,0))tot=L.pop().c;const z=L.filter(x=>!x.c);if(tot&&z.length==1){z[0].c=Math.max(0,tot-L.reduce((a,x)=>a+x.c,0));z[0].deduit=1};return{L,tot}}
$("photo").onchange=$("import").onchange=async e=>{const f=e.target.files[0];if(!f)return;msg("Lecture du ticket… (jusqu’à une minute la première fois)");
try{const w=await Tesseract.createWorker("fra");await w.setParameters({tessedit_pageseg_mode:"6"});const note=r=>r.L.filter(x=>x.c&&!x.deduit).length+(r.tot&&r.L.reduce((a,x)=>a+x.c,0)==r.tot?100:0);
const lire=async v=>{const{data}=await w.recognize(await reduit(f,v));return{...analyse(data.text),text:data.text}};
let r=await lire(true);if(note(r)<100){const r2=await lire(false);if(note(r2)>note(r))r=r2}await w.terminate();
const{L,tot}=r,data=r;if(!L.length)throw 0;
items=L.map(({brut,c,deduit})=>{const h=connu(brut);return{brut,c,nom:h&&h.nom!=brut?h.nom:courant(brut),q:h?h.q:"p",sur:!!h&&c!=0&&!deduit}});
total=tot;const d=data.text.match(/\d\d\/\d\d\/\d{4}/);$("titre").value="Courses"+(d?" du "+d[0]:"");ouvre();msg("Vérifie les noms, les prix et les lignes surlignées.")}
catch(e){msg("Lecture impossible. Reprends une photo à plat et bien éclairée, ou saisis à la main.")}
e.target.value=""};
const ligne=()=>({nom:"",c:0,q:"p",sur:true});
$("plus").onclick=()=>{items.push(ligne());dessine()};
$("payeur").onchange=()=>{if(!$("ticket").hidden)bilan()};
$("save").onclick=async()=>{if(!items.length||items.some(i=>!i.q))return msg("Il reste des articles à attribuer.");
if(!sb)return msg("La sauvegarde n’est pas disponible ici.");
const r=calc();$("save").disabled=true;
if(await ecris("tickets/"+tid,{titre:$("titre").value,p:r.p,du:r.du,t:date||Date.now(),items})){
for(const i of items)if(i.nom)await ecris("habitudes/"+cle(i.brut||i.nom),{nom:i.nom,brut:i.brut||"",q:i.q});
$("ticket").hidden=true;msg("Ticket enregistré.")}$("save").disabled=false};
for(const i of["na","nb"])$(i).onchange=()=>{noms={a:$("na").value||"Moi",b:$("nb").value||"Mon coloc"};selects();rendu();dessine();ecris("config/noms",noms)};
selects();rendu();
$("qok").onclick=async()=>{const c=Math.round($("qprix").value*100),p=$("qpayeur").value,q=$("qpour").value,nom=$("qnom").value.trim()||"Dépense";
if(!(c>0))return msg("Indique un montant.");if(!sb)return msg("La sauvegarde n’est pas disponible ici.");
const du=q=="p"?Math.trunc(c/2):q==p?0:c;$("qok").disabled=true;
if(await ecris("tickets/"+Date.now().toString(36),{titre:nom,p,du,t:Date.now(),items:[{nom,c,q,sur:true}]})){$("qnom").value=$("qprix").value="";msg("Dépense ajoutée.")}$("qok").disabled=false};
async function demarre(){const{data}=await sb.auth.getSession(),ok=!!data.session;$("login").hidden=ok;$("v-add").hidden=!ok;document.querySelector("nav").hidden=!ok;if(ok)charge()}
if(window.supabase&&window.CONFIG){sb=supabase.createClient(CONFIG.url,CONFIG.cle);demarre();
$("entrer").onclick=async()=>{const{error}=await sb.auth.signInWithPassword({email:$("mail").value,password:$("mdp").value});if(error)return msg("Connexion refusée. Vérifie l’e-mail et le mot de passe.");msg("");demarre()};
document.addEventListener("visibilitychange",()=>{if(!document.hidden&&$("login").hidden)charge(true)})}
else msg("Configuration manquante : remplis config.js.");
