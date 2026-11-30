const buttons=[...document.querySelectorAll("[data-filter]")];
buttons.forEach(b=>b.addEventListener("click",()=>{
buttons.forEach(x=>x.setAttribute("aria-pressed",String(x===b)));
document.querySelectorAll("[data-type]").forEach(el=>{el.hidden=b.dataset.filter!=="all"&&el.dataset.type!==b.dataset.filter});
}));
