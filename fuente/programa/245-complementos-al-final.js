/* ============================================================
   Los complementos llegan después (versión 308)
   En la app instalada, los complementos bajan en un solo archivo cuando «Hoy» ya se ve. Hasta que llegan, falta una parte
   de Lapacho: el promedio con pesos, las herramientas que suman, las fórmulas de los documentos. Por eso un toque en un
   botón que puede depender de ellos espera y se hace solo al terminar. Escribir, elegir y desplazarse anda siempre.
   aligerar.js pone data-espera en <html> y avisa con «lp-completo» al final de ese archivo. En la copia sin conexión y en
   la privada no hay nada que esperar.
   ============================================================ */
const CPL = {falta:document.documentElement.hasAttribute("data-espera"), b:null, sel:"", vez:{}, mal:false};
/* ---------- Los textos y las tablas, también después (versión 309) ----------
   aligerar.js saca del programa las tablas que «Hoy» no usa (TARDE, en ese archivo): las deja vacías y las llena
   complementos/textos-<código>.js. Lo que las completa al abrir va al comienzo de todos-<código>.js, en el mismo orden de siempre, y
   después corre lo anotado con cplConTextos(). Una función que arme algo con esas tablas al abrir va ahí: si no, las
   encuentra vacías. Lo mismo lo que se guarda en memoria después de leerlas. Si TXT.aparte es falso (la página fuente y la
   copia privada), no hay nada que esperar. */
const TXT = {aparte:false, listo:false, cola:[], todos:null};
function cplConTextos(f){ if (TXT.aparte && !TXT.listo) TXT.cola.push(f); else f(); }
/* lo llaman los dos archivos, en cualquier orden: uno cuando las tablas están, el otro con lo que sigue */
function cplTextos(){ TXT.llenas = true; if (TXT.todos){ const f = TXT.todos; TXT.todos = null; cplTodos(f); } }
function cplTodos(f){
  if (TXT.aparte && !TXT.llenas){ TXT.todos = f; return; }
  try { f(); } catch (e) { cplListo(false); throw e; } /* si algo falla, que no quede esperando para siempre */
}
function cplCola(){
  TXT.listo = true; const L = TXT.cola; TXT.cola = [];
  L.forEach(f => { try { f(); } catch (e) { registrarError("textos", e, "aviso"); } });
  if (!CPL.falta) try { renderTuDia(); } catch (e) { registrarError("textos.hoy", e, "aviso"); } /* la copia sin conexión */
}
/* lo que no usa ningún complemento anda de entrada: pasar entre «Hoy» y «Planificar», empezar una planificación, la bienvenida y los sitios de afuera */
const cplLibre = b => !!b.closest("#toast") || /^(hoy|plan)$/.test(b.dataset.sec || "") || b.id === "btn-nueva" || b.target === "_blank"
  || (!!b.closest("#bienv") && !/^ir-(curso|copia)$/.test(b.dataset.bv || ""));
/* si la pantalla se vuelve a dibujar mientras espera, el botón se busca por su id o sus data-* */
const cplSenas = b => b.id ? "#" + CSS.escape(b.id) : b.tagName.toLowerCase() + [...b.attributes].filter(a => a.name.startsWith("data-")).map(a => `[${a.name}="${CSS.escape(a.value)}"]`).join("");
function cplToque(e){
  if (!CPL.falta || !e.isTrusted || !(e.target instanceof Element)) return;
  const b = e.target.closest("button, a[href], [role=button]"); if (!b || cplLibre(b)) return;
  e.preventDefault(); e.stopImmediatePropagation();
  if (CPL.b) CPL.b.removeAttribute("aria-busy");
  CPL.b = b; CPL.sel = cplSenas(b); b.setAttribute("aria-busy", "true");
  toast("Lapacho está terminando de cargar. Lo que tocaste se abre solo.");
  clearTimeout(toastTimer); /* queda a la vista mientras dure la espera */
}
function cplListo(bien){
  if (!CPL.falta) return;
  CPL.falta = false; CPL.mal = !bien; document.documentElement.removeAttribute("data-espera");
  const {b, sel} = CPL; CPL.b = null; if (b) b.removeAttribute("aria-busy");
  if ($("toast").textContent.startsWith("Lapacho está terminando")) $("toast").hidden = true;
  /* «Hoy» se dibujó sin los complementos */
  try { renderTuDia(); } catch (e) { registrarError("complementos.hoy", e, "aviso"); }
  if (!bien) toast("No se pudo bajar una parte de Lapacho: faltan herramientas. Con señal, recargá.", {label:"Recargar", fn:() => location.reload()});
  if (b) setTimeout(() => { const x = b.isConnected ? b : sel.includes("[") || sel[0] === "#" ? document.querySelector(sel) : null; if (x) x.click(); }, 0);
}
if (CPL.falta){
  window.addEventListener("click", cplToque, true);
  window.addEventListener("lp-completo", () => cplListo(true));
  /* si se corta la señal, se pide dos veces más antes de seguir sin ellos */
  window.addEventListener("error", e => {
    const s = e.target; if (!s || s.tagName !== "SCRIPT" || !/\/complementos\/(todos|textos)-/.test(s.src)) return;
    const v = CPL.vez[s.src] = (CPL.vez[s.src] || 0) + 1;
    if (v > 2){ cplListo(false); return; }
    setTimeout(() => { const n = document.createElement("script"); n.src = s.src; document.body.append(n); }, 3000 * v);
  }, true);
}
