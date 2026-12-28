/* ============================================================
   Eventos de las herramientas nuevas
   ============================================================ */
function bindNuevas(){
  initMenus();
  $("modo-desc").textContent = MODO_DESC[state.modo];
  document.querySelectorAll("[data-tabs] [data-tab]").forEach(b => b.addEventListener("click", () => setTab(b.closest("[data-tabs]").dataset.tabs, b.dataset.tab)));
  $("btn-rutinas").addEventListener("click", () => abrirBanco("rutinas"));
  $("btn-ia").addEventListener("click", () => abrirBanco("ia"));
  $("btn-ppi").addEventListener("click", async () => { if (!(await exigirPIN())) return; PRUI.ab = {}; if (!PRUI.ap.length && !PRUI.o && !PRUI.r && !PRUI.ed) PRUI.id = ""; renderPPI(); abrirDialogo("ppi"); });
  $("btn-ayuda").addEventListener("click", () => abrirDialogo("ayuda"));
  $("empezar").addEventListener("click", () => $("btn-nueva").click());
  document.querySelectorAll("[data-rutf]").forEach(b => b.addEventListener("click", () => { state.rutFiltro = b.dataset.rutf; renderRutinas(); }));
  bindRu();
  ["rut-list", "ia-list"].forEach(id => $(id).addEventListener("click", e => {
    const a = e.target.closest("[data-rutadd]"), g = e.target.closest("[data-rutbanco]");
    const r = rutinaPorId((a || g || {}).dataset ? (a || g).dataset.rutadd || (a || g).dataset.rutbanco : "");
    if (!r) return;
    const texto = fill([r.c], temaParaRutina())[0];
    if (a){ const sel = `[data-rutadd="${r.id}"]`; ruAgregar($("rd-" + r.id).value, texto, () => { ruRepintar(); ruFoco(sel); }); }
    else ruAlBanco(texto, r.n);
  }));
  /* PPI */
  const crearPPI = () => { const l = ppiLeer(), p = ppiNuevo(); l.unshift(p); if (ppiGuardar(l)){ state.ppiSel = p.id; PRUI.ab = {0:true, reg:false}; renderPPI(); const e = $("ppi-est"); if (e) e.focus(); } };
  $("ppi-crear").addEventListener("click", crearPPI);
  $("ppi-nuevo").addEventListener("click", crearPPI);
  const ppiFoco = () => { const h = document.querySelector("#ppi-cab .sal-t"); if (h) h.focus(); };
  $("ppi-otros").addEventListener("click", e => { const b = e.target.closest("[data-ppiver]"); if (!b) return; state.ppiSel = b.dataset.ppiver; PRUI.ab = {}; renderPPI(); $("ppi-cuerpo").scrollTop = 0; $("ppi").scrollTop = 0; ppiFoco(); });
  $("ppi").addEventListener("toggle", e => { const g = e.target.dataset && e.target.dataset.ppig; if (g && e.target.isConnected){ PRUI.ab[g] = e.target.open; if (e.target.open) growAll(e.target); } }, true);
  $("ppi-form").addEventListener("change", e => { if (e.target.dataset.ppik === "ajustes") renderPPIReg(); });
  $("ppi-borrar").addEventListener("click", () => {
    const p = ppiActual();
    if (!p) return;
    const l = ppiLeer(), i = l.findIndex(x => x.id === p.id);
    ppiGuardar(l.filter(x => x.id !== p.id)); state.ppiSel = ""; PRUI.ab = {}; renderPPI(); if ($("ppi-cuerpo").hidden) $("ppi-crear").focus(); else ppiFoco();
    toast("PPI borrado.", {label:"Deshacer", fn:() => { const m = ppiLeer(); m.splice(Math.min(i, m.length), 0, p); ppiGuardar(m); state.ppiSel = p.id; renderPPI(); }});
  });
  $("ppi-form").addEventListener("input", e => { const k = e.target.dataset.ppik; if (k){ ppiCambio(k, e.target.value); grow(e.target); } });
  $("ppi-form").addEventListener("click", e => {
    const c = e.target.closest("[data-ppicfg]");
    if (c){ const on = c.getAttribute("aria-pressed") !== "true"; c.setAttribute("aria-pressed", String(on)); ppiCambio("config", [...document.querySelectorAll("[data-ppicfg]")].filter(b => b.getAttribute("aria-pressed") === "true").map(b => b.dataset.ppicfg)); return; }
    if (e.target.id === "ppi-traer"){
      const t = val("contenidos");
      if (!t){ toast("La planificación abierta no tiene contenidos."); return; }
      $("ppi-saberes").value = t; ppiCambio("saberes", t); grow($("ppi-saberes")); toast("Contenidos traídos. Priorizá los que correspondan.");
    }
  });
  $("ppi-ver").addEventListener("click", () => {
    const box = $("ppi-prev"); box.hidden = !box.hidden;
    $("ppi-ver").textContent = box.hidden ? "Ver cómo queda" : "Ocultar el documento";
    $("ppi-ver").setAttribute("aria-expanded", String(!box.hidden));
    renderPPIPrev(); if (!box.hidden) box.scrollIntoView({block:"nearest"});
  });
  $("ppi-word").addEventListener("click", () => descargarPPI("docx"));
  $("ppi-pdf").addEventListener("click", () => descargarPPI("pdf"));
  ["ppi", "ayuda"].forEach(id => {
    $(id).addEventListener("close", () => { $("app").appendChild($("toast")); });
    $(id).addEventListener("click", e => { if (e.target === $(id)) cerrarDialogo(id); });
  });
  $("form-secs").addEventListener("click", e => {
    if (e.target.closest("#opc-toggle")){
      state.opcAbiertas = !state.opcAbiertas;
      aplicarOpc(); guardarPref();
      if (state.opcAbiertas) document.querySelector("details.sec.opc:not([hidden])")?.scrollIntoView({behavior:"smooth", block:"start"});
    }
  });
}
function aplicarOpc(){
  const on = !!state.opcAbiertas;
  $("app").dataset.opc = on ? "si" : "no";
  const b = $("opc-toggle");
  if (b){ b.setAttribute("aria-expanded", String(on)); b.querySelector("span").textContent = on ? "Ocultar las opciones" : "Mostrar las opciones"; }
}

/* Generador de códigos QR: qrcode-generator 1.4.4, (c) Kazuhiko Arase, licencia MIT */
const QR_LIB = (function(){ var qrcode=function(){var t=function(t,r){var e=t,n=g[r],o=null,i=0,a=null,u=[],f={},c=function(t,r){o=function(t){for(var r=new Array(t),e=0;e<t;e+=1){r[e]=new Array(t);for(var n=0;n<t;n+=1)r[e][n]=null}return r}(i=4*e+17),l(0,0),l(i-7,0),l(0,i-7),s(),h(),d(t,r),e>=7&&v(t),null==a&&(a=p(e,n,u)),w(a,r)},l=function(t,r){for(var e=-1;e<=7;e+=1)if(!(t+e<=-1||i<=t+e))for(var n=-1;n<=7;n+=1)r+n<=-1||i<=r+n||(o[t+e][r+n]=0<=e&&e<=6&&(0==n||6==n)||0<=n&&n<=6&&(0==e||6==e)||2<=e&&e<=4&&2<=n&&n<=4)},h=function(){for(var t=8;t<i-8;t+=1)null==o[t][6]&&(o[t][6]=t%2==0);for(var r=8;r<i-8;r+=1)null==o[6][r]&&(o[6][r]=r%2==0)},s=function(){for(var t=B.getPatternPosition(e),r=0;r<t.length;r+=1)for(var n=0;n<t.length;n+=1){var i=t[r],a=t[n];if(null==o[i][a])for(var u=-2;u<=2;u+=1)for(var f=-2;f<=2;f+=1)o[i+u][a+f]=-2==u||2==u||-2==f||2==f||0==u&&0==f}},v=function(t){for(var r=B.getBCHTypeNumber(e),n=0;n<18;n+=1){var a=!t&&1==(r>>n&1);o[Math.floor(n/3)][n%3+i-8-3]=a}for(n=0;n<18;n+=1){a=!t&&1==(r>>n&1);o[n%3+i-8-3][Math.floor(n/3)]=a}},d=function(t,r){for(var e=n<<3|r,a=B.getBCHTypeInfo(e),u=0;u<15;u+=1){var f=!t&&1==(a>>u&1);u<6?o[u][8]=f:u<8?o[u+1][8]=f:o[i-15+u][8]=f}for(u=0;u<15;u+=1){f=!t&&1==(a>>u&1);u<8?o[8][i-u-1]=f:u<9?o[8][15-u-1+1]=f:o[8][15-u-1]=f}o[i-8][8]=!t},w=function(t,r){for(var e=-1,n=i-1,a=7,u=0,f=B.getMaskFunction(r),c=i-1;c>0;c-=2)for(6==c&&(c-=1);;){for(var g=0;g<2;g+=1)if(null==o[n][c-g]){var l=!1;u<t.length&&(l=1==(t[u]>>>a&1)),f(n,c-g)&&(l=!l),o[n][c-g]=l,-1==(a-=1)&&(u+=1,a=7)}if((n+=e)<0||i<=n){n-=e,e=-e;break}}},p=function(t,r,e){for(var n=A.getRSBlocks(t,r),o=b(),i=0;i<e.length;i+=1){var a=e[i];o.put(a.getMode(),4),o.put(a.getLength(),B.getLengthInBits(a.getMode(),t)),a.write(o)}var u=0;for(i=0;i<n.length;i+=1)u+=n[i].dataCount;if(o.getLengthInBits()>8*u)throw"code length overflow. ("+o.getLengthInBits()+">"+8*u+")";for(o.getLengthInBits()+4<=8*u&&o.put(0,4);o.getLengthInBits()%8!=0;)o.putBit(!1);for(;!(o.getLengthInBits()>=8*u||(o.put(236,8),o.getLengthInBits()>=8*u));)o.put(17,8);return function(t,r){for(var e=0,n=0,o=0,i=new Array(r.length),a=new Array(r.length),u=0;u<r.length;u+=1){var f=r[u].dataCount,c=r[u].totalCount-f;n=Math.max(n,f),o=Math.max(o,c),i[u]=new Array(f);for(var g=0;g<i[u].length;g+=1)i[u][g]=255&t.getBuffer()[g+e];e+=f;var l=B.getErrorCorrectPolynomial(c),h=k(i[u],l.getLength()-1).mod(l);for(a[u]=new Array(l.getLength()-1),g=0;g<a[u].length;g+=1){var s=g+h.getLength()-a[u].length;a[u][g]=s>=0?h.getAt(s):0}}var v=0;for(g=0;g<r.length;g+=1)v+=r[g].totalCount;var d=new Array(v),w=0;for(g=0;g<n;g+=1)for(u=0;u<r.length;u+=1)g<i[u].length&&(d[w]=i[u][g],w+=1);for(g=0;g<o;g+=1)for(u=0;u<r.length;u+=1)g<a[u].length&&(d[w]=a[u][g],w+=1);return d}(o,n)};f.addData=function(t,r){var e=null;switch(r=r||"Byte"){case"Numeric":e=M(t);break;case"Alphanumeric":e=x(t);break;case"Byte":e=m(t);break;case"Kanji":e=L(t);break;default:throw"mode:"+r}u.push(e),a=null},f.isDark=function(t,r){if(t<0||i<=t||r<0||i<=r)throw t+","+r;return o[t][r]},f.getModuleCount=function(){return i},f.make=function(){if(e<1){for(var t=1;t<40;t++){for(var r=A.getRSBlocks(t,n),o=b(),i=0;i<u.length;i++){var a=u[i];o.put(a.getMode(),4),o.put(a.getLength(),B.getLengthInBits(a.getMode(),t)),a.write(o)}var g=0;for(i=0;i<r.length;i++)g+=r[i].dataCount;if(o.getLengthInBits()<=8*g)break}e=t}c(!1,function(){for(var t=0,r=0,e=0;e<8;e+=1){c(!0,e);var n=B.getLostPoint(f);(0==e||t>n)&&(t=n,r=e)}return r}())},f.createTableTag=function(t,r){t=t||2;var e="";e+='<table style="',e+=" border-width: 0px; border-style: none;",e+=" border-collapse: collapse;",e+=" padding: 0px; margin: "+(r=void 0===r?4*t:r)+"px;",e+='">',e+="<tbody>";for(var n=0;n<f.getModuleCount();n+=1){e+="<tr>";for(var o=0;o<f.getModuleCount();o+=1)e+='<td style="',e+=" border-width: 0px; border-style: none;",e+=" border-collapse: collapse;",e+=" padding: 0px; margin: 0px;",e+=" width: "+t+"px;",e+=" height: "+t+"px;",e+=" background-color: ",e+=f.isDark(n,o)?"#000000":"#ffffff",e+=";",e+='"/>';e+="</tr>"}return e+="</tbody>",e+="</table>"},f.createSvgTag=function(t,r,e,n){var o={};"object"==typeof arguments[0]&&(t=(o=arguments[0]).cellSize,r=o.margin,e=o.alt,n=o.title),t=t||2,r=void 0===r?4*t:r,(e="string"==typeof e?{text:e}:e||{}).text=e.text||null,e.id=e.text?e.id||"qrcode-description":null,(n="string"==typeof n?{text:n}:n||{}).text=n.text||null,n.id=n.text?n.id||"qrcode-title":null;var i,a,u,c,g=f.getModuleCount()*t+2*r,l="";for(c="l"+t+",0 0,"+t+" -"+t+",0 0,-"+t+"z ",l+='<svg version="1.1" xmlns="http://www.w3.org/2000/svg"',l+=o.scalable?"":' width="'+g+'px" height="'+g+'px"',l+=' viewBox="0 0 '+g+" "+g+'" ',l+=' preserveAspectRatio="xMinYMin meet"',l+=n.text||e.text?' role="img" aria-labelledby="'+y([n.id,e.id].join(" ").trim())+'"':"",l+=">",l+=n.text?'<title id="'+y(n.id)+'">'+y(n.text)+"</title>":"",l+=e.text?'<description id="'+y(e.id)+'">'+y(e.text)+"</description>":"",l+='<rect width="100%" height="100%" fill="white" cx="0" cy="0"/>',l+='<path d="',a=0;a<f.getModuleCount();a+=1)for(u=a*t+r,i=0;i<f.getModuleCount();i+=1)f.isDark(a,i)&&(l+="M"+(i*t+r)+","+u+c);return l+='" stroke="transparent" fill="black"/>',l+="</svg>"},f.createDataURL=function(t,r){t=t||2,r=void 0===r?4*t:r;var e=f.getModuleCount()*t+2*r,n=r,o=e-r;return I(e,e,(function(r,e){if(n<=r&&r<o&&n<=e&&e<o){var i=Math.floor((r-n)/t),a=Math.floor((e-n)/t);return f.isDark(a,i)?0:1}return 1}))},f.createImgTag=function(t,r,e){t=t||2,r=void 0===r?4*t:r;var n=f.getModuleCount()*t+2*r,o="";return o+="<img",o+=' src="',o+=f.createDataURL(t,r),o+='"',o+=' width="',o+=n,o+='"',o+=' height="',o+=n,o+='"',e&&(o+=' alt="',o+=y(e),o+='"'),o+="/>"};var y=function(t){for(var r="",e=0;e<t.length;e+=1){var n=t.charAt(e);switch(n){case"<":r+="&lt;";break;case">":r+="&gt;";break;case"&":r+="&amp;";break;case'"':r+="&quot;";break;default:r+=n}}return r};return f.createASCII=function(t,r){if((t=t||1)<2)return function(t){t=void 0===t?2:t;var r,e,n,o,i,a=1*f.getModuleCount()+2*t,u=t,c=a-t,g={"██":"█","█ ":"▀"," █":"▄","  ":" "},l={"██":"▀","█ ":"▀"," █":" ","  ":" "},h="";for(r=0;r<a;r+=2){for(n=Math.floor((r-u)/1),o=Math.floor((r+1-u)/1),e=0;e<a;e+=1)i="█",u<=e&&e<c&&u<=r&&r<c&&f.isDark(n,Math.floor((e-u)/1))&&(i=" "),u<=e&&e<c&&u<=r+1&&r+1<c&&f.isDark(o,Math.floor((e-u)/1))?i+=" ":i+="█",h+=t<1&&r+1>=c?l[i]:g[i];h+="\n"}return a%2&&t>0?h.substring(0,h.length-a-1)+Array(a+1).join("▀"):h.substring(0,h.length-1)}(r);t-=1,r=void 0===r?2*t:r;var e,n,o,i,a=f.getModuleCount()*t+2*r,u=r,c=a-r,g=Array(t+1).join("██"),l=Array(t+1).join("  "),h="",s="";for(e=0;e<a;e+=1){for(o=Math.floor((e-u)/t),s="",n=0;n<a;n+=1)i=1,u<=n&&n<c&&u<=e&&e<c&&f.isDark(o,Math.floor((n-u)/t))&&(i=0),s+=i?g:l;for(o=0;o<t;o+=1)h+=s+"\n"}return h.substring(0,h.length-1)},f.renderTo2dContext=function(t,r){r=r||2;for(var e=f.getModuleCount(),n=0;n<e;n++)for(var o=0;o<e;o++)t.fillStyle=f.isDark(n,o)?"black":"white",t.fillRect(n*r,o*r,r,r)},f};t.stringToBytes=(t.stringToBytesFuncs={default:function(t){for(var r=[],e=0;e<t.length;e+=1){var n=t.charCodeAt(e);r.push(255&n)}return r}}).default,t.createStringToBytes=function(t,r){var e=function(){for(var e=S(t),n=function(){var t=e.read();if(-1==t)throw"eof";return t},o=0,i={};;){var a=e.read();if(-1==a)break;var u=n(),f=n()<<8|n();i[String.fromCharCode(a<<8|u)]=f,o+=1}if(o!=r)throw o+" != "+r;return i}(),n="?".charCodeAt(0);return function(t){for(var r=[],o=0;o<t.length;o+=1){var i=t.charCodeAt(o);if(i<128)r.push(i);else{var a=e[t.charAt(o)];"number"==typeof a?(255&a)==a?r.push(a):(r.push(a>>>8),r.push(255&a)):r.push(n)}}return r}};var r,e,n,o,i,a=1,u=2,f=4,c=8,g={L:1,M:0,Q:3,H:2},l=0,h=1,s=2,v=3,d=4,w=5,p=6,y=7,B=(r=[[],[6,18],[6,22],[6,26],[6,30],[6,34],[6,22,38],[6,24,42],[6,26,46],[6,28,50],[6,30,54],[6,32,58],[6,34,62],[6,26,46,66],[6,26,48,70],[6,26,50,74],[6,30,54,78],[6,30,56,82],[6,30,58,86],[6,34,62,90],[6,28,50,72,94],[6,26,50,74,98],[6,30,54,78,102],[6,28,54,80,106],[6,32,58,84,110],[6,30,58,86,114],[6,34,62,90,118],[6,26,50,74,98,122],[6,30,54,78,102,126],[6,26,52,78,104,130],[6,30,56,82,108,134],[6,34,60,86,112,138],[6,30,58,86,114,142],[6,34,62,90,118,146],[6,30,54,78,102,126,150],[6,24,50,76,102,128,154],[6,28,54,80,106,132,158],[6,32,58,84,110,136,162],[6,26,54,82,110,138,166],[6,30,58,86,114,142,170]],e=1335,n=7973,i=function(t){for(var r=0;0!=t;)r+=1,t>>>=1;return r},(o={}).getBCHTypeInfo=function(t){for(var r=t<<10;i(r)-i(e)>=0;)r^=e<<i(r)-i(e);return 21522^(t<<10|r)},o.getBCHTypeNumber=function(t){for(var r=t<<12;i(r)-i(n)>=0;)r^=n<<i(r)-i(n);return t<<12|r},o.getPatternPosition=function(t){return r[t-1]},o.getMaskFunction=function(t){switch(t){case l:return function(t,r){return(t+r)%2==0};case h:return function(t,r){return t%2==0};case s:return function(t,r){return r%3==0};case v:return function(t,r){return(t+r)%3==0};case d:return function(t,r){return(Math.floor(t/2)+Math.floor(r/3))%2==0};case w:return function(t,r){return t*r%2+t*r%3==0};case p:return function(t,r){return(t*r%2+t*r%3)%2==0};case y:return function(t,r){return(t*r%3+(t+r)%2)%2==0};default:throw"bad maskPattern:"+t}},o.getErrorCorrectPolynomial=function(t){for(var r=k([1],0),e=0;e<t;e+=1)r=r.multiply(k([1,C.gexp(e)],0));return r},o.getLengthInBits=function(t,r){if(1<=r&&r<10)switch(t){case a:return 10;case u:return 9;case f:case c:return 8;default:throw"mode:"+t}else if(r<27)switch(t){case a:return 12;case u:return 11;case f:return 16;case c:return 10;default:throw"mode:"+t}else{if(!(r<41))throw"type:"+r;switch(t){case a:return 14;case u:return 13;case f:return 16;case c:return 12;default:throw"mode:"+t}}},o.getLostPoint=function(t){for(var r=t.getModuleCount(),e=0,n=0;n<r;n+=1)for(var o=0;o<r;o+=1){for(var i=0,a=t.isDark(n,o),u=-1;u<=1;u+=1)if(!(n+u<0||r<=n+u))for(var f=-1;f<=1;f+=1)o+f<0||r<=o+f||0==u&&0==f||a==t.isDark(n+u,o+f)&&(i+=1);i>5&&(e+=3+i-5)}for(n=0;n<r-1;n+=1)for(o=0;o<r-1;o+=1){var c=0;t.isDark(n,o)&&(c+=1),t.isDark(n+1,o)&&(c+=1),t.isDark(n,o+1)&&(c+=1),t.isDark(n+1,o+1)&&(c+=1),0!=c&&4!=c||(e+=3)}for(n=0;n<r;n+=1)for(o=0;o<r-6;o+=1)t.isDark(n,o)&&!t.isDark(n,o+1)&&t.isDark(n,o+2)&&t.isDark(n,o+3)&&t.isDark(n,o+4)&&!t.isDark(n,o+5)&&t.isDark(n,o+6)&&(e+=40);for(o=0;o<r;o+=1)for(n=0;n<r-6;n+=1)t.isDark(n,o)&&!t.isDark(n+1,o)&&t.isDark(n+2,o)&&t.isDark(n+3,o)&&t.isDark(n+4,o)&&!t.isDark(n+5,o)&&t.isDark(n+6,o)&&(e+=40);var g=0;for(o=0;o<r;o+=1)for(n=0;n<r;n+=1)t.isDark(n,o)&&(g+=1);return e+=Math.abs(100*g/r/r-50)/5*10},o),C=function(){for(var t=new Array(256),r=new Array(256),e=0;e<8;e+=1)t[e]=1<<e;for(e=8;e<256;e+=1)t[e]=t[e-4]^t[e-5]^t[e-6]^t[e-8];for(e=0;e<255;e+=1)r[t[e]]=e;var n={glog:function(t){if(t<1)throw"glog("+t+")";return r[t]},gexp:function(r){for(;r<0;)r+=255;for(;r>=256;)r-=255;return t[r]}};return n}();function k(t,r){if(void 0===t.length)throw t.length+"/"+r;var e=function(){for(var e=0;e<t.length&&0==t[e];)e+=1;for(var n=new Array(t.length-e+r),o=0;o<t.length-e;o+=1)n[o]=t[o+e];return n}(),n={getAt:function(t){return e[t]},getLength:function(){return e.length},multiply:function(t){for(var r=new Array(n.getLength()+t.getLength()-1),e=0;e<n.getLength();e+=1)for(var o=0;o<t.getLength();o+=1)r[e+o]^=C.gexp(C.glog(n.getAt(e))+C.glog(t.getAt(o)));return k(r,0)},mod:function(t){if(n.getLength()-t.getLength()<0)return n;for(var r=C.glog(n.getAt(0))-C.glog(t.getAt(0)),e=new Array(n.getLength()),o=0;o<n.getLength();o+=1)e[o]=n.getAt(o);for(o=0;o<t.getLength();o+=1)e[o]^=C.gexp(C.glog(t.getAt(o))+r);return k(e,0).mod(t)}};return n}var A=function(){var t=[[1,26,19],[1,26,16],[1,26,13],[1,26,9],[1,44,34],[1,44,28],[1,44,22],[1,44,16],[1,70,55],[1,70,44],[2,35,17],[2,35,13],[1,100,80],[2,50,32],[2,50,24],[4,25,9],[1,134,108],[2,67,43],[2,33,15,2,34,16],[2,33,11,2,34,12],[2,86,68],[4,43,27],[4,43,19],[4,43,15],[2,98,78],[4,49,31],[2,32,14,4,33,15],[4,39,13,1,40,14],[2,121,97],[2,60,38,2,61,39],[4,40,18,2,41,19],[4,40,14,2,41,15],[2,146,116],[3,58,36,2,59,37],[4,36,16,4,37,17],[4,36,12,4,37,13],[2,86,68,2,87,69],[4,69,43,1,70,44],[6,43,19,2,44,20],[6,43,15,2,44,16],[4,101,81],[1,80,50,4,81,51],[4,50,22,4,51,23],[3,36,12,8,37,13],[2,116,92,2,117,93],[6,58,36,2,59,37],[4,46,20,6,47,21],[7,42,14,4,43,15],[4,133,107],[8,59,37,1,60,38],[8,44,20,4,45,21],[12,33,11,4,34,12],[3,145,115,1,146,116],[4,64,40,5,65,41],[11,36,16,5,37,17],[11,36,12,5,37,13],[5,109,87,1,110,88],[5,65,41,5,66,42],[5,54,24,7,55,25],[11,36,12,7,37,13],[5,122,98,1,123,99],[7,73,45,3,74,46],[15,43,19,2,44,20],[3,45,15,13,46,16],[1,135,107,5,136,108],[10,74,46,1,75,47],[1,50,22,15,51,23],[2,42,14,17,43,15],[5,150,120,1,151,121],[9,69,43,4,70,44],[17,50,22,1,51,23],[2,42,14,19,43,15],[3,141,113,4,142,114],[3,70,44,11,71,45],[17,47,21,4,48,22],[9,39,13,16,40,14],[3,135,107,5,136,108],[3,67,41,13,68,42],[15,54,24,5,55,25],[15,43,15,10,44,16],[4,144,116,4,145,117],[17,68,42],[17,50,22,6,51,23],[19,46,16,6,47,17],[2,139,111,7,140,112],[17,74,46],[7,54,24,16,55,25],[34,37,13],[4,151,121,5,152,122],[4,75,47,14,76,48],[11,54,24,14,55,25],[16,45,15,14,46,16],[6,147,117,4,148,118],[6,73,45,14,74,46],[11,54,24,16,55,25],[30,46,16,2,47,17],[8,132,106,4,133,107],[8,75,47,13,76,48],[7,54,24,22,55,25],[22,45,15,13,46,16],[10,142,114,2,143,115],[19,74,46,4,75,47],[28,50,22,6,51,23],[33,46,16,4,47,17],[8,152,122,4,153,123],[22,73,45,3,74,46],[8,53,23,26,54,24],[12,45,15,28,46,16],[3,147,117,10,148,118],[3,73,45,23,74,46],[4,54,24,31,55,25],[11,45,15,31,46,16],[7,146,116,7,147,117],[21,73,45,7,74,46],[1,53,23,37,54,24],[19,45,15,26,46,16],[5,145,115,10,146,116],[19,75,47,10,76,48],[15,54,24,25,55,25],[23,45,15,25,46,16],[13,145,115,3,146,116],[2,74,46,29,75,47],[42,54,24,1,55,25],[23,45,15,28,46,16],[17,145,115],[10,74,46,23,75,47],[10,54,24,35,55,25],[19,45,15,35,46,16],[17,145,115,1,146,116],[14,74,46,21,75,47],[29,54,24,19,55,25],[11,45,15,46,46,16],[13,145,115,6,146,116],[14,74,46,23,75,47],[44,54,24,7,55,25],[59,46,16,1,47,17],[12,151,121,7,152,122],[12,75,47,26,76,48],[39,54,24,14,55,25],[22,45,15,41,46,16],[6,151,121,14,152,122],[6,75,47,34,76,48],[46,54,24,10,55,25],[2,45,15,64,46,16],[17,152,122,4,153,123],[29,74,46,14,75,47],[49,54,24,10,55,25],[24,45,15,46,46,16],[4,152,122,18,153,123],[13,74,46,32,75,47],[48,54,24,14,55,25],[42,45,15,32,46,16],[20,147,117,4,148,118],[40,75,47,7,76,48],[43,54,24,22,55,25],[10,45,15,67,46,16],[19,148,118,6,149,119],[18,75,47,31,76,48],[34,54,24,34,55,25],[20,45,15,61,46,16]],r=function(t,r){var e={};return e.totalCount=t,e.dataCount=r,e},e={};return e.getRSBlocks=function(e,n){var o=function(r,e){switch(e){case g.L:return t[4*(r-1)+0];case g.M:return t[4*(r-1)+1];case g.Q:return t[4*(r-1)+2];case g.H:return t[4*(r-1)+3];default:return}}(e,n);if(void 0===o)throw"bad rs block @ typeNumber:"+e+"/errorCorrectionLevel:"+n;for(var i=o.length/3,a=[],u=0;u<i;u+=1)for(var f=o[3*u+0],c=o[3*u+1],l=o[3*u+2],h=0;h<f;h+=1)a.push(r(c,l));return a},e}(),b=function(){var t=[],r=0,e={getBuffer:function(){return t},getAt:function(r){var e=Math.floor(r/8);return 1==(t[e]>>>7-r%8&1)},put:function(t,r){for(var n=0;n<r;n+=1)e.putBit(1==(t>>>r-n-1&1))},getLengthInBits:function(){return r},putBit:function(e){var n=Math.floor(r/8);t.length<=n&&t.push(0),e&&(t[n]|=128>>>r%8),r+=1}};return e},M=function(t){var r=a,e=t,n={getMode:function(){return r},getLength:function(t){return e.length},write:function(t){for(var r=e,n=0;n+2<r.length;)t.put(o(r.substring(n,n+3)),10),n+=3;n<r.length&&(r.length-n==1?t.put(o(r.substring(n,n+1)),4):r.length-n==2&&t.put(o(r.substring(n,n+2)),7))}},o=function(t){for(var r=0,e=0;e<t.length;e+=1)r=10*r+i(t.charAt(e));return r},i=function(t){if("0"<=t&&t<="9")return t.charCodeAt(0)-"0".charCodeAt(0);throw"illegal char :"+t};return n},x=function(t){var r=u,e=t,n={getMode:function(){return r},getLength:function(t){return e.length},write:function(t){for(var r=e,n=0;n+1<r.length;)t.put(45*o(r.charAt(n))+o(r.charAt(n+1)),11),n+=2;n<r.length&&t.put(o(r.charAt(n)),6)}},o=function(t){if("0"<=t&&t<="9")return t.charCodeAt(0)-"0".charCodeAt(0);if("A"<=t&&t<="Z")return t.charCodeAt(0)-"A".charCodeAt(0)+10;switch(t){case" ":return 36;case"$":return 37;case"%":return 38;case"*":return 39;case"+":return 40;case"-":return 41;case".":return 42;case"/":return 43;case":":return 44;default:throw"illegal char :"+t}};return n},m=function(r){var e=f,n=t.stringToBytes(r),o={getMode:function(){return e},getLength:function(t){return n.length},write:function(t){for(var r=0;r<n.length;r+=1)t.put(n[r],8)}};return o},L=function(r){var e=c,n=t.stringToBytesFuncs.SJIS;if(!n)throw"sjis not supported.";!function(t,r){var e=n("友");if(2!=e.length||38726!=(e[0]<<8|e[1]))throw"sjis not supported."}();var o=n(r),i={getMode:function(){return e},getLength:function(t){return~~(o.length/2)},write:function(t){for(var r=o,e=0;e+1<r.length;){var n=(255&r[e])<<8|255&r[e+1];if(33088<=n&&n<=40956)n-=33088;else{if(!(57408<=n&&n<=60351))throw"illegal char at "+(e+1)+"/"+n;n-=49472}n=192*(n>>>8&255)+(255&n),t.put(n,13),e+=2}if(e<r.length)throw"illegal char at "+(e+1)}};return i},D=function(){var t=[],r={writeByte:function(r){t.push(255&r)},writeShort:function(t){r.writeByte(t),r.writeByte(t>>>8)},writeBytes:function(t,e,n){e=e||0,n=n||t.length;for(var o=0;o<n;o+=1)r.writeByte(t[o+e])},writeString:function(t){for(var e=0;e<t.length;e+=1)r.writeByte(t.charCodeAt(e))},toByteArray:function(){return t},toString:function(){var r="";r+="[";for(var e=0;e<t.length;e+=1)e>0&&(r+=","),r+=t[e];return r+="]"}};return r},S=function(t){var r=t,e=0,n=0,o=0,i={read:function(){for(;o<8;){if(e>=r.length){if(0==o)return-1;throw"unexpected end of file./"+o}var t=r.charAt(e);if(e+=1,"="==t)return o=0,-1;t.match(/^\s$/)||(n=n<<6|a(t.charCodeAt(0)),o+=6)}var i=n>>>o-8&255;return o-=8,i}},a=function(t){if(65<=t&&t<=90)return t-65;if(97<=t&&t<=122)return t-97+26;if(48<=t&&t<=57)return t-48+52;if(43==t)return 62;if(47==t)return 63;throw"c:"+t};return i},I=function(t,r,e){for(var n=function(t,r){var e=t,n=r,o=new Array(t*r),i={setPixel:function(t,r,n){o[r*e+t]=n},write:function(t){t.writeString("GIF87a"),t.writeShort(e),t.writeShort(n),t.writeByte(128),t.writeByte(0),t.writeByte(0),t.writeByte(0),t.writeByte(0),t.writeByte(0),t.writeByte(255),t.writeByte(255),t.writeByte(255),t.writeString(","),t.writeShort(0),t.writeShort(0),t.writeShort(e),t.writeShort(n),t.writeByte(0);var r=a(2);t.writeByte(2);for(var o=0;r.length-o>255;)t.writeByte(255),t.writeBytes(r,o,255),o+=255;t.writeByte(r.length-o),t.writeBytes(r,o,r.length-o),t.writeByte(0),t.writeString(";")}},a=function(t){for(var r=1<<t,e=1+(1<<t),n=t+1,i=u(),a=0;a<r;a+=1)i.add(String.fromCharCode(a));i.add(String.fromCharCode(r)),i.add(String.fromCharCode(e));var f,c,g,l=D(),h=(f=l,c=0,g=0,{write:function(t,r){if(t>>>r!=0)throw"length over";for(;c+r>=8;)f.writeByte(255&(t<<c|g)),r-=8-c,t>>>=8-c,g=0,c=0;g|=t<<c,c+=r},flush:function(){c>0&&f.writeByte(g)}});h.write(r,n);var s=0,v=String.fromCharCode(o[s]);for(s+=1;s<o.length;){var d=String.fromCharCode(o[s]);s+=1,i.contains(v+d)?v+=d:(h.write(i.indexOf(v),n),i.size()<4095&&(i.size()==1<<n&&(n+=1),i.add(v+d)),v=d)}return h.write(i.indexOf(v),n),h.write(e,n),h.flush(),l.toByteArray()},u=function(){var t={},r=0,e={add:function(n){if(e.contains(n))throw"dup key:"+n;t[n]=r,r+=1},size:function(){return r},indexOf:function(r){return t[r]},contains:function(r){return void 0!==t[r]}};return e};return i}(t,r),o=0;o<r;o+=1)for(var i=0;i<t;i+=1)n.setPixel(i,o,e(i,o));var a=D();n.write(a);for(var u=function(){var t=0,r=0,e=0,n="",o={},i=function(t){n+=String.fromCharCode(a(63&t))},a=function(t){if(t<0);else{if(t<26)return 65+t;if(t<52)return t-26+97;if(t<62)return t-52+48;if(62==t)return 43;if(63==t)return 47}throw"n:"+t};return o.writeByte=function(n){for(t=t<<8|255&n,r+=8,e+=1;r>=6;)i(t>>>r-6),r-=6},o.flush=function(){if(r>0&&(i(t<<6-r),t=0,r=0),e%3!=0)for(var o=3-e%3,a=0;a<o;a+=1)n+="="},o.toString=function(){return n},o}(),f=a.toByteArray(),c=0;c<f.length;c+=1)u.writeByte(f[c]);return u.flush(),"data:image/gif;base64,"+u};return t}();qrcode.stringToBytesFuncs["UTF-8"]=function(t){return function(t){for(var r=[],e=0;e<t.length;e++){var n=t.charCodeAt(e);n<128?r.push(n):n<2048?r.push(192|n>>6,128|63&n):n<55296||n>=57344?r.push(224|n>>12,128|n>>6&63,128|63&n):(e++,n=65536+((1023&n)<<10|1023&t.charCodeAt(e)),r.push(240|n>>18,128|n>>12&63,128|n>>6&63,128|63&n))}return r}(t)},function(t){"function"==typeof define&&define.amd?define([],t):"object"==typeof exports&&(module.exports=t())}((function(){return qrcode}));
return qrcode; })();

/* ============================================================
   Mi curso: cursos, lista, asistencia, notas por período, conducta,
   libro de temas, agenda, familias, cierre y entregas.
   Todo queda en este navegador (CURSOS_KEY) y en la copia de seguridad.
   ============================================================ */
const CURSOS_KEY = "planificador-cursos-v1";
const esNumC = v => v !== "" && v != null && !isNaN(parseFloat(String(v).replace(",", ".")));
const aNumC = v => parseFloat(String(v).replace(",", "."));
const nuevoIdC = p => (p || "x") + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
const coma = n => String(Math.round(n * 100) / 100).replace(".", ",");
const signo = n => (n > 0 ? "+" : n < 0 ? "−" : "") + coma(Math.abs(n));
const hoyIso = () => isoDe(new Date());
const fechaLarga = iso => { const d = fechaDe(iso); return d ? `${DIAS_SEM[d.getDay()]} ${d.getDate()} de ${MESES[d.getMonth()]}` : ""; };
const fechaCortaIso = iso => { const d = fechaDe(iso); return d ? `${pad2(d.getDate())}/${pad2(d.getMonth() + 1)}/${d.getFullYear()}` : ""; };

let CD = null;
function cdatos(){
  if (CD) return CD;
  try { const c = JSON.parse(localStorage.getItem(CURSOS_KEY) || "null"); CD = c && Array.isArray(c.cursos) ? c : null; } catch (e) { CD = null; }
  if (!CD){ CD = {cursos:[], sel:""}; migrarSeguimiento(CD); }
  return CD;
}
function cguardar(){
  try { localStorage.setItem(CURSOS_KEY, JSON.stringify(CD)); try { gdProgramar(); } catch (e) { logSilencioso(e); } return true; }
  catch (e) { toast("No queda espacio en este navegador. Descargá una copia de seguridad y borrá cursos o fotos viejas."); return false; }
}
function cursoSel(){ const d = cdatos(); return d.cursos.find(c => c.id === d.sel) || d.cursos[0] || null; }
function alumnosActivos(c){ return (c.alumnos || []).filter(a => !a.baja); }
function nombreCurso(c){ return [c.curso || "Curso sin nombre", nombreMateria(c.materia)].filter(Boolean).join(" · "); }

/* ---------- Ciclo lectivo de cada curso ---------- */
const cicloDe = c => /^\d{4}$/.test(String((c && c.ciclo) || "").trim()) ? +c.ciclo : 0;
/* El ciclo en uso: el año, o el siguiente si las clases terminaron y ya preparaste esos cursos */
function cicloVigente(){ const y = new Date().getFullYear(); return hoyIso() > finCiclo(y) && cdatos().cursos.some(c => cicloDe(c) === y + 1) ? y + 1 : y; }
/* Cursos de un año. Con «ultimos», si no hay ninguno devuelve los del ciclo más reciente. Un curso sin ciclo entra siempre */
function cursosDeAnio(y, ultimos){
  const T = cdatos().cursos || [];
  if (ultimos && !T.some(c => cicloDe(c) === y)) y = Math.max(0, ...T.map(cicloDe));
  return T.filter(c => !cicloDe(c) || cicloDe(c) === y);
}
function enClases(c){ const k = cicloDe(c), y = new Date().getFullYear(); return !k || (k === y && hoyIso() <= finCiclo(y)); }
const cicloSugerido = () => String(Math.max(+val("ciclo") || 0, new Date().getFullYear()));
function cicloAlDia(){ const e = $("ciclo"); if (e && /^\d{4}$/.test(e.value.trim())) e.value = cicloSugerido(); }
/* Pasar al ciclo nuevo: mismos cursos, escuelas, horarios y criterios, con la lista vacía. Los anteriores no se tocan */
const cicloAPreparar = () => { const y = new Date().getFullYear(); return hoyIso() > finCiclo(y) ? y + 1 : y; };
function cursosARenovar(y){
  const T = cdatos().cursos || [], ult = Math.max(0, ...T.map(cicloDe).filter(k => k < y)), clave = c => norm([c.curso, c.materia, c.escuela].join("|")), hay = new Set(T.filter(c => cicloDe(c) === y).map(clave));
  return ult ? T.filter(c => cicloDe(c) === ult && !hay.has(clave(c))) : [];
}
function renovarCursos(y, lista){
  const d = cdatos(), L = lista || cursosARenovar(y); if (!L.length) return;
  const sel = d.sel, copia = x => JSON.parse(JSON.stringify(x));
  const N = L.map(c => ({...cursoNuevo({...c, ciclo:String(y), alumnos:[], planes:[]}), escala:copia(c.escala || {max:10, aprob:6, redondeo:"entero"}), condApr:c.condApr || "promedio", limiteFaltas:c.limiteFaltas || 20, horario:copia(c.horario || []), condCfg:copia(c.condCfg || {usar:true, mas:0.25, menos:0.25, tope:1}), ...(c.ponderar ? {ponderar:c.ponderar} : {})}));
  d.cursos = [...N, ...d.cursos]; d.sel = N[0].id; CUR.creando = false; /* van primero: al buscar un curso por su nombre se encuentra el nuevo */
  Object.assign(CUR, {per:null, cierreP:null, entP:null, entCols:null, condAid:"", famAid:"", editTema:""});
  if (!cguardar()) return;
  const ver = () => { try { renderTuDia(); if ($("micurso").open) renderCurTab("config"); } catch (e) { logSilencioso(e); } }; ver();
  const ids = new Set(N.map(c => c.id));
  toast(`${N.length === 1 ? `${N[0].curso} ya está` : `${N.length} cursos ya están`} en el ciclo ${y}. Cargá la lista en Datos del curso.`, {label:"Deshacer", fn:() => { const D = cdatos(); D.cursos = D.cursos.filter(c => !ids.has(c.id)); D.sel = sel; cguardar(); ver(); }});
}

/* Régimen y períodos */
const REGIMENES = {trim:{n:3, nombre:"trimestre", plural:"trimestres"}, cuatri:{n:2, nombre:"cuatrimestre", plural:"cuatrimestres"}};
const ORD = ["1.er", "2.º", "3.er", "4.º"];
function nombrePeriodo(c, p){ return `${ORD[p] || (p + 1) + ".º"} ${REGIMENES[c.regimen || "trim"].nombre}`; }
function periodosDefault(ciclo, regimen){
  const y = +ciclo || new Date().getFullYear(), c = CAL[y] || {};
  const ini = c.inicio || c.inicioAprox || `${y}-03-02`, fin = c.fin || `${y}-12-15`;
  const sem = semanasLectivas(y);
  const finSemana = w => { const d = new Date(w); d.setDate(d.getDate() + 4); return isoDe(d); };
  if (regimen === "cuatri"){
    if (c.receso){
      const a = fechaDe(c.receso[0]); a.setDate(a.getDate() - 1);
      const b = fechaDe(c.receso[1]); b.setDate(b.getDate() + 1);
      while (b.getDay() === 0 || b.getDay() === 6) b.setDate(b.getDate() + 1);
      return [{ini, fin:isoDe(a)}, {ini:isoDe(b), fin}];
    }
    const k = Math.max(1, Math.round(sem.length / 2));
    return [{ini, fin:finSemana(sem[k - 1])}, {ini:isoDe(sem[k]), fin}];
  }
  const k1 = Math.max(1, Math.round(sem.length / 3)), k2 = Math.max(k1 + 1, Math.round(sem.length * 2 / 3));
  return [{ini, fin:finSemana(sem[k1 - 1])}, {ini:isoDe(sem[k1]), fin:finSemana(sem[k2 - 1])}, {ini:isoDe(sem[k2]), fin}];
}
function periodoDe(c, iso){
  const ps = c.periodos || [];
  if (!iso || !ps.length) return 0;
  for (let i = ps.length - 1; i >= 0; i--) if (iso >= ps[i].ini) return i;
  return 0;
}

function cursoNuevo(o){
  const regimen = o.regimen === "cuatri" ? "cuatri" : "trim", ciclo = o.ciclo || String(new Date().getFullYear());
  return {id:nuevoIdC("c"), curso:o.curso || "", materia:o.materia || "", anio:o.anio || "", ciclo, escuela:o.escuela || "", docente:o.docente || "",
    regimen, periodos:periodosDefault(ciclo, regimen), escala:{max:10, aprob:6, redondeo:"entero"}, condApr:"promedio", limiteFaltas:20,
    horario:[], alumnos:(o.alumnos || []).map(n => ({id:nuevoIdC("a"), n})), asis:{}, evals:[], notas:{}, coment:{}, rub:{}, per:{}, fin:{},
    cond:[], condCfg:{usar:true, mas:0.25, menos:0.25, tope:1}, temas:[], agenda:[], inf:{per:"", txt:{}}, recup:{}, previas:[], planes:o.planes || [], creado:Date.now()};
}

/* Migración desde la planilla anterior (una por planificación) */
function migrarSeguimiento(D){
  let viejo = {};
  try { viejo = JSON.parse(localStorage.getItem("planificador-seguimiento-v1") || "{}") || {}; } catch (e) { viejo = {}; }
  const lib = (() => { try { return libLeer(); } catch (e) { return []; } })();
  Object.entries(viejo).forEach(([planId, s]) => {
    if (!s || !Array.isArray(s.alumnos) || !s.alumnos.length) return;
    const e = lib.find(x => x.id === planId), v = (e && e.data && e.data.v) || {};
    const clave = norm((v.curso || "") + "|" + (v.materia || ""));
    let c = D.cursos.find(x => norm((x.curso || "") + "|" + (x.materia || "")) === clave && clave !== "|");
    if (!c){
      c = cursoNuevo({curso:v.curso || "Curso migrado", materia:v.materia, anio:v.anio, ciclo:v.ciclo, escuela:v.institucion, docente:v.docente, regimen:"trim", planes:e ? [planId] : []});
      c.migrado = true; D.cursos.push(c);
    } else if (e && !c.planes.includes(planId)) c.planes.push(planId);
    const ids = s.alumnos.map(n => { let a = c.alumnos.find(x => norm(x.n) === norm(n)); if (!a){ a = {id:nuevoIdC("a"), n}; c.alumnos.push(a); } return a.id; });
    const hoy = hoyIso();
    (s.cols || []).forEach(col => {
      if (col.tipo === "nota"){
        const ev = {id:nuevoIdC("e"), t:col.t, f:hoy, p:periodoDe(c, hoy)};
        c.evals.push(ev);
        ids.forEach((aid, i) => { const val0 = (s.vals || {})[`${i}:${col.id}`]; if (val0 != null && val0 !== ""){ (c.notas[aid] = c.notas[aid] || {})[ev.id] = val0; } });
      } else if (col.tipo === "asis"){
        const m = /\((\d{1,2})\/(\d{1,2})\)/.exec(col.t || "");
        const f = m ? `${v.ciclo || new Date().getFullYear()}-${pad2(+m[2])}-${pad2(+m[1])}` : "";
        if (!f) return;
        ids.forEach((aid, i) => { const val0 = (s.vals || {})[`${i}:${col.id}`]; if (val0){ (c.asis[f] = c.asis[f] || {})[aid] = val0; } });
      }
    });
    (s.cond || []).forEach(k => { if (ids[k.i]) c.cond.push({id:k.id || nuevoIdC("k"), aid:ids[k.i], f:k.f, tipo:k.tipo, t:k.t, ts:k.ts || Date.now()}); });
    if (s.condCfg) c.condCfg = {...c.condCfg, ...s.condCfg};
    if (s.inf){ c.inf.per = s.inf.per || ""; Object.entries(s.inf.txt || {}).forEach(([n, t]) => { const a = c.alumnos.find(x => norm(x.n) === norm(n)); if (a) c.inf.txt[a.id] = t; }); }
  });
  if (D.cursos.length){
    D.sel = D.cursos[0].id;
    try { localStorage.setItem(CURSOS_KEY, JSON.stringify(D)); } catch (e) { logSilencioso(e); }
  }
}

/* Cálculos de notas */
function redondear(c, x){
  const r = (c.escala || {}).redondeo || "entero";
  const red = y => Math.round(+y.toFixed(6)); /* 8,1 y 8,2 promedian 8,149999… en la máquina: sin esto redondeaba para abajo */
  return r === "medio" ? red(x * 2) / 2 : r === "decimal" ? red(x * 10) / 10 : red(x);
}
/* Una nota cuenta si es un número dentro de la escala del curso */
function notaOk(c, v){ return esNumC(v) && aNumC(v) >= 0 && aNumC(v) <= maxC(c); }
function malNota(c, v){ return esNumC(v) && !notaOk(c, v) ? ' aria-invalid="true"' : ""; }
function avisarNota(c, v){ if (malNota(c, v)) toast(`${v} está fuera de la escala de este curso (hasta ${coma(maxC(c))}): no se cuenta. La nota máxima se cambia en Datos del curso.`); }
const aprobC = c => +((c.escala || {}).aprob) || 6;
const maxC = c => +((c.escala || {}).max) || 10;
function limitar(c, x){ return Math.max(1, Math.min(maxC(c), x)); }
function notaEval(c, aid, eid){ const v = ((c.notas || {})[aid] || {})[eid]; return notaOk(c, v) ? aNumC(v) : null; }
function evalsDe(c, p){ return (c.evals || []).filter(e => e.p === p).sort((a, b) => (a.f || "").localeCompare(b.f || "")); }
function promPeriodo(c, aid, p){
  const ns = evalsDe(c, p).map(e => notaEval(c, aid, e.id)).filter(x => x != null);
  return ns.length ? ns.reduce((a, b) => a + b, 0) / ns.length : null;
}
function condDeC(c, aid, p){
  const l = (c.cond || []).filter(k => k.aid === aid && (p == null || periodoDe(c, k.f) === p));
  return {pos:l.filter(k => k.tipo === "+"), neg:l.filter(k => k.tipo === "-")};
}
function condCfgC(c){ return {usar:true, mas:0.25, menos:0.25, tope:1, ...(c.condCfg || {})}; }
function ajusteC(c, aid, p){
  const g = condCfgC(c);
  if (!g.usar) return 0;
  const d = condDeC(c, aid, p);
  return Math.max(-g.tope, Math.min(g.tope, d.pos.length * g.mas - d.neg.length * g.menos));
}
function notaPeriodoCalc(c, aid, p){ const pr = promPeriodo(c, aid, p); return pr == null ? null : limitar(c, redondear(c, pr + ajusteC(c, aid, p))); }
function notaPeriodo(c, aid, p){
  const man = (((c.per || {})[aid] || {})["p" + p] || {}).man;
  return notaOk(c, man) ? aNumC(man) : notaPeriodoCalc(c, aid, p);
}
function notaEfectiva(c, aid, p){
  const rec = (((c.per || {})[aid] || {})["p" + p] || {}).rec;
  const n = notaPeriodo(c, aid, p);
  return notaOk(c, rec) ? Math.max(aNumC(rec), n == null ? 0 : n) : n;
}
function notaAnual(c, aid){
  const ps = (c.periodos || []).map((_, p) => notaEfectiva(c, aid, p));
  if (ps.some(x => x == null)) return {ps, anual:null};
  return {ps, anual:redondear(c, ps.reduce((a, b) => a + b, 0) / ps.length)};
}
/* Promedio por debajo de la aprobación, salvo que lo haya aprobado en el recuperatorio o con la nota que puso el docente */
function bajoC(c, aid, p){
  const pr = promPeriodo(c, aid, p), ap = aprobC(c), o = ((c.per || {})[aid] || {})["p" + p] || {};
  return pr != null && pr < ap && ![o.man, o.rec].some(v => notaOk(c, v) && aNumC(v) >= ap);
}
const faltoC = v => /^\s*a(us|\b)/i.test(String(v || ""));
function condicion(c, aid){
  const {ps, anual} = notaAnual(c, aid), ap = aprobC(c), f = (c.fin || {})[aid] || {};
  if (anual == null) return {k:"curso", t:"En curso", def:null, anual, ps};
  const ok = c.condApr === "todos" ? ps.every(x => x >= ap) && anual >= ap : anual >= ap;
  if (ok) return {k:"ok", t:"Aprobado", def:anual, anual, ps};
  const dic = notaOk(c, f.dic), feb = notaOk(c, f.feb);
  if (dic && aNumC(f.dic) >= ap) return {k:"dic-ok", t:"Aprobado en diciembre", def:aNumC(f.dic), anual, ps};
  if (dic || feb || faltoC(f.dic)){ /* quien faltó en diciembre también pasa a febrero */
    if (feb && aNumC(f.feb) >= ap) return {k:"feb-ok", t:"Aprobado en febrero/marzo", def:aNumC(f.feb), anual, ps};
    if (feb || faltoC(f.feb)) return {k:"previa", t:"Queda como previa", def:feb ? aNumC(f.feb) : null, anual, ps};
    return {k:"feb", t:"Va a febrero/marzo", def:null, anual, ps};
  }
  return {k:"dic", t:"Va a diciembre", def:null, anual, ps};
}
const fmtN = x => x == null ? "" : String(Math.round(x * 100) / 100).replace(".", ",");

/* Asistencia */
const ASIS = [["P", "Presente"], ["A", "Ausente"], ["T", "Tarde"], ["R", "Retiro"]];
function asisResumen(c, aid, p){
  const r = {P:0, A:0, T:0, R:0, clases:0};
  Object.entries(c.asis || {}).forEach(([f, m]) => {
    if (p != null && periodoDe(c, f) !== p) return;
    const v = m[aid]; if (!v) return;
    r[v] = (r[v] || 0) + 1; r.clases++;
  });
  r.faltas = r.A + (r.T + r.R) * 0.5;
  r.pct = r.clases ? Math.round(r.faltas / r.clases * 100) : 0;
  r.alerta = r.clases >= 4 && r.faltas > 1 && r.pct >= (+c.limiteFaltas || 20);
  return r;
}

/* Conducta */
const COND_POS = ["Participa activamente", "Ayuda a sus compañeros", "Cumple con las tareas", "Trae los materiales", "Trabaja bien en grupo", "Respeta los acuerdos de convivencia", "Muestra avances"];
const COND_NEG = ["No trae los materiales", "No entrega la tarea", "No trabaja en clase", "Interrumpe la clase", "Usa el celular sin permiso", "Falta el respeto a compañeros o docentes", "Llega tarde sin justificar"];
const COND_META = {
  "No trae los materiales":"traer los materiales necesarios", "No entrega la tarea":"entregar las tareas en tiempo y forma",
  "No trabaja en clase":"sostener el trabajo durante la clase", "Interrumpe la clase":"respetar los momentos de trabajo y de escucha",
  "Usa el celular sin permiso":"usar el celular solo cuando la actividad lo pide", "Falta el respeto a compañeros o docentes":"sostener un trato respetuoso con compañeros y docentes",
  "Llega tarde sin justificar":"llegar puntual a clase"
};
function contar(lista){ const m = new Map(); lista.forEach(k => m.set(k.t, (m.get(k.t) || 0) + 1)); return [...m.entries()].sort((a, b) => b[1] - a[1]); }
function registrarConducta(c, aid, tipo, texto, f){
  texto = (texto || "").trim();
  if (!texto) return null;
  const reg = {id:nuevoIdC("k"), aid, f:f || hoyIso(), tipo, t:texto, ts:Date.now()};
  c.cond.push(reg); cguardar();
  return reg;
}

/* Números en letras para actas */
const UNID = ["cero", "uno", "dos", "tres", "cuatro", "cinco", "seis", "siete", "ocho", "nueve", "diez", "once", "doce", "trece", "catorce", "quince", "dieciséis", "diecisiete", "dieciocho", "diecinueve", "veinte"];
const DECE = {3:"treinta", 4:"cuarenta", 5:"cincuenta", 6:"sesenta", 7:"setenta", 8:"ochenta", 9:"noventa"};
function enLetras2(n){
  if (n <= 20) return UNID[n];
  if (n < 30) return "veinti" + ["", "uno", "dós", "trés", "cuatro", "cinco", "séis", "siete", "ocho", "nueve"][n - 20];
  const d = Math.floor(n / 10), u = n % 10;
  return DECE[d] + (u ? " y " + UNID[u] : "");
}
function numLetras(x){
  if (x == null || isNaN(x)) return "";
  const e = Math.floor(x), dec = Math.round((x - e) * 100);
  return (e === 100 ? "cien" : enLetras2(e)) + (dec ? " con " + (dec < 10 ? "cero " : "") + enLetras2(dec) : "");
}

/* Excel genérico: hojas con celdas de texto, número o fórmula */
function xlsxLibro(hojas){
  const col = n => { let r = ""; n++; while (n > 0){ const m = (n - 1) % 26; r = String.fromCharCode(65 + m) + r; n = Math.floor((n - 1) / 26); } return r; };
  const x = t => xmlEsc(String(t));
  const R = "http://schemas.openxmlformats.org/officeDocument/2006/relationships";
  const WS = "application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml";
  const celda = (r, c, v) => {
    const ref = `${col(c)}${r}`;
    let est = 0;
    if (v && typeof v === "object" && !Array.isArray(v) && "s" in v){ est = v.s; v = "v" in v ? v.v : v.f != null ? {f:v.f} : ""; }
    const s = est ? ` s="${est}"` : "";
    if (v === "" || v == null) return est ? `<c r="${ref}"${s}/>` : "";
    if (typeof v === "number") return `<c r="${ref}"${s}><v>${v}</v></c>`;
    if (typeof v === "object") return `<c r="${ref}"${s}><f>${x(v.f)}</f></c>`;
    return `<c r="${ref}" t="inlineStr"${s}><is><t xml:space="preserve">${x(v)}</t></is></c>`;
  };
  const hojaXml = h => {
    const filas = h.filas.map((fila, i) => `<row r="${i + 1}">${fila.map((v, j) => celda(i + 1, j, v)).join("")}</row>`).join("");
    const anchos = (h.anchos || []).map((w, i) => `<col min="${i + 1}" max="${i + 1}" width="${w}" customWidth="1"/>`).join("");
    const pane = h.congelar ? `<sheetViews><sheetView workbookViewId="0"><pane${h.congelar.x ? ` xSplit="${h.congelar.x}"` : ""} ySplit="${h.congelar.y || 1}" topLeftCell="${col(h.congelar.x || 0)}${(h.congelar.y || 1) + 1}" activePane="${h.congelar.x ? "bottomRight" : "bottomLeft"}" state="frozen"/></sheetView></sheetViews>` : "";
    const merges = h.unir && h.unir.length ? `<mergeCells count="${h.unir.length}">${h.unir.map(m => `<mergeCell ref="${m}"/>`).join("")}</mergeCells>` : "";
    const val = h.validaciones && h.validaciones.length ? `<dataValidations count="${h.validaciones.length}">${h.validaciones.map(v => `<dataValidation type="list" allowBlank="1" showErrorMessage="1" sqref="${esc(v.ref)}"><formula1>"${x(v.lista.join(","))}"</formula1></dataValidation>`).join("")}</dataValidations>` : "";
    return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n<worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="${R}"><sheetPr><pageSetUpPr fitToPage="1"/></sheetPr>${pane}${anchos ? `<cols>${anchos}</cols>` : ""}<sheetData>${filas}</sheetData>${merges}${val}<pageMargins left="0.5" right="0.5" top="0.6" bottom="0.6" header="0.3" footer="0.3"/><pageSetup paperSize="9" orientation="${h.horizontal ? "landscape" : "portrait"}" fitToWidth="1" fitToHeight="0"/></worksheet>`;
  };
  const styles = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n<styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><numFmts count="3"><numFmt numFmtId="164" formatCode="0.0"/><numFmt numFmtId="165" formatCode="+0.00;-0.00;0"/><numFmt numFmtId="166" formatCode="0.00"/></numFmts><fonts count="3"><font><sz val="11"/><name val="Calibri"/></font><font><b/><sz val="11"/><name val="Calibri"/></font><font><b/><sz val="13"/><name val="Calibri"/></font></fonts><fills count="3"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill><fill><patternFill patternType="solid"><fgColor rgb="FFEEF2F0"/><bgColor indexed="64"/></patternFill></fill></fills><borders count="2"><border><left/><right/><top/><bottom/><diagonal/></border><border><left style="thin"><color rgb="FFBFC7C3"/></left><right style="thin"><color rgb="FFBFC7C3"/></right><top style="thin"><color rgb="FFBFC7C3"/></top><bottom style="thin"><color rgb="FFBFC7C3"/></bottom><diagonal/></border></borders><cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs><cellXfs count="9"><xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/><xf numFmtId="0" fontId="1" fillId="2" borderId="1" xfId="0" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment wrapText="1" vertical="center"/></xf><xf numFmtId="9" fontId="0" fillId="0" borderId="1" xfId="0" applyNumberFormat="1" applyBorder="1"/><xf numFmtId="164" fontId="0" fillId="0" borderId="1" xfId="0" applyNumberFormat="1" applyBorder="1"/><xf numFmtId="165" fontId="0" fillId="0" borderId="1" xfId="0" applyNumberFormat="1" applyBorder="1"/><xf numFmtId="166" fontId="0" fillId="0" borderId="1" xfId="0" applyNumberFormat="1" applyBorder="1"/><xf numFmtId="0" fontId="1" fillId="0" borderId="0" xfId="0" applyFont="1"/><xf numFmtId="0" fontId="2" fillId="0" borderId="0" xfId="0" applyFont="1"/><xf numFmtId="0" fontId="0" fillId="0" borderId="1" xfId="0" applyBorder="1" applyAlignment="1"><alignment wrapText="1" vertical="top"/></xf></cellXfs><cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles></styleSheet>`;
  /* dos hojas con el mismo nombre dejaban el archivo sin poder abrirse */
  const usados = new Set(), crudos = hojas.map(h => {
    const b = String(h.nombre || "Hoja").replace(/[\\/?*\[\]:'\x00-\x1F]/g, " ").trim() || "Hoja"; let s = b.slice(0, 31).trim(), k = 2;
    while (usados.has(s.toLowerCase())){ const f = ` (${k++})`; s = b.slice(0, 31 - f.length).trim() + f; }
    usados.add(s.toLowerCase()); return s;
  }), noms = crudos.map(x);
  /* al imprimir, el encabezado se repite en cada hoja */
  const conTit = hojas.map((h, i) => h.congelar ? `<definedName name="_xlnm.Print_Titles" localSheetId="${i}">'${noms[i]}'!$${(h.congelar.y || 1)}:$${(h.congelar.y || 1)}</definedName>` : "").join("");
  const titulos = conTit ? `<definedNames>${conTit}</definedNames>` : "";
  return zipStore([
    {name:"[Content_Types].xml", data:`<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/>${hojas.map((_, i) => `<Override PartName="/xl/worksheets/sheet${i + 1}.xml" ContentType="${WS}"/>`).join("")}<Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/></Types>`},
    {name:"_rels/.rels", data:`<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="${R}/officeDocument" Target="xl/workbook.xml"/></Relationships>`},
    {name:"xl/workbook.xml", data:`<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n<workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="${R}"><sheets>${hojas.map((h, i) => `<sheet name="${noms[i]}" sheetId="${i + 1}" r:id="rId${i + 10}"/>`).join("")}</sheets>${titulos}<calcPr calcId="191029" fullCalcOnLoad="1"/></workbook>`},
    {name:"xl/_rels/workbook.xml.rels", data:`<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId2" Type="${R}/styles" Target="styles.xml"/>${hojas.map((_, i) => `<Relationship Id="rId${i + 10}" Type="${R}/worksheet" Target="worksheets/sheet${i + 1}.xml"/>`).join("")}</Relationships>`},
    ...hojas.map((h, i) => ({name:`xl/worksheets/sheet${i + 1}.xml`, data:hojaXml(h)})),
    {name:"xl/styles.xml", data:styles}
  ]);
}
const XLSX_MIME = "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet";
async function bajarXlsx(nombre, hojas, msg){ await guardarArchivo(nombre, new Blob([xlsxLibro(hojas)], {type:XLSX_MIME}), msg || "Planilla descargada."); }
async function bajarDocV124(M, nombre, formato, msg){
  try {
    if (formato === "pdf"){ PDF_REEMPLAZOS = 0; const b = await pdfDe(M); await guardarArchivo(nombre + ".pdf", b, PDF_REEMPLAZOS ? "PDF descargado. Algunos símbolos (letras griegas, subíndices) se escribieron con letras: para conservarlos tal cual, usá Word o «Imprimir»." : (msg || "PDF descargado.")); }
    else { const b = zipStore(await docxArchivos(M)); await guardarArchivo(nombre + ".docx", b, msg || "Documento de Word descargado."); }
  } catch (e) {
    registrarError("bajarDoc", e, e && e.message === "red" ? "aviso" : "error");
    toast(e && e.message === "red" ? "Para el PDF hace falta conexión. Descargalo en Word o usá «Imprimir»." : "No se pudo armar el documento. Quedó anotado en Ajustes › Diagnóstico.");
  }
}
function datosBaseCurso(c){
  return [["Escuela", c.escuela || val("institucion")], ["Curso", c.curso], ["Espacio curricular", nombreMateria(c.materia)], ["Docente", c.docente || val("docente")], ["Ciclo lectivo", c.ciclo]];
}

/* ============================================================
   Mi curso: pantallas
   ============================================================ */
const CUR = {asisF:"", mes:"", per:null, notasAnual:false, condAid:"", infAid:"", famModo:"wa", famTpl:"bajo", famAid:"", cierreP:null, entP:null, entCols:null, editTema:"", corr:null};
const opcMaterias = sel => `<option value="">Elegí</option>` + MATERIAS.map(([v, l]) => `<option value="${v}"${v === sel ? " selected" : ""}>${esc(l)}</option>`).join("");
const opcAnios = sel => [["7","1.º año (7.º)"],["8","2.º año (8.º)"],["9","3.º año (9.º)"],["10","4.º año"],["11","5.º año"],["12","6.º año"]].map(([v, l]) => `<option value="${v}"${v === sel ? " selected" : ""}>${l}</option>`).join("");
function planesDelCurso(c){ const lib = libLeer(); return (c.planes || []).map(id => lib.find(e => e.id === id)).filter(Boolean); }
function periodoActual(c){ return periodoDe(c, hoyIso()); }
/* Versión 281: el período que se está trabajando. En las tres semanas que siguen a un cierre es el que terminó, mientras el nuevo no
   tenga evaluaciones: ahí se cargan los recuperatorios, se avisa a las familias y se entrega la planilla. */
function perVer(c){
  const p = periodoActual(c), a = (c.periodos || [])[p - 1]; if (!a || !a.fin) return p;
  const d = Math.round((fechaDe(hoyIso()) - fechaDe(a.fin)) / 864e5);
  return d >= 0 && d <= 21 && evalsDe(c, p - 1).length && !evalsDe(c, p).length ? p - 1 : p;
}

async function abrirMiCurso(tab){
  if (!(await exigirPIN())) return;
  cdatos();
  abrirDialogo("micurso");
  const c = cursoSel();
  setTab("cur", c ? (tab || state.tabs.cur || "asis") : "config");
}
function renderCurTop(){
  const d = cdatos(), c = cursoSel();
  $("cur-top").innerHTML = d.cursos.length ? `<label class="sr-only" for="cur-sel">Curso</label><select id="cur-sel">${(() => {
      const op = x => `<option value="${esc(x.id)}"${c && x.id === c.id ? " selected" : ""}>${esc(nombreCurso(x))}${x.ciclo ? " · " + esc(x.ciclo) : ""}</option>`, u = Math.max(0, ...d.cursos.map(cicloDe)), A = d.cursos.filter(x => !cicloDe(x) || cicloDe(x) === u), V = d.cursos.filter(x => !A.includes(x));
      return A.map(op).join("") + (V.length ? `<optgroup label="Años anteriores">${V.map(op).join("")}</optgroup>` : "");
    })()}</select>
    <button type="button" class="btn btn-sm btn-primary" data-act="aula">Modo aula</button>
    <button type="button" class="btn btn-sm" data-act="config">Datos del curso</button>
    <button type="button" class="btn btn-sm" data-act="nuevo">Nuevo curso</button>${["config", "nuevo"].includes(state.tabs.cur) ? "" : htmlCicloViejo(c)}` : "";
  $("cur-tabs").hidden = !c || state.tabs.cur === "config";
  $("cur-tabs").querySelectorAll("[data-tab]").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.tab === state.tabs.cur)));
  tabsCortas();
}
/* En el celular (versión 213) quedan a la vista Asistencia, Notas y la sección abierta; el resto, en «Más». Antes las doce
   ocupaban media pantalla y de la lista se veía un solo estudiante. */
function tabsCortas(){
  const T = $("cur-tabs"); if (!T) return;
  if (!T.querySelector(".tab-mas")){
    T.insertAdjacentHTML("beforeend", `<button type="button" class="tab-cfg" data-act="config">Datos del curso</button><button type="button" class="tab-cfg" data-act="nuevo">Nuevo curso</button><button type="button" class="tab-mas" aria-expanded="false" aria-controls="cur-tabs">Más</button>`);
    T.addEventListener("click", e => {
      const m = e.target.closest(".tab-mas"), a = e.target.closest(".tab-cfg");
      if (m){ const v = T.classList.toggle("abierta"); m.setAttribute("aria-expanded", String(v)); m.textContent = v ? "Menos" : "Más"; }
      else if (a) accionCurso(a.dataset.act, a);
    });
  }
  const act = state.tabs.cur, ver = ["asis", "notas", act === "asis" || act === "notas" ? "cond" : act];
  T.querySelectorAll("[data-tab]").forEach(b => b.classList.toggle("tab-extra", !ver.includes(b.dataset.tab)));
  T.classList.remove("abierta"); const m = T.querySelector(".tab-mas"); m.setAttribute("aria-expanded", "false"); m.textContent = "Más";
}
function renderCurTabV67(t){
  state.tabs.cur = t;
  const c = cursoSel();
  renderCurTop();
  const P = $("cur-panel");
  if (!c || t === "config"){ renderConfig(P, CUR.creando || !c ? null : c); return; }
  const f = {semana:htmlSemanaCurso, asis:htmlAsis, notas:htmlNotas, cond:htmlCond, temas:htmlTemas, agenda:htmlAgenda, familias:htmlFamilias, cierre:htmlCierre, entregar:htmlEntregar}[t] || htmlAsis;
  P.innerHTML = f(c);
  requestAnimationFrame(() => { growAll(P); ponerMics(P); if (t === "temas") pintarFotosTemas(c); if (t === "familias") pintarFotosEst(c); });
}
function reCur(){ renderCurTab(state.tabs.cur || "asis"); }

/* ---------- Versión 256: horario que cambia durante el año ----------
   c.horario es el último horario cargado y c.horAntes, los anteriores, en orden: [{h:último día en que rigió, horario:[…]}].
   Para saber qué clases hay un día usar siempre horDe(c, iso); c.horario solo sirve para lo que viene. */
function horDe(c, iso){
  if (!c) return [];
  if (iso && Array.isArray(c.horAntes)) for (const x of c.horAntes) if (x && x.h && iso <= x.h) return x.horario || [];
  return c.horario || [];
}
const horTiene = c => !!(c && ((c.horario || []).length || (Array.isArray(c.horAntes) && c.horAntes.some(x => x && (x.horario || []).length))));
/* Los horarios del año, del primero al último, con la fecha desde la que rige cada uno (vacía en el primero) */
function horEtapas(c){
  const A = Array.isArray(c && c.horAntes) ? c.horAntes.filter(x => x && x.h) : [];
  return [...A.map(x => x.horario || []), (c && c.horario) || []].map((L, i) => ({d:i ? lcMas(A[i - 1].h, 1) : "", L}));
}
const horClave = L => (L || []).map(h => [+h.dia, h.ini || "", h.fin || ""].join(" ")).sort().join("|");
const horTexto = L => listaNatural([...L].sort((a, b) => a.dia - b.dia || String(a.ini).localeCompare(String(b.ini))).map(h => `${DIAS_SEM[+h.dia]} ${h.ini || ""}${h.fin ? ` a ${h.fin}` : ""}`.trim()));
/* «Hasta el…», «Del… al…» o «Desde el…» */
function horRango(E, i){
  const a = E[i].d, s = E[i + 1], b = s && s.d ? lcMas(s.d, -1) : "";
  return a && s ? `Del ${lcDiaA(a)} al ${b ? lcDiaA(b) : "…"}` : a ? `Desde el ${lcDiaA(a)}` : s ? (b ? `Hasta el ${lcDiaA(b)}` : "Horario anterior") : i ? "Horario nuevo" : "Horario de este curso";
}
const horDeHoy = (E, i) => { const h = hoyIso(); return E.length > 1 && (!E[i].d ? !i : E[i].d <= h) && !(E[i + 1] && E[i + 1].d && E[i + 1].d <= h) && !(E[i + 1] && !E[i + 1].d); };
/* Una secuencia sigue el horario del curso: si los días elegidos eran los del horario cuando empieza, después de un cambio
   las clases caen en los días nuevos. Devuelve los días que valen en una fecha */
function horDiasSec(c, inicio, dias){
  if (!c || !Array.isArray(c.horAntes) || !c.horAntes.length) return () => dias;
  const de = iso => [...new Set(horDe(c, iso).map(h => +h.dia).filter(n => n >= 1 && n <= 5))].sort(), k = [...dias].sort().join();
  return de(inicio).join() !== k ? () => dias : iso => { const L = de(iso); return L.length ? L : dias; };
}

/* El formulario: el último horario arriba y los anteriores debajo */
const horFila = h => `<div class="hor-fila" data-hor><select data-hk="dia" aria-label="Día">${[1, 2, 3, 4, 5, 6].map(v => `<option value="${v}"${+h.dia === v ? " selected" : ""}>${cap(DIAS_SEM[v])}</option>`).join("")}</select><input type="time" data-hk="ini" value="${esc(h.ini || "")}" aria-label="Hora de inicio"><input type="time" data-hk="fin" value="${esc(h.fin || "")}" aria-label="Hora de fin"><button type="button" class="seg-x" data-act="hor-del" aria-label="Quitar este día">×</button></div>`;
function htmlHorForm(E){
  const n = E.length - 1;
  return E.map((x, i) => `<div class="hor-et" data-horet role="group" aria-labelledby="hor-t${i}">
      <p class="lbl" id="hor-t${i}">${esc(horRango(E, i))}${horDeHoy(E, i) ? ", el de ahora" : ""}</p>
      ${i ? `<div class="hor-de"><label for="hor-d${i}">Primer día con este horario</label><input type="date" id="hor-d${i}" data-horde value="${esc(x.d)}"></div>` : ""}
      <div${i === n ? ' id="cf-hor"' : ""} class="hor-l">${x.L.map(horFila).join("")}</div>
      <div class="cur-bar"><button type="button" class="btn btn-sm" data-act="hor-add">Agregar día</button>${i === n && n < 5 && x.L.length ? `<button type="button" class="btn btn-sm" data-act="hor-cambio">El horario cambió</button>` : ""}${n ? `<button type="button" class="btn btn-sm lib-del" data-act="hor-quitar" aria-describedby="hor-t${i}">Borrar este horario</button>` : ""}</div>
      ${i === n ? `<p class="hint" id="hor-av" role="status"></p>` : ""}
    </div>`).reverse().join("");
}
/* Lo que está escrito, del primero al último, con los días a los que les falta la hora */
function horLeer(){
  return [...$("cf-horario").querySelectorAll("[data-horet]")].reverse().map(e => ({e, d:(e.querySelector("[data-horde]") || {}).value || "",
    L:[...e.querySelectorAll("[data-hor]")].map(r => { const v = k => r.querySelector(`[data-hk="${k}"]`).value; return {dia:+v("dia"), ini:v("ini"), fin:v("fin")}; })}));
}
function horPintar(E, foco){ $("cf-horario").innerHTML = htmlHorForm(E); const f = foco && $("cf-horario").querySelector(foco); if (f) f.focus(); horAviso(); cfdPintar(); }
function horTitulos(){ const E = horLeer(); E.forEach((x, i) => { const t = $("hor-t" + i); if (t) t.textContent = horRango(E, i) + (horDeHoy(E, i) ? ", el de ahora" : ""); }); }
/* Si se corrige el último horario sin decir desde cuándo, vale también para lo que ya pasó: se avisa antes de guardar */
function horAviso(){
  const a = $("hor-av"), c = CUR.creando ? null : cursoSel(); if (!a) return;
  const E = horLeer(), G = c ? horEtapas(c) : [], u = E[E.length - 1], g = G[G.length - 1], de = u.d || (CAL[cicloDe(c || {})] || {}).inicio || "";
  const x = c && E.length === G.length && g.L.length && u.d === g.d && horClave(u.L.filter(h => h.ini)) !== horClave(g.L) && de && de < hoyIso() ? `Si guardás así, este horario vale ${u.d ? `desde el ${lcDiaA(u.d)}` : "para todo el año"}, también para las clases que ya diste. Si cambió en una fecha, tocá «El horario cambió».` : "";
  if (a.textContent !== x) a.textContent = x;
}
function horAccion(act, b){
  const E = horLeer().map(({d, L}) => ({d, L})), c = CUR.creando ? null : cursoSel(), et = b.closest("[data-horet]"), i = [...$("cf-horario").querySelectorAll("[data-horet]")].reverse().indexOf(et);
  const en = (s, k) => { horPintar(E); const x = $("cf-horario").querySelectorAll("[data-horet]")[E.length - 1 - i], f = x.querySelectorAll(s)[k] || x.querySelector('[data-act="hor-add"]'); f.focus(); };
  if (act === "hor-add"){ const L = E[i].L, u = L[L.length - 1]; L.push({dia:u ? Math.min(6, u.dia + 1) : 1}); en('[data-hk="dia"]', L.length - 1); return; }
  if (act === "hor-del"){ const k = [...et.querySelectorAll(".hor-fila")].indexOf(b.closest(".hor-fila")); E[i].L.splice(k, 1); en('[data-act="hor-del"]', Math.min(k, E[i].L.length - 1)); return; }
  if (act === "hor-quitar"){ E.splice(i, 1); E[0].d = ""; horPintar(E, '[data-act="hor-add"]'); toast("Horario borrado del formulario. Se aplica al tocar «Guardar cambios»."); return; }
  /* lo guardado pasa a ser el horario anterior; lo que ya se cambió en la pantalla queda como el nuevo */
  const G = c ? horEtapas(c) : [], u = E[E.length - 1], g = G[G.length - 1], nuevo = {d:"", L:u.L.map(h => ({...h}))};
  if (G.length === E.length && g.L.length) u.L = g.L;
  const y = cicloDe({ciclo:$("cf-ciclo").value}), h = hoyIso(); nuevo.d = (!y || +h.slice(0, 4) === y) && h > (u.d || "") ? h : "";
  horPintar([...E, nuevo], "[data-horde]");
}
/* Revisa el horario antes de guardar: true si hay algo para corregir */
function horMal(){
  const E = horLeer(), y = cicloDe({ciclo:$("cf-ciclo").value}), no = (m, x) => { toast(m); if (x){ const D = x.closest("details"); if (D) D.open = true; x.focus(); } return true; };
  for (let i = E.length - 1; i >= 0; i--){
    const x = E[i], d = x.e.querySelector("[data-horde]"), F = [...x.e.querySelectorAll("[data-hor]")];
    if (i && !x.d) return no("Falta la fecha desde la que cambió el horario.", d);
    if (i && y && +x.d.slice(0, 4) !== y) return no(`El cambio de horario tiene que ser de ${y}, el ciclo de este curso.`, d);
    if (i > 1 && E[i - 1].d && x.d <= E[i - 1].d) return no(`Este horario tiene que empezar después del ${lcDiaA(E[i - 1].d)}, cuando empieza el anterior.`, d);
    if (E.length > 1 && !x.L.length) return no("Un horario quedó sin días. Agregá un día o borralo.", x.e.querySelector('[data-act="hor-add"]'));
    for (let k = 0; k < F.length; k++){
      const h = x.L[k], q = n => F[k].querySelector(`[data-hk="${n}"]`);
      if (!h.ini) return no(`Falta la hora de inicio del ${DIAS_SEM[h.dia]}.`, q("ini"));
      if (h.fin && h.fin <= h.ini) return no(`La clase del ${DIAS_SEM[h.dia]} termina antes de empezar. Revisá las horas.`, q("fin"));
    }
  }
  return false;
}
/* Cuando hay clases anotadas en días que no son del horario, qué cambio las explica: hasta cuándo o desde cuándo */
function horPista(c, E){
  if ((c.horAntes || []).length || !(c.horario || []).length || E.fuera.length < 3) return null;
  const dia = f => fechaDe(f).getDay(), n = {}; E.fuera.forEach(x => { n[dia(x.iso)] = (n[dia(x.iso)] || 0) + 1; });
  const W = Object.keys(n).map(Number).filter(d => d && n[d] > 1).sort(), F = E.fuera.map(x => x.iso).filter(f => W.includes(dia(f))); if (F.length < 3) return null;
  const a = F[0], b = F[F.length - 1], R = E.dadas.map(x => x.iso), H = [...c.horario].sort((x, y) => x.dia - y.dia), en = d => R.some(f => f >= a && f <= b && dia(f) === d);
  const sigue = H.filter(h => en(+h.dia)), falta = H.filter(h => !en(+h.dia)), T = [...R, ...F].sort(), ult = T[T.length - 1], pri = T[0];
  const antes = R.some(f => f > b && falta.some(h => +h.dia === dia(f))) || dfDias(b, ult) > 14, despues = !antes && dfDias(pri, a) > 14; if (!antes && !despues) return null;
  const L = [...sigue.map(h => ({...h})), ...W.map((d, i) => { const h = falta[i] || falta[0] || H[0]; return {dia:d, ini:h.ini, fin:h.fin || ""}; })].sort((x, y) => x.dia - y.dia);
  if (!antes) return {d:a, E:[{d:"", L:c.horario}, {d:a, L}], W, t:"Desde", f:a};
  const s = E.dadas.concat(E.sinReg, E.fut, E.hoyC ? [E.hoyC] : []).map(x => x.iso).filter(f => f > b).sort()[0] || lcMas(b, 1);
  return {d:s, E:[{d:"", L}, {d:s, L:c.horario}], W, t:"Hasta", f:b};
}
const dfDias = (a, b) => Math.round((fechaDe(b) - fechaDe(a)) / 864e5);
/* Abre los datos del curso con el cambio de horario ya propuesto */
function horCargar(c){
  const P = horPista(c, cpEstado(c)); CUR.creando = false; renderCurTab("config"); CUR.volver = "clases";
  const D = $("cf-horario").closest("details"); D.open = true;
  if (P){ horPintar(P.E, "[data-horde]"); toast("Revisá la fecha y las horas, y tocá «Guardar cambios»."); }
  else { const b = $("cf-horario").querySelector('[data-act="hor-cambio"]'); if (b) horAccion("hor-cambio", b); }
  D.scrollIntoView({block:"start"});
}
/* Avisa la semana anterior a un cambio de horario ya cargado */
function horAvisos(c, hoy, lim){
  return horEtapas(c).filter(x => x.d && x.d > hoy && x.d <= lim).map(x => ({f:x.d, t:`Desde el ${lcDiaA(x.d)} cambia el horario de ${c.curso}: ${horTexto(x.L)}.`, act:"config", cid:c.id}));
}

/* ---------- Datos del curso / curso nuevo ----------
   Versión 267: cada parte dice en su renglón qué hay cargado y se abre para cambiarla. CFD.base es lo que había al abrir y CFD.bor, lo cambiado sin guardar de cada curso, solo en memoria. */
const CFD = {base:"", bor:{}, ab:{}};
const cfdId = c => c ? c.id : "nuevo";
/* Un nombre por renglón. De una planilla pegada quedan apellido y nombre: se sacan el número de orden y el documento */
function cfgNombres(txt){
  return String(txt || "").split("\n").map(x => {
    if (x.includes("\t")){ const L = x.split("\t").map(y => y.trim()).filter(Boolean), N = L.filter(y => !/^[\d.\s-]+$/.test(y)); x = !N.length ? L[0] || "" : N.length === 1 || N[0].includes(",") ? N[0] : `${N[0]}, ${N[1]}`; }
    return x.replace(/^\s*\d+[.)-]?\s+/, "").trim();
  }).filter(Boolean);
}
const cfdPer = (i, reg) => `${ORD[i]} ${reg === "cuatri" ? "cuatrimestre" : "trimestre"}`;
const htmlPeriodos = (ps, reg) => ps.map((p, i) => `<div class="per-f"><span>${cfdPer(i, reg)}</span><input type="date" data-pf="${i}:ini" value="${esc(p.ini)}" aria-label="Inicio del ${cfdPer(i, reg)}"><span>al</span><input type="date" data-pf="${i}:fin" value="${esc(p.fin)}" aria-label="Fin del ${cfdPer(i, reg)}"></div>`).join("");
/* El año del curso: los períodos a escala, el receso y hoy */
function cfdAnio(o){
  const ps = o.periodos, n = REGIMENES[o.regimen].n, hoy = hoyIso(); if (ps.length < n || ps.some((p, i) => p.fin < p.ini || (i && p.ini <= ps[i - 1].fin))) return "";
  const a = ps[0].ini, z = ps[n - 1].fin, t0 = +fechaDe(a), tot = Math.max(1, fechaDe(z) - t0), X = f => +((fechaDe(f) - t0) / tot * 100).toFixed(1), k = ps.findIndex(p => hoy >= p.ini && hoy <= p.fin), re = (CAL[+a.slice(0, 4)] || {}).receso;
  const t = hoy < a ? `Las clases empiezan el ${agFechaL(a)}.` : hoy > z ? `El año terminó el ${agFechaL(z)}.` : k >= 0 ? `Hoy estás en el ${cfdPer(k, o.regimen)}, que termina el ${agFechaL(ps[k].fin)}.` : "Hoy estás entre dos períodos.";
  return `<div class="cfd-an" aria-hidden="true">${ps.map((p, i) => `<div class="${hoy > p.fin ? "fue" : i === k ? "hoy" : ""}" style="left:${X(p.ini)}%;width:${(X(p.fin) - X(p.ini)).toFixed(1)}%"><b>${perCorto(o, i)}</b><small>${esc(dm(fechaDe(p.ini)))}</small></div>`).join("")}${re && re[0] > a && re[1] < z ? `<i style="left:${X(re[0])}%;width:${(X(re[1]) - X(re[0])).toFixed(1)}%"></i>` : ""}${hoy >= a && hoy <= z ? `<s style="left:${X(hoy)}%"></s>` : ""}<em>${esc(dm(fechaDe(z)))}</em></div><p class="cfd-t">${esc(t)}${re && re[0] > a && re[1] < z ? ` <span class="cfd-re">Receso, del ${esc(dm(fechaDe(re[0])))} al ${esc(dm(fechaDe(re[1])))}</span>` : ""}</p>`;
}
/* Qué hay cargado en cada parte */
function cfdRes(k, o, nombres){
  if (k === "curso") return [o.curso, nombreMateria(o.materia), o.ciclo, o.escuela].filter(Boolean).join(", ") || "Falta completar";
  if (k === "lista") return nombres.length ? `${nombres.length} ${nombres.length === 1 ? "estudiante" : "estudiantes"}` : "Falta cargarla";
  if (k === "hor") return o.horario.length ? `${cap(horTexto(o.horario))}${o.horAntes ? ". Cambió durante el año" : ""}` : "Falta cargarlo";
  if (k === "per"){ const n = REGIMENES[o.regimen].n; return `${o.regimen === "cuatri" ? "Cuatrimestral" : "Trimestral"}${o.periodos.length === n ? `, del ${dm(fechaDe(o.periodos[0].ini))} al ${dm(fechaDe(o.periodos[n - 1].fin))}` : ". Falta una fecha"}`; }
  if (k === "nota") return `Se aprueba con ${fmtN(o.escala.aprob)} sobre ${fmtN(o.escala.max)}. Avisa con ${fmtN(o.limiteFaltas)} % de faltas`;
  return o.planes.length ? o.planes.length === 1 ? "1 elegida" : `${o.planes.length} elegidas` : "Ninguna elegida";
}
function cfdFalta(o, nombres){ return [!o.curso && "el nombre del curso", !nombres.length && "la lista", !o.horario.length && "el horario"].filter(Boolean); }
/* Qué cambia en la lista respecto de lo guardado */
function cfdLista(c, nombres){
  const v = new Map(), T = []; nombres.forEach(n => v.set(norm(n), (v.get(norm(n)) || 0) + 1));
  const rep = nombres.filter((n, i) => v.get(norm(n)) > 1 && nombres.findIndex(x => norm(x) === norm(n)) === i), varios = L => listaCorta(L);
  if (c && alumnosActivos(c).length){
    const act = alumnosActivos(c), uso = new Set(), sin = nombres.filter(n => { const a = act.find(x => !uso.has(x.id) && norm(x.n) === norm(n)); if (a) uso.add(a.id); return !a; }).map(n => ({n}));
    const baj = act.filter(a => !uso.has(a.id)), par = parejasNombre(baj, sin), nue = sin.filter(n => !par.some(p => p.n === n)), sal = baj.filter(a => !par.some(p => p.a === a));
    if (par.length) T.push(`Cambia el nombre de ${varios(par.map(p => `${p.a.n} por ${p.n.n}`))}.`);
    if (nue.length) T.push(`${nue.length === 1 ? "Se suma" : `Se suman ${nue.length}:`} ${varios(nue.map(x => x.n))}.`);
    if (sal.length) T.push(`${sal.length === 1 ? "Queda de baja" : `Quedan de baja ${sal.length}:`} ${varios(sal.map(x => x.n))}. Sus datos se conservan.`);
  }
  if (rep.length) T.push(`${rep.length === 1 ? "Está dos veces o más" : "Están repetidos"}: ${varios(rep)}.`);
  return T;
}
const listaCorta = L => L.length > 4 ? `${L.slice(0, 3).join("; ")} y ${L.length - 3} más` : L.join("; ");
/* Lo escrito tal cual, también lo que está a medio completar */
function cfdLeer(c){
  const l = leerConfig(c), per = []; $("cur-panel").querySelectorAll("[data-pf]").forEach(i => { const [k, z] = i.dataset.pf.split(":"); (per[+k] = per[+k] || {})[z] = i.value; });
  return {...l, txt:$("cf-lista").value, hor:horLeer().map(({d, L}) => ({d, L})), per};
}
const cfdHuella = l => JSON.stringify([l.o, l.nombres, l.hor, l.per]);
/* Actualiza los resúmenes y el pie sin tocar los campos */
function cfdPintar(){
  if (!$("cf-lista")) return;
  const c = CUR.creando ? null : cursoSel(), l = cfdLeer(c), {o, nombres} = l, P = $("cur-panel"), pon = (id, h) => { const e = $(id); if (e && e.innerHTML !== h) e.innerHTML = h; };
  const cambio = cfdHuella(l) !== CFD.base, F = cfdFalta(o, nombres), id = cfdId(c);
  if (cambio) CFD.bor[id] = l; else delete CFD.bor[id];
  ["curso", "lista", "hor", "per", "nota", "plan"].forEach(k => { const e = $("cfd-r-" + k); if (e){ const t = cfdRes(k, o, nombres); if (e.textContent !== t) e.textContent = t; e.classList.toggle("sin", /^Falta/.test(t)); } });
  pon("cfd-anio", cfdAnio(o)); pon("cfd-dif", cfdLista(c, nombres).map(t => `<p>${esc(t)}</p>`).join(""));
  if (c) pon("cfd-h", esc(F.length ? `Falta cargar ${listaNatural(F)}.` : `${nombres.length} ${nombres.length === 1 ? "estudiante" : "estudiantes"}, ${o.horario.length === 1 ? "una clase" : `${o.horario.length} clases`} por semana.`));
  const y = cicloDe(o), otro = y && o.periodos[0] && +o.periodos[0].ini.slice(0, 4) !== y;
  pon("cfd-per", otro ? `<p>Estas fechas son de ${esc(o.periodos[0].ini.slice(0, 4))} y el ciclo del curso es ${y}.</p><button type="button" class="btn btn-sm" data-act="cfg-fechas">Poner las de ${y}</button>` : c && c.regimen !== o.regimen && (c.evals || []).length ? "<p>Al cambiar el régimen, cada evaluación pasa al período de su fecha.</p>" : "");
  const mas = c ? Object.values(c.notas || {}).flatMap(m => Object.values(m || {})).filter(v => esNumC(v) && aNumC(v) > o.escala.max).length : 0;
  pon("cfd-not", o.escala.aprob > o.escala.max ? "<p>La nota de aprobación es más alta que la máxima.</p>" : mas ? `<p>${mas === 1 ? "Hay 1 nota" : `Hay ${mas} notas`} por encima de ${fmtN(o.escala.max)}: no se ${mas === 1 ? "cuenta" : "cuentan"} en los promedios.</p>` : "");
  const t = !c ? F.length ? `Falta ${listaNatural(F)}. ${o.curso ? "Lo podés cargar después." : ""}` : "Está todo listo." : cambio ? "Hay cambios sin guardar." : "Sin cambios.", e = $("cfd-est"); if (e && e.textContent !== t.trim()) e.textContent = t.trim();
  const g = P.querySelector('[data-act="cfg-guardar"]'); if (g) g.classList.toggle("btn-primary", !c || cambio);
}
/* Arma la pantalla; si había cambios sin guardar de este curso, los vuelve a poner */
function renderConfig(P, c){
  const D = CFD.bor[cfdId(c)]; P.innerHTML = htmlConfig(c); CFD.base = cfdHuella(cfdLeer(c));
  if (D) P.innerHTML = htmlConfig(c, D);
  cfdPintar(); requestAnimationFrame(() => growAll(P));
}
/* Abre una parte: «lista», «hor»… */
function cfdAbrir(k){ const d = $("cur-panel").querySelector(`[data-cfd="${k}"]`); if (!d) return; d.open = true; d.querySelector("summary").focus({preventScroll:true}); d.scrollIntoView({block:"start"}); growAll(d); }
function cfdSalir(){
  const c = CUR.creando ? null : cursoSel(), D = CFD.bor[cfdId(c)], nuevo = !c; CUR.creando = false;
  renderCurTab(CUR.volver || "asis"); CUR.volver = ""; const r = $("cur-panel").querySelector('[tabindex="-1"]'); if (r) r.focus({preventScroll:true});
  if (D) toast("Quedaron cambios sin guardar.", {label:"Volver a verlos", fn:() => { CUR.creando = nuevo; if (c) cdatos().sel = c.id; renderCurTab("config"); }});
}
function cfdBorrar(c){
  const d = cdatos(), i = d.cursos.indexOf(c); if (i < 0) return;
  d.cursos = d.cursos.filter(x => x !== c); d.sel = (d.cursos[0] || {}).id || ""; delete CFD.bor[c.id]; cguardar(); renderCurTab(d.cursos.length ? "asis" : "config"); renderTuDia();
  toast("Curso borrado.", {label:"Deshacer", fn:() => { const D = cdatos(); D.cursos.splice(Math.min(i, D.cursos.length), 0, c); D.sel = c.id; cguardar(); CUR.creando = false; renderCurTab("config"); renderTuDia(); }});
}
function htmlConfig(c, D){
  const nuevo = !c;
  const base = D ? {...(c || {alumnos:[]}), ...D.o} : c || {curso:valPlan("curso"), materia:valPlan("materia"), anio:valPlan("anio"), ciclo:cicloSugerido(), escuela:val("institucion"), docente:val("docente"), regimen:"trim", escala:{max:10, aprob:6, redondeo:"entero"}, condApr:"promedio", limiteFaltas:20, horario:[], alumnos:[], planes:state.planId ? [state.planId] : []};
  const lista = D ? D.txt : alumnosActivos(base).map(a => a.n).join("\n"), E = base.escala || {};
  const lib = libLeer();
  const ps = D ? D.per : base.periodos && base.periodos.length === REGIMENES[base.regimen === "cuatri" ? "cuatri" : "trim"].n ? base.periodos : periodosDefault(base.ciclo, base.regimen);
  const parte = (k, t, h, ab) => `<details class="tra-abre" data-cfd="${k}"${ab ? " open" : ""}><summary><b>${t}</b><small id="cfd-r-${k}"></small></summary><div class="tra-mas">${h}</div></details>`;
  const plan = e => `<label class="opt"><input type="checkbox" data-plan="${esc(e.id)}"${(base.planes || []).includes(e.id) ? " checked" : ""}><span>${esc(tituloPlan(e.data))} <small>${esc([nombreMateria(e.data.v.materia), e.data.v.curso].filter(Boolean).join(", "))}</small></span></label>`;
  const suyas = lib.filter(e => (base.planes || []).includes(e.id) || (e.data.v.materia === base.materia && (!e.data.v.curso || !base.curso || norm(e.data.v.curso) === norm(base.curso)))), otras = lib.filter(e => !suyas.includes(e));
  const ren = !nuevo && cicloDe(c) && cicloDe(c) < cicloAPreparar() && cursosARenovar(cicloAPreparar()).includes(c);
  /* si alguien dado de baja puede ser la misma persona que otra de la lista, la parte abre sola */
  const baj = nuevo ? "" : htmlBajas(c);
  return `<div class="cfg cfd">
    ${D ? `<div class="cfd-bor"><p>Tenías cambios sin guardar. Están puestos acá.</p><button type="button" class="btn btn-sm" data-act="cfg-descartar">Descartarlos</button></div>` : ""}
    ${nuevo ? `<div><p class="cla-res" id="cfd-h" tabindex="-1">${cdatos().cursos.length ? "Nuevo curso" : "Creá tu primer curso"}</p><p class="cfd-t">Con el nombre y la lista ya podés tomar asistencia y cargar notas. Lo demás se puede completar después.</p></div>` : `<p class="cla-res" id="cfd-h" tabindex="-1"></p>`}
    <div id="cfd-anio"></div>
    <div>${parte("curso", "El curso", `<div class="cfg-grid">
      <div class="f"><label for="cf-curso">Curso y división</label><input id="cf-curso" value="${esc(base.curso || "")}" placeholder="Ej.: 2.º A"></div>
      <div class="f"><label for="cf-materia">Espacio curricular</label><select id="cf-materia">${opcMaterias(base.materia)}</select></div>
      <div class="f"><label for="cf-anio">Año</label><select id="cf-anio"><option value="">Elegí</option>${opcAnios(base.anio)}</select></div>
      <div class="f"><label for="cf-ciclo">Ciclo lectivo</label><input id="cf-ciclo" inputmode="numeric" value="${esc(base.ciclo || "")}"></div>
      <div class="f"><label for="cf-escuela">Escuela</label><input id="cf-escuela" value="${esc(base.escuela || "")}"></div>
      <div class="f"><label for="cf-docente">Docente</label><input id="cf-docente" value="${esc(base.docente || "")}" placeholder="Apellido y nombre"></div>
    </div>`, nuevo || !base.curso)}
    ${parte("lista", "La lista", `<div class="cur-bar"><button type="button" class="btn btn-sm" data-act="lista-foto">Cargar desde una foto</button><button type="button" class="btn btn-sm" data-act="lista-orden">Ordenar alfabéticamente</button></div>
      <input type="file" id="cf-foto" accept="image/*,application/pdf" multiple hidden aria-label="Foto de la lista del curso"><div id="cf-foto-box" aria-live="polite"></div>
      <div class="f full"><label for="cf-lista">Un estudiante por renglón</label><textarea id="cf-lista" rows="6" placeholder="Pegá la lista desde la planilla de preceptoría" aria-describedby="cfd-lh">${esc(lista)}</textarea></div>
      ${htmlCopiarLista(CUR.creando ? null : c)}
      <p class="hint" id="cfd-lh">Si pegás desde Excel, el número de orden y el documento se sacan solos. En una computadora compartida podés usar números de lista o iniciales.</p>
      <div id="cfd-dif" class="cfd-av"></div><div id="cf-bajas">${baj}</div>`, nuevo || !String(lista).trim() || /^<details class="cur-sub" open>/.test(baj))}
    ${parte("hor", "El horario", `<div id="cf-horario">${htmlHorForm(D ? D.hor : horEtapas(base))}</div>`)}
    ${parte("per", "Los períodos", `<div class="seg" role="group" aria-label="Régimen"><button type="button" data-reg="trim" aria-pressed="${base.regimen !== "cuatri"}">Trimestral</button><button type="button" data-reg="cuatri" aria-pressed="${base.regimen === "cuatri"}">Cuatrimestral</button></div>
      <div class="per-fechas" id="cf-periodos">${htmlPeriodos(ps, base.regimen)}</div><div id="cfd-per" class="cfd-av"></div>
      <p class="hint">Las fechas salen del calendario escolar cargado. Cambialas si tu escuela usa otras.</p>`)}
    ${parte("nota", "Las notas y las faltas", `<div class="cfg-grid">
        <div class="f"><label for="cf-aprob">Nota de aprobación</label><input id="cf-aprob" type="number" min="1" max="100" step="0.5" value="${esc(E.aprob || 6)}"></div>
        <div class="f"><label for="cf-max">Nota máxima</label><input id="cf-max" type="number" min="5" max="100" value="${esc(E.max || 10)}"></div>
        <div class="f"><label for="cf-red">Nota del período</label><select id="cf-red">${[["entero", "Redondeada a entero"], ["medio", "Al medio punto"], ["decimal", "Con un decimal"]].map(([v, l]) => `<option value="${v}"${E.redondeo === v ? " selected" : ""}>${l}</option>`).join("")}</select></div>
        <div class="f"><label for="cf-capr">Aprueba el año si…</label><select id="cf-capr"><option value="promedio"${base.condApr !== "todos" ? " selected" : ""}>El promedio anual alcanza la nota de aprobación</option><option value="todos"${base.condApr === "todos" ? " selected" : ""}>Aprueba todos los períodos</option></select></div>
        <div class="f"><label for="cf-lim">Avisar cuando las faltas lleguen al (%)</label><input id="cf-lim" type="number" min="5" max="100" value="${esc(base.limiteFaltas || 20)}"></div>
      </div><div id="cfd-not" class="cfd-av"></div><p class="hint">Confirmá estos criterios con el régimen de evaluación de tu escuela.</p>`)}
    ${parte("plan", "Las planificaciones", lib.length ? `<p class="hint">Se usan en el modo aula, el libro de temas, la agenda, el programa y la carpeta didáctica.</p>${suyas.map(plan).join("") || "<p>No hay planificaciones guardadas de esta materia y este curso.</p>"}${otras.length ? `<details class="fic-mas"><summary>Ver las de otros cursos (${otras.length})</summary>${otras.map(plan).join("")}</details>` : ""}` : `<p class="hint">Todavía no hay planificaciones guardadas.</p>`)}</div>
    ${nuevo ? "" : `<div class="cfd-ot">${ren ? `<button type="button" class="btn btn-sm" data-act="cfg-renovar">Usar este curso en ${cicloAPreparar()}</button>` : ""}<button type="button" class="btn btn-sm lib-del" data-act="cfg-borrar">Borrar curso</button></div>`}
    <div class="cfd-pie"><p id="cfd-est" role="status"></p><div>${!nuevo || cdatos().cursos.length ? `<button type="button" class="btn" data-act="cfg-cancelar">${nuevo ? "Cancelar" : "Volver"}</button>` : ""}<button type="button" class="btn btn-primary" data-act="cfg-guardar">${nuevo ? "Crear curso" : "Guardar cambios"}</button></div></div>
  </div>`;
}
/* ---------- Cambios de nombre y estudiantes dados de baja ----------
   Todo lo de un estudiante se guarda con su id. Al corregir un nombre hay que conservar ese id. */
function nombrePartes(n){ return norm(n).replace(/[^a-z0-9]+/g, " ").trim().split(" ").filter(Boolean); }
function difLetras(a, b){
  let f = Array.from({length:b.length + 1}, (_, i) => i);
  for (let i = 1; i <= a.length; i++){ const g = [i]; for (let j = 1; j <= b.length; j++) g[j] = Math.min(f[j] + 1, g[j - 1] + 1, f[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); f = g; }
  return f[b.length];
}
/* 0 si no se parecen; 1 si son las mismas palabras en otro orden */
function parecidoNombre(a, b){
  const A = nombrePartes(a), B = nombrePartes(b); if (!A.length || !B.length) return 0;
  if (A.slice().sort().join(" ") === B.slice().sort().join(" ")) return 1;
  const [C, L] = A.length <= B.length ? [A, B.slice()] : [B, A.slice()]; let dif = 0;
  for (const x of C){
    let mi = -1, md = 99;
    L.forEach((y, i) => { const m = Math.max(x.length, y.length), d = x === y ? 0 : Math.min(x.length, y.length) === 1 && x[0] === y[0] && C.length > 1 ? 1 : difLetras(x, y); if (d <= (m >= 7 ? 2 : m >= 4 ? 1 : 0) || (d === 1 && Math.min(x.length, y.length) === 1 && x[0] === y[0] && C.length > 1 && /[a-z]/.test(x[0]) && /^[a-z]+$/.test(x + y))) if (d < md){ md = d; mi = i; } });
    if (mi < 0) return 0;
    dif += md; L.splice(mi, 1);
  }
  return Math.max(0.1, 0.9 - dif * 0.1 - L.length * 0.1);
}
/* Parejas «nombre anterior → nombre nuevo», de la más parecida a la menos */
function parejasNombre(viejos, nuevos){
  const p = []; viejos.forEach(a => nuevos.forEach(n => { const s = parecidoNombre(a.n, n.n); if (s) p.push({a, n, s}); }));
  const ua = new Set(), un = new Set();
  return p.sort((x, y) => y.s - x.s).filter(x => { if (ua.has(x.a) || un.has(x.n)) return false; ua.add(x.a); un.add(x.n); return true; });
}
function datosDeEstudiante(c, id){
  const n = Object.values((c.notas || {})[id] || {}).filter(x => x !== "" && x != null).length, a = Object.values(c.asis || {}).filter(m => m && m[id]).length;
  const o = [c.cond, c.interv].reduce((s, l) => s + (l || []).filter(x => x.aid === id).length, 0) + ["coment", "rub", "per", "fin", "recup"].filter(k => Object.keys((c[k] || {})[id] || {}).length).length + ((((c.inf || {}).txt) || {})[id] ? 1 : 0);
  return {n, a, o, hay:!!(n || a || o)};
}
/* Pasa los datos de un id a otro. Si los dos tienen algo distinto en el mismo lugar, no pisa nada: queda donde estaba. */
function pasarDatos(c, de, a){
  let choques = 0;
  const obj = x => x && typeof x === "object" && !Array.isArray(x), vacio = x => x === "" || x == null;
  const unir = (dst, src) => { Object.keys(src).forEach(k => {
    if (vacio(src[k])) delete src[k];
    else if (vacio(dst[k])){ dst[k] = src[k]; delete src[k]; }
    else if (obj(dst[k]) && obj(src[k])){ unir(dst[k], src[k]); if (!Object.keys(src[k]).length) delete src[k]; }
    else if (JSON.stringify(dst[k]) === JSON.stringify(src[k])) delete src[k];
    else choques++;
  }); };
  const andar = o => {
    if (Array.isArray(o)){ o.forEach((x, i) => { if (x === de) o[i] = a; else andar(x); }); return; }
    if (!obj(o)) return;
    if (o.aid === de) o.aid = a;
    if (Object.prototype.hasOwnProperty.call(o, de)){ const s = {x:o[de]}, d = {x:o[a]}; unir(d, s); if (d.x !== undefined) o[a] = d.x; if (s.x === undefined) delete o[de]; else o[de] = s.x; }
    Object.values(o).forEach(andar);
  };
  Object.keys(c).filter(k => !["alumnos", "mapa"].includes(k)).forEach(k => andar(c[k]));
  if (c.grupos){ const g = c.grupos; if (g.apoyo) g.apoyo = [...new Set(g.apoyo)]; if (g.noJuntar) g.noJuntar = g.noJuntar.filter(p => p[0] !== p[1]); }
  return choques;
}
function htmlBajas(c){
  const bajas = (c.alumnos || []).filter(a => a.baja), act = alumnosActivos(c); if (!bajas.length) return "";
  const par = new Map(parejasNombre(bajas.filter(a => datosDeEstudiante(c, a.id).hay), act).map(p => [p.a.id, p.n.id]));
  const pl = (n, s, p) => n ? `${n} ${n === 1 ? s : p}` : "";
  return `<details class="cur-sub"${par.size ? " open" : ""}><summary>Estudiantes dados de baja (${bajas.length})</summary>
      <p class="hint">Quienes ya no están en la lista. Sus datos se conservan. Si alguien figura acá porque le corregiste el nombre, elegí quién es ahora y pasale los datos.</p>
      <ul class="temas-l">${bajas.map(a => { const d = datosDeEstudiante(c, a.id), s = par.get(a.id); return `<li><div class="tl-h"><b>${esc(a.n)}</b></div><p>${[pl(d.n, "nota", "notas"), pl(d.a, "asistencia", "asistencias"), pl(d.o, "registro más", "registros más")].filter(Boolean).join(", ") || "sin datos cargados"}</p>
        ${s ? `<p>Puede ser la misma persona que <b>${esc(act.find(x => x.id === s).n)}</b>.</p>` : ""}
        <div class="cur-bar">${d.hay && act.length ? `<label class="sr-only" for="bj-${esc(a.id)}">Quién es ahora ${esc(a.n)}</label><select id="bj-${esc(a.id)}"><option value="">Elegí quién es ahora</option>${act.map(x => `<option value="${esc(x.id)}"${x.id === s ? " selected" : ""}>${esc(x.n)}</option>`).join("")}</select><button type="button" class="btn btn-sm" data-act="baja-pasar" data-id="${esc(a.id)}">Pasar sus datos</button>` : ""}<button type="button" class="btn btn-sm" data-act="baja-volver" data-id="${esc(a.id)}">Volver a la lista</button></div></li>`; }).join("")}</ul>
    </details>`;
}
async function pasarDatosBaja(c, id){
  const a = c.alumnos.find(x => x.id === id), b = c.alumnos.find(x => x.id === (($("bj-" + id) || {}).value || ""));
  if (!a || !b){ toast("Elegí a quién pasarle los datos."); return; }
  if (!window.confirm(`¿Pasar las notas, la asistencia y los demás datos de «${a.n}» a «${b.n}»? Hacelo solo si son la misma persona.`)) return;
  const ch = pasarDatos(c, a.id, b.id);
  if (!ch) c.alumnos = c.alumnos.filter(x => x.id !== a.id);
  if (!cguardar()) return;
  try { for (const f of (await fotosTodas()).filter(f => f.cid === c.id && f.aid === a.id)) await fotoPut({...f, aid:b.id}); } catch (e) { logSilencioso(e); }
  const box = $("cf-bajas"); if (box) box.innerHTML = htmlBajas(c);
  renderTuDia();
  toast(ch ? `Datos pasados a ${b.n}. En ${ch} ${ch === 1 ? "lugar los dos tenían algo distinto: quedó lo que ya tenía" : "lugares los dos tenían algo distinto: quedó lo que ya tenía"} ${b.n}.` : `Datos pasados a ${b.n}.`);
}
function leerConfig(c){
  const P = $("cur-panel");
  const reg = P.querySelector('[data-reg][aria-pressed="true"]').dataset.reg;
  const per = [];
  P.querySelectorAll("[data-pf]").forEach(i => { const [k, campo] = i.dataset.pf.split(":"); (per[+k] = per[+k] || {})[campo] = i.value; });
  const hor = horLeer().map(x => ({d:x.d, L:x.L.filter(h => h.ini)})), hu = hor.pop();
  const nombres = cfgNombres($("cf-lista").value);
  const o = {curso:$("cf-curso").value.trim(), materia:$("cf-materia").value, anio:$("cf-anio").value, ciclo:$("cf-ciclo").value.trim(), escuela:$("cf-escuela").value.trim(), docente:$("cf-docente").value.trim(),
    regimen:reg, periodos:per.filter(p => p && p.ini && p.fin), escala:{aprob:+$("cf-aprob").value || 6, max:+$("cf-max").value || 10, redondeo:$("cf-red").value}, condApr:$("cf-capr").value, limiteFaltas:+$("cf-lim").value || 20,
    horario:hu.L, horAntes:hor.length ? hor.map((x, i) => { const d = (hor[i + 1] || hu).d; return {h:d ? lcMas(d, -1) : "", horario:x.L}; }) : undefined, planes:[...P.querySelectorAll("[data-plan]:checked")].map(x => x.dataset.plan)};
  return {o, nombres};
}
/* Avisa si las fechas de los períodos están incompletas o desordenadas */
function periodosMal(){
  const F = [...$("cur-panel").querySelectorAll("#cf-periodos .per-f")]; let ant = "";
  for (let i = 0; i < F.length; i++){
    const [a, b] = F[i].querySelectorAll("input"), mal = !a.value ? a : !b.value ? b : b.value < a.value ? b : ant && a.value <= ant ? a : null;
    if (mal){ toast(!mal.value ? `Falta una fecha del ${ORD[i]} período.` : mal === b ? `El ${ORD[i]} período termina antes de empezar. Revisá las fechas.` : `El ${ORD[i]} período empieza antes de que termine el anterior. Revisá las fechas.`); const D = mal.closest("details"); if (D) D.open = true; mal.focus(); return true; }
    ant = b.value;
  }
  return false;
}
/* Falta el nombre del curso, o la nota de aprobación es más alta que la máxima */
function cfdMal(){
  const no = (m, id) => { const x = $(id), D = x.closest("details"); if (D) D.open = true; toast(m); x.focus(); return true; };
  if (!$("cf-curso").value.trim()) return no("Escribí el curso y la división.", "cf-curso");
  return (+$("cf-aprob").value || 6) > (+$("cf-max").value || 10) ? no("La nota de aprobación no puede ser más alta que la máxima.", "cf-aprob") : false;
}
function guardarConfig(){
  const d = cdatos(), c = cursoSel();
  if (cfdMal() || periodosMal() || horMal()) return;
  const {o, nombres} = leerConfig(c);
  if (cicloDe(o) && cicloDe(c) && cicloDe(o) > cicloDe(c) && (Object.keys(c.asis || {}).length || (c.evals || []).length) && !window.confirm(`Este curso tiene notas o asistencia de ${c.ciclo}. Si le cambiás el ciclo a ${o.ciclo}, esos datos quedan mezclados con los del año nuevo.\n\nPara empezar de cero sin perder nada, cancelá y prepará el curso para el año nuevo.\n\n¿Cambiar el ciclo igual?`)) return;
  const escAntes = c.escuela, regCambio = c.regimen !== o.regimen, porFecha = c.evals.filter(e => e.f && e.p === periodoDe(c, e.f));
  Object.assign(c, o);
  deRenombrar(escAntes, c); licRenombrar(escAntes, c); ciRenombrar(escAntes, c);
  if (regCambio || !c.periodos || c.periodos.length !== REGIMENES[c.regimen].n) c.periodos = o.periodos.length === REGIMENES[c.regimen].n ? o.periodos : periodosDefault(c.ciclo, c.regimen);
  if (regCambio) c.evals.forEach(e => { e.p = periodoDe(c, e.f); });
  else porFecha.forEach(e => { e.p = periodoDe(c, e.f); });
  // Lista: se conservan los datos de quienes siguen; quienes no están quedan como baja (no se borran sus datos)
  const usados = new Set(), eran = new Set(alumnosActivos(c).map(a => a.id)), igual = nombres.map(n => { const a = c.alumnos.find(x => !usados.has(x.id) && norm(x.n) === norm(n)); if (a) usados.add(a.id); return a; });
  const cambios = parejasNombre(c.alumnos.filter(a => eran.has(a.id) && !usados.has(a.id)), nombres.map((n, i) => ({n, i})).filter(x => !igual[x.i])), dudas = cambios.filter(p => p.s < 1);
  const misma = !dudas.length || window.confirm(`${dudas.length === 1 ? "Este nombre cambió" : "Estos nombres cambiaron"} en la lista:\n\n${dudas.slice(0, 12).map(p => `${p.a.n} → ${p.n.n}`).join("\n")}${dudas.length > 12 ? `\ny ${dudas.length - 12} más` : ""}\n\n${dudas.length === 1 ? "¿Es la misma persona" : "¿Son las mismas personas"}, con el nombre corregido? Aceptar conserva sus notas y su asistencia. Cancelar ${dudas.length === 1 ? "carga a alguien nuevo" : "carga estudiantes nuevos"}.`);
  cambios.forEach(p => { if (p.s === 1 || misma) igual[p.n.i] = p.a; });
  usados.clear();
  c.alumnos.forEach(a => { a.baja = true; });
  nombres.forEach((n, i) => {
    let a = igual[i];
    if (!a){ a = {id:nuevoIdC("a"), n}; c.alumnos.push(a); }
    a.n = n; a.baja = false; a.orden = i; usados.add(a.id);
  });
  c.alumnos.sort((a, b) => (a.baja - b.baja) || ((a.orden ?? 999) - (b.orden ?? 999)));
  d.sel = c.id;
  const fuera = c.alumnos.filter(a => a.baja && eran.has(a.id)).length;
  if (cguardar()){ delete CFD.bor[c.id]; cfdSalir(); toast(fuera ? `Datos del curso guardados. ${fuera === 1 ? "Un estudiante quedó dado de baja" : `${fuera} estudiantes quedaron dados de baja`}: sus datos se conservan en Datos del curso.` : "Datos del curso guardados."); renderTuDia(); }
}

/* ---------- Asistencia ---------- */
/* Versión 264: la asistencia de un día, con la tira de las últimas clases (según el horario) y las últimas marcas de cada estudiante.
   ASQ queda solo en memoria: si la planilla del mes está abierta y si se está pasando el día a otra fecha. */
const ASQ = {cid:"", mes:false, mover:false};
const asqDia = () => CUR.asisF && fechaDe(CUR.asisF) ? CUR.asisF : hoyIso();
const asqMarcas = (c, f) => { const m = (c.asis || {})[f] || {}; return alumnosActivos(c).filter(a => m[a.id]).length; };
const asqTomadas = c => Object.keys(c.asis || {}).filter(f => asqMarcas(c, f)).sort();
const asqVino = (c, f) => { const m = (c.asis || {})[f] || {}; return alumnosActivos(c).filter(a => m[a.id] && m[a.id] !== "A").length; };
/* Los días de clase hasta hoy: los del horario, salvo los perdidos, y los que tienen asistencia tomada */
function asqClases(c){
  const S = new Set(asqTomadas(c)), hoy = hoyIso(); let E = {};
  try { E = cpEstado(c); } catch (e) { logSilencioso(e); }
  if (E.est) E.est.forEach((v, f) => { if (f <= hoy && ["dada", "sin", "hoy"].includes(v.k)) S.add(f); });
  else S.add(hoy);
  return [...S].sort();
}
/* Clases del horario que pasaron sin asistencia, desde la primera que se tomó */
function asqSin(c){
  const T = asqTomadas(c), hoy = hoyIso(); if (!T.length || !horTiene(c)) return [];
  return asqClases(c).filter(f => f > T[0] && f < hoy && !asqMarcas(c, f)).reverse();
}
function asqTira(c, f){
  const L = asqClases(c), n = alumnosActivos(c).length, hoy = hoyIso(); if (!L.includes(f)){ L.push(f); L.sort(); }
  const i = L.indexOf(f), z = Math.min(L.length, Math.max(5, i + 3)), V = L.slice(Math.max(0, z - 5), z);
  return V.map(x => { const d = fechaDe(x), k = asqMarcas(c, x), t = k ? `Vinieron ${asqVino(c, x)} de ${n}${k < n ? `, faltan marcar ${n - k}` : ""}` : x === hoy ? "Hoy" : x > hoy ? "Todavía no llegó" : "Sin tomar";
    return `<button type="button" class="asq-d${k ? "" : " no"}" data-act="asq-dia" data-f="${x}" aria-pressed="${x === f}" aria-label="${esc(cap(agFechaL(x)))}. ${t}"><span>${x === hoy ? "Hoy" : DIAS_SEM[d.getDay()].slice(0, 3)}</span><b>${dm(d)}</b><small>${k ? `${asqVino(c, x)} de ${n}` : x === hoy ? "" : x > hoy ? "" : "Sin tomar"}</small></button>`; }).join("");
}
function asqTit(f){ return f === hoyIso() ? `Hoy, ${agFechaL(f)}` : cap(agFechaL(f)); }
function asqSub(c, f){
  const m = (c.asis || {})[f] || {}, als = alumnosActivos(c), de = k => als.filter(a => m[a.id] === k), sin = als.length - asqMarcas(c, f), A = de("A");
  if (sin === als.length) return "Todavía no tomaste asistencia.";
  const n = (k, u, v) => { const x = de(k).length; return x ? `${x} ${x === 1 ? u : v}` : ""; };
  return `${cap(listaNatural([n("P", "presente", "presentes"), n("T", "llegó tarde", "llegaron tarde"), n("R", "se retiró antes", "se retiraron antes"), n("A", "ausente", "ausentes")].filter(Boolean)))}${sin ? `. ${sin === 1 ? "Falta marcar 1" : `Faltan marcar ${sin}`}.` : A.length ? `: ${A.slice(0, 3).map(a => a.n).join("; ")}${A.length > 3 ? ` y ${A.length - 3} más` : ""}.` : "."}`;
}
function asqAviso(c, f){
  const d = fechaDe(f), e = estadoDia(d, c.escuela), hoy = hoyIso();
  if (f > hoy) return "Esa fecha todavía no llegó.";
  if (e && !(e === "fin de semana" && horDe(c, f).some(h => +h.dia === d.getDay()))) return e === "fin de semana" ? "Esa fecha cae en fin de semana." : `Esa fecha figura como ${e} en el calendario escolar.`;
  if ((perDe(c, f) || {}).lic) return "Ese día figurás de licencia. Si tomás lista, la clase cuenta como dada.";
  return horTiene(c) && !horDe(c, f).some(h => +h.dia === d.getDay()) ? `Según el horario, este curso no tiene clase los ${DIAS_SEM[d.getDay()]}${/s$/.test(DIAS_SEM[d.getDay()]) ? "" : "s"}.` : "";
}
function asqTodos(c, f){
  const sin = alumnosActivos(c).length - asqMarcas(c, f), t = alumnosActivos(c).length;
  return sin ? `<button type="button" class="btn btn-sm${sin === t ? " btn-primary" : ""}" data-act="asis-todos">${sin === t ? "Todos presentes" : sin === 1 ? "Marcar presente a quien falta" : `Marcar presentes a los ${sin} que faltan`}</button>${sin === t ? `<span class="hint">Después tocá A en quienes no vinieron.</span>` : ""}` : "";
}
/* Las últimas clases tomadas antes de ese día, de la más vieja a la más nueva */
const asqRastro = (c, aid, F) => `<span class="asq-r" aria-hidden="true">${F.map(x => { const k = (c.asis[x] || {})[aid] || ""; return `<i class="${/^[PATR]$/.test(k) ? k : "x"}"></i>`; }).join("")}</span>`;
/* Quiénes faltaron a las últimas tres clases tomadas o más */
function asqSeguidas(c, aid, T){ let n = 0, d = ""; for (let i = T.length - 1; i >= 0; i--){ const k = (c.asis[T[i]] || {})[aid]; if (!k) continue; if (k !== "A") break; n++; d = T[i]; } return n >= 3 ? {n, d} : null; }
function asqMirar(c){
  const T = asqTomadas(c), L = alumnosActivos(c).map(a => ({a, r:asisResumen(c, a.id), s:asqSeguidas(c, a.id, T)})).filter(x => x.s || x.r.alerta).sort((x, y) => (y.s ? y.s.n : 0) - (x.s ? x.s.n : 0) || y.r.pct - x.r.pct);
  if (!T.length) return "";
  const lim = +c.limiteFaltas || 20;
  return `<h3>Para seguir de cerca</h3>${L.length ? `<ul class="fml-l asq-s">${L.slice(0, 5).map(x => `<li><b>${esc(x.a.n)}</b><span>${x.s ? `No viene desde el ${esc(agFechaL(x.s.d))}: ${x.s.n} clases seguidas.` : `Acumula un ${x.r.pct} % de faltas.`}</span><button type="button" class="linkbtn" data-act="asq-fam" data-aid="${esc(x.a.id)}" aria-label="Escribir a la familia de ${esc(x.a.n)}">Escribir a la familia</button></li>`).join("")}</ul>${L.length > 5 ? `<p class="hint">Y ${L.length - 5} más, en «Familias».</p>` : ""}` : `<p class="hint">Nadie llega al ${lim} % de faltas ni faltó tres clases seguidas.</p>`}`;
}
function asqEste(c, f){
  if (!asqMarcas(c, f)) return "";
  return `<h3>¿Te equivocaste de día?</h3>${ASQ.mover ? `<div class="f"><label for="asq-g">Pasar esta asistencia al</label><input type="date" id="asq-g" max="${hoyIso()}"></div><div class="cur-bar"><button type="button" class="btn btn-sm btn-primary" data-act="asq-pasar">Pasar</button><button type="button" class="btn btn-sm" data-act="asq-no">Cancelar</button></div>` : `<div class="cur-bar"><button type="button" class="btn btn-sm" data-act="asq-mover">Pasarla a otro día</button><button type="button" class="btn btn-sm" data-act="asq-borrar">Borrar la de este día</button></div>`}`;
}
function asqFaltan(c){
  const L = asqSin(c); if (!L.length) return "";
  return `<h3>Clases sin asistencia</h3><div class="cur-bar">${L.slice(0, 6).map(f => `<button type="button" class="btn btn-sm asq-p" data-act="asq-dia" data-f="${f}" aria-label="Tomar la del ${esc(agFechaL(f))}">${DIAS_SEM[fechaDe(f).getDay()].slice(0, 3)} ${dm(fechaDe(f))}</button>`).join("")}</div>${L.length > 6 ? `<p class="hint">Y ${L.length - 6} más. Están todas en «Clases».</p>` : ""}`;
}
function htmlAsis(c){
  const als = alumnosActivos(c), f = asqDia(), m = (c.asis || {})[f] || {};
  if (!als.length) return vacioLista();
  if (ASQ.cid !== c.id) Object.assign(ASQ, {cid:c.id, mover:false});
  const F = asqTomadas(c).filter(x => x < f).slice(-5), av = asqAviso(c, f);
  return `<div class="cla asq"><div><p class="cla-res" id="asq-res" tabindex="-1">${esc(asqTit(f))}</p><p class="asq-e" id="asq-sub" role="status">${esc(asqSub(c, f))}</p>
    <div class="asq-t" role="group" aria-label="Día">${asqTira(c, f)}</div>
    <div class="asq-o"><label for="as-f">Otro día</label><input type="date" id="as-f" data-in="asisF" value="${esc(f)}"><!--sw--></div>
    ${av ? `<p class="aviso-c">${esc(av)}</p>` : ""}<div class="cur-bar" id="asq-todos">${asqTodos(c, f)}</div>
    <ul class="lista-asis">${als.map((a, i) => { const r = asisResumen(c, a.id); return `<li data-aid="${esc(a.id)}"><span class="la-n">${i + 1}</span><span class="la-nom">${esc(a.n)}<span class="asq-l">${F.length ? asqRastro(c, a.id, F) : ""}<small class="la-est${r.alerta ? " alerta" : ""}" id="las-${esc(a.id)}">${textoFaltas(r)}</small></span></span>
      <span class="asis-btns" role="group" aria-label="Asistencia de ${esc(a.n)}">${ASIS.map(([k, l]) => `<button type="button" class="ab ab-${k}" data-asis="${esc(a.id)}:${k}" aria-pressed="${m[a.id] === k}" title="${l}" aria-label="${l}">${k}</button>`).join("")}</span></li>`; }).join("")}</ul>
    <p class="hint">P es presente, A ausente, T tarde y R retiro antes de hora. Tarde y retiro cuentan como media falta.${F.length ? " Las marcas junto al nombre son las clases anteriores: el cuadrado es una falta y el medio, una tarde o un retiro." : ""}</p></div>
    <div class="cla-der"><div id="asq-sin">${asqFaltan(c)}</div><div id="asq-ver">${asqMirar(c)}</div><div id="asq-este">${asqEste(c, f)}</div></div></div>
    <details class="cur-sub asq-mes" id="asq-mes"${ASQ.mes ? " open" : ""}><summary>Planilla del mes</summary>${htmlMes(c)}</details>`;
}
/* Al marcar cambia lo que depende de la marca, sin volver a dibujar la lista */
function asqPintar(c){
  if (!$("asq-res")) return;
  const f = asqDia(), pon = (id, h) => { const x = $(id); if (x && x.innerHTML !== h && !(x.contains(document.activeElement) && id === "asq-este")) x.innerHTML = h; }, b = $("cur-panel").querySelector(`.asq-d[data-f="${f}"]`);
  pon("asq-sub", esc(asqSub(c, f))); pon("asq-todos", asqTodos(c, f)); pon("asq-ver", asqMirar(c)); pon("asq-este", asqEste(c, f)); pon("asq-sin", asqFaltan(c));
  if (b){ const t = document.createElement("template"); t.innerHTML = asqTira(c, f); const n = t.content.querySelector(`[data-f="${f}"]`); if (n){ b.className = n.className; b.innerHTML = n.innerHTML; b.setAttribute("aria-label", n.getAttribute("aria-label")); } }
}
function asqVer(foco){ reCur(); const x = foco && $("cur-panel").querySelector(foco); if (x) x.focus({preventScroll:true}); }
const asqIrDia = f => { CUR.asisF = f === hoyIso() ? "" : f; };
function asqAccion(c, act, ds){
  const f = asqDia();
  if (act === "asq-dia"){ ASQ.mover = false; asqIrDia(ds.f); asqVer(`.asq-d[data-f="${ds.f}"]`); const r = $("asq-res"); if (r) r.scrollIntoView({block:"nearest"}); }
  else if (act === "asq-fam") famAbrir(ds.aid, "wa", "faltas");
  else if (act === "asq-mover"){ ASQ.mover = true; asqVer("#asq-g"); }
  else if (act === "asq-no"){ ASQ.mover = false; asqVer('[data-act="asq-mover"]'); }
  else if (act === "asq-pasar"){
    const g = $("asq-g").value, mal = !fechaDe(g) ? "Elegí a qué día va." : g > hoyIso() ? "Esa fecha todavía no llegó." : g === f ? "Es el mismo día." : asqMarcas(c, g) ? `El ${agFechaL(g)} ya tiene asistencia.` : "";
    if (mal){ toast(mal); $("asq-g").focus(); return; }
    const antes = c.asis[g], pasar = (a, b) => { c.asis[b] = c.asis[a]; delete c.asis[a]; asqIrDia(b); };
    pasar(f, g); ASQ.mover = false; cguardar(); asqVer("#asq-res");
    toast(`La asistencia pasó al ${agFechaL(g)}.`, {label:"Deshacer", fn:() => { pasar(g, f); if (antes) c.asis[g] = antes; cguardar(); asqVer("#asq-res"); }});
  }
  else if (act === "asq-borrar"){
    const m = c.asis[f]; delete c.asis[f]; cguardar(); asqVer("#asq-res");
    toast(`Borraste la asistencia del ${agFechaL(f)}.`, {label:"Deshacer", fn:() => { c.asis[f] = m; cguardar(); asqIrDia(f); asqVer("#asq-res"); }});
  }
  else if (act === "asis-todos"){
    const A = alumnosActivos(c).filter(a => !((c.asis || {})[f] || {})[a.id]).map(a => a.id); todosPresentes(c, f); asqVer('.lista-asis [data-asis$=":A"]');
    toast(A.length === 1 ? "Quedó marcado 1 presente." : `Quedaron marcados ${A.length} presentes.`, {label:"Deshacer", fn:() => { A.forEach(id => { if (c.asis[f] && c.asis[f][id] === "P") delete c.asis[f][id]; }); if (c.asis[f] && !Object.keys(c.asis[f]).length) delete c.asis[f]; cguardar(); reCur(); }});
  }
}
function textoFaltas(r){ return !r.clases ? "" : r.faltas ? `${coma(r.faltas)} ${r.faltas <= 1 ? "falta" : "faltas"}${r.clases >= 4 ? ` (${r.pct} %)` : ""}` : "Sin faltas"; }
function perCorto(c, k){ return `${ORD[k]} ${c.regimen === "cuatri" ? "cuatrim." : "trim."}`; }
function vacioLista(){ return `<div class="lib-empty cur-vacio"><p>Este curso todavía no tiene la lista cargada.</p><button type="button" class="btn btn-sm btn-primary" data-act="config" data-cfd="lista">Cargar la lista</button></div>`; }
function fechasMes(c, mes){ return Object.keys(c.asis || {}).filter(f => f.startsWith(mes) && Object.keys(c.asis[f]).length).sort(); }
function htmlMes(c){
  const meses = [...new Set(Object.keys(c.asis || {}).map(f => f.slice(0, 7)))].sort();
  const mes = CUR.mes && meses.includes(CUR.mes) ? CUR.mes : meses[meses.length - 1] || hoyIso().slice(0, 7);
  const fs = fechasMes(c, mes), als = alumnosActivos(c);
  const nomMes = m => { const [y, mm] = m.split("-"); return `${cap(MESES[+mm - 1])} ${y}`; };
  return `<div class="cur-bar"><select data-in="mes" aria-label="Mes">${(meses.length ? meses : [mes]).map(m => `<option value="${m}"${m === mes ? " selected" : ""}>${nomMes(m)}</option>`).join("")}</select>
    <button type="button" class="btn btn-sm" data-act="mes-xlsx" data-mes="${mes}">Descargar Excel</button></div>
    ${fs.length ? `<div class="asq-w" role="region" aria-label="Planilla de asistencia del mes" tabindex="0"><table><thead><tr><th scope="col" class="nom">Estudiante</th>${fs.map(f => `<th scope="col">${dm(fechaDe(f))}</th>`).join("")}<th scope="col">Faltas</th></tr></thead><tbody>${als.map(a => {
      const fal = fs.reduce((s, f) => s + ({A:1, T:0.5, R:0.5}[c.asis[f][a.id]] || 0), 0);
      return `<tr><th scope="row" class="nom">${esc(a.n)}</th>${fs.map(f => { const k = c.asis[f][a.id] || ""; return `<td${/^[PATR]$/.test(k) ? ` class="k${k}"` : ""}>${esc(k)}</td>`; }).join("")}<td class="tot">${fal ? coma(fal) : ""}</td></tr>`; }).join("")}</tbody></table></div>` : `<p class="hint">No hay asistencia cargada en este mes.</p>`}`;
}
function hojaMes(c, mes){
  const fs = fechasMes(c, mes), als = alumnosActivos(c);
  const [y, mm] = mes.split("-");
  const filas = [[{v:`Asistencia de ${MESES[+mm - 1]} de ${y}`, s:7}], [`${nombreCurso(c)} · ${c.escuela || ""}`.trim()], [],
    ["N.º", "Estudiante", ...fs.map(f => dm(fechaDe(f))), "Ausentes", "Tardes", "Retiros", "Faltas"].map(v => ({v, s:1}))];
  als.forEach((a, i) => {
    const cods = fs.map(f => c.asis[f][a.id] || "");
    const cnt = k => cods.filter(x => x === k).length;
    filas.push([i + 1, a.n, ...cods, cnt("A"), cnt("T"), cnt("R"), cnt("A") + (cnt("T") + cnt("R")) * 0.5]);
  });
  filas.push([], ["P presente · A ausente · T tarde · R retiro. Una tarde o un retiro cuentan como media falta."]);
  return {nombre:`Asistencia ${MESES[+mm - 1]}`, filas, anchos:[6, 30, ...fs.map(() => 6), 10, 8, 8, 8], congelar:{x:2, y:4}, horizontal:true};
}

/* ---------- Notas ---------- */
/* Versión 263: la planilla del período y, para cargar, una página por evaluación (PNT.ev). PNT queda solo en memoria.
   En el celular las columnas de las evaluaciones se ocultan y cada estudiante lleva sus notas en un renglón chico (pnt-m). */
const PNT = {cid:"", ev:""};
const pntSin = (c, v) => !notaOk(c, v) && !faltoC(v); /* «A» de ausente no es una nota que falte */
const pntV = (c, aid, eid) => ((c.notas || {})[aid] || {})[eid] || "";
const pntFaltan = (c, eid) => alumnosActivos(c).filter(a => pntSin(c, pntV(c, a.id, eid)));
const pntCom = x => coma(Math.round(x * 100) / 100);
function pntProm(L){ const N = L.filter(x => x != null); return N.length ? N.reduce((a, b) => a + b, 0) / N.length : null; }
const pntPromEv = (c, eid) => pntProm(alumnosActivos(c).map(a => notaEval(c, a.id, eid)));
const pntPromPer = (c, p) => pntProm(alumnosActivos(c).map(a => notaEfectiva(c, a.id, p)));
function pntEv(c){
  if (PNT.cid !== c.id) Object.assign(PNT, {cid:c.id, ev:""});
  const e = PNT.ev && (c.evals || []).find(x => x.id === PNT.ev);
  if (!e || CUR.notasAnual || e.p !== CUR.per){ PNT.ev = ""; return null; }
  return e;
}
const pntEst = (c, eid) => { const n = pntFaltan(c, eid).length, t = alumnosActivos(c).length; return n === t ? "Sin notas" : n ? `${n === 1 ? "Falta" : "Faltan"} ${n}` : "Completa"; };
function pntMini(c, aid, p){
  const evs = evalsDe(c, p), aj = condCfgC(c).usar ? ajusteC(c, aid, p) : 0;
  return evs.map(e => { const v = pntV(c, aid, e.id), n = notaEval(c, aid, e.id); return n != null ? `<span${n < aprobC(c) ? ` class="baja"` : ""}>${pntCom(n)}</span>` : faltoC(v) ? `<span>A</span>` : `<span class="no">falta</span>`; }).join(" ") + (aj ? ` <span class="aj">conducta ${signo(aj)}</span>` : "");
}
function pntTit(c, p){
  const evs = evalsDe(c, p), con = evs.map(e => [e, pntFaltan(c, e.id).length]).filter(x => x[1]), n = con.reduce((s, x) => s + x[1], 0);
  if (!evs.length) return `Todavía no hay evaluaciones en el ${nombrePeriodo(c, p)}.`;
  return n ? `${n === 1 ? "Falta 1 nota" : `Faltan ${n} notas`} en ${con.length === 1 ? `«${con[0][0].t}»` : `${con.length} evaluaciones`}.` : `El ${nombrePeriodo(c, p)} tiene todas las notas.`;
}
function pntSub(c, p){
  if (!evalsDe(c, p).length) return `Agregá las pruebas, los trabajos prácticos y las lecciones: la nota del período se calcula sola${condCfgC(c).usar ? ", con el promedio y el ajuste por conducta" : " con el promedio"}.`;
  const N = alumnosActivos(c).map(a => [a, notaEfectiva(c, a.id, p)]).filter(x => x[1] != null), L = N.filter(x => x[1] < aprobC(c)).map(x => x[0]), ap = coma(aprobC(c));
  return !N.length ? "" : L.length ? `Por debajo de ${ap}: ${L.slice(0, 4).map(a => a.n).join("; ")}${L.length > 4 ? ` y ${L.length - 4} más` : ""}.` : `Nadie está por debajo de ${ap}.`;
}
const pntForm = () => `<div class="eval-form" id="eval-form" hidden><div class="f"><label for="ev-t">Nombre</label><input id="ev-t" placeholder="Ej.: Evaluación escrita, TP 1, Lección oral"></div><div class="f"><label for="ev-f">Fecha</label><input id="ev-f" type="date" value="${hoyIso()}"></div><button type="button" class="btn btn-sm btn-primary" data-act="eval-ok" id="ev-ok">Agregar</button><button type="button" class="btn btn-sm" data-act="eval-no">Cancelar</button></div>`;
const pntIn = (c, k, v, et, ph, cl) => `<input class="pnt-in${cl ? ` ${cl}` : ""}" inputmode="decimal" enterkeyhint="next" autocomplete="off" ${k} value="${esc(v || "")}" placeholder="${esc(ph || " ")}" aria-label="${esc(et)}"${malNota(c, v)}>`;
const pntBaja = (c, n) => n != null && n < aprobC(c) ? "baja" : "";
/* el casillero del recuperatorio se marca para quien no llega */
const pntRec = (c, aid, p) => pntBaja(c, notaPeriodo(c, aid, p)) ? " va" : "";
const pntNom = (a, mini) => `<th scope="row" class="nom">${esc(a.n)}${mini == null ? "" : `<small class="pnt-m" data-pntm="${esc(a.id)}">${mini}</small>`}</th>`;
const pntN = i => `<td class="num">${i + 1}</td>`;
function htmlNotasV60(c){
  const als = alumnosActivos(c);
  if (!als.length) return vacioLista();
  const nP = c.periodos.length;
  if (CUR.per == null || CUR.per >= nP) CUR.per = perVer(c);
  const chips = `<div class="seg per-sel" role="group" aria-label="Período">${c.periodos.map((_, p) => `<button type="button" data-per="${p}" aria-pressed="${!CUR.notasAnual && CUR.per === p}">${perCorto(c, p)}</button>`).join("")}<button type="button" data-per="anual" aria-pressed="${!!CUR.notasAnual}">Cierre anual</button></div>`;
  const e = pntEv(c);
  return `<div class="pnt">${CUR.notasAnual ? chips + htmlAnual(c) : e ? pntPagina(c, e) : chips + pntPlanilla(c)}</div>`;
}
/* ---------- El período entero ---------- */
function pntPlanilla(c){
  const als = alumnosActivos(c), p = CUR.per, evs = evalsDe(c, p), g = condCfgC(c), P = c.periodos[p];
  const arriba = `<p class="cla-res" id="pnt-res" tabindex="-1">${esc(pntTit(c, p))}</p><p class="pnt-s" id="pnt-sub">${esc(pntSub(c, p))}</p>
    <div class="cur-bar"><button type="button" class="btn btn-sm btn-primary" data-act="eval-nueva">Agregar evaluación</button>${evs.length ? `<button type="button" class="btn btn-sm" data-crabrir>Corregir con foto</button>` : ""}</div>${pntForm()}`;
  const lista = evs.length ? `<ul class="fml-l pnt-l">${evs.map(e => `<li><button type="button" data-act="pnt-ev" data-eid="${esc(e.id)}"><span class="t">${esc(e.t)}</span><span class="d">${e.f ? esc(agFechaL(e.f)) : "Sin fecha"}<small data-ntw="${esc(e.id)}"></small></span><span class="e" data-pnte="${esc(e.id)}">${pntEst(c, e.id)}</span></button></li>`).join("")}</ul>` : "";
  const fila = (a, i) => {
    const pr = promPeriodo(c, a.id, p), aj = ajusteC(c, a.id, p), calc = notaPeriodoCalc(c, a.id, p), pp = ((c.per || {})[a.id] || {})["p" + p] || {}, id = esc(a.id);
    return `<tr data-aid="${id}">${pntN(i)}${pntNom(a, pntMini(c, a.id, p))}${evs.map(e => { const v = pntV(c, a.id, e.id); return `<td class="ev">${pntIn(c, `data-nota="${id}|${esc(e.id)}"`, v, `${e.t}, ${a.n}`, "", pntBaja(c, notaEval(c, a.id, e.id)))}</td>`; }).join("")}
      <td class="c" data-cprom="${id}">${fmtN(pr)}</td>${g.usar ? `<td class="c cj" data-caj="${id}">${aj ? signo(aj) : ""}</td>` : ""}
      <td>${pntIn(c, `data-pman="${id}|${p}"`, pp.man, `Nota del período, ${a.n}`, fmtN(calc), `per ${pntBaja(c, notaPeriodo(c, a.id, p))}`)}</td><td>${pntIn(c, `data-prec="${id}|${p}"`, pp.rec, `Recuperatorio, ${a.n}`, "", `rec${pntRec(c, a.id, p)}`)}</td></tr>`; };
  const tabla = evs.length || als.some(a => { const o = ((c.per || {})[a.id] || {})["p" + p]; return o && (o.man || o.rec); }) ? `<div class="pnt-w pnt-todo" role="region" aria-label="Planilla de notas" tabindex="0"><table class="pnt-t"><thead><tr><th scope="col" class="num">N.º</th><th scope="col" class="nom">Estudiante</th>${evs.map(e => `<th scope="col" class="ev"><button type="button" class="linkbtn" data-act="pnt-ev" data-eid="${esc(e.id)}" aria-label="Abrir ${esc(e.t)}">${esc(e.t)}</button><small>${e.f ? dm(fechaDe(e.f)) : "sin fecha"}</small><small data-ntw="${esc(e.id)}"></small></th>`).join("")}<th scope="col" class="c">Promedio</th>${g.usar ? `<th scope="col" class="c cj">Conducta</th>` : ""}<th scope="col">Nota del período</th><th scope="col">Recupe&shy;ratorio</th></tr></thead>
    <tbody>${als.map(fila).join("")}</tbody><tfoot><tr><td class="num"></td><th scope="row" class="nom">Promedio del curso</th>${evs.map(e => `<td class="ev" data-pntp="${esc(e.id)}">${fmtN(pntPromEv(c, e.id))}</td>`).join("")}<td class="c"></td>${g.usar ? `<td class="c cj"></td>` : ""}<td data-pntp="per">${fmtN(pntPromPer(c, p))}</td><td></td></tr></tfoot></table></div>
    <p class="hint">La nota del período se calcula sola. Si escribís otra encima, vale la tuya y queda subrayada. Con recuperatorio, cuenta la más alta.</p>` : "";
  return arriba + lista + tabla + `<!--cri--><div class="cur-bar pnt-mas">${evs.length ? `<button type="button" class="btn btn-sm" data-act="corregir">Corregir de a uno</button>` : ""}<button type="button" class="btn btn-sm" data-act="grupos-notas">Armar grupos con estas notas</button></div>
    <p class="hint">El ${esc(nombrePeriodo(c, p))} va del ${esc(agFechaL(P.ini))} al ${esc(agFechaL(P.fin))}. Cada evaluación entra en el período de su fecha.</p>`;
}
/* ---------- Una evaluación: un renglón por estudiante ---------- */
function pntPagina(c, e){
  const als = alumnosActivos(c), p = e.p, au = (c.asis || {})[e.f] || {};
  return `<button type="button" class="linkbtn pnt-v" data-act="pnt-volver">Volver al ${esc(nombrePeriodo(c, p))}</button>
    <h3 class="pnt-h" id="pnt-h" tabindex="-1">${esc(e.t)}</h3><p class="pnt-s">${e.f ? esc(cap(agFechaL(e.f))) : "Sin fecha"}<small data-ntw="${esc(e.id)}"></small></p>${pntForm()}
    <div class="cla"><div><p class="cla-res" id="pnt-er" role="status">${esc(pntEr(c, e))}</p>
    <table class="pnt-t pnt-una"><thead><tr><th scope="col" class="num">N.º</th><th scope="col" class="nom">Estudiante</th><th scope="col">Nota</th><th scope="col">Va en el período</th></tr></thead><tbody>${als.map((a, i) => `<tr data-aid="${esc(a.id)}">${pntN(i)}<th scope="row" class="nom">${esc(a.n)}${au[a.id] === "A" ? `<small>Faltó ese día</small>` : ""}</th><td>${pntIn(c, `data-nota="${esc(a.id)}|${esc(e.id)}"`, pntV(c, a.id, e.id), `${e.t}, ${a.n}`, "", pntBaja(c, notaEval(c, a.id, e.id)))}</td><td class="c" data-pntq="${esc(a.id)}">${pntQ(c, a.id, p)}</td></tr>`).join("")}</tbody></table></div>
    <div class="cla-der"><h3>Cómo salió</h3><p id="pnt-es">${pntEs(c, e)}</p><h3>Para cargar más rápido</h3><p class="hint">Enter pasa al renglón siguiente. Si alguien faltó, escribí A: no cuenta en el promedio. También podés copiar una columna de Excel y pegarla en la primera nota.</p>
      <div class="cur-bar"><button type="button" class="btn btn-sm" data-act="corregir">Corregir de a uno</button><button type="button" class="btn btn-sm" data-crabrir>Corregir con foto</button></div>
      <h3>La evaluación</h3><div class="cur-bar"><button type="button" class="btn btn-sm" data-act="eval-ed" data-eid="${esc(e.id)}">Cambiar nombre o fecha</button><button type="button" class="btn btn-sm" data-act="eval-del" data-eid="${esc(e.id)}">Quitar</button></div></div></div>`;
}
const pntQ = (c, aid, p) => { const n = notaEfectiva(c, aid, p); return n == null ? "" : `<span class="${pntBaja(c, n)}">${pntCom(n)}</span>`; };
function pntEr(c, e){ const n = pntFaltan(c, e.id).length, t = alumnosActivos(c).length; return n === t ? "Todavía no cargaste notas." : n ? `Cargaste ${t - n} de ${t}. ${n === 1 ? "Falta 1 nota" : `Faltan ${n} notas`}.` : "Están todas las notas."; }
function pntEs(c, e){
  const N = alumnosActivos(c).map(a => notaEval(c, a.id, e.id)).filter(x => x != null), ap = aprobC(c), si = N.filter(x => x >= ap).length;
  return N.length ? `Promedio ${pntCom(pntProm(N))}. ${si === N.length ? (si === 1 ? `La única nota llega a ${coma(ap)}.` : `Las ${si} notas llegan a ${coma(ap)}.`) : si ? `${si === 1 ? "Llega" : "Llegan"} a ${coma(ap)} ${si} de ${N.length}.` : `Ninguna nota llega a ${coma(ap)}.`} ${Math.min(...N) < Math.max(...N) ? `La más baja es ${pntCom(Math.min(...N))} y la más alta, ${pntCom(Math.max(...N))}.` : ""}` : "El promedio y cuántos aprobaron aparecen cuando cargues la primera nota.";
}
/* Lo que depende de las notas de un estudiante, sin tocar los campos */
function actualizarFilaNotas(c, aid){
  const p = CUR.per, P = $("cur-panel"), q = (s, f) => P.querySelectorAll(s).forEach(f), id = CSS.escape(aid), ne = notaPeriodo(c, aid, p), aj = ajusteC(c, aid, p), pon = (i, t) => { const x = $(i); if (x && x.innerHTML !== t) x.innerHTML = t; };
  q(`[data-nota^="${id}|"]`, x => x.classList.toggle("baja", !!pntBaja(c, notaEval(c, aid, x.dataset.nota.split("|")[1]))));
  q(`[data-cprom="${id}"]`, x => { x.textContent = fmtN(promPeriodo(c, aid, p)); });
  q(`[data-caj="${id}"]`, x => { x.textContent = aj ? signo(aj) : ""; });
  q(`[data-pntm="${id}"]`, x => { x.innerHTML = pntMini(c, aid, p); });
  q(`[data-pntq="${id}"]`, x => { x.innerHTML = pntQ(c, aid, p); });
  q(`[data-pman="${id}|${p}"]`, x => { x.placeholder = fmtN(notaPeriodoCalc(c, aid, p)) || " "; x.classList.toggle("baja", !!pntBaja(c, ne)); });
  q(`[data-prec="${id}|${p}"]`, x => x.classList.toggle("va", !!pntRec(c, aid, p)));
  q("[data-pnte]", x => { x.textContent = pntEst(c, x.dataset.pnte); });
  q("[data-pntp]", x => { x.textContent = fmtN(x.dataset.pntp === "per" ? pntPromPer(c, p) : pntPromEv(c, x.dataset.pntp)); });
  pon("pnt-res", esc(pntTit(c, p))); pon("pnt-sub", esc(pntSub(c, p)));
  const e = pntEv(c); if (e){ pon("pnt-er", esc(pntEr(c, e))); pon("pnt-es", pntEs(c, e)); }
}
function pntIr(c, eid, foco){
  PNT.cid = c.id; PNT.ev = eid || ""; if (eid){ CUR.per = (c.evals.find(e => e.id === eid) || {p:CUR.per}).p; CUR.notasAnual = false; }
  reCur(); const x = $("cur-panel").querySelector(foco || (eid ? "#pnt-h" : "#pnt-res")); if (x){ x.focus({preventScroll:true}); x.scrollIntoView({block:"nearest"}); }
}
function pntQuitar(c, eid){
  const i = c.evals.findIndex(e => e.id === eid); if (i < 0) return;
  const ev = c.evals[i], N = Object.entries(c.notas || {}).filter(([, m]) => m && eid in m).map(([a, m]) => [a, m[eid]]);
  c.evals.splice(i, 1); N.forEach(([a]) => delete c.notas[a][eid]); cguardar(); pntIr(c, "");
  toast(`Quitaste «${ev.t}»${N.length ? " y sus notas" : ""}.`, {label:"Deshacer", fn:() => { c.evals.splice(i, 0, ev); N.forEach(([a, v]) => { (c.notas[a] = c.notas[a] || {})[eid] = v; }); cguardar(); reCur(); }});
}
/* Enter y las flechas recorren la columna, como en una planilla */
function pntTecla(ev){
  const t = ev.target; if (!(t instanceof HTMLInputElement) || !t.closest(".pnt") || !t.classList.contains("pnt-in") || ev.isComposing) return;
  const d = ev.key === "Enter" ? (ev.shiftKey ? -1 : 1) : ev.key === "ArrowDown" ? 1 : ev.key === "ArrowUp" ? -1 : 0; if (!d) return;
  const k = ["nota", "pman", "prec", "fin"].find(x => t.dataset[x]), col = k + (/nota|fin/.test(k) ? t.dataset[k].split("|")[1] : "");
  const L = [...t.closest("tbody").querySelectorAll(`[data-${k}]`)].filter(x => k + (/nota|fin/.test(k) ? x.dataset[k].split("|")[1] : "") === col), n = L[L.indexOf(t) + d];
  ev.preventDefault(); if (n){ n.focus(); n.select(); } else if (ev.key === "Enter") t.blur();
}
/* Una columna copiada de Excel: con los nombres al lado, cada nota va a su estudiante; si no, van en orden desde el renglón elegido */
function pntPegar(ev){
  const t = ev.target; if (!(t instanceof HTMLInputElement) || !t.dataset.nota || !t.closest(".pnt")) return;
  const F = String((ev.clipboardData || {getData:() => ""}).getData("text") || "").replace(/\r/g, "").replace(/\n+$/, "").split("\n"); if (F.length < 2) return;
  ev.preventDefault();
  const c = cursoSel(), [aid, eid] = t.dataset.nota.split("|"), als = alumnosActivos(c), vale = v => notaOk(c, v) || faltoC(v);
  const R = F.map(l => { const C = l.split("\t").map(x => x.trim()), i = C.map(vale).lastIndexOf(true); return {v:i < 0 ? "" : C[i], n:C.filter((x, j) => j !== i && nombrePartes(x).join("").length > 2 && !esNumC(x)).join(" "), tx:C.filter(Boolean).join(" ")}; });
  const conNom = R.filter(r => r.n && r.v).length > R.filter(r => r.v).length / 2, L = [], sin = [];
  if (conNom) R.forEach(r => { if (!r.v) return; const a = als.find(x => parecidoNombre(x.n, r.n) === 1 && !L.some(y => y[0] === x.id)); if (a) L.push([a.id, r.v]); else sin.push(r.n || r.v); });
  else { const i0 = als.findIndex(a => a.id === aid); R.forEach((r, i) => { const a = als[i0 + i]; if (r.v && a) L.push([a.id, r.v]); else if (r.tx) sin.push(r.tx); }); }
  if (!L.length){ toast("No encontré notas de esta escala en lo que pegaste."); return; }
  const antes = L.map(([a]) => [a, pntV(c, a, eid)]), poner = X => { X.forEach(([a, v]) => { (c.notas[a] = c.notas[a] || {})[eid] = v; }); cguardar(); };
  poner(L); reCur(); const f = $("cur-panel").querySelector(`[data-nota="${CSS.escape(aid)}|${CSS.escape(eid)}"]`); if (f) f.focus();
  toast(`Se ${L.length === 1 ? "pegó 1 nota" : `pegaron ${L.length} notas`}${conNom ? ", cada una por el nombre" : ", en el orden de la lista"}.${sin.length ? ` ${sin.length === 1 ? "Quedó sin usar" : "Quedaron sin usar"}: ${sin.slice(0, 3).join("; ").slice(0, 90)}${sin.length > 3 ? ` y ${sin.length - 3} más` : ""}.` : ""}`, {label:"Deshacer", fn:() => { poner(antes); reCur(); }});
}
/* ---------- El cierre anual ---------- */
const pntAnCols = K => ({dic:K.some(k => ["dic", "dic-ok", "feb", "feb-ok", "previa"].includes(k.k)), feb:K.some(k => ["feb", "feb-ok", "previa"].includes(k.k))});
const pntAnCl = V => (V.dic ? "" : " sin-dic") + (V.feb ? "" : " sin-feb"); /* las columnas que nadie necesita quedan ocultas */
function pntAnTit(c, K){
  const n = (...x) => K.filter(k => x.includes(k.k)).length, [ok, d, f, pv, cur] = [n("ok", "dic-ok", "feb-ok"), n("dic"), n("feb"), n("previa"), n("curso")];
  if (cur === K.length) return "Todavía faltan notas para cerrar el año.";
  return cap(listaNatural([ok ? `${ok} ${ok === 1 ? "aprobó" : "aprobaron"}` : "", d ? `${d} ${d === 1 ? "va" : "van"} a diciembre` : "", f ? `${f} ${f === 1 ? "va" : "van"} a febrero o marzo` : "", pv ? `${pv} ${pv === 1 ? "queda" : "quedan"} con la materia previa` : "", cur ? `a ${cur} le${cur === 1 ? "" : "s"} faltan notas` : ""].filter(Boolean))) + ".";
}
function pntAnSub(c){
  const L = c.periodos.map((_, p) => [p, alumnosActivos(c).filter(a => notaEfectiva(c, a.id, p) == null).length]).filter(x => x[1]);
  return L.length ? `Sin nota: ${listaNatural(L.map(([p, n]) => `${nombrePeriodo(c, p)} (${n === alumnosActivos(c).length ? "todo el curso" : n})`))}.` : "";
}
function pntAnFila(c, a, i){
  const k = condicion(c, a.id), f = (c.fin || {})[a.id] || {}, id = esc(a.id), ap = aprobC(c), v = pntAnCols([k]);
  const cel = x => x == null ? `<td class="c pp"></td>` : `<td class="c pp ${x < ap ? "baja" : ""}">${pntCom(x)}</td>`;
  const mini = k.ps.map(x => x == null ? `<span class="no">falta</span>` : `<span${x < ap ? ` class="baja"` : ""}>${pntCom(x)}</span>`).join(" ");
  return `<tr data-aid="${id}">${pntN(i)}<th scope="row" class="nom">${esc(a.n)}<small class="pnt-m">${mini}<br>${esc(k.t)}</small></th>${k.ps.map(cel).join("")}<td class="c ${pntBaja(c, k.anual)}">${fmtN(k.anual)}</td><td class="pp cond-${esc(k.k)}">${esc(k.t)}</td>
      <td class="dic">${v.dic ? pntIn(c, `data-fin="${id}|dic"`, f.dic, `Diciembre, ${a.n}`) : ""}</td><td class="feb">${v.feb ? pntIn(c, `data-fin="${id}|feb"`, f.feb, `Febrero o marzo, ${a.n}`) : ""}</td><td class="c def">${fmtN(k.def)}</td></tr>`;
}
function htmlAnual(c){
  const als = alumnosActivos(c), ap = coma(aprobC(c)), K = als.map(a => condicion(c, a.id)), V = pntAnCols(K);
  return `<p class="cla-res" id="pnt-res" tabindex="-1">${esc(pntAnTit(c, K))}</p><p class="pnt-s" id="pnt-sub">${esc(pntAnSub(c))}</p>
    <div class="pnt-w" role="region" aria-label="Notas del año" tabindex="0"><table class="pnt-t pnt-an${pntAnCl(V)}"><thead><tr><th scope="col" class="num">N.º</th><th scope="col" class="nom">Estudiante</th>${c.periodos.map((_, p) => `<th scope="col" class="c pp">${perCorto(c, p)}</th>`).join("")}<th scope="col" class="c">Anual</th><th scope="col" class="pp cn">Condición</th><th scope="col" class="dic">Dic.</th><th scope="col" class="feb">Feb. o marzo</th><th scope="col" class="c">Defini&shy;tiva</th></tr></thead><tbody>${als.map((a, i) => pntAnFila(c, a, i)).join("")}</tbody></table></div>
    <p class="hint">${c.condApr === "todos" ? `Aprueba quien aprueba todos los períodos y llega a ${ap} de promedio.` : `Aprueba quien llega a ${ap} de promedio anual.`}${V.dic ? " Si alguien faltó a la mesa, escribí A." : " Las columnas de diciembre y febrero aparecen si alguien las necesita."}</p>
    <div class="cur-bar pnt-mas"><button type="button" class="btn btn-sm" data-act="pnt-cierre">Ver quiénes recuperan y el acta</button></div>`;
}
/* Al cargar diciembre o febrero cambian solo las celdas de ese renglón que dependen de la nota: así no se pierde el foco */
function pntAnual(c, t){
  const tr = t.closest("tr"), als = alumnosActivos(c), K = als.map(a => condicion(c, a.id)), V = pntAnCols(K), tb = t.closest("table");
  tb.className = "pnt-t pnt-an" + pntAnCl(V);
  const i = als.findIndex(a => a.id === tr.dataset.aid), tm = document.createElement("template"); if (i < 0) return;
  tm.innerHTML = `<table><tbody>${pntAnFila(c, als[i], i)}</tbody></table>`; const N = [...tm.content.querySelector("tr").children];
  [...tr.children].forEach((x, j) => { if (x.contains(t) || (x.querySelector("input") && N[j].querySelector("input"))) return; if (x.innerHTML !== N[j].innerHTML){ x.innerHTML = N[j].innerHTML; } x.className = N[j].className; });
  $("pnt-res").textContent = pntAnTit(c, K); $("pnt-sub").textContent = pntAnSub(c);
}

/* ---------- Corrector de a uno, con rúbrica ---------- */
function rubricasDelCurso(c){
  return planesDelCurso(c).map(e => ({id:e.id, t:tituloPlan(e.data), r:parseRubrica(e.data.v.rubrica || "")})).filter(x => x.r.rows.length);
}
/* La rúbrica con la que se corrigió esa evaluación o, si no hay, la primera del curso */
function rubDeEval(c, eid, rubs){ const id = (c.rubDe || {})[eid]; return rubs.some(r => r.id === id) ? id : rubs[0] ? rubs[0].id : ""; }
function abrirCorrector(c){
  const evs = evalsDe(c, CUR.per);
  if (!evs.length) return;
  const rubs = rubricasDelCurso(c);
  const ev = evs.find(e => e.id === PNT.ev) || evs[evs.length - 1], al = alumnosActivos(c), i0 = al.findIndex(a => pntSin(c, pntV(c, a.id, ev.id)));
  CUR.corr = {eid:ev.id, i:Math.max(0, i0), rub:rubDeEval(c, ev.id, rubs)};
  $("corr").hidden = false; document.body.style.overflow = "hidden";
  pintarCorrector();
}
function pintarCorrector(){
  const c = cursoSel(), K = CUR.corr, als = alumnosActivos(c);
  if (!c || !K) return;
  const a = als[K.i], ev = c.evals.find(e => e.id === K.eid), rubs = rubricasDelCurso(c), rb = rubs.find(r => r.id === K.rub);
  const lv = (((c.rub || {})[a.id] || {})[K.eid]) || [];
  const head = rb ? rb.r.head.slice(1) : [];
  const nota = ((c.notas || {})[a.id] || {})[K.eid] || "";
  $("corr-in").innerHTML = `<div class="corr-top"><select data-cin="eid" aria-label="Evaluación">${evalsDe(c, CUR.per).map(e => `<option value="${esc(e.id)}"${e.id === K.eid ? " selected" : ""}>${esc(e.t)}</option>`).join("")}</select>
      <select data-cin="rub" aria-label="Rúbrica"><option value="">Sin rúbrica: nota directa</option>${rubs.map(r => `<option value="${esc(r.id)}"${r.id === K.rub ? " selected" : ""}>Rúbrica de «${esc(r.t)}»</option>`).join("")}</select>
      <button type="button" class="btn btn-sm" data-cact="cerrar">Listo</button></div>
    <div class="corr-al"><span>${K.i + 1} de ${als.length}</span><b>${esc(a.n)}</b></div>
    ${rb ? `<div class="corr-rub">${rb.r.rows.map((row, j) => `<div class="corr-crit"><p>${esc(row[0])}</p><div class="corr-niv" role="group" aria-label="${esc(row[0])}">${head.map((h, k) => `<button type="button" data-niv="${j}:${k}" aria-pressed="${lv[j] === k}" title="${esc(row[k + 1] || "")}">${esc(h)}</button>`).join("")}</div></div>`).join("")}</div>` : ""}
    <div class="corr-nota"><label for="corr-n">Nota</label><input id="corr-n" inputmode="decimal" value="${esc(nota)}" placeholder="${rb ? "Se calcula con la rúbrica" : "Escribí la nota"}"></div>
    <div class="f"><label for="corr-com">Comentario (opcional, pasa al informe para la familia)</label><textarea id="corr-com" rows="2" data-mic>${esc((((c.coment || {})[a.id]) || {})[K.eid] || "")}</textarea></div>
    <div class="corr-nav"><button type="button" class="btn" data-cact="prev"${K.i === 0 ? " disabled" : ""}>Anterior</button><button type="button" class="btn btn-primary" data-cact="next">${K.i < als.length - 1 ? "Guardar y seguir" : "Guardar y terminar"}</button></div>`;
  ponerMics($("corr-in"));
}
function notaDeRubrica(c, niveles, nNiv){
  const max = maxC(c), min = Math.max(1, aprobC(c) - maxC(c) * 0.2);
  const pts = niveles.filter(x => x != null).map(k => nNiv > 1 ? max - k * (max - min) / (nNiv - 1) : max);
  return pts.length ? redondear(c, pts.reduce((s, x) => s + x, 0) / pts.length) : null;
}
function guardarCorrector(){
  const c = cursoSel(), K = CUR.corr, a = alumnosActivos(c)[K.i];
  const n = $("corr-n").value.trim(), com = $("corr-com").value.trim();
  avisarNota(c, n);
  (c.notas[a.id] = c.notas[a.id] || {})[K.eid] = n;
  c.coment = c.coment || {}; (c.coment[a.id] = c.coment[a.id] || {})[K.eid] = com;
  cguardar();
}

/* ---------- Conducta ---------- */
/* Versión 260: se elige qué pasó y se toca a cada estudiante, como al tomar lista. CUR.condAid vacío es el curso; con un id, la página de ese estudiante.
   CDU guarda lo elegido y lo escrito sin guardar: solo en memoria. */
const CDU = {cid:"", dia:"", q:null, p:null, ed:"", bor:{}, otra:""};
const cdMismo = (k, aid, tipo, t, f) => k && k.aid === aid && k.f === f && k.tipo === tipo && norm(k.t || "") === norm(t);
const cdHay = (c, aid, tipo, t, f) => (c.cond || []).filter(k => cdMismo(k, aid, tipo, t, f));
/* El día en que se anota: hoy, salvo que se elija otro. Vuelve a hoy al cambiar el día */
function cdFecha(){
  const hoy = hoyIso(); if (CDU.dia !== hoy){ CDU.dia = hoy; CUR.condF = ""; }
  return CUR.condF && fechaDe(CUR.condF) && CUR.condF <= hoy ? CUR.condF : hoy;
}
function cdClaseAntes(c){
  if (!horTiene(c)) return "";
  for (let n = 1; n <= 21; n++){ const f = lcMas(hoyIso(), -n), d = fechaDe(f); if (horDe(c, f).some(h => +h.dia === d.getDay()) && !sinClases(d, c.escuela)) return f; }
  return "";
}
/* Las conductas de siempre y las que el docente escribió antes en este curso */
function cdOpciones(c, tipo){
  const base = tipo === "+" ? COND_POS : COND_NEG, N = base.map(norm);
  const mias = contar((c.cond || []).filter(k => k && k.tipo === tipo && k.t && k.t.length <= 60)).map(([t]) => t).filter((t, i, L) => !N.includes(norm(t)) && L.findIndex(x => norm(x) === norm(t)) === i).slice(0, 4);
  return [...base, ...mias];
}
const cdCuantas = (d, corto) => listaNatural([d.pos.length ? `${d.pos.length} ${d.pos.length === 1 ? "positiva" : "positivas"}` : "", d.neg.length ? `${d.neg.length} a mejorar` : ""].filter(Boolean)) || (corto ? "" : "sin registros");
const cdMarcas = L => `<span class="cdt-ms" aria-hidden="true">${L.slice().sort((a, b) => (a.f || "").localeCompare(b.f || "") || a.ts - b.ts).slice(-16).map(k => `<i class="${k.tipo === "+" ? "p" : "n"}"></i>`).join("")}</span>`;
const cdDia = c => `<div class="cdt-dia"><label for="cd-f">Se anota para el</label><input type="date" id="cd-f" value="${cdFecha()}" max="${hoyIso()}"><span id="cdt-db">${cdDiaBot(c)}</span></div><div id="cdt-dn" role="status">${cdDiaNota()}</div>`;
function cdDiaBot(c){
  const f = cdFecha(), hoy = hoyIso(), ult = cdClaseAntes(c);
  return `${f !== hoy ? `<button type="button" class="btn btn-sm" data-act="cd-dia" data-f="${hoy}">Hoy</button>` : ""}${ult && f !== ult ? `<button type="button" class="btn btn-sm" data-act="cd-dia" data-f="${ult}">Última clase, ${DIAS_SEM[fechaDe(ult).getDay()].slice(0, 3)} ${dm(fechaDe(ult))}</button>` : ""}`;
}
function cdDiaNota(mal){ const f = cdFecha(); return mal ? `<p class="fml-av fml-por">${mal}</p>` : f !== hoyIso() ? `<p class="fml-av fml-por">Estás anotando para el ${esc(agFechaL(f))}, no para hoy.</p>` : ""; }
/* Al escribir la fecha se actualiza lo que depende de ella, sin tocar el campo */
function cdPonerDia(t){
  const c = cursoSel(), hoy = hoyIso(), v = t.value, vale = v && v <= hoy && v >= lcMas(hoy, -400), a = alumnosActivos(c).find(x => x.id === CUR.condAid);
  cdFecha(); CUR.condF = vale && v !== hoy ? v : "";
  $("cdt-db").innerHTML = cdDiaBot(c); $("cdt-dn").innerHTML = cdDiaNota(vale ? "" : v > hoy ? "Esa fecha todavía no llegó: se anota para hoy." : "Falta completar la fecha: mientras tanto, se anota para hoy.");
  $("cdt-cu").innerHTML = a ? cdChips(c, a) : CDU.q ? cdQuienes(c, alumnosActivos(c)) : cdChips(c, null);
}
/* Las dos listas de conductas. Con un estudiante, cada una queda marcada si ya la tiene ese día */
function cdChips(c, a){
  const f = cdFecha(), G = (tipo, h) => `<h4 id="cdt-g${tipo === "+" ? "p" : "n"}">${h}</h4><div class="cdt-op" role="group" aria-labelledby="cdt-g${tipo === "+" ? "p" : "n"}">${cdOpciones(c, tipo).map(t => { const n = a ? cdHay(c, a.id, tipo, t, f).length : 0; return `<button type="button" class="cchip ${tipo === "+" ? "pos" : "neg"}" data-act="${a ? "cd-tocar" : "cd-que"}" data-tipo="${tipo}" data-t="${esc(t)}"${a ? ` data-aid="${esc(a.id)}" aria-pressed="${n > 0}"` : ""}>${esc(t)}${n > 1 ? ` (${n})` : ""}</button>`; }).join("")}</div>`;
  return `${G("+", "Positivas")}${G("-", "A mejorar")}<div class="cdt-otra"><label for="cd-otra">Otra, con tus palabras</label><div><input id="cd-otra" value="${esc(CDU.otra)}" maxlength="120" placeholder="Ej.: explicó el tema a otro" autocomplete="off"><button type="button" class="btn btn-sm" data-act="cd-otra" data-tipo="+">Es positiva</button><button type="button" class="btn btn-sm" data-act="cd-otra" data-tipo="-">Es a mejorar</button></div></div>`;
}
function cdQuienes(c, als){
  const f = cdFecha(), q = CDU.q, D = (c.asis || {})[f] || {}, n = als.filter(a => cdHay(c, a.id, q.tipo, q.t, f).length).length;
  return `<div class="cdt-q ${q.tipo === "+" ? "p" : "n"}"><p id="cdt-q" tabindex="-1"><b>${esc(q.t)}</b> <span>${q.tipo === "+" ? "Positiva" : "A mejorar"}</span></p><button type="button" class="btn btn-sm" data-act="cd-que">Anotar otra cosa</button></div>
    <p class="hint">Tocá a cada estudiante para anotársela. Si lo tocás de nuevo, se borra.</p>
    <div class="cdt-al" role="group" aria-label="A quiénes">${als.map(a => { const k = cdHay(c, a.id, q.tipo, q.t, f).length; return `<button type="button" data-act="cd-tocar" data-aid="${esc(a.id)}" data-tipo="${q.tipo}" data-t="${esc(q.t)}" aria-pressed="${k > 0}">${esc(a.n)}${k > 1 ? `<small>${k} veces</small>` : D[a.id] === "A" ? "<small>Ausente ese día</small>" : ""}</button>`; }).join("")}</div>
    <p class="cdt-n" role="status">${n ? `${n === 1 ? "1 estudiante" : `${n} estudiantes`} con esta conducta ese día.` : ""}</p>${q.tipo === "-" && /respeto|agre|pele|insult|amenaz|golpe/i.test(q.t) ? `<p><button type="button" class="linkbtn" data-convabrir="">Qué hacer ante una situación de convivencia</button></p>` : ""}`;
}
/* Lo que suma o resta, con la cuenta a la vista */
function cdAjuste(c, d, p){
  const g = condCfgC(c); if (!g.usar || p == null || (!d.pos.length && !d.neg.length)) return "";
  const v = d.pos.length * g.mas - d.neg.length * g.menos, x = Math.max(-g.tope, Math.min(g.tope, v));
  const cu = [d.pos.length ? `${d.pos.length} × ${coma(g.mas)}` : "", d.neg.length ? `− ${d.neg.length} × ${coma(g.menos)}` : ""].filter(Boolean).join(" ");
  return `${x > 0 ? `Suma ${coma(x)} a la nota` : x < 0 ? `Resta ${coma(-x)} a la nota` : "No cambia la nota"} (${cu}${Math.abs(v) > g.tope ? `, con un máximo de ${coma(g.tope)}` : ""}).`;
}
function cdConfig(c){
  const g = condCfgC(c), N = [["mas", "Suma cada positiva"], ["menos", "Resta cada una a mejorar"], ["tope", "Lo máximo que cambia la nota"]];
  return `<h3>Cómo cuenta en la nota</h3><label class="cond-check"><input type="checkbox" data-ccfg="usar"${g.usar ? " checked" : ""}> Tener en cuenta la conducta en la nota del período</label>
    ${g.usar ? `<div class="cdt-num">${N.map(([k, t]) => `<label for="cd-c${k}">${t}</label><input type="number" inputmode="decimal" id="cd-c${k}" step="0.05" min="0" data-ccfg="${k}" value="${esc(g[k])}">`).join("")}</div>
    <p class="hint" id="cdt-ej">${cdEjemplo(c)}</p>` : `<p class="hint">Los registros quedan para el informe y las familias, pero no cambian la nota.</p>`}`;
}
function cdEjemplo(c){ const g = condCfgC(c); return `Ejemplo: con 3 positivas y 1 a mejorar, la nota cambia ${signo(Math.max(-g.tope, Math.min(g.tope, 3 * g.mas - g.menos))) || "0"}. Cada registro cuenta en el período de su fecha.${maxC(c) > 20 && g.tope <= 2 ? ` Como tu escala llega a ${fmtN(maxC(c))}, casi no se va a notar: podés subir los valores.` : ""}`; }
const cdFila = (c, s, per) => { const aj = per == null ? 0 : ajusteC(c, s.a.id, per); return `${esc(cap(cdCuantas(s.d)))}${aj ? `. ${aj > 0 ? "Suma" : "Resta"} ${coma(Math.abs(aj))} en la nota` : ""}`; };
const cdPer = c => { const p = CDU.p == null || CDU.p >= c.periodos.length ? periodoActual(c) : CDU.p; return p === "anual" ? null : p; };
/* Al cambiar cuánto suma o resta, sin tocar los campos */
function cdPintarNota(c){
  if ($("cdt-ej")) $("cdt-ej").innerHTML = cdEjemplo(c); const per = cdPer(c);
  document.querySelectorAll("#cur-panel .cdt-f").forEach(b => { b.lastElementChild.innerHTML = cdFila(c, {a:{id:b.dataset.aid}, d:condDeC(c, b.dataset.aid, per)}, per); });
}
function htmlCondBase(c){
  const als = alumnosActivos(c);
  if (!als.length) return vacioLista();
  if (CDU.cid !== c.id) Object.assign(CDU, {cid:c.id, q:null, p:null, ed:"", bor:{}, otra:""});
  const i = als.findIndex(a => a.id === CUR.condAid); if (i >= 0) return htmlCondUno(c, als[i]);
  CUR.condAid = "";
  const per = cdPer(c), p = per == null ? "anual" : per;
  const S = als.map(a => ({a, d:condDeC(c, a.id, per)})), con = S.filter(s => s.d.pos.length || s.d.neg.length), sin = S.filter(s => !con.includes(s));
  const L = con.flatMap(s => [...s.d.pos, ...s.d.neg]), pos = L.filter(k => k.tipo === "+").length, neg = L.length - pos, mas = contar(L.filter(k => k.tipo === "-"))[0], cuando = per == null ? "el año" : `el ${nombrePeriodo(c, per)}`;
  return `<div class="cla cdt"><div><h3 id="cdt-h" tabindex="-1">${CDU.q ? "A quiénes" : "Qué pasó"}</h3>${cdDia(c)}<div id="cdt-cu">${CDU.q ? cdQuienes(c, als) : cdChips(c, null)}</div>
    <h3 class="cdt-sep">El curso</h3><div class="seg per-sel" role="group" aria-label="Período">${c.periodos.map((_, k) => `<button type="button" data-act="cd-per" data-p="${k}" aria-pressed="${p === k}">${perCorto(c, k)}</button>`).join("")}<button type="button" data-act="cd-per" data-p="anual" aria-pressed="${p === "anual"}">Año</button></div>
    <p class="cla-res" id="cdt-res">${L.length ? `En ${esc(cuando)} hay ${esc(cdCuantas({pos:{length:pos}, neg:{length:neg}}))}.` : `Todavía no hay registros en ${esc(cuando)}.`}</p>${mas && mas[1] > 1 ? `<p>Lo que más se repite: ${esc(lcFirst(mas[0]))} (${mas[1]} veces).</p>` : ""}
    ${con.length ? `<ul class="fml-l">${con.map(s => `<li><button type="button" class="fml-b cdt-f" data-act="cd-abrir" data-aid="${esc(s.a.id)}"><b>${esc(s.a.n)}</b>${cdMarcas([...s.d.pos, ...s.d.neg])}<span>${cdFila(c, s, per)}</span></button></li>`).join("")}</ul>` : ""}
    ${sin.length ? `<h4 class="cdt-sin">${con.length ? `Sin registros en ${esc(cuando)}` : "Ver a cada estudiante"}</h4><ul class="fml-l fml-r">${sin.map(s => `<li><button type="button" class="fml-b" data-act="cd-abrir" data-aid="${esc(s.a.id)}"><b>${esc(s.a.n)}</b></button></li>`).join("")}</ul>` : ""}</div>
    <div class="cla-der">${cdConfig(c)}<h3>Convivencia</h3><p class="hint">Para un conflicto, una agresión o una situación grave, los pasos y los teléfonos están en su guía.</p><div class="cur-bar"><button type="button" class="btn btn-sm" data-convabrir="">Qué hacer ante una situación</button></div></div></div>`;
}
/* ----- La página de un estudiante ----- */
function htmlCondUno(c, a){
  const p = periodoActual(c), d = condDeC(c, a.id, p), H = (c.cond || []).filter(k => k && k.aid === a.id).sort((x, y) => (y.f || "").localeCompare(x.f || "") || y.ts - x.ts), aj = cdAjuste(c, d, p);
  if (!H.some(k => k.id === CDU.ed)) CDU.ed = "";
  const tar = d.neg.filter(k => /no entrega la tarea/i.test(k.t)).length, G = c.periodos.map((_, k) => k).reverse().map(k => ({k, L:H.filter(x => periodoDe(c, x.f) === k)})).filter(g => g.L.length);
  return `<div class="fml cdt cdt-uno"><div class="fml-nav"><button type="button" class="linkbtn" data-act="cd-volver">Volver al curso</button><span><button type="button" class="btn btn-sm" data-act="cd-mov" data-n="-1" aria-label="Estudiante anterior">Anterior</button><button type="button" class="btn btn-sm" data-act="cd-mov" data-n="1" aria-label="Estudiante siguiente">Siguiente</button></span></div>
    <h3 id="cdt-h" tabindex="-1">${esc(a.n)}</h3>
    <p class="cdt-s">${esc(cap(nombrePeriodo(c, p)))}: ${esc(cdCuantas(d))}. ${esc(aj)}</p>
    <div class="fml-dos"><div><h4>Registros</h4>${H.length ? G.map(g => `<h5>${esc(cap(nombrePeriodo(c, g.k)))}</h5><ol class="cdt-l">${g.L.map(k => k.id === CDU.ed ? `<li>${cdForm(c, k)}</li>` : `<li class="${k.tipo === "+" ? "p" : "n"}"><p><b>${esc(k.t)}</b></p><p class="cdt-m">${k.tipo === "+" ? "Positiva" : "A mejorar"}, ${esc(k.f ? agFechaL(k.f) : "sin fecha")}</p><div class="fml-ivb"><button type="button" class="linkbtn" data-act="cd-ed" data-id="${esc(k.id)}" aria-label="Cambiar «${esc(k.t)}» del ${esc(agFechaL(k.f || ""))}">Cambiar</button><button type="button" class="linkbtn" data-act="cond-del" data-id="${esc(k.id)}" aria-label="Borrar «${esc(k.t)}» del ${esc(agFechaL(k.f || ""))}">Borrar</button></div></li>`).join("")}</ol>`).join("") : `<p class="hint">Todavía no hay nada anotado. También se puede anotar algo bueno: aparece en el informe para la familia.</p>`}
      <div class="cur-bar"><button type="button" class="btn btn-sm" data-act="cd-fam" data-k="${tar >= 2 ? "tarea" : d.pos.length > d.neg.length ? "felicitar" : d.neg.length ? "reunion" : ""}">Escribirle a la familia</button><button type="button" class="btn btn-sm" data-act="cd-iv">Registrar una intervención</button></div></div>
    <div><h4 class="cdt-an">Anotar</h4>${cdDia(c)}<div id="cdt-cu">${cdChips(c, a)}</div></div></div></div>`;
}
function cdForm(c, k){
  const B = CDU.bor[k.id] || {f:k.f || "", tipo:k.tipo, t:k.t};
  return `<section class="ldt-form" data-cdform="${esc(k.id)}" aria-label="Cambiar el registro"><div class="f"><label for="cd-et">Qué pasó</label><input id="cd-et" maxlength="200" value="${esc(B.t)}" autocomplete="off"></div><div class="agd-dos"><div class="f"><label for="cd-ef">Fecha</label><input type="date" id="cd-ef" max="${hoyIso()}" value="${esc(B.f)}"></div><div class="f"><label for="cd-eq">Es</label><select id="cd-eq"><option value="+"${B.tipo === "+" ? " selected" : ""}>Positiva</option><option value="-"${B.tipo === "+" ? "" : " selected"}>A mejorar</option></select></div></div>
    <div class="cur-bar"><button type="button" class="btn btn-sm btn-primary" data-act="cd-ok">Guardar cambios</button><button type="button" class="btn btn-sm" data-act="cd-ed" data-id="">Cancelar</button></div></section>`;
}
function cdVer(foco, mover){
  if (state.tabs.cur !== "cond" || !$("cur-panel")) return;
  renderCurTab("cond"); const e = foco && $("cur-panel").querySelector(foco); if (!e) return;
  e.focus({preventScroll:true}); if (mover) e.scrollIntoView({block:mover});
}
const cdSel = (act, ds) => `[data-act="${act}"]` + Object.entries(ds).map(([k, v]) => `[data-${k}="${String(v).replace(/["\\]/g, "\\$&")}"]`).join("");
/* Redibuja sin que se corra lo que se acaba de tocar: en la página del estudiante, la lista de arriba crece */
function cdQuieto(ancla, foco){
  const P = $("cur-panel"), arriba = () => { const e = P.querySelector(ancla); return e ? e.getBoundingClientRect().top : null; }, y = arriba();
  cdVer(foco); const z = arriba(); if (y == null || z == null || Math.abs(z - y) < 1) return;
  let q = P; while (q && !(q.scrollHeight > q.clientHeight + 1 && /auto|scroll/.test(getComputedStyle(q).overflowY))) q = q.parentElement;
  for (let n = 0; q && n < 3; n++){ const d = arriba() - y; if (Math.abs(d) < 1) break; q.scrollTop += d; } /* más de una vez, porque la página lleva zoom */
}
/* Anota la conducta ese día o, si ya estaba, la saca (de a una, si se anotó más de una vez) */
function cdTocar(c, aid, tipo, t){
  const f = cdFecha(), L = cdHay(c, aid, tipo, t, f), foco = cdSel("cd-tocar", {aid, tipo, t});
  c.cond = c.cond || [];
  if (!L.length){ const r = registrarConducta(c, aid, tipo, t, f); if (r) cdQuieto($("cd-otra") && !$("cur-panel").querySelector(foco) ? "#cd-otra" : foco, foco); return r; }
  const x = L[L.length - 1], i = c.cond.indexOf(x); c.cond = c.cond.filter(k => k !== x); cguardar(); cdQuieto(foco, foco);
  toast(`Se borró «${sinPunto(t)}» de ${nombreNatural((c.alumnos.find(a => a.id === aid) || {}).n)}.`, {label:"Deshacer", fn:() => { const M = c.cond.slice(); M.splice(Math.min(i, M.length), 0, x); c.cond = M; cguardar(); cdVer(foco); }});
  return null;
}
function cdAccion(c, act, ds){
  const A = alumnosActivos(c), i = A.findIndex(a => a.id === CUR.condAid);
  if (act === "cd-que"){ const q = CDU.q; CDU.q = ds.t ? {tipo:ds.tipo, t:ds.t} : null; cdVer(CDU.q ? "#cdt-q" : q ? cdSel("cd-que", {tipo:q.tipo, t:q.t}) : "#cdt-h", "nearest"); if (CDU.q){ const h = $("cdt-h"); if (h) h.scrollIntoView({block:"nearest"}); } }
  else if (act === "cd-tocar") cdTocar(c, ds.aid, ds.tipo, ds.t);
  else if (act === "cd-otra"){
    const t = $("cd-otra").value.trim().replace(/\s+/g, " "); if (!t){ toast("Escribí qué pasó."); $("cd-otra").focus(); return; }
    CDU.otra = ""; if (i < 0){ cdAccion(c, "cd-que", {tipo:ds.tipo, t}); return; }
    if (cdHay(c, A[i].id, ds.tipo, t, cdFecha()).length){ cdVer("#cd-otra"); toast("Ya estaba anotado ese día."); return; }
    if (cdTocar(c, A[i].id, ds.tipo, t)){ $("cd-otra").focus({preventScroll:true}); toast("Anotado."); }
  }
  else if (act === "cd-dia"){ CUR.condF = ds.f === hoyIso() ? "" : ds.f; cdVer("#cd-f"); }
  else if (act === "cd-per"){ CDU.p = ds.p === "anual" ? "anual" : +ds.p; cdVer(cdSel("cd-per", {p:ds.p})); }
  else if (act === "cd-abrir"){ CUR.condAid = ds.aid; CDU.ed = ""; cdVer("#cdt-h", "center"); }
  else if (act === "cd-volver"){ const id = CUR.condAid; CUR.condAid = ""; cdVer(cdSel("cd-abrir", {aid:id}), "center"); }
  else if (act === "cd-mov"){ if (i < 0) return; CUR.condAid = A[(i + +ds.n + A.length) % A.length].id; CDU.ed = ""; cdVer(cdSel("cd-mov", {n:ds.n})); toast(A.find(a => a.id === CUR.condAid).n); }
  else if (act === "cd-ed"){ const x = CDU.ed; CDU.ed = ds.id || ""; if (!ds.id) delete CDU.bor[x]; cdVer(ds.id ? "#cd-et" : cdSel("cd-ed", {id:x}), "nearest"); }
  else if (act === "cond-del"){ quitarDeCurso(c, "cond", ds.id, "Registro de conducta borrado."); const h = $("cdt-h"); if (h) h.focus({preventScroll:true}); }
  else if (act === "cd-fam") famAbrir(CUR.condAid, "wa", ds.k);
  else if (act === "cd-iv") famAbrir(CUR.condAid, "interv");
  else if (act === "cd-ok"){
    const k = (c.cond || []).find(x => x.id === CDU.ed); if (!k) return;
    const t = $("cd-et").value.trim(), f = $("cd-ef").value, antes = {...k};
    if (!t){ toast("Escribí qué pasó."); $("cd-et").focus(); return; }
    if (!f || f > hoyIso()){ toast(f ? "Esa fecha todavía no llegó." : "Elegí la fecha."); $("cd-ef").focus(); return; }
    Object.assign(k, {t, f, tipo:$("cd-eq").value}); if (!cguardar()){ Object.assign(k, antes); return; }
    delete CDU.bor[k.id]; CDU.ed = ""; cdVer(cdSel("cd-ed", {id:k.id}), "nearest"); toast("Cambios guardados.");
  }
}
["input", "change"].forEach(tipo => document.addEventListener(tipo, e => {
  const t = e.target; if (!t || !t.closest || !t.closest("#cur-panel .cdt")) return;
  if (t.id === "cd-otra") CDU.otra = t.value;
  else if (t.closest("[data-cdform]")) CDU.bor[CDU.ed] = {t:$("cd-et").value, f:$("cd-ef").value, tipo:$("cd-eq").value};
  else if (t.id === "cd-f" && tipo === "change")cdPonerDia(t);
}));

/* ---------- Libro de temas ----------
   Versión 257: el libro como hoja rayada, con un renglón por clase. Los que faltan salen del horario y de lo registrado
   (cpEstado) y se completan ahí mismo. LDT guarda qué renglón está abierto y lo escrito sin guardar: solo en memoria. */
const LDT = {cid:"", sel:"", rev:false, bor:{}, q:"", ab:{}, antes:false, per:"", perd:false, blanco:false, sug:[]};
function ltCurso(c){ if (LDT.cid !== c.id) Object.assign(LDT, {cid:c.id, sel:"", rev:false, bor:{}, q:"", ab:{}, antes:false, per:"", sug:[]}); }
const ltVacio = t => !(t.tema || "").trim() && !(t.act || "").trim();
const ltDiaL = f => { const d = fechaDe(f); return d ? `${DIAS_SEM[d.getDay()]} ${d.getDate()} de ${MESES[d.getMonth()]}` : "sin fecha"; };
/* Los renglones del libro: t = clase anotada, f = falta el tema, p = clase perdida. «antes» son las clases del horario
   anteriores al primer registro del curso, que no cuentan como faltantes hasta que se piden */
function ltDatos(c){
  const E = cpEstado(c), hoy = hoyIso(), T = (c.temas || []).filter(Boolean).slice().sort((a, b) => (a.f || "").localeCompare(b.f || ""));
  const con = new Set(T.map(t => t.f)), F = T.map((t, i) => ({k:"t", f:t.f || "", t, n:i + 1, key:`t:${t.id}`})), falta = x => ({k:"f", f:x.iso, key:`f:${x.iso}`, hoy:x.iso === hoy, sin:!x.r});
  let antes = [];
  if (E.est){
    const reg = [...E.reg.keys(), ...E.perdidas.map(x => x.iso)].filter(f => f >= E.inicio).sort()[0], S = E.sinReg, pri = clDesde(c) || reg || (S[S.length - 3] || S[0] || {}).iso || "";
    const H = [...E.dadas, ...S, ...E.fuera, ...(E.hoyC ? [E.hoyC] : [])].filter(x => !con.has(x.iso)).map(falta);
    antes = H.filter(x => x.sin && x.f < pri); F.push(...(LDT.antes ? H : H.filter(x => !antes.includes(x))));
    E.perdidas.forEach(x => { if (!con.has(x.iso)) F.push({k:"p", f:x.iso, p:x.p, key:`p:${x.iso}`}); });
  }
  if (LDT.sel.startsWith("f:") && !F.some(x => x.key === LDT.sel)) F.push({k:"f", f:LDT.sel.slice(2), key:LDT.sel, hoy:LDT.sel.slice(2) === hoy, sin:true, extra:true});
  F.sort((a, b) => a.f.localeCompare(b.f) || (a.n || 0) - (b.n || 0));
  return {E, T, F, antes:LDT.antes ? [] : antes, faltan:F.filter(x => (x.k === "f" && !x.hoy && !x.extra) || (x.k === "t" && ltVacio(x.t))), hoy:F.find(x => x.k === "f" && x.hoy)};
}
/* Clases de las planificaciones que ya pasaron y no están en el libro. Las que se perdieron no se traen */
function ltDePlanes(c){
  const con = new Set((c.temas || []).map(t => t.f));
  return temasDesdePlanes(c).filter(x => !con.has(x.f) && !perDe(c, x.f));
}
function ltPlanDe(c, f, P, L){
  const x = P.find(y => y.f === f); if (x) return {tema:x.tema || "", act:x.act || ""};
  const p = lsemPlan(c, f, L || clPlanes(c)); return p && p.t ? {tema:p.t, act:""} : null;
}
function ltBase(c, x){
  if (x && x.k === "t") return {f:x.t.f || "", tema:x.t.tema || "", act:x.t.act || "", obs:x.t.obs || "", val:x.t.val || ""};
  const p = x ? ltPlanDe(c, x.f, temasDesdePlanes(c)) : null;
  return {f:x ? x.f : hoyIso(), tema:p ? p.tema : "", act:p ? p.act : "", obs:"", val:"", plan:!!(p && p.tema)};
}
/* Para no escribir de nuevo: el tema de la clase anterior y el que se anotó por esos días en otro curso del mismo año */
function ltSugerir(c, x, B){
  const f = B.f || hoyIso(), T = (c.temas || []).filter(t => t && t.f && t.tema && (!x || x.k !== "t" || t.id !== x.t.id)), ya = new Set(T.map(t => norm(t.tema))), L = [], dist = t => Math.abs(fechaDe(t.f) - fechaDe(f)) / 864e5;
  const ant = T.filter(t => t.f < f).sort((a, b) => b.f.localeCompare(a.f))[0];
  if (ant && norm(ant.tema) !== norm(B.tema)) L.push({r:"Seguir con", tema:ant.tema, act:""});
  cursosDeAnio(+f.slice(0, 4), true).filter(o => o.id !== c.id && o.materia === c.materia && o.anio && String(o.anio) === String(c.anio)).forEach(o => {
    const t = (o.temas || []).filter(t => t && t.f && t.tema && dist(t) <= 14 && !ya.has(norm(t.tema)) && norm(t.tema) !== norm(B.tema)).sort((a, b) => dist(a) - dist(b))[0];
    if (t && L.length < 3 && !L.some(y => norm(y.tema) === norm(t.tema))) L.push({r:`Lo de ${o.curso || "otro curso"}:`, tema:t.tema, act:t.act || ""});
  });
  return L;
}
function ltForm(c, x, D){
  const nueva = !x, ed = x && x.k === "t", key = nueva ? "nueva" : x.key, base = ltBase(c, x), B = LDT.bor[key] || base, i = LDT.rev ? D.faltan.findIndex(y => y.key === key) : -1;
  LDT.sug = ed && !ltVacio(x.t) ? [] : ltSugerir(c, x, B);
  const h = x ? clHora(c, x.f) : "", otro = nueva ? D.T.filter(t => t.f === B.f) : [];
  return `<section class="ldt-form" aria-labelledby="ldt-h" data-key="${esc(key)}"><div class="cla-cab"><h4 id="ldt-h" tabindex="-1">${nueva ? "Agregar una clase" : esc(cap(ltDiaL(x.f)))}${h ? `<span>, ${esc(h)}</span>` : ""}</h4>${i > -1 && D.faltan.length > 1 ? `<span class="ldt-qued">Quedan ${D.faltan.length}</span>` : ""}</div>
    ${nueva || ed ? `<div class="f ldt-fe"><label for="tm-f">Fecha</label><input type="date" id="tm-f" value="${esc(B.f)}"></div>` : `<input type="hidden" id="tm-f" value="${esc(x.f)}">`}
    ${nueva ? `<p class="hint" id="ldt-otro">${ltOtro(otro)}</p>` : ""}
    <div class="f"><label for="tm-t">Tema</label><input id="tm-t" value="${esc(B.tema)}" placeholder="Lo que se dio en la clase" autocomplete="off"></div>
    ${!LDT.bor[key] && base.plan ? `<p class="hint">Viene de tu planificación. Cambiá lo que no llegaste a dar.</p>` : ""}
    ${LDT.sug.length ? `<div class="ldt-sug" role="group" aria-label="Temas para copiar">${LDT.sug.map((s, k) => `<button type="button" class="btn btn-sm" data-act="ldt-usar" data-i="${k}">${esc(s.r)} ${esc(s.tema)}</button>`).join("")}</div>` : ""}
    <div class="f"><label for="tm-a">Actividades</label><textarea id="tm-a" rows="2" data-mic>${esc(B.act)}</textarea></div>
    <div class="f"><label for="tm-o">Observaciones, solo para vos</label><textarea id="tm-o" rows="2" data-mic>${esc(B.obs)}</textarea></div>
    <div class="f"><span class="f-lab">¿Cómo salió?</span><div class="val-c ldt-val" role="group" aria-label="Cómo salió la clase">${VAL_CLASE.map(([k, l, s]) => `<button type="button" class="val-b ${k}" data-act="ldt-val" data-v="${k}" aria-pressed="${B.val === k}">${s} ${l}</button>`).join("")}</div></div>
    ${nueva ? "" : `<div class="tl-fotos" data-fotos="${esc(x.f)}"></div>`}
    <div class="cur-bar"><button type="button" class="btn btn-sm btn-primary" data-act="tema-ok">${ed ? "Guardar cambios" : i > -1 && D.faltan.length > 1 ? "Guardar y seguir" : "Guardar en el libro"}</button>${i > -1 && D.faltan.length > 1 ? `<button type="button" class="btn btn-sm" data-act="ldt-saltar">Saltear</button>` : ""}<button type="button" class="btn btn-sm" data-act="tema-no">Cancelar</button>${nueva ? "" : `<label class="btn btn-sm foto-btn">Agregar una foto<input type="file" accept="image/*" id="ldt-foto" hidden></label>`}</div>
    ${ed ? `<button type="button" class="linkbtn ldt-borrar" data-act="tema-del" data-id="${esc(x.t.id)}">Borrar del libro</button>` : !nueva && x.sin && D.E.est && D.E.est.has(x.f) ? `<p class="hint">Todavía no dijiste si esta clase se dio. Al guardar queda como dada. <button type="button" class="linkbtn" data-act="ldt-clase" data-f="${esc(x.f)}">No se dio</button></p>` : ""}</section>`;
}
const ltOtro = L => L.length ? `Ese día ya tiene anotado ${esc(listaNatural(L.map(t => `«${sinPunto(t.tema || "sin tema")}»`)))}. Si guardás, quedan los dos.` : "";
function ltFila(c, x, D, P, L){
  if (LDT.sel === x.key) return `<li class="ldt-r">${ltForm(c, x, D)}</li>`;
  const d = fechaDe(x.f), fe = `<span class="ldt-f">${d ? `${esc(DIAS_SEM[d.getDay()].slice(0, 3))} <b>${d.getDate()}</b>` : "Sin fecha"}</span>`, bor = LDT.bor[x.key] ? `<span class="ldt-nog">Tiene cambios sin guardar</span>` : "";
  if (x.k === "p") return `<li class="ldt-r ldt-per"><button type="button" class="ldt-b" data-act="ldt-clase" data-f="${esc(x.f)}"><span class="ldt-n"></span>${fe}<span class="ldt-t">No se dio: ${esc(lcFirst(CP_MOT_TXT[clMot(x.p)]))}${x.p.n ? `, ${esc(x.p.n)}` : ""}</span></button></li>`;
  if (x.k === "f"){
    const p = ltPlanDe(c, x.f, P, L);
    return `<li class="ldt-r ldt-fal${x.hoy ? " ldt-hoy" : ""}"><button type="button" class="ldt-b" data-act="ldt-abrir" data-key="${esc(x.key)}"><span class="ldt-n"></span>${fe}<span class="ldt-t"><b>${x.hoy ? "Hoy: anotá el tema" : "Falta el tema"}</b>${p && p.tema ? `<small>Planificado: ${esc(p.tema)}</small>` : ""}${bor}</span></button></li>`;
  }
  const t = x.t, v = VAL_CLASE.find(y => y[0] === t.val);
  return `<li class="ldt-r"><button type="button" class="ldt-b" data-act="tema-ed" data-id="${esc(t.id)}"><span class="ldt-n"><span class="sr-only">Clase </span>${x.n}</span>${fe}<span class="ldt-t"><b>${esc((t.tema || "").trim() || (ltVacio(t) ? "Falta el tema" : "Sin tema"))}</b>${t.act ? `<span class="ldt-a">${esc(t.act)}</span>` : ""}${t.obs ? `<span class="ldt-o">${esc(t.obs)}</span>` : ""}${v ? `<span class="val-t ${v[0]}">${v[2]} ${v[1]}</span>` : ""}${bor}</span></button><div class="tl-fotos ldt-fot" data-fotos="${esc(t.f)}"></div></li>`;
}
function ltHojas(c, D){
  const q = norm(LDT.q.trim()), F = (q ? D.F.filter(x => x.key === LDT.sel || (x.k === "t" && norm(`${x.t.tema || ""} ${x.t.act || ""} ${x.t.obs || ""}`).includes(q))) : D.F).slice().reverse();
  if (!F.length) return q ? `<p class="hint">Ninguna clase dice «${esc(LDT.q.trim())}».</p>` : "";
  const P = temasDesdePlanes(c), L = clPlanes(c), M = new Map(); F.forEach(x => { const m = x.f.slice(0, 7); if (!M.has(m)) M.set(m, []); M.get(m).push(x); });
  let vistos = 0;
  return [...M].map(([m, X]) => {
    const n = X.filter(x => x.k === "t").length, fal = X.filter(x => D.faltan.includes(x)).length, ab = q || X.some(x => x.key === LDT.sel) || (LDT.ab[m] != null ? LDT.ab[m] : vistos < 8);
    vistos += X.length;
    return `<details class="ldt-mes" data-ldtm="${esc(m)}"${ab ? " open" : ""}><summary><b>${m ? esc(cap(MESES[+m.slice(5) - 1])) + (D.E.year && +m.slice(0, 4) !== D.E.year ? ` ${esc(m.slice(0, 4))}` : "") : "Sin fecha"}</b><span>${esc([n && clN(n, "tema", "temas"), fal && (n ? (fal === 1 ? "falta 1" : `faltan ${fal}`) : fal === 1 ? "Falta 1 tema" : `Faltan ${fal} temas`)].filter(Boolean).join(", "))}</span></summary><ol class="ldt-l">${X.map(x => ltFila(c, x, D, P, L)).join("")}</ol></details>`;
  }).join("");
}
function ltEstado(c, D){
  const n = D.T.filter(t => !ltVacio(t)).length, f = D.faltan.length, tr = ltDePlanes(c).filter(x => x.f <= hoyIso()).length;
  const txt = f ? `${f === 1 ? "Falta 1 tema." : `Faltan ${f} temas.`} Anotaste ${n} de ${n + f} clases.` : n ? `El libro está al día: ${clN(n, "clase con su tema", "clases con su tema")}.` : "El libro está en blanco. Anotá la primera clase acá, o guardala al terminar en el modo aula.";
  const nada = f && !tr ? (planesDelCurso(c).length ? "" : "Si vinculás tus planificaciones en «Datos del curso», los temas aparecen propuestos.") : "";
  return `<p class="cla-res" id="ldt-res" tabindex="-1">${txt}</p>
    <div class="cur-bar">${D.hoy ? `<button type="button" class="btn btn-sm btn-primary" data-act="ldt-abrir" data-key="${esc(D.hoy.key)}">Anotar la clase de hoy</button>` : ""}${f ? `<button type="button" class="btn btn-sm${D.hoy ? "" : " btn-primary"}" data-act="ldt-rev">${f === 1 ? "Completar el que falta" : "Completar de a uno"}</button>` : ""}${tr ? `<button type="button" class="btn btn-sm" data-act="tema-traer">Traer ${tr === 1 ? "1 tema" : `${tr} temas`} de las planificaciones</button>` : ""}<button type="button" class="btn btn-sm${!D.hoy && !f && !n ? " btn-primary" : ""}" data-act="ldt-abrir" data-key="nueva">Agregar una clase</button></div>
    ${nada ? `<p class="hint">${nada}</p>` : ""}${D.E.sinHorario ? `<p class="hint">Cargá el horario en «Datos del curso» y acá vas a ver también las clases que quedaron sin tema.</p>` : ""}`;
}
function htmlTemas(c){
  ltCurso(c);
  if (CUR.editTema){ LDT.sel = `t:${CUR.editTema}`; CUR.editTema = ""; }
  const D = ltDatos(c); if (LDT.sel && LDT.sel !== "nueva" && !D.F.some(x => x.key === LDT.sel)) LDT.sel = "";
  return `<div class="cla ldt"><div>${ltEstado(c, D)}
    ${LDT.sel === "nueva" ? ltForm(c, null, D) : ""}
    ${D.T.length >= 12 || LDT.q ? `<div class="f ldt-bus"><label for="ldt-q">Buscar en el libro</label><input type="search" id="ldt-q" value="${esc(LDT.q)}" autocomplete="off"></div>` : ""}
    <div id="ldt-lib">${ltHojas(c, D)}</div>
    ${D.antes.length ? `<p class="hint">Antes hay ${clN(D.antes.length, "clase del horario sin ningún registro", "clases del horario sin ningún registro")}. <button type="button" class="linkbtn" data-act="ldt-antes">Sumar${D.antes.length === 1 ? "la" : "las"} al libro</button></p>` : ""}</div>
    <div class="cla-der">${htmlMemoriaAnual(c)}${D.T.length ? ltBajar(c, D) : ""}</div></div>`;
}
function ltBajar(c, D){
  const hayPer = D.F.some(x => x.k === "p"), hayFal = D.faltan.length > 0;
  return `<h3>Descargar el libro</h3><div class="f"><label for="ldt-per">Período</label><select id="ldt-per"><option value="">Todo el año</option>${(c.periodos || []).map((p, k) => `<option value="${k}"${LDT.per === String(k) ? " selected" : ""}>${esc(cap(nombrePeriodo(c, k)))}</option>`).join("")}</select></div>
    ${hayPer ? `<label class="opt"><input type="checkbox" data-ldt="perd"${LDT.perd ? " checked" : ""}> Con las clases que no se dieron y el motivo</label>` : ""}${hayFal ? `<label class="opt"><input type="checkbox" data-ldt="blanco"${LDT.blanco ? " checked" : ""}> Con renglones en blanco donde falta el tema</label>` : ""}
    <div class="cur-bar"><button type="button" class="btn btn-sm" data-act="temas-doc" data-f="docx">Word</button><button type="button" class="btn btn-sm" data-act="temas-doc" data-f="pdf">PDF</button><button type="button" class="btn btn-sm" data-act="temas-xlsx" data-f="xlsx">Excel</button></div>
    <p class="hint">Word y PDF llevan lugar para la firma y no muestran tus observaciones. El Excel sí las trae.</p>`;
}
function ltVer(foco){
  if (state.tabs.cur !== "temas" || !$("cur-panel")) return;
  renderCurTab("temas"); const e = foco && $("cur-panel").querySelector(foco); if (!e) return;
  e.focus({preventScroll:true}); (e.closest(".ldt-form") || e).scrollIntoView({block:"nearest"});
}
const ltFoco = () => LDT.sel.startsWith("t:") ? "#ldt-h" : "#tm-t";
const ltRenglon = k => k === "nueva" ? '[data-act="ldt-abrir"][data-key="nueva"]' : k.startsWith("t:") ? `[data-act="tema-ed"][data-id="${k.slice(2).replace(/["\\]/g, "\\$&")}"]` : `.ldt-l [data-key="${k}"]`;
/* Abre el renglón de una fecha: desde «Clases» y desde «Tu semana» */
function ltAbrir(c, iso){
  ltCurso(c); const t = (c.temas || []).find(x => x.f === iso);
  LDT.sel = t ? `t:${t.id}` : `f:${iso}`; LDT.rev = false; LDT.q = ""; setTab("cur", "temas"); ltVer(t && !ltVacio(t) ? "#ldt-h" : "#tm-t");
}
function ltLeer(){
  const F = document.querySelector("#cur-panel .ldt-form"); if (!F) return null;
  const v = F.querySelector('.ldt-val [aria-pressed="true"]');
  return {key:F.dataset.key, o:{f:$("tm-f").value, tema:$("tm-t").value.trim(), act:$("tm-a").value.trim(), obs:$("tm-o").value.trim(), val:v ? v.dataset.v : ""}};
}
function ltAnotar(){ const x = ltLeer(); if (x) LDT.bor[x.key] = x.o; }
/* En «completar de a uno» se va de la clase más vieja a la más nueva */
function ltSeguir(c, f, salta){
  const S = ltDatos(c).faltan.filter(x => x.key !== salta), n = S.find(x => x.f > f) || S[0];
  LDT.sel = n ? n.key : ""; if (!n) LDT.rev = false;
}
function ltAccion(c, act, ds){
  if (act === "ldt-abrir"){ LDT.sel = ds.key; LDT.rev = false; ltVer(ltFoco()); }
  else if (act === "tema-ed"){ LDT.sel = `t:${ds.id}`; LDT.rev = false; ltVer("#ldt-h"); }
  else if (act === "ldt-rev"){ LDT.rev = true; LDT.q = ""; const x = ltDatos(c).faltan[0]; if (!x) return; LDT.sel = x.key; ltVer("#tm-t"); }
  else if (act === "ldt-saltar"){ const x = ltLeer(); if (!x) return; ltSeguir(c, x.o.f, x.key); ltVer(LDT.sel ? "#tm-t" : "#ldt-res"); }
  else if (act === "tema-no"){ const k = LDT.sel; delete LDT.bor[k]; LDT.sel = ""; LDT.rev = false; ltVer(ltRenglon(k)); }
  else if (act === "ldt-antes"){ LDT.antes = true; ltVer("#ldt-res"); }
  else if (act === "ldt-clase"){ CL.cid = c.id; CL.sel = ds.f; CL.rev = false; CL.junto = null; setTab("cur", "clases"); clVer("#cla-t"); }
  else if (act === "ldt-val"){ const B = [...document.querySelectorAll("#cur-panel .ldt-val button")]; B.forEach(b => b.setAttribute("aria-pressed", String(b.dataset.v === ds.v && b.getAttribute("aria-pressed") !== "true"))); ltAnotar(); }
  else if (act === "ldt-usar"){
    const s = LDT.sug[+ds.i], a = $("tm-a"), x = ltDatos(c).F.find(y => y.key === LDT.sel), b = ltBase(c, x || null); if (!s) return;
    $("tm-t").value = s.tema; if (!a.value.trim() || a.value.trim() === b.act.trim()){ a.value = s.act; grow(a); }
    ltAnotar(); $("tm-t").focus();
  }
  else if (act === "tema-ok"){
    const x = ltLeer(); if (!x) return; const o = x.o, ed = x.key.startsWith("t:") && (c.temas || []).find(t => t.id === x.key.slice(2));
    if (!/^\d{4}-\d{2}-\d{2}$/.test(o.f)){ toast("Elegí la fecha."); $("tm-f").focus(); return; }
    if (!o.tema && !o.act){ toast("Escribí el tema o las actividades."); $("tm-t").focus(); return; }
    const antes = ed ? {...ed} : null; let t = ed;
    if (ed) Object.assign(ed, o); else { t = {id:nuevoIdC("t"), ...o}; c.temas = [...(c.temas || []), t]; }
    if (!cguardar()){ if (ed) Object.assign(ed, antes); else c.temas = c.temas.filter(y => y !== t); LDT.bor[x.key] = o; return; }
    delete LDT.bor[x.key]; LDT.ab[o.f.slice(0, 7)] = true;
    if (LDT.rev) ltSeguir(c, o.f, x.key); else LDT.sel = "";
    ltVer(LDT.sel ? "#tm-t" : LDT.rev ? "#ldt-res" : ltRenglon(`t:${t.id}`)); try { renderTuDia(); } catch (e) { logSilencioso(e); }
    toast((c.perdidas || []).some(y => y && y.f === o.f) ? "Guardado. Ese día figura como clase perdida: si se dio, cambialo en «Clases»." : "Guardado en el libro de temas.");
  }
  else if (act === "tema-del"){ delete LDT.bor[`t:${ds.id}`]; LDT.sel = ""; LDT.rev = false; quitarDeCurso(c, "temas", ds.id, "Clase borrada del libro."); const e = $("ldt-res"); if (e) e.focus(); }
  else if (act === "tema-traer"){
    const todos = ltDePlanes(c), nuevos = todos.filter(x => x.f <= hoyIso()), faltan = todos.length - nuevos.length;
    if (!nuevos.length){ toast(faltan ? "Las clases que faltan traer todavía no se dieron. Cuando pase la fecha, las sumás desde acá." : planesDelCurso(c).length ? "No hay clases nuevas con fecha en las planificaciones vinculadas." : "Vinculá planificaciones en «Datos del curso»."); return; }
    const N = nuevos.map(x => ({id:nuevoIdC("t"), ...x, obs:""})), ids = new Set(N.map(x => x.id)), ver = () => { cguardar(); if (state.tabs.cur === "temas") ltVer("#ldt-res"); try { renderTuDia(); } catch (e) { logSilencioso(e); } };
    c.temas = [...(c.temas || []), ...N]; N.forEach(x => { delete LDT.bor[`f:${x.f}`]; }); LDT.sel = ""; LDT.rev = false; ver();
    toast(`${N.length === 1 ? "Se agregó 1 clase" : `Se agregaron ${N.length} clases`} con su fecha. Revisá que sea lo que diste.${faltan ? ` ${faltan === 1 ? "Una todavía no se dio y no se sumó" : `${faltan} todavía no se dieron y no se sumaron`}.` : ""}`, {label:"Deshacer", fn:() => { c.temas = (c.temas || []).filter(t => !ids.has(t.id)); ver(); }});
  }
}
document.addEventListener("input", e => {
  const t = e.target; if (!t || !t.closest || !t.closest("#cur-panel .ldt")) return;
  if (t.id === "ldt-q"){ LDT.q = t.value; const c = cursoSel(), L = $("ldt-lib"); if (!c || !L) return; if (L.querySelector(".ldt-form")) ltAnotar(); LDT.sel = LDT.sel === "nueva" ? LDT.sel : ""; LDT.rev = false; L.innerHTML = ltHojas(c, ltDatos(c)); pintarFotosTemas(c); return; }
  if (t.closest(".ldt-form") && t.type !== "file"){ ltAnotar(); if (t.id === "tm-f" && $("ldt-otro")){ const c = cursoSel(); $("ldt-otro").innerHTML = ltOtro((c.temas || []).filter(x => x.f === t.value)); } }
});
document.addEventListener("change", async e => {
  const t = e.target; if (!t || !t.closest || !t.closest("#cur-panel .ldt")) return;
  if (t.id === "ldt-per") LDT.per = t.value; else if (t.dataset.ldt) LDT[t.dataset.ldt] = t.checked;
  else if (t.id === "ldt-foto"){ const c = cursoSel(), f = $("tm-f").value; if (!c || !f || !t.files || !t.files[0]) return; await agregarFoto(t.files[0], c.id, f); t.value = ""; pintarFotosTemas(c); }
});
document.addEventListener("click", e => { const s = e.target.closest && e.target.closest(".ldt-mes>summary"); if (s) LDT.ab[s.parentNode.dataset.ldtm] = !s.parentNode.open; });
function temasDesdePlanes(c){
  const out = [];
  planesDelCurso(c).forEach(e => {
    const v = e.data.v, modo = e.data.modo;
    if (modo === "secuencia"){
      const N = +v.nclases || 5, dias = (v.dias || "").split(",").map(Number).filter(n => n >= 1 && n <= 5);
      const fs = fechasClases(v.fecha, dias, N, deEscDe(v.institucion, c), c).fechas;
      for (let n = 1; n <= N; n++) if (fs[n - 1]) out.push({f:isoDe(fs[n - 1]), tema:v[`sc${n}_t`] || v.tema, act:itemsLista(v[`sc${n}_a`] || "").slice(0, 3).join(". ")});
    } else if (modo === "clase" && v.fecha){
      out.push({f:v.fecha, tema:v.tema, act:[v.inicio, v.desarrollo, v.cierre].map(x => itemsLista(x || "")[0]).filter(Boolean).join(". ")});
    }
  });
  return out.filter(x => x.f);
}
/* o: {per, perd, blanco}, lo elegido en «Descargar el libro»; sin eso, todas las clases anotadas en el año */
function modeloTemas(c, o){
  const q = o || {}, D = ltDatos(c), en = f => q.per == null || q.per === "" || periodoDe(c, f) === +q.per; let n = 0;
  const rows = D.F.filter(x => x.k === "t" || (x.k === "p" && q.perd) || (q.blanco && D.faltan.includes(x))).map(x => {
    if (x.k !== "p") n++;
    return [x.f, x.k === "p" ? ["", fechaCortaIso(x.f), `No se dio: ${lcFirst(CP_MOT_TXT[clMot(x.p)])}${x.p.n ? `, ${x.p.n}` : ""}`, "", ""] : [String(n), fechaCortaIso(x.f), x.t ? x.t.tema || "" : "", x.t ? x.t.act || "" : "", ""]];
  }).filter(x => en(x[0])).map(x => x[1]);
  return {inst:c.escuela, titulo:"Libro de temas", subtitulo:nombreCurso(c) + (q.per ? `, ${nombrePeriodo(c, +q.per)}` : ""), faltaSub:"Curso", datos:datosBaseCurso(c),
    secs:[rows.length ? {h:"Clases dadas", tableOnly:true, table:{head:["N.º", "Fecha", "Tema desarrollado", "Actividades", "Firma"], w:[600, 1250, 3000, 2920, 1300], rows}} : {h:"Clases dadas", body:"", falta:"Todavía no hay clases registradas"}],
    firmas:[[c.docente || val("docente") || "", "Docente"]]};
}

/* ---------- Agenda ----------
   Versión 258: las fechas del curso en orden, con las clases que quedan entre una y otra (del horario, sin feriados ni días
   sin clases de la escuela). AGD guarda la fecha abierta y lo escrito sin guardar: solo en memoria. */
const TIPOS_AG = [["evaluacion", "Evaluación"], ["entrega", "Entrega"], ["salida", "Salida educativa"], ["acto", "Acto escolar"], ["reunion", "Reunión"], ["otro", "Otro"]];
const AGD = {cid:"", sel:"", bor:{}, pas:false};
const agTipo = k => (TIPOS_AG.find(t => t[0] === k) || ["", "Otro"])[1];
const agFechaL = f => { const d = fechaDe(f); return d ? `${DIAS_SEM[d.getDay()]} ${d.getDate()} de ${MESES[d.getMonth()]}${f.slice(0, 4) !== hoyIso().slice(0, 4) ? ` de ${f.slice(0, 4)}` : ""}` : "sin fecha"; };
/* Las clases que vienen, contando la de hoy si todavía no tiene registro; null si no se puede saber */
function agClases(c){ const E = cpEstado(c); return E.est ? [...(E.hoyC ? [E.hoyC] : []), ...E.fut].map(x => x.iso) : null; }
/* Lo que sale de las planificaciones y todavía no está: nuevas, las que ya pasaron y las que cambiaron de día en el plan.
   Cada fecha traída guarda «pid» (la planificación) y «pf» (el día que decía), así una movida a mano no se vuelve a ofrecer */
function agPropuestas(c){
  const hoy = hoyIso(), usadas = new Set(), R = {nuevas:[], pasadas:[], cambios:[]};
  const X = agendaDesdePlanes(c).map(x => ({x, a:null})), toma = fn => X.forEach(o => { if (o.a) return; const a = (c.agenda || []).find(g => !usadas.has(g) && fn(g, o.x)); if (a){ o.a = a; usadas.add(a); } });
  toma((g, x) => g.pid && g.pid === x.pid); toma((g, x) => !g.pid && g.f === x.f && g.t === x.t); toma((g, x) => !g.pid && g.t === x.t);
  X.forEach(({x, a}) => { if (!a) R[x.f < hoy ? "pasadas" : "nuevas"].push(x); else if (a.f !== x.f && a.pf !== x.f && x.f >= hoy) R.cambios.push({a, x}); });
  R.nuevas.sort((p, q) => p.f.localeCompare(q.f)); return R;
}
function agDatos(c){
  const hoy = hoyIso(), A = (c.agenda || []).filter(Boolean).slice().sort((a, b) => (a.f || "").localeCompare(b.f || "")), C = agClases(c);
  const prox = A.filter(x => (x.f || "") >= hoy).map(x => ({f:x.f, x})), pas = A.filter(x => (x.f || "") < hoy).reverse();
  const fila = [...prox, ...(c.periodos || []).map((p, k) => ({f:p.fin || "", per:k})).filter(x => x.f >= hoy)].sort((a, b) => a.f.localeCompare(b.f) || (a.x ? 0 : 1) - (b.x ? 0 : 1));
  return {hoy, A, C, prox, pas, fila, P:agPropuestas(c), sinNota:pas.filter(x => agSinNota(c, x) && x.f >= isoDe(new Date(fechaDe(hoy).getTime() - 21 * 864e5)))};
}
/* Una evaluación que ya se tomó y no tiene su columna en Notas */
const agSinNota = (c, x) => x.tipo === "evaluacion" && x.f && x.f <= hoyIso() && !perDe(c, x.f) && !(c.evals || []).some(e => e.f === x.f || norm(e.t || "") === norm(x.t || ""));
const agAntes = (C, f) => C ? C.filter(d => d < f).length : 0;
/* Lo que conviene saber de un día: si no hay clase con el curso y a quién más se evalúa */
function agAvisos(c, f, tipo){
  const d = fechaDe(f), L = []; if (!d || f < hoyIso()) return L;
  const aula = tipo === "evaluacion" || tipo === "entrega", m = sinClases(d, c.escuela);
  if (licEn(f, c.escuela)) L.push("Ese día vas a estar de licencia.");
  if (m) L.push(m === "domingo" ? "Cae domingo." : `Ese día no hay clases: ${m}.`);
  else if (aula && horTiene(c) && !clHora(c, f) && !horDe(c, f).some(h => +h.dia === d.getDay())) L.push(`Los ${DIAS_SEM[d.getDay()].replace(/([^s])$/, "$1s")} no tenés clase con este curso.`);
  if (tipo === "evaluacion"){ const O = cursosDeAnio(+f.slice(0, 4), true).filter(o => o.id !== c.id && (o.agenda || []).some(g => g && g.f === f && g.tipo === "evaluacion")).map(o => o.curso || "otro curso"); if (O.length) L.push(`Ese día también evaluás a ${listaNatural(O)}.`); }
  return L;
}
/* El renglón que acompaña a la fecha mientras se elige */
function agDia(c, f, tipo, id){
  if (!fechaDe(f)) return "";
  if (f < hoyIso()) return `${cap(agFechaL(f))}. Ya pasó.`;
  const A = agAvisos(c, f, tipo), h = sinClases(fechaDe(f), c.escuela) ? "" : clHora(c, f), n = agAntes(agClases(c), f), C = agClases(c), O = (c.agenda || []).filter(g => g && g.f === f && g.id !== id);
  return [`${cap(agFechaL(f))}${h ? `, clase de ${h}` : ""}.`, ...A, C && f > hoyIso() ? (n ? `Tenés ${clN(n, "clase", "clases")} antes.` : "No tenés clases antes.") : "", O.length ? `Ese día ya está ${listaNatural(O.map(g => `«${sinPunto(g.t || "sin título")}»`))}.` : ""].filter(Boolean).join(" ");
}
function agForm(c, x, D){
  const key = x ? x.id : "nueva", C = (D.C || []).filter(f => f > D.hoy).slice(0, 6), base = x ? {f:x.f || "", tipo:x.tipo || "otro", t:x.t || ""} : {f:C[0] || D.hoy, tipo:"evaluacion", t:""}, B = AGD.bor[key] || base;
  const s = x && x.sal && leerLista(SAL_KEY, []).find(y => y.id === x.sal);
  const cab = `<div class="cla-cab"><h4 id="agd-h" tabindex="-1">${x ? esc(x.t || agTipo(x.tipo)) : "Agregar una fecha"}</h4></div>`;
  if (s) return `<section class="ldt-form agd-form" aria-labelledby="agd-h">${cab}<p>${esc(cap(agFechaL(x.f)))}. Esta fecha sale de «Salidas educativas»: cambiala ahí y se actualiza sola.</p>
    <div class="cur-bar"><button type="button" class="btn btn-sm btn-primary" data-act="agd-salida" data-id="${esc(s.id)}">Abrir la salida</button><button type="button" class="btn btn-sm" data-act="agd-no">Cerrar</button></div><button type="button" class="linkbtn ldt-borrar" data-act="ag-del" data-id="${esc(x.id)}">Sacar de la agenda</button></section>`;
  return `<section class="ldt-form agd-form" aria-labelledby="agd-h" data-key="${esc(key)}">${cab}
    <div class="f"><label for="ag-t">Qué es</label><input id="ag-t" value="${esc(B.t)}" placeholder="Ej.: Evaluación de Leyes de Newton" autocomplete="off"></div>
    <div class="agd-dos"><div class="f"><label for="ag-tipo">Tipo</label><select id="ag-tipo">${TIPOS_AG.map(([v, l]) => `<option value="${v}"${v === B.tipo ? " selected" : ""}>${l}</option>`).join("")}</select></div><div class="f"><label for="ag-f">Fecha</label><input type="date" id="ag-f" value="${esc(B.f)}"></div></div>
    ${C.length ? `<div class="f"><span class="f-lab" id="agd-cl">Tus próximas clases con el curso</span><div class="agd-cl" role="group" aria-labelledby="agd-cl">${C.map(f => `<button type="button" class="btn btn-sm" data-act="agd-dia" data-f="${f}" aria-pressed="${f === B.f}">${esc(DIAS_SEM[fechaDe(f).getDay()].slice(0, 3))} ${dm(fechaDe(f))}</button>`).join("")}</div></div>` : ""}
    <p class="hint" id="agd-dia" role="status">${esc(agDia(c, B.f, B.tipo, x && x.id))}</p>
    <div class="cur-bar"><button type="button" class="btn btn-sm btn-primary" data-act="ag-ok">${x ? "Guardar cambios" : "Agregar a la agenda"}</button><button type="button" class="btn btn-sm" data-act="agd-no">Cancelar</button></div>
    ${x ? `<button type="button" class="linkbtn ldt-borrar" data-act="ag-del" data-id="${esc(x.id)}">Borrar de la agenda</button>` : ""}</section>`;
}
function agHoja(f){ const d = fechaDe(f); return `<span class="agd-d">${d ? `<small>${DIAS_SEM[d.getDay()].slice(0, 3)}</small><b>${d.getDate()}</b><small>${MESES[d.getMonth()].slice(0, 3)}</small>` : "<small>sin fecha</small>"}</span>`; }
const agCuanto = f => { const n = Math.round((fechaDe(f) - fechaDe(hoyIso())) / 864e5); return n === 0 ? "Es hoy" : n === 1 ? "Es mañana" : `Faltan ${n} días`; };
function agFila(c, o, D){
  if (!o.x) return `<li class="agd-r agd-per"><div class="agd-b">${agHoja(o.f)}<span class="agd-x"><b>Cierra el ${esc(nombrePeriodo(c, o.per))}</b><span>${agCuanto(o.f)}.</span></span></div></li>`;
  const x = o.x; if (AGD.sel === x.id) return `<li class="agd-r">${agForm(c, x, D)}</li>`;
  const A = agAvisos(c, x.f, x.tipo), pas = (x.f || "") < D.hoy;
  return `<li class="agd-r agd-${TIPOS_AG.some(t => t[0] === x.tipo) ? x.tipo : "otro"}"><button type="button" class="agd-b" data-act="agd-abrir" data-id="${esc(x.id)}">${agHoja(x.f)}<span class="agd-x"><b>${esc(x.t || agTipo(x.tipo))}</b><span>${agTipo(x.tipo)}${pas ? "" : `. ${agCuanto(x.f)}`}.</span>${A.map(a => `<span class="agd-av">${esc(a)}</span>`).join("")}${AGD.bor[x.id] ? `<span class="ldt-nog">Tiene cambios sin guardar</span>` : ""}</span></button>${agSinNota(c, x) ? `<button type="button" class="linkbtn agd-nota" data-act="agd-nota" data-id="${esc(x.id)}">Cargar las notas</button>` : ""}</li>`;
}
/* Las clases que hay entre una fecha y la anterior, una marca por clase */
function agTramo(D, i){
  const f = D.fila[i].f, a = i ? D.fila[i - 1].f : ""; if (!D.C || f === a || f === D.hoy) return "";
  const n = D.C.filter(d => d < f && (!a || d > a)).length;
  return `<li class="agd-tr"><span class="agd-ms" aria-hidden="true">${"<i></i>".repeat(Math.min(n, 60))}</span><span>${n ? `${clN(n, "clase", "clases")} ${i ? "en el medio" : "antes"}` : i ? "Ninguna clase en el medio" : "Ninguna clase antes"}</span></li>`;
}
function agPropone(c, P){
  const n = P.nuevas.length; if (!n && !P.cambios.length && !P.pasadas.length) return "";
  if (!n && !P.cambios.length) return `<p class="hint">Hay ${clN(P.pasadas.length, "fecha que ya pasó", "fechas que ya pasaron")} en tus planificaciones y no está${P.pasadas.length === 1 ? "" : "n"} acá. <button type="button" class="linkbtn" data-act="ag-traer" data-q="pas">Sumar${P.pasadas.length === 1 ? "la" : "las"}</button></p>`;
  return `<section class="agd-pro" aria-labelledby="agd-ph"><h3 id="agd-ph">Salen de tus planificaciones</h3><ul>${P.cambios.map(({a, x}) => `<li><span><b>${esc(a.t)}</b><span>En la agenda está el ${esc(agFechaL(a.f))}; en la planificación, el ${esc(agFechaL(x.f))}.</span></span><span class="agd-pb"><button type="button" class="btn btn-sm" data-act="agd-pasar" data-id="${esc(a.id)}" data-f="${x.f}">Pasar al ${dm(fechaDe(x.f))}</button><button type="button" class="linkbtn" data-act="agd-dejar" data-id="${esc(a.id)}" data-f="${x.f}" aria-label="Dejar ${esc(a.t)} como está">Dejarla como está</button></span></li>`).join("")}${P.nuevas.map((x, i) => `<li><span><b>${esc(x.t)}</b><span>${esc(cap(agFechaL(x.f)))}</span></span><span class="agd-pb"><button type="button" class="btn btn-sm" data-act="ag-traer" data-q="${i}" aria-label="Sumar ${esc(x.t)}">Sumar</button></span></li>`).join("")}</ul>${n > 1 ? `<button type="button" class="btn btn-sm" data-act="ag-traer" data-q="todas">Sumar las ${n}</button>` : ""}${P.pasadas.length ? `<p class="hint">También hay ${clN(P.pasadas.length, "que ya pasó", "que ya pasaron")}. <button type="button" class="linkbtn" data-act="ag-traer" data-q="pas">Sumar${P.pasadas.length === 1 ? "la" : "las"}</button></p>` : ""}</section>`;
}
function agMensaje(c, D){
  const L = D.prox.map(o => o.x).filter(x => x.tipo !== "reunion"); if (!L.length) return "";
  const mat = nombreMateria(c.materia);
  return `Hola. Estas son las próximas fechas${mat ? ` de ${mat}` : ""}${c.curso ? ` en ${c.curso}` : ""}:\n${L.map(x => `- ${cap(agFechaL(x.f))}: ${sinPunto(String(x.t || agTipo(x.tipo)).replace(/^Cierre de la secuencia:/, "Evaluación de cierre:"))}.`).join("\n")}`;
}
/* Lo agendado para un día en que la clase no se dio, o en que vas a estar de licencia */
function htmlAgCaidas(c, D){
  const L = agCaidas(c, lcMas(D.hoy, -21), "9999"); if (!L.length) return "";
  return `<div class="cla-pend agd-cai">${L.map(x => { const lic = licEn(x.f, c.escuela), q = agLibre(c, lic ? lic.b : ""); return `<p>«${esc(sinPunto(x.t || agTipo(x.tipo)))}», del ${dm(fechaDe(x.f))}, ${x.f < D.hoy ? "quedó en una clase que se perdió" : lic ? "cae en tu licencia" : "cae en una clase que se pierde"}.</p><div class="cur-bar">${q ? `<button type="button" class="btn btn-sm" data-act="agd-correr" data-id="${esc(x.id)}" data-f="${q}">Pasar al ${esc(agFechaL(q))}</button>` : ""}<button type="button" class="linkbtn" data-act="agd-abrir" data-id="${esc(x.id)}" aria-label="Elegir otra fecha para ${esc(x.t || agTipo(x.tipo))}">Elegir otra fecha</button></div>`; }).join("")}</div>`;
}
function htmlAgenda(c){
  if (AGD.cid !== c.id) Object.assign(AGD, {cid:c.id, sel:"", bor:{}, pas:false});
  if (AGD.sel && AGD.sel !== "nueva" && !(c.agenda || []).some(x => x && x.id === AGD.sel)) AGD.sel = "";
  const D = agDatos(c), p = D.prox[0], n = p ? agAntes(D.C, p.f) : 0, msj = agMensaje(c, D), sn = D.sinNota;
  const res = !p ? "No hay nada agendado por delante." : p.f === D.hoy ? `Hoy: ${esc(sinPunto(p.x.t || agTipo(p.x.tipo)))}.` : `Lo próximo es el ${esc(agFechaL(p.f))}: ${esc(sinPunto(p.x.t || agTipo(p.x.tipo)))}.${D.C ? (n ? ` Te queda${n === 1 ? "" : "n"} ${clN(n, "clase", "clases")} antes.` : " No te quedan clases antes.") : ""}`;
  return `<div class="cla agd"><div><p class="cla-res" id="agd-res" tabindex="-1">${res}</p>
    <div class="cur-bar"><button type="button" class="btn btn-sm btn-primary" data-act="agd-abrir" data-id="nueva">Agregar una fecha</button></div>
    ${sn.length ? `<div class="cla-pend"><p>${sn.length === 1 ? `Ya pasó «${esc(sinPunto(sn[0].t || "la evaluación"))}», del ${dm(fechaDe(sn[0].f))}, y no está en Notas.` : `${sn.length} evaluaciones que ya pasaron no están en Notas: ${esc(listaNatural(sn.map(x => dm(fechaDe(x.f)))))}.`}</p><div class="cur-bar"><button type="button" class="btn btn-sm" data-act="agd-nota" data-id="${esc(sn[sn.length - 1].id)}">Cargar las notas${sn.length > 1 ? ` del ${dm(fechaDe(sn[sn.length - 1].f))}` : ""}</button></div></div>` : ""}
    ${htmlAgCaidas(c, D)}${AGD.sel === "nueva" ? agForm(c, null, D) : ""}${agPropone(c, D.P)}
    ${D.fila.length ? `<h3>Lo que viene</h3><ol class="agd-l">${D.fila.map((o, i) => agTramo(D, i) + agFila(c, o, D)).join("")}</ol>` : ""}
    ${!D.C && !horTiene(c) ? `<p class="hint">Cargá el horario en «Datos del curso» y acá vas a ver cuántas clases te quedan antes de cada fecha.</p>` : ""}
    ${D.pas.length ? `<details class="cur-sub" id="agd-pas"${AGD.pas || D.pas.some(x => x.id === AGD.sel) ? " open" : ""}><summary>Fechas pasadas (${D.pas.length})</summary><ol class="agd-l">${D.pas.map(x => agFila(c, {f:x.f, x}, D)).join("")}</ol></details>` : ""}</div>
    <div class="cla-der">${msj ? `<h3>Avisar al curso</h3><div class="f"><label for="wa-agenda">Mensaje con las fechas, para que lo revises</label><textarea id="wa-agenda" rows="6">${esc(msj)}</textarea></div><div class="cur-bar"><button type="button" class="btn btn-sm" data-wacopy="agenda">Copiar</button><a class="btn btn-sm" data-wago="agenda" href="https://wa.me/?text=${encodeURIComponent(msj)}" target="_blank" rel="noopener">Abrir WhatsApp</a></div>` : ""}
    <h3>Pasar al calendario</h3><p class="hint">Baja un archivo .ics. Se abre con Google Calendar o con el calendario del celular y carga todas las fechas juntas.</p><div class="cur-bar"><button type="button" class="btn btn-sm" data-act="ag-ics">Esta agenda</button><button type="button" class="btn btn-sm" data-act="hor-ics">Mi horario semanal</button></div></div></div>`;
}
function agVer(foco){
  if (state.tabs.cur !== "agenda" || !$("cur-panel")) return;
  renderCurTab("agenda"); const e = foco && $("cur-panel").querySelector(foco); if (!e) return;
  e.focus({preventScroll:true}); (e.closest(".agd-form") || e).scrollIntoView({block:"nearest"});
}
const agBoton = id => `[data-act="agd-abrir"][data-id="${String(id).replace(/["\\]/g, "\\$&")}"]`;
function agAnotar(){ const F = document.querySelector("#cur-panel .agd-form[data-key]"); if (F) AGD.bor[F.dataset.key] = {f:$("ag-f").value, tipo:$("ag-tipo").value, t:$("ag-t").value}; }
/* Lo que cambia con la fecha o el tipo, sin tocar los campos */
function agPintar(c){
  const f = $("ag-f").value, F = document.querySelector("#cur-panel .agd-form[data-key]");
  $("agd-dia").textContent = agDia(c, f, $("ag-tipo").value, F.dataset.key);
  F.querySelectorAll("[data-act=agd-dia]").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.f === f)));
}
function agAccion(c, act, ds){
  const g = (c.agenda || []).find(x => x && x.id === ds.id), listo = foco => { cguardar(); agVer(foco); try { renderTuDia(); } catch (e) { logSilencioso(e); } };
  if (act === "agd-abrir"){ AGD.sel = ds.id; agVer(ds.id === "nueva" ? "#ag-t" : "#agd-h"); }
  else if (act === "agd-no"){ const k = AGD.sel; delete AGD.bor[k]; AGD.sel = ""; agVer(agBoton(k)); }
  else if (act === "agd-dia"){ $("ag-f").value = ds.f; agAnotar(); agPintar(c); }
  else if (act === "ag-ok"){
    agAnotar(); const k = AGD.sel, B = AGD.bor[k], x = (c.agenda || []).find(y => y && y.id === k); if (!B) return; const o = {f:B.f, tipo:B.tipo, t:B.t.trim()};
    if (!o.t){ toast("Escribí qué es: por ejemplo, «Evaluación de Leyes de Newton»."); $("ag-t").focus(); return; }
    if (!fechaDe(o.f) || !/^\d{4}-/.test(o.f)){ toast("Elegí la fecha."); $("ag-f").focus(); return; }
    const antes = x && {...x}; let n = x;
    if (x) Object.assign(x, o); else { n = {id:nuevoIdC("g"), ...o}; c.agenda = [...(c.agenda || []), n]; }
    if (!cguardar()){ if (x) Object.assign(x, antes); else c.agenda = c.agenda.filter(y => y !== n); return; }
    delete AGD.bor[k]; AGD.sel = ""; if (o.f < hoyIso()) AGD.pas = true; listo(agBoton(n.id)); toast(x ? "Cambios guardados." : `Quedó en la agenda, el ${agFechaL(o.f)}.`);
  }
  else if (act === "ag-del"){ delete AGD.bor[ds.id]; AGD.sel = ""; quitarDeCurso(c, "agenda", ds.id, "Fecha borrada de la agenda."); const e = $("agd-res"); if (e) e.focus(); }
  else if (act === "ag-traer"){
    const P = agPropuestas(c), L = ds.q === "todas" ? P.nuevas : ds.q === "pas" ? P.pasadas : P.nuevas[+ds.q] ? [P.nuevas[+ds.q]] : []; if (!L.length) return;
    const N = L.map(x => ({id:nuevoIdC("g"), ...x, pf:x.f})), ids = new Set(N.map(x => x.id)); c.agenda = [...(c.agenda || []), ...N]; if (ds.q === "pas") AGD.pas = true; listo("#agd-res");
    toast(`Se ${N.length === 1 ? "agregó 1 fecha" : `agregaron ${N.length} fechas`}.`, {label:"Deshacer", fn:() => { c.agenda = (c.agenda || []).filter(x => !ids.has(x.id)); listo("#agd-res"); }});
  }
  else if (act === "agd-pasar" || act === "agd-dejar"){
    if (!g) return; const p = agPropuestas(c).cambios.find(y => y.a === g), antes = {...g}; if (!p) return;
    Object.assign(g, {pid:p.x.pid, pf:p.x.f}, act === "agd-pasar" ? {f:p.x.f} : {}); delete AGD.bor[g.id]; listo("#agd-res");
    toast(act === "agd-pasar" ? `Pasó al ${agFechaL(g.f)}.` : `Queda el ${agFechaL(g.f)}.`, {label:"Deshacer", fn:() => { ["pid", "pf"].forEach(k => delete g[k]); Object.assign(g, antes); listo("#agd-res"); }});
  }
  else if (act === "agd-correr") agCorrer(c, ds.id, ds.f);
  else if (act === "agd-salida"){ $("btn-salidas").click(); salSel = ds.id; renderSalidas(); }
  else if (act === "agd-nota"){
    if (!g) return; CUR.per = periodoDe(c, g.f); CUR.notasAnual = false; PNT.ev = ""; setTab("cur", "notas");
    const b = $("cur-panel").querySelector('[data-act="eval-nueva"]'); if (!b){ toast("Agregá primero la lista de estudiantes del curso."); return; }
    b.click(); $("ev-t").value = String(g.t || "Evaluación").replace(/^Cierre de la secuencia:/, "Evaluación de cierre:"); $("ev-f").value = g.f; $("ev-ok").focus();
    toast("Revisá el nombre y tocá «Agregar»: se abre la página para cargar las notas.");
  }
}
["input", "change"].forEach(k => document.addEventListener(k, e => {
  const t = e.target; if (!t || !t.closest || !t.closest("#cur-panel .agd-form[data-key]")) return;
  agAnotar(); if (t.id !== "ag-t") agPintar(cursoSel());
}));
document.addEventListener("click", e => { const s = e.target.closest && e.target.closest("#agd-pas>summary"); if (s) AGD.pas = !s.parentNode.open; });
function agendaDesdePlanes(c){
  const out = [];
  planesDelCurso(c).forEach(e => {
    const v = e.data.v, modo = e.data.modo;
    if (modo === "secuencia"){
      const N = +v.nclases || 5, dias = (v.dias || "").split(",").map(Number).filter(n => n >= 1 && n <= 5);
      const fs = fechasClases(v.fecha, dias, N, deEscDe(v.institucion, c), c).fechas;
      if (fs[N - 1]) out.push({pid:e.id, f:isoDe(fs[N - 1]), tipo:"evaluacion", t:`Cierre de la secuencia: ${v.tema || ""}`.trim()});
    } else if (modo === "proyecto" && v.fecha){
      const d = lunesProyecto(fechaDe(v.fecha), +v.semanas || 6).pop(); d.setDate(d.getDate() + 4);
      out.push({pid:e.id, f:isoDe(d), tipo:"entrega", t:`Presentación del producto final: ${v.nombre || v.tema || "proyecto"}`});
    } else if (modo === "clase" && v.fecha && /evalua/i.test(v.caracter || "")) out.push({pid:e.id, f:v.fecha, tipo:"evaluacion", t:`Evaluación: ${v.tema || ""}`});
  });
  return out;
}
const icsEsc = s => String(s || "").replace(/[\\;,]/g, m => "\\" + m).replace(/\n/g, "\\n");
const icsFecha = iso => iso.replace(/-/g, "");
function icsArchivo(eventos){
  const ahora = new Date().toISOString().replace(/[-:]/g, "").slice(0, 15) + "Z";
  const lin = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Lapacho//ES", "CALSCALE:GREGORIAN", "X-WR-TIMEZONE:America/Argentina/Tucuman"];
  eventos.forEach(ev => {
    lin.push("BEGIN:VEVENT", `UID:${ev.uid}@planificador`, `DTSTAMP:${ahora}`);
    if (ev.hora){ lin.push(`DTSTART;TZID=America/Argentina/Tucuman:${icsFecha(ev.f)}T${ev.hora.replace(":", "")}00`, `DTEND;TZID=America/Argentina/Tucuman:${icsFecha(ev.f)}T${(ev.horaFin || ev.hora).replace(":", "")}00`); }
    else { const d = fechaDe(ev.f); d.setDate(d.getDate() + 1); lin.push(`DTSTART;VALUE=DATE:${icsFecha(ev.f)}`, `DTEND;VALUE=DATE:${icsFecha(isoDe(d))}`); }
    if (ev.rrule) lin.push(`RRULE:${ev.rrule}`);
    (ev.sin || []).forEach(x => lin.push(`EXDATE;TZID=America/Argentina/Tucuman:${icsFecha(x)}T${ev.hora.replace(":", "")}00`)); /* feriados, receso y días sin clases */
    lin.push(`SUMMARY:${icsEsc(ev.t)}`);
    if (ev.desc) lin.push(`DESCRIPTION:${icsEsc(ev.desc)}`);
    if (ev.aviso) lin.push("BEGIN:VALARM", "ACTION:DISPLAY", `DESCRIPTION:${icsEsc(ev.t)}`, "TRIGGER:-P1D", "END:VALARM");
    lin.push("END:VEVENT");
  });
  lin.push("END:VCALENDAR");
  return lin.join("\r\n");
}
function horarioEventos(cursos){
  const ev = [], hoy = hoyIso();
  cursos.forEach(c => { const Et = horEtapas(c), u = Et.length - 1; Et.forEach((x, k) => x.L.forEach((h, i) => {
    const ps = c.periodos || [], y = cicloDe(c) || new Date().getFullYear();
    const a = ps.length ? ps[0].ini : hoy, b = ps.length ? ps[ps.length - 1].fin : `${y}-12-15`, sin = [];
    const ini = x.d > a ? x.d : a, tope = k < u ? lcMas(Et[k + 1].d, -1) : b, fin = tope < b ? tope : b;
    let iso = hoy > ini ? hoy : ini, f = "";
    while (fechaDe(iso).getDay() !== +h.dia) iso = lcMas(iso, 1);
    for (; iso <= fin; iso = lcMas(iso, 7)){ if (sinClases(fechaDe(iso), c.escuela)){ if (f) sin.push(iso); } else if (!f) f = iso; }
    if (!f) return; /* el curso ya terminó, o ese horario ya no rige */
    ev.push({uid:`${c.id}-${k < u ? `a${k}` : ""}h${i}`, f, hora:h.ini, horaFin:h.fin || h.ini, sin, rrule:`FREQ=WEEKLY;UNTIL=${icsFecha(lcMas(fin, 1))}T025959Z`, t:`${c.curso} · ${nombreMateria(c.materia)}`, desc:c.escuela || ""});
  })); });
  return ev;
}

/* ---------- Familias ---------- */
/* Versión 259: primero la lista del curso, con a quién conviene escribirle y por qué, y después la página de cada estudiante.
   CUR.famAid vacío es la lista. FML guarda lo elegido y lo escrito sin guardar: solo en memoria. */
const FML = {cid:"", wa:"", bor:{}, vals:{}, iv:"", con:false};
const FML_MODOS = [["wa", "Mensaje"], ["nota", "Nota"], ["informe", "Informe"], ["interv", "Registro"], ["ficha", "Datos"]];
const famKey = tipo => `${CUR.famAid}|${tipo}|${tipo === "wa" ? FML.wa : tipo === "nota" ? CUR.famTpl : ""}`;
/* El teléfono como lo pide WhatsApp: 549, característica y número, sin 0 ni 15. Vacío si falta la característica */
function famTel(t){
  const p = String(t || "").split(/[\/;,]|\s[oy]\s/)[0].trim(); let n = p.replace(/\D/g, "");
  if (/^(\+|00)/.test(p)){ n = n.replace(/^00/, ""); if (!n.startsWith("54")) return n.length >= 9 ? n : ""; }
  if (n.length > 10) n = n.replace(/^54/, "").replace(/^9(?=\d{10})/, "");
  n = n.replace(/^0/, "");
  if (n.length === 12){ const m = /^(11|[23]\d{2}|[23]\d{3})15(\d+)$/.exec(n); if (m && (m[1] + m[2]).length === 10) n = m[1] + m[2]; }
  return n.length === 10 ? `549${n}` : "";
}
const famLink = (tel, txt) => `https://wa.me/${tel}?text=${encodeURIComponent(txt)}`;
/* Lo que dicen los datos de un estudiante: motivos para escribir (m), si es para felicitar (pos) y el último contacto (ult) */
function famSenales(c, a){
  const hoy = hoyIso(), p = perVer(c), m = [], r = asisResumen(c, a.id, p), I = (c.interv || []).filter(x => x && x.aid === a.id);
  I.filter(x => x.rev && !x.hecho && x.rev <= hoy).sort((x, y) => x.rev.localeCompare(y.rev)).slice(0, 1).forEach(x => m.push({k:"rev", modo:"interv", t:`Quedaste en retomarlo el ${dm(fechaDe(x.rev))}: ${sinPunto(x.acu || x.que)}`}));
  if (r.alerta) m.push({k:"faltas", modo:"wa", t:`${r.pct} % de inasistencias en el ${nombrePeriodo(c, p)}`});
  if (bajoC(c, a.id, p)) m.push({k:"bajo", modo:"wa", t:`Promedio ${fmtN(promPeriodo(c, a.id, p))} en el ${nombrePeriodo(c, p)}`});
  const cond = (c.cond || []).filter(k => k && k.aid === a.id && k.f >= lcMas(hoy, -30)), tar = cond.filter(k => /no entrega la tarea/i.test(k.t)), pos = cond.filter(k => k.tipo === "+").length;
  if (tar.length >= 2) m.push({k:"tarea", modo:"wa", t:`${tar.length} tareas sin entregar en el último mes`});
  const fel = !m.length && pos >= 2 && !cond.some(k => k.tipo === "-") ? pos : 0;
  if (fel) m.push({k:"felicitar", modo:"wa", t:`${fel} registros positivos en el último mes`});
  const ult = I.filter(x => x.con === "Familia" && x.f && x.f <= hoy).sort((x, y) => y.f.localeCompare(x.f))[0];
  return {a, m, pos:!!fel, ult, hace:ult ? Math.round((fechaDe(hoy) - fechaDe(ult.f)) / 864e5) : null};
}
/* Quien ya tuvo un contacto en las últimas dos semanas baja a la lista del curso, salvo que haya algo para volver a ver */
function famLista(c){
  const S = alumnosActivos(c).map(a => famSenales(c, a)), ya = s => s.hace != null && s.hace <= 14 && !s.m.some(x => x.k === "rev");
  const esc1 = S.filter(s => s.m.length && !s.pos && !ya(s)).sort((x, y) => y.m.length - x.m.length), fel = S.filter(s => s.pos && !ya(s));
  return {S, esc:esc1, fel, resto:S.filter(s => !esc1.includes(s) && !fel.includes(s))};
}
const famUlt = s => !s.ult ? "" : `Último contacto: ${s.hace === 0 ? "hoy" : s.hace === 1 ? "ayer" : dm(fechaDe(s.ult.f))}`;
function famFila(s){
  const m = s.m[0];
  return `<li><button type="button" class="fml-b" data-act="fml-abrir" data-id="${esc(s.a.id)}"${m ? ` data-modo="${m.modo}" data-k="${m.k}"` : ""}><b>${esc(s.a.n)}</b>${s.m.map(x => `<span class="${x.k === "felicitar" ? "" : "fml-av"}">${esc(x.t)}</span>`).join("")}${s.ult ? `<small>${famUlt(s)}</small>` : ""}</button></li>`;
}
function famContactos(c){
  const A = alumnosActivos(c), F = c.fichas || {}, n = A.filter(a => famTel((F[a.id] || {}).tel)).length;
  return `<details class="cur-sub" id="fml-con"${FML.con ? " open" : ""}><summary>Contactos de las familias <span class="hint" id="fml-ncon">${n} de ${A.length} con teléfono</span></summary>
    <p class="hint">Con el teléfono cargado, el mensaje abre directo el chat de esa familia. Poné la característica: 381 555 1234. Queda en este dispositivo y en tus copias de seguridad.</p>
    <ul class="fml-cons">${A.map((a, i) => { const f = F[a.id] || {}; return `<li><b id="fml-c${i}">${esc(a.n)}</b><div><input data-famcon="${esc(a.id)}" data-k="aviso" value="${esc(f.aviso || "")}" placeholder="A quién avisar" aria-label="A quién avisar" aria-describedby="fml-c${i}" autocomplete="off"><input data-famcon="${esc(a.id)}" data-k="tel" type="tel" value="${esc(f.tel || "")}" placeholder="Teléfono" aria-label="Teléfono" aria-describedby="fml-c${i}" autocomplete="off"></div></li>`; }).join("")}</ul></details>`;
}
function htmlFamLista(c){
  const L = famLista(c), n = L.esc.length, f = L.fel.length, hay = Object.keys(c.asis || {}).length || (c.evals || []).length || (c.cond || []).length;
  const res = n || f ? cap(listaNatural([n && (n === 1 ? "hay 1 familia para contactar" : `hay ${n} familias para contactar`), f && (n ? `${f} para felicitar` : f === 1 ? "hay 1 familia para felicitar" : `hay ${f} familias para felicitar`)].filter(Boolean))) + "." : hay ? "Por ahora no hay ningún aviso pendiente para las familias." : "Elegí un estudiante para escribirle a su familia.";
  return `<div class="cla fml"><div><p class="cla-res" id="fml-res" tabindex="-1">${res}</p>${n || f ? "" : `<p class="hint">Acá aparecen los que tienen muchas faltas, notas por debajo, tareas sin entregar o algo que quedaste en retomar, a medida que cargues asistencia, notas y conducta.</p>`}
    ${n ? `<h3>Para escribirles</h3><ul class="fml-l">${L.esc.map(famFila).join("")}</ul>` : ""}
    ${f ? `<h3>Para felicitar</h3><ul class="fml-l">${L.fel.map(famFila).join("")}</ul>` : ""}
    ${L.resto.length ? `<h3>${n || f ? "El resto del curso" : "Todo el curso"}</h3><ul class="fml-l fml-r">${L.resto.map(famFila).join("")}</ul>` : ""}
    ${famContactos(c)}</div>
    <div class="cla-der"><h3>Informes de todo el curso</h3>${famPeriodo(c)}<div class="cur-bar"><button type="button" class="btn btn-sm" data-act="inf-todos">Descargar en Word</button></div><p class="hint">Un informe de trayectoria por hoja, con los textos sugeridos o los que hayas escrito.</p>
    <h3>Pruebas y diagnóstico</h3><div class="cur-bar"><button type="button" class="btn btn-sm" data-fiev>Subir pruebas de varios</button><button type="button" class="btn btn-sm" data-act2="diag-doc">Diagnóstico de la primera semana (Word)</button></div><p class="hint">La foto de cada prueba se guarda en la carpeta de cada estudiante. El diagnóstico usa los saberes del año anterior de ${esc(nombreMateria(c.materia) || "tu materia")}.</p></div></div>`;
}
function famPeriodo(c){
  const v = ((c.inf || {}).per || "").trim(), n = nombrePeriodo(c, perVer(c));
  return `<div class="f fml-per"><label for="fm-per">Período que figura en el informe</label><input id="fm-per" data-in2="infPer" value="${esc((c.inf || {}).per || "")}" placeholder="Ej.: primer trimestre" autocomplete="off"></div>${norm(v) !== norm(n) ? `<button type="button" class="linkbtn" data-act="fml-per">Poner «${esc(n)}»</button>` : ""}`;
}
/* ----- La página de un estudiante ----- */
function htmlFamilias(c){
  const als = alumnosActivos(c);
  if (!als.length) return vacioLista();
  if (FML.cid !== c.id) Object.assign(FML, {cid:c.id, wa:"", bor:{}, vals:{}, iv:"", con:false});
  const i = als.findIndex(a => a.id === CUR.famAid), a = als[i];
  if (!a){ CUR.famAid = ""; return htmlFamLista(c); }
  if (!FML_MODOS.some(x => x[0] === CUR.famModo)) CUR.famModo = "wa";
  const m = CUR.famModo, s = famSenales(c, a), F = (c.fichas || {})[a.id] || {}, r = asisResumen(c, a.id, perVer(c)), nota = notaEfectiva(c, a.id, perVer(c)) ?? promPeriodo(c, a.id, perVer(c));
  const datos = [r.clases ? `Asistencia: ${100 - r.pct} %` : "", nota != null ? `Nota: ${fmtN(nota)}` : "", famUlt(s)].filter(Boolean);
  return `<div class="fml fml-uno"><div class="fml-nav"><button type="button" class="linkbtn" data-act="fml-volver">Volver a la lista</button><span><button type="button" class="btn btn-sm" data-act="fml-mov" data-n="-1" aria-label="Estudiante anterior">Anterior</button><button type="button" class="btn btn-sm" data-act="fml-mov" data-n="1" aria-label="Estudiante siguiente">Siguiente</button></span></div>
    <h3 id="fml-h" tabindex="-1">${esc(a.n)}</h3>
    ${datos.length ? `<p class="fml-dat">${datos.map(x => `<span>${esc(x)}</span>`).join("")}</p>` : ""}
    ${m === "ficha" ? "" : `<p class="fml-dat"><span>${F.aviso || F.tel ? `Avisar a: ${esc([F.aviso, F.tel].filter(Boolean).join(", "))}` : "Sin contacto cargado"}</span><button type="button" class="linkbtn" data-fam="ficha" data-foco="${F.aviso ? "fi-tel" : "fi-aviso"}">${F.aviso || F.tel ? "Cambiar" : "Cargarlo"}</button></p>`}
    <div class="seg fml-t" role="group" aria-label="Qué hacer">${FML_MODOS.map(([k, t]) => `<button type="button" data-fam="${k}" aria-pressed="${k === m}">${t}</button>`).join("")}</div>
    <div class="fml-c">${m === "wa" ? htmlFamWA(c, a, s, F) : m === "nota" ? htmlFamNota(c, a) : m === "informe" ? htmlFamInforme(c, a) : m === "interv" ? htmlInterv(c, a) : htmlFicha(c, a)}</div></div>`;
}
/* Deja constancia de lo que se mandó. Con «rev» queda el recordatorio de «Hoy» para retomarlo */
function famAnotado(c, que){ return (c.interv || []).some(x => x && x.aid === CUR.famAid && x.f === hoyIso() && x.que === que); }
const famBotonAnotar = (c, que, rev) => famAnotado(c, que) ? `<span class="fml-ya" id="fml-ya" tabindex="-1">Anotado hoy en el registro</span>` : `<button type="button" class="linkbtn" id="fml-anotar" data-act="fml-anotar" data-que="${esc(que)}" data-rev="${esc(rev || "")}">Anotar que ${/^Nota/.test(que) ? "la entregué" : /^Informe/.test(que) ? "lo entregué" : "lo mandé"}</button>`;
function htmlFamWA(c, a, s, F){
  const r = asisResumen(c, a.id, perVer(c)), K = Object.keys(WA_MSJ2).filter(k => (k !== "faltas" || r.faltas > 0) && (k !== "mesa" || mesDe(c, a.id)));
  if (!K.includes(FML.wa)) FML.wa = (s.m.find(x => K.includes(x.k)) || {k:K[0]}).k;
  const k = FML.wa, sug = famWATexto(c, a, k), txt = FML.bor[famKey("wa")] ?? sug, tel = famTel(F.tel), que = `Mensaje: ${lcFirst(WA_MSJ2[k][0])}`;
  return `<div class="fml-mot" role="group" aria-label="Motivo del mensaje">${K.map(x => `<button type="button" class="btn btn-sm" data-act="fml-wa" data-k="${x}" aria-pressed="${x === k}">${WA_MSJ2[x][0]}</button>`).join("")}</div>
    ${s.m.some(x => x.k === k) ? `<p class="fml-av fml-por">${esc(s.m.find(x => x.k === k).t)}.</p>` : ""}
    <div class="f"><div class="f-head"><label for="wa-${k}">Mensaje</label><button type="button" class="linkbtn" id="fml-sug" data-act="fml-sug" data-de="wa"${txt === sug ? " hidden" : ""}>Volver al texto sugerido</button></div><textarea id="wa-${k}" data-fmlbor="wa" rows="6">${esc(txt)}</textarea></div>
    <div class="cur-bar"><a class="btn btn-sm btn-primary" data-wago="${k}" data-tel="${tel}" href="${esc(famLink(tel, txt))}" target="_blank" rel="noopener">${tel ? `Abrir el chat${F.aviso ? ` con ${esc(F.aviso)}` : ""}` : "Abrir WhatsApp"}</a><button type="button" class="btn btn-sm" data-wacopy="${k}">Copiar</button>${famBotonAnotar(c, que)}</div>
    ${tel ? "" : `<p class="hint">${F.tel ? "Al teléfono cargado le falta la característica o tiene un número de más. " : ""}WhatsApp te va a pedir que elijas el contacto.${F.tel ? "" : " Si cargás el teléfono, abre directo el chat."}</p>`}`;
}
/* A qué mesa va, con las fechas de «Cierre del año» y lo que tiene que recuperar; null si no va a ninguna */
function mesDe(c, aid){
  const i = condicion(c, aid).k; if (i !== "dic" && i !== "feb") return null;
  const F = mesFechas(mesCiclo(c), i, c.escuela), L = cerCont(c, aid).map(sinPunto);
  return {n:MES_N[i], f:F.m ? agFechaL(F.m) : "", enc:F.d && F.h ? `del ${agFechaL(F.d)} al ${agFechaL(F.h)}` : "", cont:L.join("; ")};
}
function famWATexto(c, a, k){
  const p = perVer(c), hoy = hoyIso(), r = asisResumen(c, a.id, p), mat = nombreMateria(c.materia) || "la materia", doc = c.docente || val("docente");
  const prox = (c.agenda || []).filter(x => x && x.f >= hoy && /evalua/i.test(x.tipo + " " + x.t)).sort((x, y) => x.f.localeCompare(y.f))[0];
  const tar = (c.cond || []).filter(x => x && x.aid === a.id && /no entrega la tarea/i.test(x.t) && x.f >= lcMas(hoy, -30)).map(x => x.f).sort();
  const curso = c.curso ? ` de ${c.curso}` : "";
  return WA_MSJ2[k][1]({yo:doc ? `Soy ${doc}, docente de ${mat}${curso}` : `Soy docente de ${mat}${curso}`, mat, nom:nombreNatural(a.n) || "su hijo o hija", faltas:r.faltas, per:nombrePeriodo(c, p), nota:notaEfectiva(c, a.id, p) ?? promPeriodo(c, a.id, p), mesa:mesDe(c, a.id) || {n:"la mesa de examen"},
    det:tar.length ? `la tarea ${listaNatural([...new Set(tar)].map(f => `del ${dm(fechaDe(f))}`))}` : "", prox:prox ? {f:agFechaL(prox.f), t:sinPunto(String(prox.t || "Evaluación").replace(/^Cierre de la secuencia:/, "Evaluación de cierre:"))} : null});
}
const famVals = () => { const k = famKey("nota"); return FML.vals[k] = FML.vals[k] || {f:"", h:"", d:""}; };
const FML_DET = {citacion:["Para hablar de", "Ej.: la asistencia"], tareas:["Qué falta entregar", "Ej.: el trabajo práctico de fuerzas"], felicitacion:["En qué se destacó", "Ej.: la exposición sobre energía"]};
function famNotaQue(){ const V = famVals(); return `Nota: ${lcFirst(NOTAS_FAM2[CUR.famTpl].t)}${CUR.famTpl === "citacion" && V.f ? ` para el ${agFechaL(V.f)}${V.h ? ` a las ${V.h}` : ""}` : ""}`; }
/* Lo que no coincide con los datos cargados, para no mandar una nota equivocada */
function famNotaAviso(c, a){
  const p = perVer(c), V = famVals(), t = CUR.famTpl, d = V.f && fechaDe(V.f), r = asisResumen(c, a.id, p), n = notaEfectiva(c, a.id, p) ?? promPeriodo(c, a.id, p);
  if (t === "faltas" && !r.faltas) return `No tiene inasistencias registradas en el ${nombrePeriodo(c, p)}.`;
  if (t === "bajo" && n != null && n >= aprobC(c)) return `Su nota del ${nombrePeriodo(c, p)} es ${fmtN(n)}: no está por debajo de ${fmtN(aprobC(c))}.`;
  if ((t === "citacion" || t === "tareas") && d){ if (V.f < hoyIso()) return "Esa fecha ya pasó."; const m = sinClases(d, c.escuela); if (m) return m === "domingo" ? "Esa fecha cae domingo." : `Ese día no hay clases: ${m}.`; }
  return "";
}
function htmlFamNota(c, a){
  if (!NOTAS_FAM2[CUR.famTpl]) CUR.famTpl = "bajo";
  const t = CUR.famTpl, V = famVals(), sug = textoNotaFam(c), txt = FML.bor[famKey("nota")] ?? sug, det = FML_DET[t], fe = t === "citacion" || t === "tareas";
  return `<div class="cfg-grid"><div class="f"><label for="fm-tpl">Modelo</label><select id="fm-tpl" data-in="famTpl">${Object.entries(NOTAS_FAM2).map(([k, v]) => `<option value="${k}"${k === t ? " selected" : ""}>${v.t}</option>`).join("")}</select></div>
    ${fe ? `<div class="f"><label for="fm-fecha">${t === "citacion" ? "Día de la reunión" : "Hasta cuándo"}</label><input type="date" id="fm-fecha" value="${esc(V.f)}"></div>` : ""}${t === "citacion" ? `<div class="f"><label for="fm-hora">Hora</label><input type="time" id="fm-hora" value="${esc(V.h)}"></div>` : ""}
    ${det ? `<div class="f"><label for="fm-det">${det[0]} (optativo)</label><input id="fm-det" value="${esc(V.d)}" placeholder="${det[1]}" autocomplete="off"></div>` : ""}</div>
    <p class="fml-av fml-por" id="fm-aviso" role="status">${esc(famNotaAviso(c, a))}</p>
    <div class="f"><div class="f-head"><label for="fm-txt">Texto de la nota</label><button type="button" class="linkbtn" id="fml-sug" data-act="fam-armar"${txt === sug ? " hidden" : ""}>Volver a armar el texto</button></div><textarea id="fm-txt" data-fmlbor="nota" rows="9">${esc(txt)}</textarea></div>
    <p class="hint" id="fm-tarde" hidden>Cambiaste el texto a mano: revisá que diga la fecha y el detalle nuevos, o volvé a armarlo.</p>
    <div class="cur-bar"><button type="button" class="btn btn-sm btn-primary" data-act="fam-word">Descargar en Word</button><button type="button" class="btn btn-sm" data-act="fam-pdf">PDF</button><span id="fml-cajanota">${famBotonAnotar(c, famNotaQue(), t === "citacion" ? V.f : "")}</span></div>
    <p class="hint">Lleva lugar y fecha, referencia, tu firma y un talón para que la familia se notifique.</p>`;
}
function htmlFamInforme(c, a){
  const tx = infTextosC(c, a.id), v = infViejo(c, a.id);
  return `<div class="fml-dos"><div>${v != null ? `<p class="aviso-c">Estos textos los escribiste en el ${esc(nombrePeriodo(c, v))}. Revisalos, o tocá «Volver a la sugerencia» para armarlos con los datos de ahora.</p>` : ""}
    <div class="f"><div class="f-head"><label for="fm-logros">Logros</label><button type="button" class="linkbtn" id="fml-sug" data-act="inf-reset"${tx.editado ? "" : " hidden"}>Volver a la sugerencia</button></div><textarea id="fm-logros" data-inf="logros" rows="3">${esc(tx.logros)}</textarea></div>
    <div class="f"><label for="fm-fort">Para seguir avanzando</label><textarea id="fm-fort" data-inf="fort" rows="2">${esc(tx.fort)}</textarea></div>
    <div class="f"><label for="fm-sug">Sugerencias para acompañar desde casa</label><textarea id="fm-sug" data-inf="sug" rows="3">${esc(tx.sug)}</textarea></div>
    ${famPeriodo(c)}
    <div class="cur-bar"><button type="button" class="btn btn-sm btn-primary" data-act="inf-word">Descargar en Word</button><button type="button" class="btn btn-sm" data-act="inf-pdf">PDF</button>${famBotonAnotar(c, "Informe de trayectoria")}</div>
    <p class="hint">Los textos se sugieren con la asistencia, las notas, la conducta y tus comentarios de corrección. Lo que cambies se guarda solo.</p></div>
    <div><h4>Lo que va en el informe</h4><dl class="fml-dl">${filasInformeC(c, a.id).map(([k, x]) => `<div><dt>${esc(k)}</dt><dd>${esc(x)}</dd></div>`).join("")}</dl>
    <details class="cur-sub" id="ev-box"><summary>Evidencias <span class="hint" id="ev-cuenta"></span></summary>
      <div class="aula-bar"><label class="btn btn-sm foto-btn">Sacar o subir una foto<input type="file" accept="image/*" capture="environment" id="ev-foto" data-fotoest="${esc(a.id)}" hidden></label><span class="hint">Trabajos, carpetas o producciones. Se guardan solo en este dispositivo y en tu copia de seguridad.</span></div>
      <div class="tl-fotos" id="ev-fotos"></div></details></div></div>`;
}
function famVer(foco){
  if (state.tabs.cur !== "familias" || !$("cur-panel")) return;
  renderCurTab("familias"); const e = foco && $("cur-panel").querySelector(foco); if (!e) return;
  e.focus({preventScroll:true}); e.scrollIntoView({block:"nearest"});
}
const famSel = id => `.fml-b[data-id="${String(id).replace(/["\\]/g, "\\$&")}"]`;
/* Abre la página de un estudiante en una de sus partes: desde la lista, «Resumen de la semana» y la ficha */
function famAbrir(aid, modo, k){
  CUR.famAid = aid; CUR.famModo = modo || "wa"; FML.wa = k && WA_MSJ2[k] ? k : ""; FML.iv = modo === "interv" && k !== "rev" ? "nueva" : "";
  if (state.tabs.cur !== "familias") setTab("cur", "familias");
  famVer("#fml-h"); const e = $("fml-h"); if (e) e.scrollIntoView({block:"center"});
}
function famAccion(c, act, ds){
  const A = alumnosActivos(c), i = A.findIndex(a => a.id === CUR.famAid);
  if (act === "fml-abrir") famAbrir(ds.id, ds.modo, ds.k);
  else if (act === "fml-volver"){ const id = CUR.famAid; CUR.famAid = ""; famVer(famSel(id)); }
  else if (act === "fml-mov"){ if (i < 0) return; CUR.famAid = A[(i + +ds.n + A.length) % A.length].id; FML.wa = ""; FML.iv = ""; famVer(`[data-act="fml-mov"][data-n="${+ds.n}"]`); const v = $("fml-h"); if (v) toast(v.textContent); }
  else if (act === "fml-wa"){ FML.wa = ds.k; famVer(`[data-act="fml-wa"][data-k="${ds.k}"]`); }
  else if (act === "fml-sug" || act === "fam-armar"){ const q = act === "fml-sug" ? "wa" : "nota"; delete FML.bor[famKey(q)]; famVer(q === "wa" ? `#wa-${FML.wa}` : "#fm-txt"); }
  else if (act === "fml-per"){ c.inf = c.inf || {per:"", txt:{}}; c.inf.per = nombrePeriodo(c, perVer(c)); cguardar(); famVer("#fm-per"); }
  else if (act === "fml-anotar"){
    const x = {id:nuevoIdC("iv"), aid:CUR.famAid, f:hoyIso(), con:"Familia", que:ds.que, acu:"", rev:ds.rev || "", hecho:false}, ver = f => { cguardar(); famVer(f); try { renderTuDia(); } catch (e) { logSilencioso(e); } };
    c.interv = [...(c.interv || []), x]; ver("#fml-ya");
    toast(x.rev ? `Anotado. El ${agFechaL(x.rev)} te lo recuerdo en «Hoy».` : "Anotado en el registro.", {label:"Deshacer", fn:() => { c.interv = (c.interv || []).filter(y => y !== x); ver("#fml-anotar"); }});
  }
  else if (act === "inf-reset"){
    const T = (c.inf || {}).txt || {}, id = CUR.famAid, antes = T[id]; if (!antes) return;
    delete T[id]; cguardar(); famVer("#fm-logros"); toast("Volvió la sugerencia.", {label:"Deshacer", fn:() => { T[id] = antes; cguardar(); famVer("#fm-logros"); }});
  }
  else if (act === "fml-iv"){ FML.iv = ds.id || ""; famVer(ds.id ? "#iv-que" : '[data-act="fml-iv"][data-id="nueva"]'); }
  else if (act === "fml-rev"){ $("iv-rev").value = ds.f; famAnotar(); }
}
/* Lo escrito en la página de un estudiante, para no perderlo al pasar a otra parte */
function famAnotar(){ const F = $("iv-que") && $("iv-que").closest("[data-iv]"); if (F) FML.bor[`${CUR.famAid}|interv|${F.dataset.iv}`] = {f:$("iv-f").value, con:$("iv-con").value, que:$("iv-que").value, acu:$("iv-acu").value, rev:$("iv-rev").value}; }
["input", "change"].forEach(tipo => document.addEventListener(tipo, e => {
  const t = e.target, c = t && t.closest && t.closest("#cur-panel .fml") && cursoSel(); if (!c) return;
  if (t.dataset.famcon){ const id = t.dataset.famcon, v = t.value.trim(); c.fichas = c.fichas || {}; if (((c.fichas[id] || {})[t.dataset.k] || "") !== v){ c.fichas[id] = {...(c.fichas[id] || {}), [t.dataset.k]:v}; cguardar(); $("fml-ncon").textContent = `${alumnosActivos(c).filter(a => famTel((c.fichas[a.id] || {}).tel)).length} de ${alumnosActivos(c).length} con teléfono`; } return; }
  if (t.closest("[data-iv]")){ famAnotar(); return; }
  if (t.dataset.inf){ $("fml-sug").hidden = false; return; }
  const a = alumnosActivos(c).find(x => x.id === CUR.famAid); if (!a) return;
  if (t.dataset.fmlbor){ const q = t.dataset.fmlbor, s = q === "wa" ? famWATexto(c, a, FML.wa) : textoNotaFam(c); if (t.value === s) delete FML.bor[famKey(q)]; else FML.bor[famKey(q)] = t.value; $("fml-sug").hidden = t.value === s; return; }
  const k = {"fm-fecha":"f", "fm-hora":"h", "fm-det":"d"}[t.id]; if (!k) return;
  const V = famVals(); if (V[k] === t.value) return; V[k] = t.value;
  if (FML.bor[famKey("nota")] == null){ $("fm-txt").value = textoNotaFam(c); grow($("fm-txt")); } else $("fm-tarde").hidden = false;
  $("fm-aviso").textContent = famNotaAviso(c, a); $("fml-cajanota").innerHTML = famBotonAnotar(c, famNotaQue(), CUR.famTpl === "citacion" ? V.f : "");
}));
document.addEventListener("toggle", e => { if (e.target.id === "fml-con" && e.target.isConnected) FML.con = e.target.open; }, true);
function datosInformeC(c, aid){
  const p = perVer(c);
  const r = asisResumen(c, aid), d = condDeC(c, aid), g = condCfgC(c);
  const notas = (c.evals || []).map(e => [e.t, notaEval(c, aid, e.id)]).filter(([, v]) => v != null);
  const nps = c.periodos.map((_, k) => notaEfectiva(c, aid, k));
  const coms = (c.evals || []).slice().sort((a, b) => (a.f || "").localeCompare(b.f || "")).map(e => (((c.coment || {})[aid]) || {})[e.id]).filter(Boolean);
  const ultimo = [...nps].reverse().find(x => x != null);
  return {r, d, g, notas, nps, coms, ultimo, aj:ajusteC(c, aid, p)};
}
function informeSugC(c, aid){
  const x = datosInformeC(c, aid), mat = nombreMateria(c.materia) || "el espacio curricular";
  const que = `en ${mat}`, p = x.ultimo;
  const logros = [];
  if (p == null) logros.push(`Participó de las propuestas trabajadas ${que}.`);
  else if (p >= Math.max(aprobC(c), maxC(c) * 0.8)) logros.push(`Alcanzó con solvencia los aprendizajes trabajados ${que}.`);
  else if (p >= aprobC(c)) logros.push(`Alcanzó los aprendizajes básicos trabajados ${que}.`);
  else logros.push(`Está en proceso de alcanzar los aprendizajes trabajados ${que}; con acompañamiento puede lograrlos.`);
  const pos = contar(x.d.pos).slice(0, 3).map(([t]) => lcFirst(t));
  if (pos.length) logros.push(`Se destaca porque ${listaNatural(pos)}.`);
  if (x.coms.length) logros.push(x.coms[x.coms.length - 1].replace(/\.?$/, "."));
  const negs = contar(x.d.neg);
  const metas = negs.filter(([t]) => COND_META[t]).slice(0, 3).map(([t]) => COND_META[t]);
  if (x.r.clases >= 4 && x.r.pct >= (+c.limiteFaltas || 20)) metas.push(`mejorar la asistencia (registra un ${x.r.pct} % de inasistencias)`);
  if (p != null && p < aprobC(c)) metas.push("repasar los contenidos con las actividades de recuperación que se indiquen");
  const otras = negs.filter(([t]) => !COND_META[t]).slice(0, 2).map(([t]) => `«${sinPunto(t)}»`);
  const fort = (metas.length ? `Para seguir avanzando, es importante ${listaNatural(metas)}.` : "Es importante que siga sosteniendo el compromiso y la participación en clase.") + (otras.length ? ` También se registró: ${listaNatural(otras)}.` : "");
  const sug = ["Acompañar la organización semanal de tareas y materiales.", "Conversar en casa sobre lo que se trabaja en clase."];
  if (x.r.alerta) sug.push("Cuidar la asistencia diaria y avisar a la escuela cuando haya inasistencias.");
  if (p != null && p < aprobC(c)) sug.push("Acordar con la escuela un momento para revisar juntos las actividades pendientes.");
  sug.push("Ante cualquier duda, comunicarse con la escuela.");
  return {logros:logros.join(" "), fort, sug:toList(sug)};
}
function infTextosC(c, aid){
  const ed = ((c.inf || {}).txt || {})[aid] || {}, sg = informeSugC(c, aid);
  return {logros:ed.logros ?? sg.logros, fort:ed.fort ?? sg.fort, sug:ed.sug ?? sg.sug, editado:ed.logros != null || ed.fort != null || ed.sug != null};
}
/* Informes con textos escritos en otro período: hay que revisarlos antes de entregarlos */
function infViejo(c, aid){ const e = ((c.inf || {}).txt || {})[aid]; return e && e.p != null && e.p !== perVer(c) ? e.p : null; }
function filasInformeC(c, aid){
  const x = datosInformeC(c, aid), rows = [];
  rows.push(["Asistencia", x.r.clases ? `${100 - x.r.pct} % (${x.r.clases} ${x.r.clases === 1 ? "clase registrada" : "clases registradas"})` : "Sin registro"]);
  c.periodos.forEach((_, k) => { if (x.nps[k] != null) rows.push([cap(nombrePeriodo(c, k)), fmtN(x.nps[k])]); });
  if (!x.nps.some(v => v != null)) rows.push(["Calificaciones", x.notas.length ? x.notas.map(([t, v]) => `${t}: ${fmtN(v)}`).join("; ") : "Sin notas registradas"]);
  const dp = x.d.pos.length, dn = x.d.neg.length;
  if (dp || dn) rows.push(["Conducta y actitudes", listaNatural([dp ? `${dp} ${dp === 1 ? "registro positivo" : "registros positivos"}` : "", dn ? `${dn} a mejorar` : ""].filter(Boolean))]);
  return rows;
}
function modeloInformeC(c, aids){
  const per = ((c.inf || {}).per || "").trim(), multi = aids.length > 1;
  const secs = [];
  aids.forEach((aid, k) => {
    const a = c.alumnos.find(x => x.id === aid), tx = infTextosC(c, aid);
    secs.push({h:a.n, pageBreak:multi && k > 0, lead:[nombreMateria(c.materia), c.curso, per].filter(Boolean).join(" · "), tableOnly:true, table:{head:["Aspecto", "Registro"], w:[2600, 6470], rows:filasInformeC(c, aid)}});
    secs.push({h:"Logros", body:tx.logros}, {h:"Para seguir avanzando", body:tx.fort}, {h:"Sugerencias para acompañar desde casa", body:tx.sug});
    if (multi) secs.push({h:"Firmas", body:"Docente: ____________________      Familia o responsable: ____________________"});
  });
  return {inst:c.escuela, titulo:"Informe de trayectoria escolar", subtitulo:per ? `Período: ${per}` : "Informe para la familia", faltaSub:"Período",
    datos:multi ? [["Docente", c.docente || val("docente")], ["Ciclo lectivo", c.ciclo]] : [["Espacio curricular", nombreMateria(c.materia)], ["Curso", c.curso], ["Docente", c.docente || val("docente")], ["Ciclo lectivo", c.ciclo]],
    secs, firmas:multi ? null : [[c.docente || val("docente") || "", "Docente"], ["", "Familia o responsable"]]};
}

/* ---------- Cierre: estadísticas, recuperación, actas y previas ---------- */
/* Versión 261: el cierre como una regla de notas, con cada estudiante en la nota que sacó. CUR.cierreP es el período o "anual".
   CER guarda la instancia, el acta y lo que está abierto: solo en memoria. Las fechas son las de «Cierre del año» (ciLeer). */
const CER = {cid:"", inst:"", acta:{}, ab:{}, pv:{}};
const cerFin = (c, aid) => ((c.fin || {})[aid] || {});
const cerCont = (c, aid) => itemsLista(((c.recup || {})[aid] || {}).cont || "").filter(Boolean);
function cerNota(c, aid, p){ if (p !== "anual") return notaEfectiva(c, aid, p); const k = condicion(c, aid); return k.def ?? k.anual; }
/* La nota más baja que, puesta en cada período que falta, alcanza para aprobar el año. n vacío: no llega ni con la máxima */
function cerNecesita(c, aid){
  const {ps} = notaAnual(c, aid), m = ps.map((x, i) => x == null ? i : -1).filter(i => i >= 0), ap = aprobC(c), mx = maxC(c), r = (c.escala || {}).redondeo, d = r === "medio" ? 2 : r === "decimal" ? 10 : 1;
  for (let k = d; m.length && k <= mx * d; k++){
    const T = ps.map(x => x == null ? k / d : x), an = redondear(c, T.reduce((a, b) => a + b, 0) / T.length);
    if (an >= ap && (c.condApr !== "todos" || T.every(x => x >= ap))) return {m, n:k / d};
  }
  return {m, n:null};
}
/* Contenidos de las planificaciones que caen en ese período; si no hay, los de todo el curso */
function cerSugeridos(c, p){
  const P = c.periodos[p]; if (P){
    const L = [...new Set(planesDelCurso(c).filter(e => { const f = libFechas(e); return f && f[0] <= P.fin && f[1] >= P.ini; }).flatMap(e => itemsLista(e.data.v.contenidos || "")).filter(Boolean))]; if (L.length) return L.slice(0, 6);
  }
  return contenidosSugeridos(c);
}
/* Quiénes recuperan: en un período, quienes no llegaron (aunque después lo hayan recuperado); en el año, quienes van a diciembre, a febrero o quedaron previas */
function cerDeben(c, p){
  const ap = aprobC(c);
  return alumnosActivos(c).map(a => {
    if (p === "anual"){
      const k = condicion(c, a.id); if (!["dic", "feb", "previa", "dic-ok", "feb-ok"].includes(k.k)) return null;
      const f = cerFin(c, a.id), pasos = [`promedio ${fmtN(k.anual)}`, faltoC(f.dic) ? "ausente en diciembre" : notaOk(c, f.dic) ? `${fmtN(aNumC(f.dic))} en diciembre` : "", faltoC(f.feb) ? "ausente en febrero" : notaOk(c, f.feb) ? `${fmtN(aNumC(f.feb))} en febrero` : ""].filter(Boolean);
      return {a, k:k.k, ok:/ok/.test(k.k), t:`${k.t}: ${listaNatural(pasos)}`};
    }
    const n = notaPeriodo(c, a.id, p), e = notaEfectiva(c, a.id, p); if (n == null ? e == null || e >= ap : n >= ap) return null;
    const rec = (((c.per || {})[a.id] || {})["p" + p] || {}).rec;
    return {a, k:"per", ok:e >= ap, t:`${n == null ? "Sin nota del período" : `Sacó ${fmtN(n)}`}${notaOk(c, rec) ? ` y ${fmtN(aNumC(rec))} en el recuperatorio${e >= ap ? ": aprobado" : ""}` : ""}`};
  }).filter(Boolean).sort((x, y) => x.ok - y.ok);
}
/* La regla: una fila por nota, de la más alta a la más baja, y la raya donde se aprueba. I = [{a, x, s}] */
function cerRegla(c, I){
  const mx = maxC(c), ap = aprobC(c), paso = mx > 20 ? 10 : 1, F = new Map();
  I.forEach(i => { const b = Math.min(mx, Math.floor(i.x / paso) * paso), ok = i.x >= ap, k = `${b}|${ok ? 1 : 0}`; if (!F.has(k)) F.set(k, {b, ok, L:[]}); F.get(k).L.push(i); });
  const bs = [...F.values()].map(f => f.b); if (!bs.length) return "";
  const hi = Math.max(...bs, Math.floor(ap / paso) * paso), lo = Math.min(...bs, Math.floor(ap / paso) * paso), S = [];
  for (let b = hi; b >= lo; b = b === mx && mx % paso ? Math.floor(mx / paso) * paso : b - paso) [1, 0].forEach(o => { const f = F.get(`${b}|${o}`); if (f) S.push(f); else if (b >= ap ? o : !o) S.push({b, ok:!!o, L:[]}); });
  let raya = false;
  return `<ol class="cer-r">${S.map(f => {
    const linea = !raya && !f.ok ? (raya = true, `<li class="cer-ap"><span>Se aprueba con ${fmtN(ap)}</span></li>`) : "", et = fmtN(f.b), hasta = paso === 1 || f.b === mx ? "" : ` a ${Math.min(mx, f.b + paso - 1)}`;
    return `${linea}<li class="${f.ok ? "si" : "no"}${f.L.length ? "" : " va"}"><span class="cer-n"><span class="sr-only">Nota </span>${et}<span class="sr-only">${hasta}: ${f.L.length ? `${f.L.length} ${f.L.length === 1 ? "estudiante" : "estudiantes"}` : "nadie"}</span></span><span class="cer-g">${f.L.map(i => cerNombre(i.a, [paso > 1 && f.b !== mx || i.x % 1 ? fmtN(i.x) : "", i.s || ""].filter(Boolean).join(", "))).join("")}</span></li>`;
  }).join("")}${raya ? "" : `<li class="cer-ap"><span>Se aprueba con ${fmtN(ap)}</span></li>`}</ol>`;
}
const cerNombre = (a, s) => `<button type="button" class="cer-a" data-act="cer-ficha" data-aid="${esc(a.id)}">${esc(a.n)}${s ? ` <small>${esc(s)}</small>` : ""}</button>`;
/* Qué nota hace falta en lo que queda del año */
function cerFalta(c, L){
  const V = L.filter(x => x.r.m.length < c.periodos.length), nada = L.filter(x => x.r.m.length === c.periodos.length), mx = maxC(c), paso = mx > 20 ? 10 : 1, G = new Map();
  V.forEach(x => { const n = x.r.n, k = n == null ? 999 : n <= 1 ? 0 : Math.max(1, Math.floor(n / paso) * paso); if (!G.has(k)) G.set(k, []); G.get(k).push(x); });
  const M = new Map(); V.forEach(x => { const k = x.r.m.join(); M.set(k, (M.get(k) || 0) + 1); }); /* el caso más común va en el título, y los demás, al lado del nombre */
  const com = V.length ? [...M.entries()].sort((a, b) => b[1] - a[1])[0][0] : "", nom = m => listaNatural(m.map(k => ORD[k])), don = com === "" ? "" : com.includes(",") ? "en cada período que falta" : `en el ${nombrePeriodo(c, +com)}`;
  return `${V.length ? `<h3 class="cer-h">Qué nota hace falta ${esc(don)}</h3><p class="hint">Para aprobar el año, según las notas que ya cargaste${c.condApr === "todos" ? " y sin desaprobar ningún período" : ""}.</p>
    <ol class="cer-r cer-q">${[...G.keys()].sort((a, b) => b - a).map(k => `<li class="${k === 999 ? "no" : "si"}"><span class="cer-n${k === 999 || !k ? " tx" : ""}">${k === 999 ? "No llega" : k ? fmtN(k) : "Cualquiera"}</span><span class="cer-g">${G.get(k).map(x => cerNombre(x.a, (paso > 1 && x.r.n > 1 ? `${fmtN(x.r.n)} ` : "") + (x.r.m.join() !== com ? (x.r.m.length > 1 ? `en cada uno: ${nom(x.r.m)}` : `en el ${nom(x.r.m)}`) : ""))).join("")}</span></li>`).join("")}</ol>${G.has(999) ? `<p class="hint">Quien no llega ni con ${fmtN(mx)} todavía puede aprobar si sube una nota en un recuperatorio.</p>` : ""}` : ""}
    ${nada.length ? `<div class="cer-sin"><p>${V.length ? "Todavía sin ninguna nota:" : "Todavía no hay notas de ningún período."}</p>${V.length ? `<div class="cer-g">${nada.map(x => cerNombre(x.a, "")).join("")}</div>` : ""}</div>` : ""}`;
}
function cerArriba(c, p){
  const als = alumnosActivos(c), st = estadisticas(c, p), I = als.map(a => ({a, x:cerNota(c, a.id, p)})), con = I.filter(i => i.x != null), sin = I.filter(i => i.x == null), anual = p === "anual", N = {};
  if (anual) als.forEach(a => { const k = condicion(c, a.id).k; N[k] = (N[k] || 0) + 1; });
  else if (p > 0) con.forEach(i => { const y = notaEfectiva(c, i.a.id, p - 1), d = y == null ? 0 : i.x - y; if (Math.abs(d) >= maxC(c) * 0.15) i.s = signo(d); });
  if (anual) con.forEach(i => { const k = condicion(c, i.a.id).k; i.s = k === "dic-ok" ? "en diciembre" : k === "feb-ok" ? "en febrero" : ""; });
  const van = [N.dic ? `${N.dic} a diciembre` : "", N.feb ? `${N.feb} a febrero` : ""].filter(Boolean), nVan = (N.dic || 0) + (N.feb || 0), pr = x => fmtN(Math.round(x * 10) / 10);
  const ant = !anual && p > 0 ? estadisticas(c, p - 1) : null, sube = con.some(i => i.s) && !anual;
  const tit = !con.length ? (anual ? "Faltan notas para cerrar el año." : `Todavía no hay notas del ${nombrePeriodo(c, p)}.`)
    : anual ? `${st.aprob === 1 ? "Aprobó" : "Aprobaron"} el año ${st.aprob} de ${st.conNota}.${nVan ? ` ${nVan === 1 ? "Va" : "Van"} ${listaNatural(van)}.` : ""}${N.previa ? ` ${N.previa === 1 ? "1 queda" : `${N.previa} quedan`} con la materia previa.` : ""}`
    : `En el ${nombrePeriodo(c, p)} ${st.aprob === 1 ? "aprobó" : "aprobaron"} ${st.aprob} de ${st.conNota}.`;
  const det = [st.prom != null ? `Promedio ${pr(st.prom)}${ant && ant.prom != null ? `; en el ${nombrePeriodo(c, p - 1)} había sido ${pr(ant.prom)}` : ""}.` : "", st.asis != null ? `Asistencia: ${st.asis} %.` : ""].filter(Boolean).join(" ");
  return `<p class="cla-res" id="cer-res">${esc(tit)}</p>${det ? `<p class="cer-d">${esc(det)}</p>` : ""}${cerRegla(c, con)}
    ${sube ? `<p class="hint">El número chico es cuánto cambió respecto del período anterior.</p>` : ""}
    ${sin.length && !anual ? `<div class="cer-sin"><p>${con.length ? `${sin.length === 1 ? "Falta la nota de 1 estudiante" : `Faltan las notas de ${sin.length} estudiantes`}:` : "Cargá las evaluaciones en Notas y acá vas a ver cómo quedó el curso."}</p>${con.length ? `<div class="cer-g">${sin.map(i => cerNombre(i.a, "")).join("")}</div>` : ""}<button type="button" class="btn btn-sm" data-act="cer-notas">Ir a Notas</button></div>` : ""}
    ${sin.length && anual ? cerFalta(c, sin.map(i => ({a:i.a, r:cerNecesita(c, i.a.id)}))) : ""}
    ${st.dif.length ? `<p class="cer-d"><b>Lo que más costó</b>, según las correcciones con rúbrica: ${st.dif.map(d => esc(lcFirst(sinPunto(d.t)))).join("; ")}.</p>` : ""}
    ${con.length ? `<div class="cur-bar"><button type="button" class="btn btn-sm" data-act="stats-doc">Descargar el informe del curso</button></div>` : ""}`;
}
/* Último contacto con la familia desde tres semanas antes de que cerrara el período */
function cerAviso(c, aid, p){
  const fin = (c.periodos[p] || {}).fin; if (!fin) return null;
  return (c.interv || []).filter(x => x && x.aid === aid && x.con === "Familia" && x.f && x.f >= lcMas(fin, -21) && x.f <= hoyIso()).sort((x, y) => y.f.localeCompare(x.f))[0] || null;
}
const cerContDe = (c, aid) => ((c.recup || {})[aid] || {}).p; /* de qué período son los contenidos, si se sabe */
const cerListo = (c, aid, p) => cerCont(c, aid).length > 0 && [undefined, p].includes(cerContDe(c, aid));
const cerResumen = (c, d) => { const L = cerCont(c, d.a.id), p = cerPer(c), av = p === "anual" || d.ok ? null : cerAviso(c, d.a.id, p); return `<b>${esc(d.a.n)}</b><span>${esc(d.t)}</span>${d.ok ? "" : `<small>${L.length ? esc(L.map(sinPunto).join("; ")) : "Faltan los contenidos"}</small>`}${av ? `<small>Contacto con la familia: ${dm(fechaDe(av.f))}</small>` : ""}`; };
function cerUno(c, d, p){
  const id = d.a.id, f = cerFin(c, id), rec = (((c.per || {})[id] || {})["p" + p] || {}).rec || "", campo = (k, et, dato, v) => `<div class="f"><label for="cer-${k}-${esc(id)}">${et}</label><input id="cer-${k}-${esc(id)}" class="cer-in" inputmode="decimal" autocomplete="off" ${dato} value="${esc(v)}"${malNota(c, v)}></div>`;
  return `<li><details data-cerab="r:${esc(id)}"${CER.ab["r:" + id] ? " open" : ""}><summary class="cer-s" data-cerres="${esc(id)}">${cerResumen(c, d)}</summary><div class="cer-c">
    <div class="cer-nn">${p === "anual" ? campo("dic", "Nota de diciembre", `data-fin="${esc(id)}|dic"`, f.dic || "") + `<div data-cerfeb="${esc(id)}"${cerFeb(c, id) ? "" : " hidden"}>${campo("feb", "Nota de febrero", `data-fin="${esc(id)}|feb"`, f.feb || "")}</div>` : campo("rec", "Nota del recuperatorio", `data-prec="${esc(id)}|${p}"`, rec)}${p === "anual" ? `<p class="hint">Si faltó a la mesa, escribí A.</p>` : ""}</div>
    <div class="f"><label for="rc-${esc(id)}">Contenidos que tiene que recuperar</label><textarea id="rc-${esc(id)}" rows="3" data-recup="${esc(id)}" placeholder="Uno por renglón">${esc(((c.recup || {})[id] || {}).cont || "")}</textarea></div>${p !== "anual" && cerCont(c, id).length && !cerListo(c, id, p) && c.periodos[cerContDe(c, id)] ? `<p class="hint">Los escribiste para el ${esc(nombrePeriodo(c, cerContDe(c, id)))}. Revisá si siguen siendo estos.</p>` : ""}
    <div class="cur-bar"><button type="button" class="btn btn-sm" data-act="cer-traer" data-aid="${esc(id)}">Traer los de las planificaciones</button><button type="button" class="btn btn-sm" data-act="cer-trab" data-aid="${esc(id)}">Su trabajo de recuperación (Word)</button><button type="button" class="btn btn-sm" data-act="cer-fam" data-aid="${esc(id)}">Escribirle a la familia</button></div></div></details></li>`;
}
const cerFeb = (c, aid) => !!cerFin(c, aid).feb || ["feb", "feb-ok", "previa"].includes(condicion(c, aid).k);
function cerPie(c, pend){
  const sin = pend.filter(d => !cerCont(c, d.a.id).length).length;
  return pend.length ? `<div class="cur-bar"><button type="button" class="btn btn-sm btn-primary" data-act="recup-doc">Trabajos de recuperación de ${pend.length === 1 ? "1 estudiante" : `${pend.length} estudiantes`} (Word)</button>${sin ? `<button type="button" class="btn btn-sm" data-act="recup-sug">Completar los contenidos que faltan (${sin})</button>` : ""}</div>` : "";
}
function cerRecupera(c, p){
  const L = cerDeben(c, p), pend = L.filter(d => !d.ok);
  if (!L.length) return p === "anual" ? "" : alumnosActivos(c).some(a => notaEfectiva(c, a.id, p) != null) ? `<h3 class="cer-h" id="cer-rec" tabindex="-1">Quiénes recuperan</h3><p class="hint">Nadie quedó por debajo de ${fmtN(aprobC(c))} en este período.</p>` : "";
  return `<h3 class="cer-h" id="cer-rec" tabindex="-1">Quiénes recuperan</h3><p class="hint">Tocá un nombre para cargar la nota y los contenidos. Con eso se arman los trabajos y los avisos.</p>
    <ul class="fml-l">${L.map(d => cerUno(c, d, p)).join("")}</ul><div id="cer-pie">${cerPie(c, pend)}</div>`;
}
/* ----- Al costado: diciembre, febrero y el acta ----- */
function cerInst(c){ if (CER.inst) return CER.inst; return !acpAlumnos(c, "dic").length && acpAlumnos(c, "feb").length ? "feb" : "dic"; }
function cerQuienes(c){
  const i = cerInst(c), L = acpAlumnos(c, i), m = i === "dic" ? "diciembre" : "febrero", cur = alumnosActivos(c).filter(a => condicion(c, a.id).k === "curso").length;
  return `<p>${L.length ? `${L.length === 1 ? "Va" : "Van"} a ${m}: ${esc(listaNatural(L.map(a => nombreNatural(a.n))))}.` : cur ? `Todavía no se sabe quién va a ${m}: ${cur === 1 ? "a 1 estudiante le faltan" : `a ${cur} estudiantes les faltan`} notas del año.` : `Nadie va a ${m}.`}</p>`;
}
function cerDocs(c){
  const i = cerInst(c), n = acpAlumnos(c, i).length;
  return `<div class="cur-bar"><button type="button" class="btn btn-sm" data-cifam="${i}"${n ? "" : " disabled"}>Avisos a las familias (Word)</button><button type="button" class="btn btn-sm" data-acp="docx">Encuentros y seguimiento (Word)</button><button type="button" class="btn btn-sm" data-acp="pdf">Encuentros en PDF</button></div>`;
}
function cerActa(c){
  const D = ciDe(c), i = CER.acta.inst || cerInst(c), mesa = i === "feb" ? D.mesaFeb : i === "dic" ? D.mesaDic : "";
  return {inst:i, f:CER.acta.f ?? (mesa || hoyIso()), trib:CER.acta.trib ?? (c.docente || val("docente") || "")};
}
function cerLado(c){
  const i = cerInst(c), D = ciDe(c), K = i === "dic" ? ["acoDicD", "acoDicH", "mesaDic"] : ["acoFebD", "acoFebH", "mesaFeb"], A = cerActa(c), finCl = i === "dic" ? (CAL[cicloDe(c) || new Date().getFullYear()] || {}).fin : "", F = [["Encuentros, desde", "acp-desde"], ["Encuentros, hasta", "acp-hasta"], ["Mesa de examen", "cer-mesa"]];
  return `<h3>Diciembre y febrero</h3><div class="seg per-sel" role="group" aria-label="Instancia">${[["dic", "Diciembre"], ["feb", "Febrero"]].map(([k, t]) => `<button type="button" data-act="cer-inst" data-k="${k}" aria-pressed="${i === k}">${t}</button>`).join("")}</div>
    <div id="cer-qui">${cerQuienes(c)}</div>
    <div class="cer-fe">${F.map(([t, id], n) => `<label for="${id}">${t}</label><input type="date" id="${id}" data-ci="${K[n]}" value="${esc(D[K[n]] || "")}">`).join("")}</div>
    <p class="hint">${ciDonde(c) === "*" ? "Son las mismas fechas de «Cierre del año»." : `Son las de ${esc(c.escuela)}. Las de tus otras escuelas se ponen en «Cierre del año».`} Confirmalas con la dirección.${finCl ? ` Las clases terminan el ${dm(fechaDe(finCl))}.` : ""}</p><p class="cer-msg" id="acp-msg" role="status"></p><div id="cer-docs">${cerDocs(c)}</div>
    <h3>Acta de examen</h3><div class="cer-fe"><label for="ac-inst">Instancia</label><select id="ac-inst">${[["dic", "Diciembre"], ["feb", "Febrero o marzo"], ["previa", "Previas"], ["libre", "Libres"]].map(([k, t]) => `<option value="${k}"${A.inst === k ? " selected" : ""}>${t}</option>`).join("")}</select><label for="ac-f">Fecha</label><input type="date" id="ac-f" value="${esc(A.f)}"></div>
    <div class="f"><label for="ac-trib">Comisión evaluadora, una persona por renglón</label><textarea id="ac-trib" rows="3">${esc(A.trib)}</textarea></div><p class="hint" id="cer-acn">${cerActaDice(c)}</p>
    <div class="cur-bar"><button type="button" class="btn btn-sm" data-act="acta-doc">Acta en Word</button><button type="button" class="btn btn-sm" data-act="acta-pdf">Acta en PDF</button></div>`;
}
function cerActaFilas(c){
  const {inst, f} = cerActa(c);
  if (inst === "previa" || inst === "libre") return (c.previas || []).filter(x => (inst === "libre") === (x.tipo === "libre") && !(/^(Aprobado|Desaprobado)$/.test(x.estado || "") && x.mesa && x.mesa !== f)).map(x => ({n:x.n, nota:esNumC(x.nota) ? aNumC(x.nota) : null, falto:faltoC(x.nota)}));
  return alumnosActivos(c).filter(a => { const k = condicion(c, a.id).k; return inst === "dic" ? ["dic", "dic-ok", "feb", "feb-ok", "previa"].includes(k) : ["feb", "feb-ok", "previa"].includes(k); }).map(a => { const v = cerFin(c, a.id)[inst]; return {n:a.n, nota:notaOk(c, v) ? aNumC(v) : null, falto:faltoC(v)}; });
}
function cerActaDice(c){ const F = cerActaFilas(c), s = F.filter(x => x.nota == null && !x.falto).length; return !F.length ? "Nadie figura en esa instancia: el acta sale con renglones vacíos." : `Lleva ${F.length === 1 ? "1 estudiante" : `${F.length} estudiantes`}${s === F.length ? ", sin notas cargadas" : s ? `; a ${s} le${s === 1 ? "" : "s"} falta la nota` : ", con la nota en número y en letras"}.`; }
/* ----- Previas ----- */
const cerPvRes = x => `<b>${esc(x.n)}</b><span>${esc([`${x.tipo === "libre" ? "Rinde libre" : "Debe"} ${x.anio || "la materia"}`, x.cur ? `está en ${x.cur}` : ""].filter(Boolean).join("; "))}</span><small>${esc(x.estado || "Pendiente")}${esNumC(x.nota) ? esc(` con ${fmtN(aNumC(x.nota))}`) : ""}. ${x.mesa ? esc(`Mesa: ${agFechaL(x.mesa)}`) : "Sin fecha de mesa"}.</small>`;
/* Quienes el año pasado, en un curso de la misma materia, quedaron con la materia previa y no están en ninguna lista de este ciclo */
function cerPvAntes(c){
  const y = cicloDe(c); if (!y) return [];
  const T = cdatos().cursos || [], mismos = T.filter(x => x.materia === c.materia && cicloDe(x) === y), ya = n => mismos.some(x => (x.previas || []).some(v => parecidoNombre(v.n, n) === 1));
  return T.filter(x => x.materia === c.materia && cicloDe(x) === y - 1 && norm(x.escuela || "") === norm(c.escuela || "")).flatMap(x => alumnosActivos(x).filter(a => condicion(x, a.id).k === "previa" && !ya(a.n)).map(a => ({n:a.n, anio:`${x.curso}, ${x.ciclo}`, cont:cerCont(x, a.id).map(sinPunto).join("; ")})));
}
function cerPrevias(c){
  const orden = x => (/^(Aprobado|Desaprobado)$/.test(x.estado || "") ? "2" : "1") + (x.mesa || "9999"), L = (c.previas || []).slice().sort((a, b) => orden(a).localeCompare(orden(b)) || a.n.localeCompare(b.n)), V = CER.pv, N = cerPvAntes(c);
  const f = (x, k, t, ph, tipo) => `<div class="f"><label for="cer-pv-${k}-${esc(x.id)}">${t}</label><input id="cer-pv-${k}-${esc(x.id)}"${tipo ? ` type="${tipo}"` : ""} data-prev="${esc(x.id)}|${k}" value="${esc(x[k] || "")}"${ph ? ` placeholder="${ph}"` : ""} autocomplete="off"></div>`, op = (x, k, t, O) => `<div class="f"><label for="cer-pv-${k}-${esc(x.id)}">${t}</label><select id="cer-pv-${k}-${esc(x.id)}" data-prev="${esc(x.id)}|${k}">${O.map(([v, s]) => `<option value="${v}"${(x[k] || O[0][0]) === v ? " selected" : ""}>${s}</option>`).join("")}</select></div>`;
  return `<h3 class="cer-h" id="cer-pv" tabindex="-1">Materias previas</h3><p class="hint">Estudiantes de otros cursos que deben ${esc(nombreMateria(c.materia) || "la materia")} de años anteriores.</p>
    ${N.length ? `<div class="cer-sin"><p>El año pasado ${N.length === 1 ? "quedó" : "quedaron"} con la materia previa ${esc(N.map(x => x.n).join("; "))}.</p><button type="button" class="btn btn-sm" data-act="cer-pvtraer">Sumar a la lista</button></div>` : ""}
    ${L.length ? `<ul class="fml-l">${L.map(x => `<li><details data-cerab="p:${esc(x.id)}"${CER.ab["p:" + x.id] ? " open" : ""}><summary class="cer-s" data-cerpv="${esc(x.id)}">${cerPvRes(x)}</summary><div class="cer-c"><div class="cer-cam">${f(x, "mesa", "Fecha de la mesa", "", "date")}${op(x, "estado", "Estado", ["Pendiente", "Presentado", "Aprobado", "Desaprobado"].map(s => [s, s]))}<div class="f"><label for="cer-pv-nota-${esc(x.id)}">Nota</label><input id="cer-pv-nota-${esc(x.id)}" inputmode="decimal" autocomplete="off" data-prev="${esc(x.id)}|nota" value="${esc(x.nota || "")}"></div>${f(x, "n", "Estudiante")}${f(x, "cur", "Curso actual", "Ej.: 4.º B")}${f(x, "anio", "Año que debe", "Ej.: 2.º año, 2025")}${op(x, "tipo", "Condición", [["previa", "Previa"], ["libre", "Libre"]])}</div>${f(x, "cont", "Contenidos", "Unidades o contenidos que debe")}<div class="cur-bar"><button type="button" class="linkbtn" data-act="prev-del" data-id="${esc(x.id)}">Borrar de la lista</button></div></div></details></li>`).join("")}</ul>` : ""}
    <details class="cer-mas" data-cerab="alta"${CER.ab.alta ? " open" : ""}><summary>Agregar a un estudiante</summary><div class="cer-c"><div class="cer-cam"><div class="f"><label for="pv-n">Estudiante</label><input id="pv-n" value="${esc(V.n || "")}" autocomplete="off"></div><div class="f"><label for="pv-cur">Curso actual</label><input id="pv-cur" value="${esc(V.cur || "")}" placeholder="Ej.: 4.º B" autocomplete="off"></div><div class="f"><label for="pv-anio">Año que debe</label><input id="pv-anio" value="${esc(V.anio || "")}" placeholder="Ej.: 2.º año, 2025" autocomplete="off"></div><div class="f"><label for="pv-tipo">Condición</label><select id="pv-tipo"><option value="previa">Previa</option><option value="libre"${V.tipo === "libre" ? " selected" : ""}>Libre</option></select></div></div>
      <div class="f"><label for="pv-cont">Contenidos</label><input id="pv-cont" value="${esc(V.cont || "")}" placeholder="Unidades o contenidos que debe" autocomplete="off"></div><div class="cur-bar"><button type="button" class="btn btn-sm btn-primary" data-act="prev-add">Agregar</button></div></div></details>
    ${L.length ? `<div class="cur-bar"><button type="button" class="btn btn-sm" data-act="prev-xlsx">Descargar la lista (Excel)</button></div>` : ""}`;
}
function cerPer(c){ if (CUR.cierreP == null || (CUR.cierreP !== "anual" && !c.periodos[CUR.cierreP])) CUR.cierreP = alumnosActivos(c).some(a => condicion(c, a.id).k === "curso") ? perVer(c) : "anual"; return CUR.cierreP; }
function htmlCierreBase(c){
  if (!alumnosActivos(c).length) return vacioLista();
  if (CER.cid !== c.id) Object.assign(CER, {cid:c.id, inst:"", acta:{}, ab:{}, pv:{}});
  const p = cerPer(c);
  return `<div class="cla cer"><div><div class="seg per-sel" role="group" aria-label="Período">${c.periodos.map((_, k) => `<button type="button" data-cper="${k}" aria-pressed="${p === k}">${perCorto(c, k)}</button>`).join("")}<button type="button" data-cper="anual" aria-pressed="${p === "anual"}">Año</button></div>
    <div id="cer-arriba">${cerArriba(c, p)}</div><div id="cer-lista">${cerRecupera(c, p)}</div>${cerPrevias(c)}</div><div class="cla-der">${cerLado(c)}</div></div>`;
}
/* Al cambiar una nota o los contenidos se actualiza lo que depende de eso, sin tocar los campos */
function cerPintar(c){
  if (!$("cer-arriba")) return; const p = cerPer(c), D = new Map(cerDeben(c, p).map(d => [d.a.id, d]));
  $("cer-arriba").innerHTML = cerArriba(c, p);
  document.querySelectorAll("#cer-lista [data-cerres]").forEach(s => { const id = s.dataset.cerres, d = D.get(id); if (d) s.innerHTML = cerResumen(c, d); });
  document.querySelectorAll("#cer-lista [data-cerfeb]").forEach(e => { e.hidden = !cerFeb(c, e.dataset.cerfeb); });
  if ($("cer-pie")) $("cer-pie").innerHTML = cerPie(c, [...D.values()].filter(d => !d.ok));
  $("cer-qui").innerHTML = cerQuienes(c); $("cer-docs").innerHTML = cerDocs(c); $("cer-acn").textContent = cerActaDice(c);
}
function cerVer(foco){ if (state.tabs.cur !== "cierre" || !$("cur-panel")) return; renderCurTab("cierre"); const e = foco && $("cur-panel").querySelector(foco); if (e) e.focus({preventScroll:true}); }
/* Completa los contenidos vacíos y permite deshacerlo */
function cerTraer(c, ids, foco){
  const sug = toList(cerSugeridos(c, cerPer(c))), antes = JSON.stringify(c.recup || {}), van = ids.filter(id => !cerCont(c, id).length);
  if (!sug){ toast("Todavía no hay contenidos en las planificaciones de este curso."); return; }
  if (!van.length && ids.length === 1){ const t = $("rc-" + ids[0]), ya = cerCont(c, ids[0]), L = cerSugeridos(c, cerPer(c)).filter(x => !ya.some(y => norm(sinPunto(y)) === norm(sinPunto(x)))); if (!L.length){ toast("Esos contenidos ya estaban."); return; } c.recup[ids[0]].cont = toList([...ya, ...L]); c.recup[ids[0]].p = cerPer(c); }
  else van.forEach(id => { c.recup = c.recup || {}; (c.recup[id] = c.recup[id] || {}).cont = sug; c.recup[id].p = cerPer(c); });
  cguardar(); cerVer(foco); toast("Contenidos agregados. Ajustalos para cada estudiante.", {label:"Deshacer", fn:() => { c.recup = JSON.parse(antes); cguardar(); cerVer(foco); }});
}
async function cerAccion(c, act, ds){
  const de = (k, id) => `[data-act="${k}"][data-aid="${String(id).replace(/["\\]/g, "\\$&")}"]`;
  if (act === "cer-ficha") abrirFichaEst(ds.aid);
  else if (act === "cer-notas"){ PNT.ev = ""; const p = cerPer(c); CUR.notasAnual = p === "anual"; if (p !== "anual") CUR.per = p; setTab("cur", "notas"); const b = $("cur-panel").querySelector("[data-per][aria-pressed=true]"); if (b) b.focus({preventScroll:true}); }
  else if (act === "cer-inst"){ CER.inst = ds.k; if (!["previa", "libre"].includes(CER.acta.inst)) CER.acta = {trib:CER.acta.trib}; cerVer(`[data-act="cer-inst"][data-k="${ds.k}"]`); }
  else if (act === "cer-traer") cerTraer(c, [ds.aid], de(act, ds.aid));
  else if (act === "recup-sug") cerTraer(c, cerDeben(c, cerPer(c)).filter(d => !d.ok).map(d => d.a.id), "#cer-rec");
  else if (act === "cer-trab") await bajarDoc(modeloRecup(c, [ds.aid]), `recuperacion-${slug((c.alumnos.find(a => a.id === ds.aid) || {}).n || "estudiante")}`, "docx", "Trabajo de recuperación descargado.");
  else if (act === "recup-doc"){ const L = cerDeben(c, cerPer(c)).filter(d => !d.ok).map(d => d.a.id); if (L.length) await bajarDoc(modeloRecup(c, L), `trabajos-de-recuperacion-${slug(c.curso)}`, "docx"); else toast("Ya no queda nadie por recuperar."); }
  else if (act === "cer-fam") famAbrir(ds.aid, "wa", "bajo");
  else if (act === "prev-add"){
    const n = $("pv-n").value.trim(); if (!n){ toast("Escribí el nombre."); $("pv-n").focus(); return; }
    c.previas = c.previas || []; c.previas.push({id:nuevoIdC("v"), n, cur:$("pv-cur").value.trim(), anio:$("pv-anio").value.trim(), tipo:$("pv-tipo").value, cont:$("pv-cont").value.trim(), estado:"Pendiente", mesa:"", nota:""});
    cguardar(); CER.pv = {}; CER.ab.alta = true; cerVer("#pv-n"); toast(`Se agregó a ${nombreNatural(n)}.`);
  }
  else if (act === "cer-pvtraer"){
    const L = cerPvAntes(c).map(x => ({id:nuevoIdC("v"), n:x.n, cur:"", anio:x.anio, tipo:"previa", cont:x.cont, estado:"Pendiente", mesa:"", nota:""})), ids = L.map(x => x.id); if (!L.length) return;
    c.previas = [...(c.previas || []), ...L]; cguardar(); cerVer("#cer-pv"); toast(`Se ${L.length === 1 ? "sumó 1 estudiante" : `sumaron ${L.length} estudiantes`}.`, {label:"Deshacer", fn:() => { c.previas = c.previas.filter(x => !ids.includes(x.id)); cguardar(); cerVer("#cer-pv"); }});
  }
  else if (act === "prev-del"){ delete CER.ab["p:" + ds.id]; quitarDeCurso(c, "previas", ds.id, "Borrado de la lista de previas."); const h = $("cer-pv"); if (h) h.focus({preventScroll:true}); }
}
document.addEventListener("toggle", e => { const k = e.target.dataset && e.target.dataset.cerab; if (!k || !e.target.isConnected) return; CER.ab[k] = e.target.open; if (e.target.open) e.target.querySelectorAll("textarea").forEach(grow); }, true);
["input", "change"].forEach(tipo => document.addEventListener(tipo, e => {
  const t = e.target; if (!t || !t.closest || !t.closest("#cur-panel .cer")) return; const c = cursoSel(); if (!c) return;
  if (/^pv-/.test(t.id)) CER.pv[t.id.slice(3)] = t.value;
  else if (t.id === "ac-inst" && tipo === "change"){ CER.acta = {trib:CER.acta.trib, inst:t.value}; $("ac-f").value = cerActa(c).f; $("cer-acn").textContent = cerActaDice(c); }
  else if (t.id === "ac-f"){ CER.acta.f = t.value; $("cer-acn").textContent = cerActaDice(c); }
  else if (t.id === "ac-trib") CER.acta.trib = t.value;
  else if (t.dataset.ci && tipo === "change") {
    const K = ciDonde(c); ciSet(t.dataset.ci, t.value, mesCiclo(c), K, c.escuela.trim());
    const D = ciDe(c), vuelve = !t.value && D[t.dataset.ci]; document.querySelectorAll("#cur-panel .cer [data-ci]").forEach(x => { if (x !== t || vuelve) x.value = D[x.dataset.ci] || ""; });
    if (CER.acta.f == null) $("ac-f").value = cerActa(c).f; $("acp-msg").textContent = vuelve ? "Quedó la fecha que vale para todas tus escuelas. Para sacarla, andá a «Cierre del año»." : ""; $("cer-acn").textContent = cerActaDice(c); }
  else if (tipo === "change" && (t.dataset.fin || t.dataset.prec || t.dataset.recup)) cerPintar(c);
  else if (t.dataset.prev && tipo === "change"){
    const [id, k] = t.dataset.prev.split("|"), x = (c.previas || []).find(v => v.id === id); if (!x) return;
    x[k] = t.value; if (k === "n" && !t.value.trim()){ x.n = "Sin nombre"; t.value = x.n; }
    if (k === "nota" && /^(Pendiente|Presentado|)$/.test(x.estado || "") && notaOk(c, x.nota)){ x.estado = aNumC(x.nota) >= aprobC(c) ? "Aprobado" : "Desaprobado"; $("cer-pv-estado-" + id).value = x.estado; }
    if (k === "nota") avisarNota(c, t.value);
    cguardar(); const s = document.querySelector(`#cur-panel [data-cerpv="${id.replace(/["\\]/g, "\\$&")}"]`); if (s) s.innerHTML = cerPvRes(x); $("cer-acn").textContent = cerActaDice(c);
  }
}));
function estadisticas(c, p){
  const als = alumnosActivos(c), ap = aprobC(c);
  const ns = als.map(a => p === "anual" ? condicion(c, a.id).def ?? notaAnual(c, a.id).anual : notaEfectiva(c, a.id, p)).filter(x => x != null);
  const asis = als.map(a => asisResumen(c, a.id, p === "anual" ? null : p)).filter(r => r.clases);
  const mx = maxC(c), paso = mx > 20 ? Math.ceil(mx / 10) : 1, nB = Math.ceil(mx / paso), franja = x => Math.min(nB - 1, Math.max(0, paso === 1 ? Math.floor(x) - 1 : Math.ceil(Math.round(x) / paso) - 1)); /* un 5,5 va con los 5, porque no aprueba con 6 */ /* escalas largas (de 100), en diez franjas */
  const dist = Array(nB).fill(0); ns.forEach(x => dist[franja(x)]++);
  const distEt = dist.map((_, i) => paso === 1 ? String(i + 1) : `${i * paso + 1}-${Math.min(mx, (i + 1) * paso)}`);
  const crit = {};
  planesDelCurso(c).forEach(e => { const r = parseRubrica(e.data.v.rubrica || ""); r.rows.forEach((row, j) => { crit[e.id + ":" + j] = {t:row[0], s:0, n:0, L:r.head.length - 1}; }); });
  Object.values(c.rub || {}).forEach(porEval => Object.entries(porEval).forEach(([eid, lv]) => {
    const ev = (c.evals || []).find(e => e.id === eid); if (!ev || (p !== "anual" && ev.p !== p)) return;
    (lv || []).forEach((k, j) => { const prop = `${(c.rubDe || {})[eid]}:${j}`, key = crit[prop] && crit[prop].L > 0 ? prop : Object.keys(crit).find(kk => kk.endsWith(":" + j) && crit[kk].L > 0); if (key != null && k != null){ crit[key].s += k / Math.max(1, crit[key].L - 1); crit[key].n++; } });
  }));
  const dif = Object.values(crit).filter(x => x.n && x.s > 0).sort((a, b) => b.s / b.n - a.s / a.n).slice(0, 3);
  return {total:als.length, conNota:ns.length, aprob:ns.filter(x => x >= ap).length, prom:ns.length ? ns.reduce((a, b) => a + b, 0) / ns.length : null, dist, distEt,
    asis:asis.length ? Math.round(asis.reduce((s, r) => s + (100 - r.pct), 0) / asis.length) : null, dif, nombre:p === "anual" ? "año" : nombrePeriodo(c, p)};
}
function modeloStats(c, p){
  const st = estadisticas(c, p), als = alumnosActivos(c), ap = aprobC(c);
  const rows = als.map((a, i) => { const n = p === "anual" ? condicion(c, a.id).def ?? notaAnual(c, a.id).anual : notaEfectiva(c, a.id, p); const r = asisResumen(c, a.id, p === "anual" ? null : p); return [String(i + 1), a.n, fmtN(n), r.clases ? `${100 - r.pct} %` : "", n == null ? "Sin nota" : n >= ap ? "Aprobado" : "No aprobado"]; });
  return {inst:c.escuela, titulo:"Informe de rendimiento del curso", subtitulo:`${nombreCurso(c)} · ${cap(st.nombre)}`, faltaSub:"Curso", datos:datosBaseCurso(c),
    secs:[{h:"Resumen", body:toList([`Estudiantes: ${st.total}. Con nota: ${st.conNota}.`, `Aprobados: ${st.aprob} (${st.conNota ? Math.round(st.aprob / st.conNota * 100) : 0} %).`, `Promedio del curso: ${st.prom != null ? fmtN(Math.round(st.prom * 10) / 10) : "sin datos"}.`, `Asistencia media: ${st.asis != null ? st.asis + " %" : "sin datos"}.`])},
      {h:"Distribución de notas", tableOnly:true, table:{head:["Nota", ...st.distEt], rows:[["Estudiantes", ...st.dist.map(String)]]}},
      ...(st.dif.length ? [{h:"Criterios con más dificultad", body:toList(st.dif.map(d => sinPunto(d.t)))}] : []),
      {h:"Detalle por estudiante", tableOnly:true, table:{head:["N.º", "Estudiante", "Nota", "Asistencia", "Situación"], w:[700, 3800, 1100, 1400, 2070], rows}},
      {h:"Observaciones y acciones previstas", body:observacionesCurso(c, p), falta:"Completar"}],
    firmas:[[c.docente || val("docente") || "", "Docente"]]};
}
function contenidosSugeridos(c){
  const planes = planesDelCurso(c), items = [];
  planes.forEach(e => itemsLista(e.data.v.contenidos || "").forEach(x => { if (!items.includes(x)) items.push(x); }));
  if (!items.length) ((CURRICULUM[c.materia] || {})[c.anio] || (ORIENTADO[c.materia] || {})[c.anio] || []).forEach(x => items.push(sinPunto(x)));
  return items.slice(0, 6);
}
function modeloRecupV117(c, aids){
  const secs = [];
  aids.forEach((aid, k) => {
    const a = c.alumnos.find(x => x.id === aid), cont = itemsLista(((c.recup || {})[aid] || {}).cont || "").filter(Boolean);
    const lista = cont.length ? cont : contenidosSugeridos(c);
    secs.push({h:`${a.n}`, pageBreak:k > 0, lead:`${nombreMateria(c.materia)} · ${c.curso} · Fecha de entrega: ____________`, body:"Contenidos a recuperar:\n" + toList(lista)});
    secs.push({h:"Actividades", sub:lista.slice(0, 4).flatMap((x, j) => [{h:contraer(`${j * 2 + 1}. Explicá con tus palabras en qué ${taVerbo(sinPunto(x), "consiste", "consisten")} ${temaArt(lcFirst(sinPunto(x)))} y da un ejemplo.`), lineas:4}, {h:contraer(`${j * 2 + 2}. Resolvé una situación o un ejercicio sobre ${temaArt(lcFirst(sinPunto(x)))} que te indique tu docente, mostrando el procedimiento.`), lineas:4}])});
    secs.push({h:"Criterios de evaluación", body:toList(["Explica los conceptos con vocabulario específico.", "Resuelve las actividades mostrando el procedimiento.", "Entrega el trabajo completo en la fecha acordada."])});
  });
  return {inst:c.escuela, titulo:"Trabajo de recuperación", subtitulo:nombreCurso(c), faltaSub:"Curso", datos:[["Espacio curricular", nombreMateria(c.materia)], ["Curso", c.curso], ["Docente", c.docente || val("docente")]], secs, firmas:null};
}
function modeloActa(c){
  const {inst, f, trib:T} = cerActa(c), trib = T.split("\n").map(x => x.trim()).filter(Boolean), filas = cerActaFilas(c), ap = aprobC(c);
  const nomInst = {dic:"diciembre", feb:"febrero/marzo", previa:"estudiantes con la materia previa", libre:"estudiantes libres"}[inst], ya = filas.length && filas.every(x => x.nota != null || x.falto), con = filas.filter(x => x.nota != null), nn = v => ya ? String(v) : "______";
  return {inst:c.escuela, titulo:"Acta de examen", subtitulo:`Instancia de ${nomInst}`, faltaSub:"Instancia",
    datos:[["Espacio curricular", nombreMateria(c.materia)], ["Curso", c.curso], ["Fecha", f ? fechaCortaIso(f) : ""], ["Ciclo lectivo", c.ciclo]],
    secs:[{h:"Estudiantes", tableOnly:true, table:{head:["N.º", "Apellido y nombre", "Documento", "Escrito", "Oral", "Calificación (número y letras)"], w:[600, 2900, 1300, 900, 900, 2470],
      rows:(filas.length ? filas : [{n:""}, {n:""}, {n:""}]).map((x, i) => [String(i + 1), x.n || "", "", "", "", x.nota != null ? `${fmtN(x.nota)} (${numLetras(x.nota)})` : x.falto ? "Ausente" : ""])}},
      {h:"Cierre del acta", body:`Inscriptos: ${filas.length || "______"}. Presentes: ${nn(con.length)}. Aprobados: ${nn(con.filter(x => x.nota >= ap).length)}. Desaprobados: ${nn(con.filter(x => x.nota < ap).length)}. Ausentes: ${nn(filas.length - con.length)}.`}],
    firmas:(trib.length ? trib : ["", "", ""]).map(n => [n, "Comisión evaluadora"])};
}
/* ---------- Para entregar ---------- */
const COLS_PREC = [["parciales", "Notas parciales"], ["prom", "Promedio"], ["cond", "Ajuste por conducta"], ["nota", "Nota del período"], ["rec", "Recuperatorio"], ["faltas", "Inasistencias"], ["tardes", "Tardanzas"], ["obs", "Observaciones"]];
/* Versión 262: la planilla que se entrega, a la vista: lo que se ve en la hoja es lo que sale en Excel y en PDF.
   CUR.entP es el período o "anual". ENTR guarda si se ve la lista entera, lo que está abierto y lo escrito en la entrega: solo en
   memoria. La entrega se anota en «Entregas y constancias» (entLeer), sin claves nuevas. */
const ENTR = {cid:"", todo:false, ab:{}, a:"", f:""};
const ENTR_TOPE = 10;
/* Tres semanas después de cerrar un período, lo que se entrega es ese y no el que recién empieza */
function entrPer(c){
  if (CUR.entP != null && (CUR.entP === "anual" || c.periodos[CUR.entP])) return CUR.entP;
  const p = periodoActual(c), a = c.periodos[p - 1], d = a ? Math.round((fechaDe(hoyIso()) - fechaDe(a.fin)) / 864e5) : 99;
  return CUR.entP = d >= 0 && d <= 21 && !entrHecha(c, p - 1) && evalsDe(c, p - 1).length ? p - 1 : p;
}
const entrCols = c => CUR.entCols || (CUR.entCols = c.colsPrec || ["nota", "faltas", "tardes", "obs"]);
const entrNom = (c, p) => p === "anual" ? "año" : nombrePeriodo(c, p);
const entrTit = (c, p) => `Planilla del ${entrNom(c, p)}: ${[c.curso, nombreMateria(c.materia), c.ciclo].filter(Boolean).join(", ")}`;
const entrHecha = (c, p) => entLeer().items.find(x => x.ent && x.t === entTxt(entrTit(c, p), 160).trim() && x.esc === entTxt(c.escuela || "", 120));
const entrNota = (c, aid, p) => { if (p !== "anual") return notaEfectiva(c, aid, p); const k = condicion(c, aid); return k.def ?? k.anual; };
const entrDias = (c, p, F) => [...new Set(F)].filter(f => f && f <= hoyIso() && (p === "anual" || periodoDe(c, f) === p)).sort();
const entrAsis = (c, p) => entrDias(c, p, Object.keys(c.asis || {}).filter(f => Object.keys(c.asis[f] || {}).length));
/* Evaluaciones ya tomadas con notas sin cargar, de quienes igual tienen nota del período (salvo que la hayas escrito a mano) */
function entrEvals(c, p){
  return evalsDe(c, p).filter(e => !e.f || e.f <= hoyIso()).map(e => ({e, L:pntFaltan(c, e.id).filter(a => { const o = ((c.per || {})[a.id] || {})["p" + p] || {}; return !notaOk(c, o.man) && notaEfectiva(c, a.id, p) != null; })})).filter(x => x.L.length);
}
/* Lo que falta para que la planilla y el paquete salgan completos. Cada renglón lleva al lugar donde se completa */
function entrFalta(c, p){
  const als = alumnosActivos(c), F = [], sin = als.filter(a => entrNota(c, a.id, p) == null), corta = (L, n) => L.length > n + 1 ? `${L.slice(0, n).join("; ")} y ${L.length - n} más` : L.join("; ");
  if (sin.length && p === "anual"){ /* en el año se nombra cada período al que le faltan notas */
    const L = c.periodos.map((_, k) => [k, als.filter(a => notaEfectiva(c, a.id, k) == null).length]).filter(x => x[1]);
    F.push({k:"notas", p:L.length ? L[0][0] : "", b:"Ir a Notas", t:L.length ? `Las notas del ${listaNatural(L.map(([k, n]) => `${nombrePeriodo(c, k)}${n < als.length ? ` (${n} ${n === 1 ? "estudiante" : "estudiantes"})` : ""}`))}` : "Las notas del año"});
  }
  else if (sin.length) F.push({k:"notas", b:"Ir a Notas", t:sin.length === als.length ? `Las notas del ${entrNom(c, p)}` : `${sin.length === 1 ? "La nota" : "Las notas"} de ${pinTapa() ? pinCuantos(sin.length) : corta(sin.map(a => a.n), 3)}`});
  if (p !== "anual" && sin.length < als.length) entrEvals(c, p).forEach(({e, L}) => F.push({k:"notas", ev:e.id, n:L.length, b:"Cargar", t:L.length === als.length ? `Todas las notas de «${e.t}»` : `La nota de «${e.t}» de ${pinTapa() ? pinCuantos(L.length) : corta(L.map(a => a.n), 3)}. Sin ella, ${L.length === 1 ? "su promedio sale" : "sus promedios salen"} de las demás`}));
  const con = entrAsis(c, p), E = cpEstado(c);
  if (con.length && E.est){
    const L = entrDias(c, p, [...E.est.entries()].filter(([f, x]) => (x.k === "sin" || x.k === "dada") && f >= con[0] && !con.includes(f)).map(x => x[0]));
    if (L.length) F.push({k:"asis", f:L[0], b:"Tomar asistencia", t:`La asistencia del ${corta(L.map(f => dm(fechaDe(f))), 4).replace(/; /g, ", ")}`});
  }
  const T = entrDias(c, p, ltDatos(c).faltan.map(x => x.f));
  if (T.length) F.push({k:"temas", f:T[0], b:"Completar el libro", t:`El tema ${T.length === 1 ? "de la clase" : "de las clases"} del ${corta(T.map(f => dm(fechaDe(f))), 4).replace(/; /g, ", ")}`});
  return F;
}
function entrCuando(c, p){
  const f = p === "anual" ? c.periodos[c.periodos.length - 1].fin : c.periodos[p].fin; if (!f) return "";
  const d = Math.round((fechaDe(f) - fechaDe(hoyIso())) / 864e5), q = p === "anual" ? "El último período" : `El ${entrNom(c, p)}`;
  return d < 0 ? `${q} cerró el ${agFechaL(f)}.` : d === 0 ? `${q} cierra hoy.` : `${q} cierra el ${agFechaL(f)}${d <= 30 ? `, ${d === 1 ? "mañana" : `en ${d} días`}` : ""}.`;
}
function entrArriba(c, p){
  const als = alumnosActivos(c), n = als.filter(a => entrNota(c, a.id, p) == null).length, F = entrFalta(c, p), H = entrHecha(c, p), nom = entrNom(c, p), ne = F.reduce((s, x) => s + (x.n || 0), 0);
  const t = H ? `Entregaste la planilla del ${nom} el ${agFechaL(H.ent)}.` : p === "anual" && n ? (n === als.length ? "Faltan notas para cerrar la planilla del año." : `En la planilla del año falta cerrar a ${n} ${n === 1 ? "estudiante" : "estudiantes"}.`) : n === als.length ? `Todavía no hay notas del ${nom}.` : n ? `A la planilla del ${nom} le ${n === 1 ? "falta 1 nota" : `faltan ${n} notas`}.` : ne ? `La planilla del ${nom} tiene todas las notas, pero ${ne === 1 ? "falta cargar 1 de una evaluación" : `faltan cargar ${ne} de evaluaciones`}.` : `La planilla del ${nom} está completa.`;
  const van = p === "anual" ? cerDeben(c, p).filter(d => d.k === "dic" || d.k === "feb").length : 0;
  return `<p class="cla-res" id="entr-res">${esc(t)}</p><p class="entr-d">${esc(entrCuando(c, p))}${van ? ` ${van === 1 ? "1 estudiante va" : `${van} estudiantes van`} a diciembre o febrero: la definitiva sale cuando cargues esa nota en «Cierre».` : ""}</p>
    ${F.length ? `<section class="entr-f" aria-labelledby="entr-ft"><h3 id="entr-ft">Falta completar</h3><ul>${F.map(x => `<li><span>${esc(x.t)}</span><button type="button" class="btn btn-sm" data-act="entr-ir" data-k="${x.k}"${x.p != null ? ` data-p="${x.p}"` : ""}${x.ev ? ` data-ev="${esc(x.ev)}"` : ""}${x.f ? ` data-f="${esc(x.f)}"` : ""}>${x.b}</button></li>`).join("")}</ul></section>` : ""}`;
}
/* La hoja: la misma tabla del Excel y del PDF */
function entrHoja(c, p){
  const {head, rows} = filasPrec(c, p, entrCols(c)), H = entrHecha(c, p), als = alumnosActivos(c), corta = rows.length > ENTR_TOPE + 3 && !ENTR.todo, V = corta ? rows.slice(0, ENTR_TOPE) : rows;
  const nom = Math.max(0, head.findIndex(h => /nombre|alumn|estudiante|apellido/.test(norm(h)))), usa = c.formatoPrec && c.usarFormato && p !== "anual", iN = usa ? c.formatoPrec.cols.some(x => x.k === "parciales") ? -1 : c.formatoPrec.cols.findIndex(x => x.k === "nota") : p === "anual" ? -1 : head.indexOf("Nota del período"), fal = (j, i) => p === "anual" ? j >= 2 && j < 2 + c.periodos.length : j === iN && entrNota(c, als[i].id, p) == null;
  const cel = (v, j, i) => { const t = typeof v === "number" ? fmtN(v) : String(v ?? ""); return j === nom ? `<th scope="row">${esc(t)}</th>` : t === "" && fal(j, i) ? `<td class="entr-no"><span>falta</span></td>` : `<td${typeof v === "number" ? ` class="n"` : ""}>${esc(t)}</td>`; };
  return `<div class="entr-hoja" id="entr-hoja"><div class="entr-cab"><div><b>Planilla de calificaciones</b><span>${esc([c.escuela, nombreCurso(c).replace(" · ", ", "), c.ciclo].filter(Boolean).join(", "))}</span><span>${esc(p === "anual" ? "Calificación anual" : cap(nombrePeriodo(c, p)))}</span></div>${H ? `<p class="en-sello">${H.a ? "Recibido" : "Entregado"} <b>${esc(fechaCortaIso(H.ent))}</b>${H.a ? ` <span>${esc(H.a)}</span>` : ""}</p>` : ""}</div>
    <div class="entr-t" role="region" tabindex="0" aria-label="Vista previa de la planilla"><table><thead><tr>${head.map((h, j) => `<th scope="col"${j === nom ? ` class="nom"` : ""}>${esc(h)}</th>`).join("")}</tr></thead><tbody>${V.map((r, i) => `<tr>${r.map((v, j) => cel(v, j, i)).join("")}</tr>`).join("")}</tbody></table></div>
    ${rows.length > ENTR_TOPE + 3 ? `<button type="button" class="linkbtn entr-todo" data-act="entr-todo" aria-expanded="${!corta}">${corta ? `Ver los ${rows.length} renglones` : "Ver solo el comienzo"}</button>` : ""}</div>`;
}
function entrColDice(c, p){
  if (c.formatoPrec && c.usarFormato && p !== "anual") return `El formato de tu escuela: ${c.formatoPrec.cols.map(x => x.t).join(", ")}`;
  const L = COLS_PREC.filter(([k]) => entrCols(c).includes(k) && (p !== "anual" || /faltas|tardes|obs/.test(k))).map(x => lcFirst(x[1]));
  return p === "anual" ? `Las notas de cada período y la anual${L.length ? `, ${listaNatural(L)}` : ""}` : L.length ? cap(listaNatural(L)) : "Solo los nombres";
}
function entrColumnas(c, p){
  const usa = c.formatoPrec && c.usarFormato, l = entrCols(c), ops = COLS_PREC.filter(([k]) => p !== "anual" || /faltas|tardes|obs/.test(k));
  return `<details class="entr-c" data-entrab="cols"${ENTR.ab.cols ? " open" : ""}><summary><b>Columnas que pide tu escuela</b><span id="entr-cd">${esc(entrColDice(c, p))}</span></summary><div class="entr-ci">
    ${usa && p !== "anual" ? "" : `<div class="chips chips-row" role="group" aria-label="Columnas de la planilla">${ops.map(([k, t]) => `<button type="button" class="chip chip-sm" data-ecol="${k}" aria-pressed="${l.includes(k)}">${t}</button>`).join("")}</div>`}
    ${usa && p === "anual" ? `<p class="hint">El formato de tu escuela se usa en las planillas de cada período.</p>` : ""}
    ${c.formatoPrec ? `<label class="cond-check"><input type="checkbox" data-fmt="usar"${c.usarFormato ? " checked" : ""}> Usar el formato de mi escuela${c.formatoPrec.origen ? ` (copiado de «${esc(c.formatoPrec.origen)}»)` : ""}</label>` : `<p class="hint">Si tu escuela tiene su propia planilla, subila en Excel o en una foto: la tuya sale con las mismas columnas y en el mismo orden.</p>`}
    <div class="cur-bar"><label class="btn btn-sm foto-btn">${c.formatoPrec ? "Cambiar el formato" : "Copiar el formato de mi escuela"}<input type="file" accept=".xlsx,image/*" data-fmt="archivo" hidden></label>${c.formatoPrec ? `<button type="button" class="linkbtn" data-fmt="quitar">Quitar el formato</button>` : ""}</div></div></details>`;
}
function entrEntrega(c, p){
  const H = entrHecha(c, p), D = cdatos().cursos || [];
  if (H) return `<h3 id="entr-eh" tabindex="-1">Ya la entregaste</h3><p>Quedó anotada en «Entregas y constancias»${H.a ? `. La recibió ${esc(sinPunto(H.a))}` : ""}.</p><div class="cur-bar"><button type="button" class="btn btn-sm" data-act="entr-const">Constancia en Word</button><button type="button" class="linkbtn" data-act="entr-des">No la entregué todavía</button></div>`;
  return `<h3 id="entr-eh" tabindex="-1">Cuando la entregues</h3><p>Anotá quién la recibió y te queda la constancia.</p><div class="f"><label for="entr-a">A quién se la entregaste</label><input id="entr-a" maxlength="120" autocomplete="off" placeholder="Ej.: preceptoría, turno mañana" value="${esc(ENTR.a)}"></div><div class="f"><label for="entr-fe">Fecha</label><input type="date" id="entr-fe" max="${hoyIso()}" value="${esc(ENTR.f || hoyIso())}"></div><div class="cur-bar"><button type="button" class="btn btn-sm" data-act="entr-ok">Anotar la entrega</button></div>`;
}
function entrLado(c, p){
  const nA = entrAsis(c, p).length, nT = (c.temas || []).filter(t => t && t.f && (p === "anual" || periodoDe(c, t.f) === p)).length, cu = (n, u, v, x) => n ? `${n} ${n === 1 ? u : v}` : x;
  return `<h3>Todo junto para preceptoría</h3><ul class="entr-p"><li><b>Planilla de notas</b><span>en Excel y en PDF</span></li><li><b>Asistencia</b><span>${cu(nA, "clase", "clases", "sin clases tomadas")}</span></li><li><b>Libro de temas</b><span>${cu(nT, "clase anotada", "clases anotadas", "sin clases anotadas")}</span></li></ul>
    <div class="cur-bar"><button type="button" class="btn btn-sm" data-act="paquete">Descargar el paquete (.zip)</button></div>
    <h3>Para cargar en SInIDE-SGE</h3><div class="cur-bar"><button type="button" class="btn btn-sm" data-act="prec-copiar">Copiar las notas en orden</button></div><p class="hint">Copia una nota por línea, en el orden de tu lista. Si hubo recuperatorio, va la más alta.</p>
    <div id="entr-ent">${entrEntrega(c, p)}</div>`;
}
function entrOtros(c, p){
  const P = planesDelCurso(c), nT = (c.temas || []).length, nG = (c.agenda || []).length, nA = entrAsis(c, p).length, al = alumnosActivos(c), pl = n => `${n} ${n === 1 ? "planificación" : "planificaciones"}`;
  let R = new Set(); try { R = new Set(riesgoAlumnos(c).map(x => x.a.id)); } catch (e) { logSilencioso(e); }
  const F = [["asis-per-xlsx", `Asistencia del ${entrNom(c, p)}`, "Excel", nA ? `${nA} ${nA === 1 ? "clase" : "clases"}, con el total de faltas de cada estudiante.` : "Todavía no tomaste asistencia."],
    ["temas-doc", "Libro de temas del año", "Word", nT ? `${nT} ${nT === 1 ? "clase anotada" : "clases anotadas"}.` : "Todavía no hay clases anotadas."],
    ["programa", "Programa de la materia", "Word", P.some(e => e.data.modo === "anual") ? "Sale de tu planificación anual." : P.length ? `Sale de ${pl(P.length)} de este curso.` : "Sale del diseño curricular, porque el curso no tiene planificaciones vinculadas."],
    ["carpeta", "Carpeta didáctica", "Word", P.length ? `Lleva ${pl(P.length)}, con índice.` : "Vinculá planificaciones en «Datos del curso» para armarla."],
    ["ag-ics", "Agenda del curso", "calendario", nG ? `${nG} ${nG === 1 ? "fecha" : "fechas"} y los cierres de período, para el calendario del celular.` : "Lleva los cierres de período, para el calendario del celular."],
    ["curso-xlsx", "Todo el curso", "Excel", "Notas, asistencia, conducta y libro de temas, cada uno en su hoja."]];
  return `<h3 class="cer-h">Otros documentos</h3><ul class="fml-l entr-o">${F.map(([a, t, f, d]) => `<li><div><b>${esc(t)}</b><span>${esc(d)}</span></div><button type="button" class="btn btn-sm" data-act="${a}" aria-label="Descargar ${esc(lcFirst(t))} (${f})">${cap(f)}</button></li>`).join("")}
    ${al.length ? `<li id="ent-trayec"><div><b>Ficha de trayectoria</b><span>Un informe breve de un estudiante para dirección o el gabinete. No lleva datos de salud ni de contacto.</span><label class="sr-only" for="tr-aid">Estudiante</label><select id="tr-aid">${al.map(a => `<option value="${esc(a.id)}"${ENTR.tr === a.id ? " selected" : ""}>${esc(a.n)}${R.has(a.id) ? " (con señales de riesgo)" : ""}</option>`).join("")}</select></div><div class="entr-2"><button type="button" class="btn btn-sm" data-trayec-sel="docx" aria-label="Descargar la ficha de trayectoria (Word)">Word</button><button type="button" class="btn btn-sm" data-trayec-sel="pdf" aria-label="Descargar la ficha de trayectoria (PDF)">PDF</button></div></li>` : ""}</ul>`;
}
function htmlEntregar(c){
  if (ENTR.cid !== c.id) Object.assign(ENTR, {cid:c.id, todo:false, ab:{}, a:"", f:"", tr:""});
  const p = entrPer(c); if (!alumnosActivos(c).length) return `<div class="cla entr"><div>${vacioLista()}${entrOtros(c, p)}</div></div>`;
  return `<div class="cla entr"><div><div class="seg per-sel" role="group" aria-label="Período">${c.periodos.map((_, k) => `<button type="button" data-eper="${k}" aria-pressed="${p === k}">${perCorto(c, k)}</button>`).join("")}<button type="button" data-eper="anual" aria-pressed="${p === "anual"}">Año</button></div>
    <div>${entrArriba(c, p)}</div>${entrColumnas(c, p)}<div id="entr-h">${entrHoja(c, p)}</div>
    <div class="cur-bar"><button type="button" class="btn btn-sm btn-primary" data-act="prec-xlsx">Planilla en Excel</button><button type="button" class="btn btn-sm" data-act="prec-pdf">PDF para imprimir</button></div></div>
    <div class="cla-der">${entrLado(c, p)}</div><div class="entr-ab">${entrOtros(c, p)}</div></div>`;
}
function entrVer(foco){ if (state.tabs.cur !== "entregar" || !$("cur-panel")) return; renderCurTab("entregar"); const e = foco && $("cur-panel").querySelector(foco); if (e) e.focus({preventScroll:true}); }
/* Las columnas cambian la hoja en el momento, sin volver a dibujar el resto */
function entrCol(c, k, b){
  const l = [...entrCols(c)], i = l.indexOf(k); if (i > -1) l.splice(i, 1); else l.push(k);
  CUR.entCols = l; c.colsPrec = [...l]; cguardar(); b.setAttribute("aria-pressed", String(i === -1));
  const p = entrPer(c); if ($("entr-h")){ $("entr-h").innerHTML = entrHoja(c, p); $("entr-cd").textContent = entrColDice(c, p); }
}
async function entrAccion(c, act, ds){
  const p = entrPer(c);
  if (act === "entr-todo"){ ENTR.todo = !ENTR.todo; $("entr-h").innerHTML = entrHoja(c, p); const b = $("entr-h").querySelector(".entr-todo"); if (b) b.focus({preventScroll:true}); }
  else if (act === "entr-ir"){
    if (ds.k === "temas"){ ltAbrir(c, ds.f); return; }
    if (ds.ev && c.evals.some(e => e.id === ds.ev)){ setTab("cur", "notas"); pntIr(c, ds.ev); return; }
    if (ds.k === "asis"){ CUR.asisF = ds.f; setTab("cur", "asis"); } else { const q = p !== "anual" ? p : ds.p ? +ds.p : null; CUR.notasAnual = q == null; PNT.ev = ""; if (q != null) CUR.per = q; setTab("cur", "notas"); }
    const t = document.querySelector(`#cur-tabs [data-tab="${ds.k}"]`); if (t) t.focus({preventScroll:true});
  }
  else if (act === "entr-ok"){
    const f = entFecha($("entr-fe").value); if (!f || f > hoyIso()){ toast("Revisá la fecha de entrega."); $("entr-fe").focus(); return; }
    const E = entLeer(), x = {id:entId(), t:entTxt(entrTit(c, p), 160).trim(), esc:entTxt(c.escuela || "", 120), vence:"", ent:f, a:$("entr-a").value.trim().slice(0, 120), obs:""};
    E.items.unshift(x); if (entGuardar(E) === false) return; ENTR.a = ""; ENTR.f = ""; entrVer("#entr-eh"); toast("Entrega anotada.", {label:"Deshacer", fn:() => entrSacar(x.id)});
  }
  else if (act === "entr-des"){ const x = entrHecha(c, p); if (!x) return; entrSacar(x.id); toast("Se sacó de las entregas.", {label:"Deshacer", fn:() => { const E = entLeer(); E.items.unshift(x); entGuardar(E); entrVer("#entr-eh"); }}); }
  else if (act === "entr-const"){ const x = entrHecha(c, p); if (x) await bajarDoc(modeloConstancia(x), `constancia-${slug(x.t)}`, "docx", "Constancia descargada."); }
}
function entrSacar(id){ const E = entLeer(); E.items = E.items.filter(x => x.id !== id); entGuardar(E); entrVer("#entr-eh"); }
document.addEventListener("toggle", e => { const k = e.target.dataset && e.target.dataset.entrab; if (k && e.target.isConnected) ENTR.ab[k] = e.target.open; }, true);
document.addEventListener("input", e => { const t = e.target; if (t.id === "entr-a") ENTR.a = t.value; else if (t.id === "entr-fe") ENTR.f = t.value; else if (t.id === "tr-aid") ENTR.tr = t.value; });
function filasPrec(c, p, cols){
  if (c.formatoPrec && c.usarFormato && p !== "anual") return filasPrecFormato(c, p, c.formatoPrec);
  const als = alumnosActivos(c), anual = p === "anual";
  const evs = anual ? [] : evalsDe(c, p);
  const head = ["N.º", "Apellido y nombre"];
  if (anual){ c.periodos.forEach((_, k) => head.push(cap(nombrePeriodo(c, k)))); head.push("Nota anual", "Condición", "Definitiva"); if (cols.includes("faltas")) head.push("Inasistencias"); if (cols.includes("tardes")) head.push("Tardanzas"); if (cols.includes("obs")) head.push("Observaciones"); }
  else {
    if (cols.includes("parciales")) evs.forEach(e => head.push(e.t));
    if (cols.includes("prom")) head.push("Promedio");
    if (cols.includes("cond")) head.push("Conducta");
    if (cols.includes("nota")) head.push("Nota del período");
    if (cols.includes("rec")) head.push("Recuperatorio");
    if (cols.includes("faltas")) head.push("Inasistencias");
    if (cols.includes("tardes")) head.push("Tardanzas");
    if (cols.includes("obs")) head.push("Observaciones");
  }
  const rows = als.map((a, i) => {
    const r = [i + 1, a.n], ar = asisResumen(c, a.id, anual ? null : p);
    if (anual){ const k = condicion(c, a.id); k.ps.forEach(x => r.push(x ?? "")); r.push(k.anual ?? "", k.t, k.def ?? ""); }
    else {
      const pp = ((c.per || {})[a.id] || {})["p" + p] || {};
      if (cols.includes("parciales")) evs.forEach(e => r.push(notaEval(c, a.id, e.id) ?? ""));
      if (cols.includes("prom")) { const v = promPeriodo(c, a.id, p); r.push(v == null ? "" : Math.round(v * 100) / 100); }
      if (cols.includes("cond")) r.push(ajusteC(c, a.id, p) || "");
      if (cols.includes("nota")) r.push((cols.includes("rec") ? notaPeriodo : notaEfectiva)(c, a.id, p) ?? ""); /* sin columna de recuperatorio va la nota que cuenta */
      if (cols.includes("rec")) r.push(notaOk(c, pp.rec) ? aNumC(pp.rec) : "");
    }
    if (cols.includes("faltas")) r.push(ar.clases ? ar.A + (ar.R + (cols.includes("tardes") ? 0 : ar.T)) * 0.5 : "");
    if (cols.includes("tardes")) r.push(ar.clases ? ar.T : "");
    if (cols.includes("obs")) r.push("");
    return r;
  });
  return {head, rows};
}
function hojaPrec(c, p, cols){
  const {head, rows} = filasPrec(c, p, cols), nom = p === "anual" ? "Calificación anual" : cap(nombrePeriodo(c, p));
  const filas = [[{v:"Planilla de calificaciones", s:7}], [`${c.escuela || ""}`], [`Curso: ${c.curso}   Espacio curricular: ${nombreMateria(c.materia)}   Ciclo lectivo: ${c.ciclo}`], [`Período: ${nom}   Docente: ${c.docente || val("docente") || ""}`], [], head.map(v => ({v, s:1}))];
  rows.forEach(r => filas.push(r.map((v, j) => j >= 2 && typeof v === "number" ? {v, s:head[j] === "Conducta" ? 4 : 0} : v)));
  filas.push([], [], ["", "Firma del docente: ______________________________"], ["", "Fecha de entrega: ____________"]);
  return {nombre:nom, filas, anchos:head.map((h, j) => j === 0 && /^(n|nro|orden)/i.test(norm(h)) ? 6 : /nombre|alumn|estudiante|apellido/.test(norm(h)) ? 32 : Math.max(10, Math.min(24, String(h).length + 2))), congelar:{x:2, y:6}, horizontal:head.length > 8};
}
function modeloPrec(c, p, cols){
  const F = filasPrec(c, p, cols), rows = F.rows, nom = p === "anual" ? "Calificación anual" : cap(nombrePeriodo(c, p));
  const head = F.head.length >= 7 ? F.head.map(h => String(h).replace(/^(\S+) (trimestre|cuatrimestre|bimestre)$/i, (m, a, b) => `${a} ${b.slice(0, b.length - 5)}.`)) : F.head;
  return {inst:c.escuela, titulo:"Planilla de calificaciones", subtitulo:`${nombreCurso(c)} · ${nom}`, faltaSub:"Curso",
    datos:[["Curso", c.curso], ["Espacio curricular", nombreMateria(c.materia)], ["Docente", c.docente || val("docente")], ["Período", nom], ["Ciclo lectivo", c.ciclo]],
    secs:[{h:"Calificaciones", tableOnly:true, table:{head, rows:rows.map(r => r.map(v => typeof v === "number" ? fmtN(v) : String(v ?? "")))}}],
    firmas:[[c.docente || val("docente") || "", "Firma del docente"], ["", "Recibido por preceptoría (firma y fecha)"]]};
}
function hojaAsisPeriodo(c, p){
  const fs = Object.keys(c.asis || {}).filter(f => p === "anual" || periodoDe(c, f) === p).sort(), als = alumnosActivos(c);
  const nom = p === "anual" ? "Año" : cap(nombrePeriodo(c, p));
  const filas = [[{v:`Asistencia · ${nom}`, s:7}], [nombreCurso(c)], [], ["N.º", "Estudiante", ...fs.map(f => dm(fechaDe(f))), "Ausentes", "Tardes", "Retiros", "Faltas", "% asistencia"].map(v => ({v, s:1}))];
  als.forEach((a, i) => { const r = asisResumen(c, a.id, p === "anual" ? null : p); filas.push([i + 1, a.n, ...fs.map(f => c.asis[f][a.id] || ""), r.A, r.T, r.R, r.faltas, r.clases ? {v:(100 - r.pct) / 100, s:2} : ""]); });
  return {nombre:`Asistencia ${nom}`.slice(0, 31), filas, anchos:[6, 30, ...fs.map(() => 6), 10, 8, 8, 8, 12], congelar:{x:2, y:4}, horizontal:true};
}
function hojaCursoCompleto(c){
  const als = alumnosActivos(c), evs = (c.evals || []).slice().sort((a, b) => a.p - b.p || (a.f || "").localeCompare(b.f || ""));
  const head = ["N.º", "Estudiante", ...evs.map(e => `${e.t} (${ORD[e.p]})`), ...c.periodos.map((_, k) => cap(nombrePeriodo(c, k))), "Anual", "Condición", "Definitiva", "Positivas", "A mejorar", "% asistencia"];
  const filas = [head.map(v => ({v, s:1}))];
  als.forEach((a, i) => { const k = condicion(c, a.id), d = condDeC(c, a.id), r = asisResumen(c, a.id); filas.push([i + 1, a.n, ...evs.map(e => notaEval(c, a.id, e.id) ?? ""), ...k.ps.map(x => x ?? ""), k.anual ?? "", k.t, k.def ?? "", d.pos.length, d.neg.length, r.clases ? {v:(100 - r.pct) / 100, s:2} : ""]); });
  const cond = [["Fecha", "Estudiante", "Tipo", "Observación"].map(v => ({v, s:1})), ...(c.cond || []).slice().sort((a, b) => (a.f || "").localeCompare(b.f || "")).map(k => [fechaCortaIso(k.f), (c.alumnos.find(x => x.id === k.aid) || {}).n || "", k.tipo === "+" ? "Positiva" : "A mejorar", k.t])];
  const temas = [["Fecha", "Tema", "Actividades", "Observaciones"].map(v => ({v, s:1})), ...(c.temas || []).slice().sort((a, b) => (a.f || "").localeCompare(b.f || "")).map(t => [fechaCortaIso(t.f), {v:t.tema || "", s:8}, {v:t.act || "", s:8}, {v:t.obs || "", s:8}])];
  return [{nombre:"Notas", filas, anchos:[6, 30, ...head.slice(2).map(() => 12)], congelar:{x:2, y:1}, horizontal:true}, hojaAsisPeriodo(c, "anual"), {nombre:"Conducta", filas:cond, anchos:[12, 30, 12, 50], congelar:{y:1}}, {nombre:"Libro de temas", filas:temas, anchos:[12, 30, 50, 40], congelar:{y:1}}];
}
function modeloProgramaBase(c){
  const planes = planesDelCurso(c), anual = planes.find(e => e.data.modo === "anual");
  const mat = nombreMateria(c.materia), secs = [];
  if (anual){
    const v = anual.data.v, U = Array.from({length:8}, (_, i) => i + 1).filter(n => (v[`an${n}_t`] || "").trim());
    if (v.fundanual) secs.push({h:"Fundamentación", body:v.fundanual});
    if (v.objetivos) secs.push({h:"Objetivos", lead:"Se espera que los estudiantes logren:", body:v.objetivos});
    secs.push({h:"Contenidos", sub:U.map(n => ({h:v[`an${n}_t`], body:v[`an${n}_s`], falta:"Completar los contenidos"}))});
    secs.push({h:"Criterios de evaluación y acreditación", body:v.criterios || toList([`Se aprueba con ${aprobC(c)} o más.`]), falta:"Completar"});
    secs.push({h:"Bibliografía", body:v.bibliografia || "", falta:"Completar bibliografía"});
  } else {
    const sab = (CURRICULUM[c.materia] || {})[c.anio] || (ORIENTADO[c.materia] || {})[c.anio] || [];
    const conts = []; planes.forEach(e => itemsLista(e.data.v.contenidos || "").forEach(x => { if (!conts.includes(x)) conts.push(x); }));
    secs.push({h:"Contenidos", body:toList(conts.length ? conts : sab.map(sinPunto)), falta:"Completar los contenidos"});
    secs.push({h:"Criterios de evaluación y acreditación", body:toList([`Se aprueba con ${aprobC(c)} o más.`, "Se evalúan la comprensión de los conceptos, el uso del vocabulario específico y la resolución de situaciones problemáticas."])});
    const bib = planes.map(e => e.data.v.bibliografia).filter(Boolean)[0];
    secs.push({h:"Bibliografía", body:bib || "", falta:"Completar bibliografía"});
  }
  return {inst:c.escuela, titulo:`Programa de ${mat || "la materia"}`, subtitulo:[anioSec(c.anio), c.curso, `Ciclo lectivo ${c.ciclo}`].filter(Boolean).join(" · "), faltaSub:"Curso",
    datos:[["Espacio curricular", mat], ["Curso", c.curso], ["Docente", c.docente || val("docente")]], secs, firmas:[[c.docente || val("docente") || "", "Docente"], ["", "Dirección"]]};
}
/* Carpeta didáctica: se arma cada planificación con el mismo motor del documento */
let congelado = false;
function modeloCarpeta(c){
  const planes = planesDelCurso(c);
  if (!planes.length) return null;
  save();
  const antes = foto(), antesId = state.planId;
  congelado = true;
  const secs = [{h:"Índice", body:toList(planes.map((e, i) => `${i + 1}. ${tituloPlan(e.data)} (${{clase:"clase", secuencia:"secuencia", proyecto:"proyecto", anual:"anual"}[e.data.modo] || "clase"})`))}];
  try {
    planes.forEach((e, i) => {
      aplicar(JSON.parse(JSON.stringify(e.data)));
      const M = modelo();
      secs.push({h:`${i + 1}. ${M.titulo}: ${M.subtitulo || ""}`, pageBreak:true, tableOnly:true, table:{head:["Dato", ""], w:[2600, 6470], rows:M.datos.map(([k, v]) => [k, v || ""])}});
      M.secs.forEach(s => secs.push({...s, pageBreak:false}));
    });
  } finally {
    state.planId = antesId;
    aplicar(antes);
    congelado = false;
  }
  return {inst:c.escuela, titulo:"Carpeta didáctica", subtitulo:nombreCurso(c), faltaSub:"Curso", datos:datosBaseCurso(c), secs, firmas:null};
}

