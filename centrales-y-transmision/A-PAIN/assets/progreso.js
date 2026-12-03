(() => {
  'use strict';
  const validEntry=(k,v)=>{
    if(k==='apain:tema')return ['light','dark',null].includes(v);
    if(/^apain:(visto|check):.{1,240}$/.test(k))return typeof v==='boolean';
    if(/^apain:sabidas:tema-[1-6]$/.test(k))return Array.isArray(v)&&v.length<=1000&&v.every(x=>Number.isInteger(x)&&x>=0&&x<1000);
    return false;
  };
  const decode=s=>{
    const data=JSON.parse(s);
    if(!data||data.tipo!=='apain-progreso'||data.version!==1||!data.valores||Array.isArray(data.valores)||typeof data.valores!=='object')throw Error('Formato de progreso no reconocido.');
    const entries=Object.entries(data.valores);
    if(entries.length>10000||!entries.every(([k,v])=>validEntry(k,v)))throw Error('El archivo contiene claves o valores no permitidos.');
    return entries;
  };
  globalThis.APainProgreso={validEntry,decode};
  if(typeof document==='undefined')return;
  document.addEventListener('DOMContentLoaded',()=>{
    const estado=document.querySelector('[data-progreso-estado]');if(!estado)return;
    document.querySelector('[data-exportar]')?.addEventListener('click',()=>{
      try{
        const valores={};
        for(let j=0;j<localStorage.length;j++){
          const k=localStorage.key(j);if(!k.startsWith('apain:'))continue;
          const v=JSON.parse(localStorage.getItem(k));if(validEntry(k,v))valores[k]=v;
        }
        const data={tipo:'apain-progreso',version:1,exportado:new Date().toISOString(),valores};
        const url=URL.createObjectURL(new Blob([JSON.stringify(data,null,2)],{type:'application/json'}));
        const a=document.createElement('a');a.href=url;a.download='a-pain-progreso-'+new Date().toISOString().slice(0,10)+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
        estado.textContent=`Exportadas ${Object.keys(valores).length} entradas de A-PAIN. Guardá el archivo descargado.`;
      }catch(e){estado.textContent='No se pudo leer/exportar el almacenamiento: '+e.message;}
    });
    document.querySelector('[data-importar]')?.addEventListener('change',async e=>{
      const file=e.target.files[0];if(!file)return;
      try{
        if(file.size>1024*1024)throw Error('El archivo supera 1 MB.');
        const entries=decode(await file.text()),prev=entries.map(([k])=>[k,localStorage.getItem(k)]);
        try{entries.forEach(([k,v])=>localStorage.setItem(k,JSON.stringify(v)));}
        catch(error){prev.forEach(([k,v])=>v===null?localStorage.removeItem(k):localStorage.setItem(k,v));throw error;}
        estado.textContent=`Importadas ${entries.length} entradas. Se conservaron las claves no incluidas. Recargá la guía para actualizar menús y casillas.`;
      }catch(e){estado.textContent='Importación rechazada: '+e.message;}
      e.target.value='';
    });
  });
})();
