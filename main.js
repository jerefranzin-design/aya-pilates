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

/* espelhos */
const arcos=$$(".arcos button"),q=$("[data-ap]");
const acende=b=>{arcos.forEach(x=>x.setAttribute("aria-pressed",x===b));$("[data-desc]").textContent=b.dataset.t;q.textContent="Quero uma aula "+b.dataset.em;link(q,`Olá! Vi o site da Aya e quero marcar uma aula ${b.dataset.em}.`)};
arcos.forEach(b=>b.onclick=()=>{acende(b);const c=b.parentNode;if(c.scrollWidth>c.clientWidth+4)c.scrollTo({left:b.offsetLeft-c.offsetLeft-(c.clientWidth-b.offsetWidth)/2,behavior:calmo?"auto":"smooth"})});
acende(arcos[0]);

const o=new IntersectionObserver(l=>l.forEach(e=>{if(e.isIntersecting){e.target.classList.add("v");o.unobserve(e.target)}}),{threshold:.15});
$$("[data-v]").forEach(e=>o.observe(e));
})();
/* o que tem: os itens entram uma vez */
;(()=>{const s=document.querySelector(".oq"),g=s&&s.querySelector(".oq__g");if(!g||!("IntersectionObserver" in window))return;s.classList.add("esp");const o=new IntersectionObserver(([e])=>{if(e.isIntersecting){o.disconnect();s.classList.remove("esp")}},{threshold:.12});o.observe(g)})();
/* barra do topo: logo pequena depois da logo grande e menu de tela cheia no celular */
;(()=>{const b=document.querySelector(".bx"),h=b.querySelector(".bx__h"),m=document.getElementById("bx-menu"),t=document.querySelector(".topo"),a=v=>{m.hidden=!v;h.setAttribute("aria-expanded",v);h.setAttribute("aria-label",v?"Fechar menu":"Abrir menu");document.body.style.overflow=v?"hidden":"";r()},r=()=>b.classList.toggle("on",!m.hidden||scrollY>t.offsetHeight*.6);h.addEventListener("click",()=>a(m.hidden));m.querySelectorAll("a").forEach(x=>x.addEventListener("click",()=>a(false)));addEventListener("keydown",e=>{if(e.key=="Escape"&&!m.hidden){a(false);h.focus()}});matchMedia("(min-width:901px)").addEventListener("change",e=>{if(e.matches&&!m.hidden)a(false)});addEventListener("scroll",r,{passive:true});r()})();
