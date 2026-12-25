// WhatsApp do estúdio, só números com 55. Vazio: os botões levam ao Instagram.
const ZAP="5534988568807";
const IG="https://www.instagram.com/ayapilatespatos/";
(()=>{
const $=(s,e=document)=>e.querySelector(s),$$=(s,e=document)=>[...e.querySelectorAll(s)];
const link=(a,m)=>{a.href=ZAP?`https://wa.me/${ZAP}?text=${encodeURIComponent(m)}`:IG;a.target="_blank";a.rel="noopener"};
$$("[data-wa]").forEach(a=>link(a,"Olá! Vi o site da Aya e quero marcar uma aula de pilates."));
link($("[data-gest]"),"Olá! Vi o site da Aya e quero saber da aula de pilates para gestantes.");
if(ZAP)$("[data-fone]").textContent=ZAP.replace(/^55(\d\d)(\d{5})(\d{4})$/,"($1) $2-$3");
const calmo=matchMedia("(prefers-reduced-motion:reduce)").matches;

/* anéis: todos presos no alto (y = 247), só o tamanho muda */
const R=[[53.3,53],[99,97.1],[172.7,169.2],[290.1,284]],TOPO=267.4;
const anel=(e,i,s)=>{const ry=Math.max(0,R[i][1]*s);e.setAttribute("rx",Math.max(0,R[i][0]*s));e.setAttribute("ry",ry);e.setAttribute("cy",TOPO+ry)};
const antes=i=>i?R[i-1][1]/R[i][1]:0;
const lim=v=>v<0?0:v>1?1:v,suave=v=>v*v*(3-2*v),sai=v=>1-(1-v)**4;

/* abertura: um anel nasce do outro, as letras se alongam, o nome aparece */
const topo=$("#topo"),el=$$(".logo .aneis ellipse"),le=$$(".logo .l"),su=$$(".logo .sub path");
let t0=0,rodando=0;
const quadro=t=>{
 el.forEach((e,i)=>{const p=suave(lim((t-.15-i*.38)/1.15));e.style.opacity=p>0?1:0;let s=antes(i)+(1-antes(i))*p;if(t>3.4)s*=1+.018*(1-Math.cos((t-3.4)*.9))/2*(i+1)/2;anel(e,i,s)});
 le.forEach((e,i)=>{const p=sai(lim((t-1.15-[.0,.22,.44][i])/1.4));e.setAttribute("transform",`translate(0 ${(640*(1-p)).toFixed(1)})`)});
 su.forEach((e,i)=>e.style.opacity=lim((t-2.35-i*.035)/.35));
 topo.classList.toggle("fim",t>2.3)};
let visivel=true;
const passo=n=>{if(!t0)t0=n;quadro((n-t0)/1000);if(visivel||n-t0<3500)requestAnimationFrame(passo);else rodando=0};
const liga=()=>{if(!rodando){rodando=1;requestAnimationFrame(passo)}};
topo.classList.add("pronto");
if(calmo){topo.classList.add("fim")}else{quadro(0);liga();$(".topo__l").onclick=()=>{t0=0;liga()}}
new IntersectionObserver(([e])=>{visivel=e.isIntersecting;if(visivel&&!calmo)liga();const b=$(".barra");b.classList.toggle("on",!visivel);b.inert=visivel}).observe(topo);

/* respirar: segurar enche, soltar esvazia; um toque curto faz o ciclo sozinho */
const so=$(".sopro"),vi=$$(".vivo ellipse"),guia=$(".guia"),pontos=$$(".conta i"),ENCHE=4,VAZA=3.6;
let feitas=0,fase="",p=0,soltou=false,ult=0,ini=0;
const desenha=()=>vi.forEach((e,i)=>{const novo=fase&&i===feitas+1,s=i<=feitas?1:novo?antes(i)+(1-antes(i))*(fase==="enche"?suave(p):1):0;
 e.style.opacity=i<=feitas||novo?1:0;const sopro=fase==="enche"?suave(p):fase==="vaza"?1-suave(p):0;anel(e,i,s*(1+.05*sopro))});
const turno=()=>{const r=$("input[name=turno]:checked");return r?" Prefiro "+(r.value==="à tarde"?"à tarde":r.value)+".":""};
const pedido=()=>link($("[data-pedido]"),(feitas===3?"Olá! Já fiz as três respirações no site da Aya e quero marcar uma aula de pilates.":"Olá! Vi o site da Aya e quero marcar uma aula de pilates.")+turno());
const anda=n=>{const d=Math.min(.05,(n-ult)/1000);ult=n;
 if(fase==="enche"){p=Math.min(1,p+d/ENCHE);if(p===1||(soltou&&p>=.4&&!curto)){/* soltou antes: o anel termina de abrir no fôlego que sai */inicioVaza=p;fase="vaza";p=0;guia.textContent="Solte o ar"}}
 else if(fase==="vaza"){p=Math.min(1,p+d/VAZA);if(p===1){feitas++;fase="";pontos.slice(0,feitas).forEach(x=>x.classList.add("on"));guia.textContent=["","Mais duas","Mais uma","Pronto. Vamos à aula?"][feitas];pedido();so.classList.add("livre")}}
 desenhaCom();if(fase)requestAnimationFrame(anda)};
let curto=false,inicioVaza=1;
const desenhaCom=()=>{desenha();if(fase==="vaza"&&inicioVaza<1){const i=feitas+1,q=suave(inicioVaza),k=q+(1-q)*suave(p);anel(vi[i],i,(antes(i)+(1-antes(i))*k)*(1+.05*q*(1-suave(p))));}};
const comeca=()=>{if(fase)return;if(feitas===3){feitas=0;pontos.forEach(x=>x.classList.remove("on"));pedido()}
 fase="enche";p=0;soltou=false;curto=false;ini=ult=performance.now();guia.textContent="Puxe o ar";so.classList.remove("livre");requestAnimationFrame(anda)};
const solta=()=>{if(fase!=="enche"||soltou)return;soltou=true;curto=performance.now()-ini<500};
so.addEventListener("pointerdown",e=>{if(e.button)return;try{so.setPointerCapture(e.pointerId)}catch{}comeca()});
so.addEventListener("pointerup",solta);
so.addEventListener("pointercancel",()=>{if(fase==="enche"){soltou=true;curto=true}});
so.addEventListener("contextmenu",e=>e.preventDefault());
so.addEventListener("keydown",e=>{if((e.key===" "||e.key==="Enter")){e.preventDefault();if(!e.repeat)comeca()}});
so.addEventListener("keyup",e=>{if(e.key===" "||e.key==="Enter"){e.preventDefault();solta()}});
so.addEventListener("blur",()=>{if(fase==="enche"&&!soltou){soltou=true;curto=true}});
so.addEventListener("click",e=>{if(!e.detail&&!fase){comeca();soltou=true;curto=true}});
$$("input[name=turno]").forEach(i=>i.onchange=pedido);
so.classList.add("livre");desenha();pedido();

/* espelhos */
const arcos=$$(".arcos button"),q=$("[data-ap]");
const acende=b=>{arcos.forEach(x=>x.setAttribute("aria-pressed",x===b));$("[data-desc]").textContent=b.dataset.t;q.textContent="Quero uma aula "+b.dataset.em;link(q,`Olá! Vi o site da Aya e quero marcar uma aula ${b.dataset.em}.`)};
arcos.forEach(b=>b.onclick=()=>{acende(b);const c=b.parentNode;if(c.scrollWidth>c.clientWidth+4)c.scrollTo({left:b.offsetLeft-c.offsetLeft-(c.clientWidth-b.offsetWidth)/2,behavior:calmo?"auto":"smooth"})});
acende(arcos[0]);

const o=new IntersectionObserver(l=>l.forEach(e=>{if(e.isIntersecting){e.target.classList.add("v");o.unobserve(e.target)}}),{threshold:.15});
$$("[data-v]").forEach(e=>o.observe(e));
window.aya={quadro,estado:()=>({feitas,fase,p})};
})();
