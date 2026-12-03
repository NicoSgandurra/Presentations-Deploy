/* Modelos didácticos explícitos. Unidades y limitaciones se muestran junto a cada control. */
(() => {
  "use strict";
  const z=(r=0,i=0)=>({r,i}), add=(a,b)=>z(a.r+b.r,a.i+b.i), sub=(a,b)=>z(a.r-b.r,a.i-b.i);
  const mul=(a,b)=>z(a.r*b.r-a.i*b.i,a.r*b.i+a.i*b.r), scale=(a,k)=>z(a.r*k,a.i*k);
  const abs=a=>Math.hypot(a.r,a.i), div=(a,b)=>scale(mul(a,z(b.r,-b.i)),1/(b.r*b.r+b.i*b.i));
  const sqrt=a=>{const m=abs(a);return z(Math.sqrt((m+a.r)/2),Math.sign(a.i||1)*Math.sqrt(Math.max(0,(m-a.r)/2)));};
  const sinh=a=>z(Math.sinh(a.r)*Math.cos(a.i),Math.cosh(a.r)*Math.sin(a.i));
  const cosh=a=>z(Math.cosh(a.r)*Math.cos(a.i),Math.sinh(a.r)*Math.sin(a.i));
  const one=z(1), zero=z();
  function matrices(l) {
    const Z=z(.1*l,.4*l),Y=z(0,3e-6*l),ZY=mul(Z,Y),A=add(one,scale(ZY,.5));
    const theta=sqrt(ZY), F=abs(theta)<1e-7 ? add(one,scale(ZY,1/6)) : div(sinh(theta),theta);
    const Ae=cosh(theta),Zp=mul(Z,F),half=scale(theta,.5);
    const FY=abs(half)<1e-7 ? sub(one,scale(mul(half,half),1/3)) : div(div(sinh(half),cosh(half)),half);
    const Yp=mul(Y,FY),prod=mul(Zp,Yp),Ap=add(one,scale(prod,.5));
    return {
      "Serie":{A:one,B:Z,C:zero,D:one},
      "Capacidad final":{A:add(one,ZY),B:Z,C:Y,D:one},
      "π nominal":{A,B:Z,C:mul(Y,add(one,scale(ZY,.25))),D:A},
      "T nominal":{A,B:mul(Z,add(one,scale(ZY,.25))),C:Y,D:A},
      "Exacto":{A:Ae,B:mul(Z,F),C:mul(Y,F),D:Ae},
      "π equivalente":{A:Ap,B:Zp,C:mul(Yp,add(one,scale(prod,.25))),D:Ap}
    };
  }
  function linea(l) {
    const U=z(132000/Math.sqrt(3)),P=50e6,Q=P*Math.tan(Math.acos(.9)),I=z(P/(3*U.r),-Q/(3*U.r));
    return Object.entries(matrices(l)).map(([nombre,m])=>{
      const U1=add(mul(m.A,U),mul(m.B,I)),I1=add(mul(m.C,U),mul(m.D,I));
      const P1=3*(U1.r*I1.r+U1.i*I1.i);
      return {nombre,U1,I1,UL:abs(U1)*Math.sqrt(3)/1000,IL:abs(I1),P1,perdida:(P1-P)/1e6,eta:100*P/P1,
        reciproco:sub(mul(m.A,m.D),mul(m.B,m.C)),vacio:132/abs(m.A)};
    });
  }
  function hidro(q,h,loss,eta){const hn=h-loss;return {hn,ph:1000*9.81*q*hn/1e6,pe:1000*9.81*q*hn*eta/1e6,valido:hn>0&&q>0&&eta>0&&eta<=1};}
  function generador(sMVA,cosphi,uKV,polos,etaG){
    const valido=sMVA>0&&cosphi>0&&cosphi<=1&&uKV>0&&polos>=2&&etaG>0&&etaG<=1;
    const P=sMVA*cosphi,sinphi=Math.sqrt(Math.max(0,1-cosphi*cosphi)),Q=sMVA*sinphi;
    const I=(sMVA*1e6)/(Math.sqrt(3)*uKV*1e3),Imax=Math.SQRT2*I,Umax=Math.SQRT2*uKV,ns=6000/polos,Peje=P/etaG;
    return {S:sMVA,P,Q,I,Imax,Umax,ns,Peje,cosphi,valido};
  }
  function eolica(D,v,rho,cp,eta,cosphi){
    const valido=D>0&&v>=0&&rho>0&&cp>0&&cp<=(16/27)&&eta>0&&eta<=1&&cosphi>0&&cosphi<=1;
    const A=Math.PI*D*D/4,Pviento=0.5*rho*A*Math.pow(v,3)/1e6,Pbetz=(16/27)*Pviento;
    const Pnom=0.5*rho*A*Math.pow(12,3)*cp*eta/1e6;
    let Pe=0,regimen="Zona I · Parado (< 3 m/s)";
    if(v>=3&&v<12){Pe=0.5*rho*A*Math.pow(v,3)*cp*eta/1e6;regimen="Zona II · MPPT (∝ v³)";}
    else if(v>=12&&v<=25){Pe=Pnom;regimen="Zona III · Nominal (pitch)";}
    else if(v>25){Pe=0;regimen="Zona IV · Corte (> 25 m/s)";}
    const S=Pe/cosphi,Q=Pe*Math.tan(Math.acos(cosphi));
    return {A,Pviento,Pbetz,Pnom,Pe,S,Q,regimen,valido};
  }
  function diferencial(i1,i2){const id=Math.abs(i1+i2),ir=(Math.abs(i1)+Math.abs(i2))/2,umbral=Math.max(.2,.3*ir);return {id,ir,umbral,opera:id>umbral};}
  const CURVAS={si:[.14,.02],vi:[13.5,1],ei:[80,2]};
  function sobrecorriente(i,is,tms,tipo){if(!(i>is&&is>0&&tms>0))return null;const [k,a]=CURVAS[tipo];return tms*k/(Math.pow(i/is,a)-1);}
  globalThis.APainModelos={z,add,sub,mul,div,abs,matrices,linea,hidro,generador,eolica,diferencial,sobrecorriente};
  if(typeof document==="undefined")return;
  const fmt=(x,d=3)=>Number.isFinite(x)?x.toLocaleString("es-AR",{maximumFractionDigits:d,minimumFractionDigits:d}):"—";
  const tabla=(heads,rows)=>'<div class="tabla-scroll"><table><thead><tr>'+heads.map(x=>`<th>${x}</th>`).join("")+"</tr></thead><tbody>"+rows.map(r=>"<tr>"+r.map(x=>`<td>${x}</td>`).join("")+"</tr>").join("")+"</tbody></table></div>";
  const text=(x,y,t,extra="")=>`<text x="${x}" y="${y}" fill="currentColor" font-family="inherit" font-size="14" ${extra}>${t}</text>`;
  function chart(svg,series,{xmin=0,xmax=1,ymin=0,ymax=1,xlabel="",ylabel="",logx=false,logy=false}={}){
    if(!svg)return;
    const H=Number(svg.getAttribute("viewBox").split(" ")[3]),L=80,R=725,T=30,B=H-55;
    const conv=(a,lo,hi,log)=>log?(Math.log10(a)-Math.log10(lo))/(Math.log10(hi)-Math.log10(lo)):(a-lo)/(hi-lo);
    const X=a=>L+conv(a,xmin,xmax,logx)*(R-L),Y=a=>B-conv(a,ymin,ymax,logy)*(B-T);
    let s=`<path d="M${L} ${T}V${B}H${R}" fill="none" stroke="currentColor"/>`;
    for(let k=0;k<=4;k++){
      const v=logx?xmin*Math.pow(xmax/xmin,k/4):xmin+(xmax-xmin)*k/4;
      const w=logy?ymin*Math.pow(ymax/ymin,k/4):ymin+(ymax-ymin)*k/4;
      s+=`<path d="M${X(v)} ${T}V${B}M${L} ${Y(w)}H${R}" fill="none" stroke="var(--border)"/>`+text(X(v),B+22,fmt(v,logx?1:0),'text-anchor="middle"')+text(L-8,Y(w)+4,fmt(w,logy?2:1),'text-anchor="end"');
    }
    for(const v of series){
      const valid=v.points.filter(([x,y])=>Number.isFinite(x)&&Number.isFinite(y)&&x>=xmin&&x<=xmax&&y>=ymin&&y<=ymax);
      if(v.dot){for(const [x,y]of valid)s+=`<circle cx="${X(x)}" cy="${Y(y)}" r="6" fill="${v.color}"/>`;}
      else s+=`<polyline points="${valid.map(([x,y])=>`${X(x)},${Y(y)}`).join(" ")}" fill="none" stroke="${v.color}" stroke-width="2.5"/>`;
    }
    s+=text(R,H-7,xlabel,'text-anchor="end"')+text(L,T-12,ylabel);
    svg.innerHTML=s;
  }
  const BARRAS={
    1:{barra:[false,false,"La barra común fallada exige desconectar ambas salidas."],mantenimiento:[false,true,"L1 pierde su único interruptor; L2 puede continuar con la barra sana."]},
    2:{barra:[false,true,"L1 está en sección A; L2 en B sana y con alimentación disponible. El acoplamiento aísla secciones."],mantenimiento:[false,true,"La sección no añade otro camino a través del 52 de L1."]},
    3:{barra:[true,true,"Con ambas salidas inicialmente en A, se interrumpen y luego pueden transferirse a B sana tras aislar la falla. La indicación muestra disponibilidad posterior, no continuidad sin interrupción."],mantenimiento:[false,true,"Un solo 52 por salida: el cambio de barra no evita retirar L1 para mantenerlo."]},
    4:{barra:[false,false,"La barra principal fallada retira las salidas en este esquema; la de transferencia no es otra barra principal independiente."],mantenimiento:[true,true,"L1 se mantiene por el 52 de transferencia, con protección/mando transferidos y capacidad adecuada; L2 conserva su camino normal."]},
    5:{barra:[true,true,"El diámetro puede alimentarse desde B sana, con protección y equipos disponibles. No se está simulando falla del interruptor central."],mantenimiento:[true,true,"Un interruptor se mantiene con caminos restantes aptos; verificar qué zona y disparos corresponden al estado."]},
    6:{barra:[true,true,"Cada circuito conserva su interruptor hacia B sana y alimentada."],mantenimiento:[true,true,"L1 conserva su otro interruptor hacia barra sana, con lógica adecuada."]}
  };
  function mount(box){
    const v=k=>Number(box.querySelector(`[data-param="${k}"]`)?.value),sel=k=>box.querySelector(`[data-param="${k}"]`)?.value;
    const out=box.querySelector('[data-result]'),plot=box.querySelector('[data-plot]');if(!out)return;
    function run(){
      switch(box.dataset.lab){
        case 'linea':{
          const l=v('l');if(!(l>=1&&l<=600)){out.textContent='Ingresá longitud entre 1 y 600 km.';return;}
          const data=linea(l),ref=data.find(x=>x.nombre==='Exacto').UL;
          out.innerHTML=`<p><strong>Longitud: ${fmt(l,0)} km.</strong> Mismos parámetros por fase y receptor en todos los modelos.</p>`+tabla(['Modelo','|U1 línea| [kV]','|I1| [A]','ΔP [MW]','η [%]','Error |U1| [%]'],data.map(x=>[x.nombre,fmt(x.UL),fmt(x.IL),fmt(x.perdida),fmt(x.eta),fmt(100*(x.UL-ref)/ref,5)]));
          const points=[];for(let x=1;x<=600;x+=5)points.push([x,matrices(x).Exacto.A]);
          chart(plot,[{color:'var(--accent)',points:points.map(([x,a])=>[x,132/abs(a)])}],{xmin:0,xmax:600,ymin:130,ymax:180,xlabel:'Longitud [km]',ylabel:'|U2 línea| en vacío [kV], U1=132 kV'});
          break;
        }
        case 'hidraulica':{
          const a=hidro(v('q'),v('h'),v('loss'),v('eta'));
          if(!a.valido){out.textContent='Fuera del modelo: se requiere Q>0, Hn>0 y 0<η≤1.';if(plot)plot.innerHTML='';return;}
          out.innerHTML=tabla(['Q [m³/s]','Hn [m]','ηtotal','Ph [MW]','Pe [MW]'],[[fmt(v('q')),fmt(a.hn),fmt(v('eta')),fmt(a.ph),fmt(a.pe)]]);
          chart(plot,[{color:'var(--info)',points:[[0,0],[100,hidro(100,v('h'),v('loss'),1).ph]]},{color:'var(--accent)',points:[[0,0],[100,hidro(100,v('h'),v('loss'),v('eta')).pe]]}],{xmin:0,xmax:100,ymin:0,ymax:Math.max(1,hidro(100,v('h'),v('loss'),1).ph),xlabel:'Q [m³/s]',ylabel:'Potencia [MW]: azul hidráulica; acento eléctrica'});break;
        }
        case 'barras':{
          const a=BARRAS[sel('tipo')][sel('caso')];out.innerHTML=`<p>${a[2]}</p>`;
          if(plot)plot.innerHTML=[0,1].map(i=>`<rect x="${70+i*350}" y="40" width="270" height="90" rx="8" fill="var(--surface-2)" stroke="${a[i]?'var(--ok)':'var(--bad)'}" stroke-width="3"/>`+text(90+i*350,75,`L${i+1}`)+text(90+i*350,105,a[i]?'Disponible según hipótesis':'Fuera de servicio')).join('')+text(70,175,'Resultado funcional: revisar el unifilar de la configuración.');break;
        }
        case 'distancia':{
          const m=v('m')/100;out.innerHTML=`<p>Posición ${fmt(100*m,0)} % → Zaparente=${fmt(10*m,2)}+j${fmt(40*m,2)} Ω. ${m<=.8?'Dentro del alcance de Z1 y Z2; prioridad rápida según lógica.':m<=1.2?'Fuera de Z1, dentro del alcance de Z2; retardo y/o teleprotección según esquema.':'Fuera de los dos alcances ilustrados; no se modela otro respaldo.'}</p>`;
          chart(plot,[{color:'var(--muted)',points:[[0,0],[14,56]]},{color:'var(--info)',points:[[8,0],[8,32]]},{color:'var(--warn)',points:[[12,0],[12,48]]},{color:'var(--accent)',dot:true,points:[[10*m,40*m]]}],{xmin:0,xmax:16,ymin:0,ymax:60,xlabel:'R [Ω]',ylabel:'X [Ω]; marcas: alcance 80 % y 120 % sobre la línea'});break;
        }
        case 'diferencial':{
          const a=diferencial(v('i1'),v('i2'));out.innerHTML=`<p>I1=${fmt(v('i1'),2)} pu; I2=${fmt(v('i2'),2)} pu → Id=${fmt(a.id,2)} pu; Ir=${fmt(a.ir,2)} pu; umbral=${fmt(a.umbral,2)} pu. <strong>${a.opera?'Opera el modelo ilustrativo':'No opera el modelo ilustrativo'}.</strong></p>`;
          const points=[];for(let x=0;x<=5;x+=.1)points.push([x,Math.max(.2,.3*x)]);
          chart(plot,[{color:'var(--warn)',points},{color:'var(--accent)',dot:true,points:[[a.ir,a.id]]}],{xmin:0,xmax:5,ymin:0,ymax:10,xlabel:'Ir [pu]',ylabel:'Id [pu]; umbral naranja'});break;
        }
        case 'sobrecorriente':{
          const i=v('i'),t1=sobrecorriente(i,100,v('t1'),sel('curva')),t2=sobrecorriente(i,100,v('t2'),sel('curva'));
          if(t1===null||t2===null){out.textContent='La curva no arranca con I≤Is.';return;}
          const margen=t2-t1-.08;
          out.innerHTML=`<p>I=${fmt(i,0)} A, M=${fmt(i/100,2)}. Relé inferior ${fmt(t1)} s; superior ${fmt(t2)} s. Separación después del 52 inferior de 0,08 s: ${fmt(margen)} s. <strong>${margen>=.2?'Cumple':'No cumple'} el margen ilustrativo de 0,20 s en este punto.</strong></p>`;
          const series=[['t1','var(--info)'],['t2','var(--accent)']].map(([key,color])=>{const points=[];for(let x=110;x<=2000;x+=10)points.push([x,sobrecorriente(x,100,v(key),sel('curva'))]);return {color,points};});
          chart(plot,series,{xmin:100,xmax:2000,ymin:.01,ymax:100,xlabel:'I [A], escala log; azul inferior, acento superior',ylabel:'Tiempo de relé [s], escala log',logx:true,logy:true});break;
        }
        case 'generador':{
          const a=generador(v('s'),v('fp'),v('u'),v('p'),v('eta'));
          if(!a.valido){out.textContent='Parámetros fuera de rango válido.';if(plot)plot.innerHTML='';return;}
          out.innerHTML=tabla(['P [MW]','Q [Mvar]','I_L [A]','I_máx [A]','U_L,máx [kV]','n_s [rpm]','P_eje [MW]'],[[fmt(a.P,2),fmt(a.Q,2),fmt(a.I,0),fmt(a.Imax,0),fmt(a.Umax,2),fmt(a.ns,0),fmt(a.Peje,2)]]);
          if(plot){
            const ox=110,oy=190,maxW=480,maxH=145,esc=Math.min(maxW/a.S,maxH/Math.max(1,a.S*0.75));
            const px=ox+a.P*esc,qy=oy-a.Q*esc;
            plot.innerHTML=`<line x1="${ox-20}" y1="${oy}" x2="${ox+maxW+40}" y2="${oy}" stroke="var(--border)"/>`+
              `<polygon points="${ox},${oy} ${px},${oy} ${px},${qy}" fill="var(--accent-soft)" fill-opacity="0.45"/>`+
              `<line x1="${ox}" y1="${oy}" x2="${px}" y2="${oy}" stroke="var(--ok)" stroke-width="3.2"/>`+
              `<line x1="${px}" y1="${oy}" x2="${px}" y2="${qy}" stroke="var(--warn)" stroke-width="3"/>`+
              `<line x1="${ox}" y1="${oy}" x2="${px}" y2="${qy}" stroke="var(--accent)" stroke-width="3.2"/>`+
              `<circle cx="${px}" cy="${qy}" r="4.5" fill="var(--accent)"/>`+
              text((ox+px)/2,oy+22,`P = ${fmt(a.P,2)} MW`,'text-anchor="middle" font-weight="700"')+
              text(px+12,(oy+qy)/2+4,`Q = ${fmt(a.Q,2)} Mvar`,'font-weight="700"')+
              text((ox+px)/2-14,(oy+qy)/2-14,`S = ${fmt(a.S,1)} MVA (cos φ = ${fmt(a.cosphi,2)})`,'text-anchor="middle" font-weight="700"')+
              text(ox,24,`Triángulo de potencias · n_s = ${fmt(a.ns,0)} rpm · I_L = ${fmt(a.I,0)} A`);
          }
          break;
        }
        case 'eolica':{
          const d=v('d'),vel=v('v'),rho=v('rho'),cp=v('cp'),eta=v('eta'),fp=v('fp');
          const a=eolica(d,vel,rho,cp,eta,fp);
          if(!a.valido){out.textContent='Parámetros fuera de rango válido.';if(plot)plot.innerHTML='';return;}
          out.innerHTML=tabla(['Régimen','P_viento [MW]','P_Betz [MW]','P_e [MW]','S [MVA]','Q [Mvar]'],[[a.regimen,fmt(a.Pviento,2),fmt(a.Pbetz,2),fmt(a.Pe,2),fmt(a.S,2),fmt(a.Q,2)]]);
          const pts=[];for(let x=0;x<=28;x+=0.5){pts.push([x,eolica(d,x,rho,cp,eta,fp).Pe]);}
          const ymax=Math.max(1,a.Pnom*1.2);
          chart(plot,[
            {color:'var(--border)',points:[[3,0],[3,ymax]]},
            {color:'var(--border)',points:[[12,0],[12,ymax]]},
            {color:'var(--bad)',points:[[25,0],[25,ymax]]},
            {color:'var(--info)',points:pts},
            {color:'var(--accent)',dot:true,points:[[vel,a.Pe]]}
          ],{xmin:0,xmax:28,ymin:0,ymax,xlabel:'Velocidad del viento v [m/s] (arranque 3 · nominal 12 · corte 25)',ylabel:`Potencia eléctrica P_e [MW] · P_nom = ${fmt(a.Pnom,2)} MW`});
          break;
        }
      }
    }
    box.querySelectorAll('input,select').forEach(el=>el.addEventListener('input',run));run();
  }
  document.addEventListener('DOMContentLoaded',()=>document.querySelectorAll('[data-lab]').forEach(mount));
})();
