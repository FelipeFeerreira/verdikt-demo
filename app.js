const key=t=>t.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase();
const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)];
const tools=$(".tools"),input=$("#busca"),buttons=all("[data-filter]"),items=all("[data-type]"),count=$("#contagem"),empty=$("#vazio"),grid=$(".grid");
let type="all";
function apply(){
const q=key(input.value.trim());let n=0;
items.forEach(el=>{const show=(type==="all"||el.dataset.type===type)&&el.dataset.q.includes(q);el.hidden=!show;if(show)n++});
buttons.forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.filter===type)));
count.textContent=n+(n===1?" obra":" obras");empty.hidden=n>0;grid.hidden=n===0;
}
buttons.forEach(b=>b.addEventListener("click",()=>{type=b.dataset.filter;apply()}));
input.addEventListener("input",apply);
$("#limpar").addEventListener("click",()=>{input.value="";type="all";apply();input.focus()});
tools.hidden=false;apply();
