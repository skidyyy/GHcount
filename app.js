const $=i=>document.getElementById(i);
let sb=null,noms={a:"Moi",b:"Mon coloc"},habs={},hist=[],items=[],total=null,tid=null;
const eur=c=>(c/100).toFixed(2).replace(".",",")+" €";
const cle=s=>String(s).toUpperCase().normalize("NFD").replace(/[^A-Z0-9]+/g,"-").replace(/^-|-$/g,"").slice(0,80)||"X";
const DICO=[[/CREM.{0,2}SEM/,"Crème semi-épaisse"],[/POIREAU/,"Poireaux"],[/BUTTERNUT/,"Butternut"],[/CORIAN|CORTAN/,"Coriandre"],[/LENTIL/,"Lentilles corail"],[/P[DO]T ROUGE/,"Pommes de terre rouges"],[/O[EG]UF/,"Œufs"],[/JUS\b/,"Jus de fruits"],[/CRUESL/,"Cruesly"],[/PEPITO/,"Pépito"],[/E[VU]IAN/,"Eau Evian"],[/EDA[MN]/,"Edam"],[/PD[MN]/,"Pain de mie"],[/KNACKI/,"Knacki végétales"],[/MOUCHOIR/,"Mouchoirs"],[/LAIT/,"Lait"],[/OEUF/,"Œufs"],[/BEUR/,"Beurre"],[/YAO?U?R|YRT/,"Yaourts"],[/FROMAGE BL|FRO?M BLC/,"Fromage blanc"],[/EMMENT|EMMTL/,"Emmental"],[/MOZZA/,"Mozzarella"],[/CAMEMB/,"Camembert"],[/COMTE/,"Comté"],[/CHEVRE/,"Fromage de chèvre"],[/CREME FR|CR FRAI/,"Crème fraîche"],[/JAMB|JBON/,"Jambon"],[/POULET|PLT/,"Poulet"],[/STEAK|STK|HACHE/,"Steak haché"],[/SAUCIS/,"Saucisses"],[/LARDON/,"Lardons"],[/THON/,"Thon"],[/SAUMON|SAUM/,"Saumon"],[/PATE[S ]|SPAGH|PENNE|COQUIL|FUSIL/,"Pâtes"],[/\bRIZ\b/,"Riz"],[/FARINE/,"Farine"],[/SUCRE/,"Sucre"],[/HUILE/,"Huile"],[/CAFE/,"Café"],[/\bTHE\b/,"Thé"],[/CEREAL|MUESLI/,"Céréales"],[/CHOCO|CHOC\b/,"Chocolat"],[/BISC|BN\b/,"Biscuits"],[/CHIPS/,"Chips"],[/COMPOTE/,"Compote"],[/CONFIT/,"Confiture"],[/NUTELLA/,"Nutella"],[/BAGUET|BAGT/,"Baguette"],[/BRIOCHE|BRIOC/,"Brioche"],[/TORTIL|WRAP/,"Tortillas"],[/PIZZA|PIZ\b/,"Pizza"],[/SOUPE/,"Soupe"],[/TOMAT|TOM\b/,"Tomates"],[/POMME.? ?DE ?T|PDT/,"Pommes de terre"],[/POMME/,"Pommes"],[/BANANE|BANAN/,"Bananes"],[/CAROT/,"Carottes"],[/OIGNON/,"Oignons"],[/SALADE|SAL\b/,"Salade"],[/COURGET/,"Courgettes"],[/CONCOMB/,"Concombre"],[/AVOCAT/,"Avocats"],[/CHAMPIG/,"Champignons"],[/CITRON/,"Citrons"],[/CLEMENT/,"Clémentines"],[/ORANGE/,"Oranges"],[/COCA/,"Coca-Cola"],[/BIERE/,"Bière"],[/\bVIN\b/,"Vin"],[/CRISTAL|VOLVIC|CONTREX|\bEAU\b/,"Eau"],[/PQ\b|PAP.? ?TOIL|HYG/,"Papier toilette"],[/ESSUIE|SOPAL/,"Essuie-tout"],[/LESSIV/,"Lessive"],[/VAISSEL|LIQ.? ?V/,"Liquide vaisselle"],[/EPONGE/,"Éponges"],[/SAC.? ?POUB/,"Sacs poubelle"],[/SHAMP|SHP\b/,"Shampoing"],[/DOUCHE|GEL DCH/,"Gel douche"],[/DENTIF/,"Dentifrice"],[/DEO\b/,"Déodorant"],[/BAD PROTEC|PANSEM/,"Pansements"]];
function courant(b){if(/[a-zà-ÿ]{3}.*\s.*[a-zà-ÿ]{3}/.test(b))return b.replace(/\b\d+([.,]\d+)?\s?(kg|g|cl|ml|l)\b/gi,"").trim();const d=DICO.find(([r])=>r.test(b.toUpperCase()));if(d)return d[1];const t=b.replace(/\*/g,"").replace(/\b\d+([.,]\d+)?\s?(X\s?\d+|KG|G|CL|ML|L)\b|\b\d{3}6\b|\bX\d+\b/gi,"").trim().toLowerCase()||b;return t[0].toUpperCase()+t.slice(1)}
const el=(t,txt,c)=>{const e=document.createElement(t);if(txt!=null)e.textContent=txt;if(c)e.className=c;return e};
let mt;const msg=t=>{$("msg").textContent=t;clearTimeout(mt);if(!t.includes("…"))mt=setTimeout(()=>$("msg").textContent="",9000)};
const moi=()=>{try{return localStorage.getItem("moi")||"a"}catch(e){return"a"}};
function calc(){const p=$("payeur").value,o=p=="a"?"b":"a";let s=0,x=0,tot=0;
for(const i of items){tot+=i.c;if(i.q=="p")s+=i.c;else if(i.q==o)x+=i.c}
return{p,o,tot,du:x+Math.trunc(s/2)}}
const ligne_nb=n=>{const d=el("div",null,"lig");d.append(el("span","Articles détectés"),el("b",nbTicket==null?String(n):`${n} sur ${nbTicket}`));if(n!=items.length)d.firstChild.textContent+=` (${items.length} lignes)`;return d};
function bilan(){const r=calc(),B=$("bilan");
const ligne=(l,v,c)=>{const d=el("div",null,c||"lig");d.append(el("span",l),el("b",eur(v)));return d};
const L=[ligne("Total",r.tot,"lig tot"),ligne(`${noms[r.p]} paye sa part`,r.tot-r.du),ligne(`${noms[r.o]} paye sa part`,r.du)];
if(total!=null&&total!=r.tot)L.unshift(el("p",`⚠️ Problème de scan : le ticket indique ${eur(total)}, mais la somme des articles fait ${eur(r.tot)}. Vérifie les prix et les articles manquants.`,"err"));
else if(total==null&&scan)L.unshift(el("p","⚠️ Problème de scan : le total du ticket n’a pas été lu. Vérifie les articles.","err"));
if(items.some(i=>!i.c))L.unshift(el("p","⚠️ Un article a un prix à 0 € : complète-le.","err"));
const n=items.reduce((a,i)=>a+(i.qte||1),0);
L.unshift(ligne_nb(n));if(nbTicket!=null&&nbTicket!=n)L.unshift(el("p",`⚠️ Problème de scan : le ticket annonce ${nbTicket} article(s), ${n} détecté(s).`,"err"));
else if(nbTicket==null&&scan)L.unshift(el("p","⚠️ Le nombre d’articles n’a pas été lu sur le ticket.","err"));
if(items.some(i=>!i.q))L.push(el("p","Choisis qui prend chaque article surligné.","err"));
B.replaceChildren(...L)}
function dessine(){$("items").replaceChildren(...items.map((it,n)=>{
const d=el("div",null,"art"+(it.sur?"":" doute")),h=el("div",null,"tete"),nom=el("input",null,"nom"),prix=el("input",null,"prix"),sup=el("button","✕");
nom.value=it.nom;nom.placeholder="Article";nom.setAttribute("aria-label","Article");nom.onchange=()=>it.nom=nom.value;
const f=()=>(it.c/100).toFixed(2).replace(".",",");prix.value=f();prix.type="text";prix.inputMode="decimal";prix.setAttribute("aria-label","Prix en euros");prix.onfocus=()=>prix.select();
prix.oninput=()=>{it.c=Math.round(parseFloat(prix.value.replace(",","."))*100)||0;bilan()};prix.onblur=()=>prix.value=f();
sup.setAttribute("aria-label","Supprimer");sup.onclick=()=>{items.splice(n,1);dessine()};h.append(nom,prix,el("span","€"),sup);
const g=el("div",null,"seg");for(const[q,l]of[["a",noms.a],["p","Partagé"],["b",noms.b]]){const b=el("button",l,q+(it.q==q?" on":""));b.onclick=()=>{it.q=q;it.sur=true;dessine()};g.append(b)}
d.append(h);if(it.remise)d.append(el("small",`Remise de ${eur(it.remise)} déduite`,"m"));if(it.qte>1)d.append(el("small",`En ${it.qte} exemplaires`,"m"));if(it.brut){const s=el("small",it.brut+" · ","m"),a=el("a","Chercher sur Google");a.href="https://www.google.com/search?q="+encodeURIComponent(it.brut+" Carrefour");a.target="_blank";a.rel="noopener";s.append(a);d.append(s)}d.append(g);return d}));bilan()}
function voir(v){for(const k of["add","hist","set"])$("v-"+k).hidden=k!=v;for(const b of document.querySelectorAll("nav button"))b.className=b.dataset.v==v?"on":"";scrollTo(0,0)}
for(const b of document.querySelectorAll("nav button"))b.onclick=()=>voir(b.dataset.v);
let date=null,scan=false,anciens=[],nbTicket=null;
function ouvre(){nbTicket=null;$("jour").value="";anciens=[];date=null;scan=false;$("payeur").value=moi();tid=Date.now().toString(36);$("ticket").hidden=false;dessine()}
function selects(){const v=$("payeur").value||"a";$("payeur").replaceChildren(...["a","b"].map(k=>{const o=el("option",noms[k]);o.value=k;return o}));$("payeur").value=v;for(const id of["qpayeur","qpour"]){const e=$(id),w=e.value,L=(id=="qpour"?[["p","nous deux"]]:[]).concat([["a",noms.a],["b",noms.b]]);e.replaceChildren(...L.map(([k,n])=>{const o=el("option",n);o.value=k;return o}));e.value=w||L[0][0]}$("na").value=noms.a;const ms=$("moiSel");ms.replaceChildren(...["a","b"].map(k=>{const o=el("option",noms[k]);o.value=k;return o}));ms.value=moi();$("nb").value=noms.b}
function deux(b,f){let arm=false;b.onclick=()=>{if(arm)return f();arm=true;b.textContent="Confirmer ?"}}
async function charge(discret){const{data,error}=await sb.from("docs").select("path,data");if(error)return discret||msg(error.code=="PGRST205"||error.code=="42P01"?"La table n’existe pas : exécute base.sql dans Supabase.":"Impossible de charger les données.");
hist=[];habs={};for(const l of data){const[c,id]=l.path.split("/");if(c=="tickets")hist.push({...l.data,id});else if(c=="habitudes")habs[id]=l.data;else if(id=="noms")noms=l.data}
selects();rendu()}
async function ecris(path,data){if(!sb)return false;const{error}=await(data?sb.from("docs").upsert({path,data}):sb.from("docs").delete().eq("path",path));if(error){msg(error.code=="42501"?"Refusé par Supabase : exécute le nouveau base.sql avec vos deux e-mails exacts.":error.code=="PGRST205"||error.code=="42P01"?"La table n’existe pas : exécute base.sql dans Supabase.":`Erreur Supabase ${error.code||""} : ${error.message}`);return false}await charge();return true}
const quand=h=>{const m=String(h.titre).match(/(\d\d)\/(\d\d)\/(\d{4})/);return m?new Date(+m[3],m[2]-1,+m[1]).getTime():new Date(h.t).setHours(0,0,0,0)};
function rendu(){let s=0;for(const h of hist)s+=h.p=="a"?h.du:-h.du;
$("solde").textContent=s==0?"Vous êtes quittes":s>0?`${noms.b} doit ${eur(s)} à ${noms.a}`:`${noms.a} doit ${eur(-s)} à ${noms.b}`;
const r=$("remb");r.hidden=!s;r.textContent="Marquer comme remboursé";
deux(r,()=>ecris("tickets/r"+Date.now().toString(36),{titre:"Remboursement",p:s>0?"b":"a",du:Math.abs(s),t:Date.now()}));
$("histo").replaceChildren(...[...hist].sort((x,y)=>quand(y)-quand(x)||y.t-x.t).map(h=>{const d=el("details"),x=el("button","Supprimer"),r=el("div",null,"row");
const tot=h.items?somme(h.items):h.du,jour=/\d\d\/\d\d\/\d{4}/.test(h.titre)?"":` du ${new Date(h.t).toLocaleDateString("fr-FR")}`,su=el("summary",h.titre+jour);su.append(el("b",eur(tot),"droite"));d.append(su);
if(h.items){d.append(el("p",`Payé par ${noms[h.p]} · ${noms[h.p]} : ${eur(tot-h.du)} · ${noms[h.p=="a"?"b":"a"]} : ${eur(h.du)}`,"m"),...h.items.map(i=>el("div",`${i.nom||"Article"} : ${eur(i.c)} (${i.q=="p"?"partagé":noms[i.q]})`)));
const m=el("button","Modifier");m.onclick=()=>{items=h.items.map(i=>({...i}));total=h.ticket??null;const D=h.titre.match(/ du (\d\d)\/(\d\d)\/(\d{4})$/);$("titre").value=h.titre.replace(/ du [\d\/]+$/,"");ouvre();if(D)$("jour").value=`${D[3]}-${D[2]}-${D[1]}`;$("payeur").value=h.p;bilan();tid=h.id;date=h.t;anciens=h.items.map(i=>({...i}));voir("add")};r.append(m)}
r.append(x);d.append(r);deux(x,()=>ecris("tickets/"+h.id));return d}));
if(!hist.length)$("histo").textContent="Aucune liste enregistrée pour l’instant.";
const ouverts=[...$("habs").querySelectorAll("details[open]")].map(d=>d.dataset.q);
$("habs").replaceChildren(...[["p","Articles partagés"],["a",`Articles de ${noms.a}`],["b",`Articles de ${noms.b}`]].map(([q,titre])=>{const L=Object.entries(habs).filter(([,h])=>h.q==q),g=el("details");g.dataset.q=q;g.open=ouverts.includes(q);
g.append(el("summary",`${titre} (${L.length})`),...L.map(([k,h])=>{const d=el("div",null,"it row"),x=el("button","Oublier");const n=el("input");n.value=h.nom;n.setAttribute("aria-label","Nom de l’article");n.onchange=async()=>{const v=n.value.trim();if(!v){n.value=h.nom;return}if(await ecris("habitudes/"+k,{...h,nom:v}))msg("Nom modifié.")};
d.append(n,x);if(h.brut)d.append(el("small",h.brut,"m"));x.onclick=()=>ecris("habitudes/"+k);return d}));return g}))}
async function reduit(f,large,T,div){const i=await createImageBitmap(f,{imageOrientation:"from-image"}),k=Math.min(2.5,large/i.width,4600/i.height),c=el("canvas"),W=c.width=Math.round(i.width*k),H=c.height=Math.round(i.height*k),x=c.getContext("2d");
x.drawImage(i,0,0,W,H);const R=Math.round(W/div);const im=x.getImageData(0,0,W,H),d=im.data,g=new Uint8Array(W*H),S=new Float64Array((W+1)*(H+1));
for(let y=0;y<H;y++){let l=0;for(let u=0;u<W;u++){const p=y*W+u;g[p]=.3*d[4*p]+.59*d[4*p+1]+.11*d[4*p+2];l+=g[p];S[(y+1)*(W+1)+u+1]=S[y*(W+1)+u+1]+l}}
for(let y=0;y<H;y++)for(let u=0;u<W;u++){const a=Math.max(0,u-R),b=Math.min(W,u+R+1),h=Math.max(0,y-R),e=Math.min(H,y+R+1),m=(S[e*(W+1)+b]-S[h*(W+1)+b]-S[e*(W+1)+a]+S[h*(W+1)+a])/((b-a)*(e-h)),p=4*(y*W+u);d[p]=d[p+1]=d[p+2]=g[y*W+u]<m*T?0:255}
x.putImageData(im,0,0);return c}
function ecart(a,b){let r=[...Array(b.length+1).keys()];for(let i=1;i<=a.length;i++){let d=r[0];r[0]=i;for(let j=1;j<=b.length;j++){const t=r[j];r[j]=Math.min(r[j]+1,r[j-1]+1,d+(a[i-1]!=b[j-1]));d=t}}return r[b.length]}
const lettres=b=>cle(String(b).replace(/\d+([.,]\d+)?\s?(KG|G|CL|ML|L)\b/gi,"")).replace(/[^A-Z]/g,"");
function connu(b){const k=cle(b),n=lettres(b);return habs[k]||(n.length>5&&Object.values(habs).find(h=>h.brut&&lettres(h.brut)==n))||Object.entries(habs).find(([x])=>k.length>6&&ecart(k,x)<=2)?.[1]}
const somme=L=>L.reduce((a,x)=>a+x.c,0);
const juste=r=>r.tot!=null&&r.L.every(x=>x.c)&&somme(r.L)==r.tot;
const vote=v=>v.sort((a,b)=>v.filter(x=>x==b).length-v.filter(x=>x==a).length)[0];
function fusion(P){const best=[...P].sort((a,b)=>b.L.length-a.L.length||b.L.filter(x=>x.c).length-a.L.filter(x=>x.c).length)[0],tot=vote(P.flatMap(r=>r.tots))??null;
const nu=b=>cle(b).replace(/[^A-Z]/g,"");
const L=best.L.map(x=>{const v=P.map(r=>r.L.find(y=>ecart(nu(x.brut),nu(y.brut))<=nu(x.brut).length*.35)).filter(Boolean);
return{remise:vote(v.map(y=>y.remise).filter(Boolean))||0,qte:vote(v.map(y=>y.qte).filter(Boolean))||1,brut:(vote(v.map(y=>y.brut))||x.brut).replace(/^(?:\S{1,3}\s+)?[*x«+#£&]\s?(?=[A-Z0-9])/,"").replace(/(\s+[a-z.]{1,3})+$/,""),c:vote(v.map(y=>y.c).filter(c=>c))||0}});
return{L,tot,nb:vote(P.map(r=>r.nb).filter(x=>x))??null}}
function cleHab(i){const k=cle(i.brut||i.nom);if(habs[k])return k;const p=Object.entries(habs).find(([x,h])=>(k.length>6&&ecart(k,x)<=2)||cle(h.nom)==cle(i.nom));return p?p[0]:k}
async function apprend(list,avant){const maj={};const lis=i=>{const k=cleHab(i),h=maj[k]||habs[k];return[k,h,{...(h?h.n||{[h.q]:1}:{})}]};
for(const i of avant){const[k,h,n]=lis(i);if(h&&n[i.q]){n[i.q]--;maj[k]={...h,n}}}
for(const i of list){if(!i.nom)continue;const[k,h,n]=lis(i);n[i.q]=(n[i.q]||0)+1;const max=Math.max(...Object.values(n)),q=n[i.q]==max?i.q:Object.keys(n).find(x=>n[x]==max);maj[k]={nom:i.nom,brut:i.brut||h?.brut||"",q,n}}
for(const[k,v]of Object.entries(maj)){habs[k]=v;await ecris("habitudes/"+k,v)}}
function analyse(txt){let L=[],tot=null,tots=[],nb=null;for(const l of txt.split(/\r?\n/)){const k=l.match(/(\d{1,3})\s*ART[I1l]CLE/i);if(k)nb=+k[1];
if(/DESCRIPTION|MONTANT|QTE ?[xX]/i.test(l)){L=[];continue}
if(/T[O0]TA[L1I]\s+(N[O0]N\s+)?AL[I1l]/i.test(l))continue;
if(/AVANT\s+REM|T[O0]TAL\s+(DES\s+)?(REM|AVANT)|IMMEDIATE/i.test(l))continue;
if(!tots.length&&(/\d\d\/\d\d\/\d{4}.{0,4}\d\d:\d\d/.test(l)||/^\W*EUR\W*$/.test(l))){L=[];continue}
if(/^\W*\d{1,4}\s*(bis\s+)?(all[ée]es?|rue|avenue|av\.|boulevard|bd|place|chemin|route|impasse|cours)(\s|$)|\b\d{5}\s+[A-Z]{3}|www\./i.test(l))continue;
const q=l.match(/(?:^|\s)(\d{1,2})\s?[xX×]\s?(\d+)\s?[.,]\s?(\d\d)(?!\d)/);
if(q&&!/[A-Z]{3}/i.test(l)){const x=L[L.length-1];if(x){x.qte=+q[1];if(!x.c)x.c=q[1]*(100*q[2]+ +q[3])}continue}
const m=l.match(/^(.*?)\s*(-?\d{1,3})\s?[.,]\s?(\d{2})[68]?(?!\d)\D{0,10}\d?\D{0,6}$/),c=m?Math.round(parseFloat(m[2]+"."+m[3])*100):0;
if(/T[O0]TA|PAYER|ARTICLE|SANS CONTACT|\bCB\b|TAUX|HORS TAXE|===/i.test(l)){if(m){tots.push(c);if(tot==null)tot=c}continue}
if(tots.length)continue;
if(m&&(c<0||/^\W*(REMISE|REDUCTION)/i.test(l))){const x=L[L.length-1];if(x){x.c-=Math.abs(c);x.remise=(x.remise||0)+Math.abs(c)}continue}
const tva=/^\W*[5-8]\s+.*[A-Z]{3}/.test(l);if(!m&&!tva)continue;
const brut=(m?m[1]:l.replace(/\s+\S*,?\s?\d{2}\s?€.*$/,"")).replace(/^\W*\d\s+/,"").replace(/^[^A-Z0-9]+|\s+\S?$/gi,"").trim();
const net=brut.replace(/^[#\s]*\d{3,13}\s+/,"");if((net.match(/[A-Z]/gi)||[]).length>2&&!/TVA|CARTE|TEL ?:|OUVERT|BIENVENUE/i.test(brut))L.push({brut:net,c})}
const n=L.length;if(n>1&&L[n-1].c==L.slice(0,-1).reduce((a,x)=>a+x.c,0))tot=L.pop().c;return{L,tot,tots,nb}}
const cleOcr=()=>{try{return localStorage.getItem("ocr")||""}catch(e){return""}};
async function enLigne(f){const i=await createImageBitmap(f,{imageOrientation:"from-image"});let w=Math.min(1800,i.width),q=.9,b;
do{const c=el("canvas");c.width=w;c.height=Math.round(i.height*w/i.width);c.getContext("2d").drawImage(i,0,0,c.width,c.height);b=await new Promise(r=>c.toBlob(r,"image/jpeg",q));w=Math.round(w*.9);q=Math.max(.6,q-.05)}while(b.size>1000000);
const d=new FormData();d.append("file",b,"ticket.jpg");for(const[k,v]of Object.entries({language:"fre",OCREngine:"2",isTable:"true",scale:"true",detectOrientation:"true"}))d.append(k,v);
const rep=await fetch("https://api.ocr.space/parse/image",{method:"POST",headers:{apikey:cleOcr()},body:d,signal:AbortSignal.timeout(60000)}),j=await rep.json();
const t=j.ParsedResults?.[0]?.ParsedText;if(!t)throw new Error("OCR.space");return t}
$("cleOcr").value=cleOcr();$("cleOcr").onchange=()=>{try{localStorage.setItem("ocr",$("cleOcr").value.trim())}catch(e){}msg("Clé enregistrée sur ce téléphone.")};
const lu=k=>{try{return localStorage.getItem(k)||""}catch(e){return""}};
function lignes(mots){const med=v=>v.sort((a,b)=>a-b)[v.length>>1]||0,P=mots.map(w=>w.boundingPoly.vertices.map(p=>({x:p.x||0,y:p.y||0})));
const t=med(P.map(v=>Math.atan2(v[1].y-v[0].y,v[1].x-v[0].x))),C=Math.cos(t),S=Math.sin(t),H=med(P.map(v=>Math.hypot(v[3].x-v[0].x,v[3].y-v[0].y)));
const W=mots.map((w,i)=>{const v=P[i].map(p=>({x:p.x*C+p.y*S,y:p.y*C-p.x*S}));return{t:w.description,g:v[0].x,d:v[1].x,y:(v[0].y+v[2].y)/2}}).sort((a,b)=>a.y-b.y),R=[];
for(const w of W){const r=R[R.length-1];if(r&&w.y-r.y<H*.6){r.m.push(w);r.y=(r.y+w.y)/2}else R.push({y:w.y,m:[w]})}
return R.map(r=>r.m.sort((a,b)=>a.g-b.g).reduce((s,w,i,m)=>s+(i&&w.g-m[i-1].d>H*.25?" ":"")+w.t,"")).join("\n")}
async function vision(f){const c=await reduit0(f,2000),content=c.toDataURL("image/jpeg",.9).split(",")[1];
const rep=await fetch("https://vision.googleapis.com/v1/images:annotate?key="+encodeURIComponent(lu("gv")),{method:"POST",body:JSON.stringify({requests:[{image:{content},features:[{type:"DOCUMENT_TEXT_DETECTION"}]}]}),signal:AbortSignal.timeout(60000)}),j=await rep.json();
const A=j.responses?.[0]?.textAnnotations;if(!A)throw new Error(j.error?.message||j.responses?.[0]?.error?.message||"réponse vide");return lignes(A.slice(1))}
async function reduit0(f,large){const i=await createImageBitmap(f,{imageOrientation:"from-image"}),c=el("canvas");c.width=Math.min(large,i.width);c.height=Math.round(i.height*c.width/i.width);c.getContext("2d").drawImage(i,0,0,c.width,c.height);return c}
$("cleGv").value=lu("gv");$("cleGv").onchange=()=>{try{localStorage.setItem("gv",$("cleGv").value.trim())}catch(e){}msg("Clé enregistrée sur ce téléphone.")};
const vide=()=>{items=[];total=null;$("ticket").hidden=true};
$("photo").onclick=$("import").onclick=vide;
$("photo").onchange=$("import").onchange=async e=>{const f=e.target.files[0];if(!f)return;vide();$("charge").hidden=false;msg("");
try{let r,texte="",moteur="sur le téléphone";
let raison="";
if(lu("gv"))try{texte=await vision(f);r=analyse(texte);if(r.L.length)moteur="Google Vision";else r=null}catch(e){r=null;raison=`Google Vision a échoué : ${e.message}. `}
if(!r&&cleOcr())try{texte=await enLigne(f);r=analyse(texte);if(r.L.length)moteur="OCR.space";else r=null}catch(e){r=null}
if(!r){const w=await Tesseract.createWorker("fra");await w.setParameters({tessedit_pageseg_mode:"6"});const P=[];
for(const[large,T,div]of[[1800,.78,60],[2300,.88,40],[1800,.88,40],[1500,.85,75]]){const{data}=await w.recognize(await reduit(f,large,T,div));texte+=data.text;P.push(analyse(data.text));if(juste(P[P.length-1]))break;null}
await w.terminate();r=fusion(P);
}
const{L,tot}=r,data={text:texte};if(!L.length)throw 0;
items=L.map(({brut,c,deduit,qte,remise})=>{const h=connu(brut)||Object.values(habs).find(x=>cle(x.nom)==cle(courant(brut)));return{brut,c,qte:qte||1,remise:remise||0,nom:h&&h.nom!=brut?h.nom:courant(brut),q:h?h.q:"p",sur:!!h&&c!=0&&!deduit}});
total=tot;const dates=[...data.text.matchAll(/([0-3]\d)\s?[\/|]\s?([01]\d)\s?[\/|]\s?(20\d\d)/g)].map(m=>`${m[3]}-${m[2]}-${m[1]}`).filter(d=>Date.parse(d)<=Date.now());$("titre").value="Courses";
ouvre();$("jour").value=vote(dates)||"";scan=true;nbTicket=r.nb;bilan();msg(raison+`Lu ${moteur}. `+(dates.length?"Vérifie les noms, les prix et les lignes surlignées.":"Date non lue : choisis-la avant d’enregistrer."))}
catch(e){msg("Lecture impossible. Reprends une photo à plat et bien éclairée, ou saisis à la main.")}
$("charge").hidden=true;e.target.value=""};
const ligne=()=>({nom:"",c:0,q:"p",sur:true});
$("plus").onclick=()=>{items.push(ligne());dessine()};
$("payeur").onchange=()=>{if(!$("ticket").hidden)bilan()};
$("save").onclick=async()=>{if(!items.length||items.some(i=>!i.q))return msg("Il reste des articles à attribuer.");
if(!sb)return msg("La sauvegarde n’est pas disponible ici.");
const r=calc();$("save").disabled=true;
if(await ecris("tickets/"+tid,{titre:$("titre").value+($("jour").value?" du "+$("jour").value.split("-").reverse().join("/"):""),p:r.p,du:r.du,t:date||Date.now(),ticket:total,items})){
await apprend(items,anciens);anciens=[];
$("ticket").hidden=true;msg("Ticket enregistré.")}$("save").disabled=false};
$("moiSel").onchange=()=>{try{localStorage.setItem("moi",$("moiSel").value)}catch(e){}$("qpayeur").value=moi();$("payeur").value=moi();if(!$("ticket").hidden)bilan()};
for(const i of["na","nb"])$(i).onchange=()=>{noms={a:$("na").value||"Moi",b:$("nb").value||"Mon coloc"};selects();rendu();dessine();ecris("config/noms",noms)};
selects();$("qpayeur").value=moi();rendu();
$("qok").onclick=async()=>{const c=Math.round($("qprix").value*100),p=$("qpayeur").value,q=$("qpour").value,nom=$("qnom").value.trim()||"Dépense";
if(!(c>0))return msg("Indique un montant.");if(!sb)return msg("La sauvegarde n’est pas disponible ici.");
const du=q=="p"?Math.trunc(c/2):q==p?0:c;$("qok").disabled=true;
if(await ecris("tickets/"+Date.now().toString(36),{titre:nom,p,du,t:Date.now(),items:[{nom,c,q,sur:true}]})){$("qnom").value=$("qprix").value="";msg("Dépense ajoutée.")}$("qok").disabled=false};
async function demarre(){const{data}=await sb.auth.getSession(),ok=!!data.session;$("login").hidden=ok;$("v-add").hidden=!ok;document.querySelector("nav").hidden=!ok;if(ok)charge()}
if(window.supabase&&window.CONFIG){sb=supabase.createClient(CONFIG.url,CONFIG.cle);demarre();
$("entrer").onclick=async()=>{const{error}=await sb.auth.signInWithPassword({email:$("mail").value,password:$("mdp").value});if(error)return msg("Connexion refusée. Vérifie l’e-mail et le mot de passe.");msg("");demarre()};
document.addEventListener("visibilitychange",()=>{if(!document.hidden&&$("login").hidden)charge(true)})}
else msg("Configuration manquante : remplis config.js.");
