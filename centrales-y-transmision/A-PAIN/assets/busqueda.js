document.addEventListener('DOMContentLoaded',()=>{
  const input=document.querySelector('[data-buscar]'),list=document.querySelector('[data-buscar-resultados]'),status=document.querySelector('[data-buscar-estado]');
  if(!input||!list)return;
  const norm=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
  input.addEventListener('input',()=>{
    list.replaceChildren();const q=norm(input.value.trim());
    if(q.length<2){status.textContent='Escribí al menos dos caracteres.';return;}
    const words=q.split(/\s+/),matches=(globalThis.APainIndice||[]).filter(p=>words.every(w=>norm(p.titulo+' '+p.texto).includes(w)));
    status.textContent=matches.length+' páginas encontradas; se muestran hasta 20.';
    matches.slice(0,20).forEach(p=>{const li=document.createElement('li'),a=document.createElement('a'),s=document.createElement('p');a.href=p.href;a.textContent=p.titulo;s.textContent=p.texto.slice(0,180)+'…';li.append(a,s);list.append(li);});
  });
});
