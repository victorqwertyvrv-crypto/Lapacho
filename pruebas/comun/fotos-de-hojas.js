/* se inyecta en la página: arma «fotos» de la hoja */
window.F207={
 async paginas(H){const b=await pdfHoja(H);const im=await pdfAImagenes(new File([b],'h.pdf',{type:'application/pdf'}),20);const out=[];for(const f of im){const u=URL.createObjectURL(f),i=await loadImg(u);const c=document.createElement('canvas');c.width=i.naturalWidth;c.height=i.naturalHeight;c.getContext('2d').drawImage(i,0,0);out.push(c)}return out},
 /* marcas: lista de [x,y] en mm; o={tono,r,cobertura} */
 marcar(cv,ms,o={}){const c=document.createElement('canvas');c.width=cv.width;c.height=cv.height;const x=c.getContext('2d');x.drawImage(cv,0,0);const k=cv.width/210;ms.forEach(([a,b,t])=>{const g=t??o.tono??40;x.fillStyle=`rgb(${g},${g},${g+10})`;x.beginPath();x.arc(a*k+(o.dx||0)*k,b*k+(o.dy||0)*k,(o.r||2.3)*k,0,7);x.fill()});return c},
 /* o: giro en grados, persp, sombra 0..1, ruido, fondo, esc */
 async foto(cv,o={}){const W=o.W||1500,H=o.H||2000,out=document.createElement('canvas');out.width=W;out.height=H;const s=cv.getContext('2d').getImageData(0,0,cv.width,cv.height),cx=out.getContext('2d'),d=cx.createImageData(W,H);
  const g=(o.giro||0)*Math.PI/180,sc=(o.esc||0.86)*Math.min(W/(Math.abs(cv.width*Math.cos(g))+Math.abs(cv.height*Math.sin(g))),H/(Math.abs(cv.width*Math.sin(g))+Math.abs(cv.height*Math.cos(g))));
  const P=[[-1,-1],[1,-1],[-1,1],[1,1]].map(([a,b])=>{const f=1-(o.persp||0)*(b<0?1:0);const X=a*cv.width/2*sc*f,Y=b*cv.height/2*sc;return [W/2+X*Math.cos(g)-Y*Math.sin(g),H/2+X*Math.sin(g)+Y*Math.cos(g)]});
  const inv=homografia(P,[[0,0],[cv.width,0],[0,cv.height],[cv.width,cv.height]]);let seed=7;const rnd=()=>{seed=(seed*1103515245+12345)&0x7fffffff;return seed/0x7fffffff-.5};
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){const [u,v]=inv(x,y);let r;const i=(y*W+x)*4;if(u<0||v<0||u>=cv.width-1||v>=cv.height-1)r=o.fondo??70;else{const a=u|0,b=v|0,q=u-a,w=v-b,S=(m,n)=>s.data[(n*cv.width+m)*4];r=S(a,b)*(1-q)*(1-w)+S(a+1,b)*q*(1-w)+S(a,b+1)*(1-q)*w+S(a+1,b+1)*q*w;r=30+r*(200/255)}
   let l=1;if(o.sombra)l=1-o.sombra*Math.min(1,Math.max(0,(x/W+y/H)/1.3));if(o.corte&&x>W*.55)l*=1-o.corte;r=r*l+(rnd()*(o.ruido||0));d.data[i]=d.data[i+1]=d.data[i+2]=r;d.data[i+3]=255}
  cx.putImageData(d,0,0);const b=await new Promise(z=>out.toBlob(z,'image/jpeg',.85));return new File([b],'foto.jpg',{type:'image/jpeg'})},
 /* marcas de un estudiante: lista, versión, respuestas por pregunta original (id->opción original o 'V'/'F') */
 marcasDe(H,v,lista,resp,pg=0){const m=[];if(lista!=null){m.push([HG.numX+Math.floor(lista/10)*HG.numDx,HG.decY],[HG.numX+(lista%10)*HG.numDx,HG.uniY])}
  const ver=(window.versionDeHoja||((h,x)=>versionPrueba(h.qs,x)))(H,v);ver.forEach((q,i)=>{if(Math.floor(i/HOJA_PAG)!==pg)return;const p=hojaPos(i),r=resp[q.id];if(r==null)return;(Array.isArray(r)?r:[r]).forEach(z=>{const k=q.tipo==='mc'?q.perm.indexOf(z):z==='V'?0:1;m.push([p.x+12+k*HG.opDx,p.y])})});return m}
};
