/* Lapacho: informe de problemas para compartir (desde la versión 151 aligerada).
   «Ajustes › Diagnóstico» ya guarda los errores y los exporta como archivo. Esto suma «Compartir el informe»:
   arma un texto corto que se puede mandar por WhatsApp o correo a quien ayuda con la app, con la versión, el
   navegador, la pantalla y los últimos errores. Usa los mismos datos del diagnóstico, que ya vienen limpios de
   correos, números largos y claves; no lleva nombres de estudiantes, notas ni cantidades de cursos.
   Este archivo no depende de la página fuente: lo suma herramientas/aligerar.js al publicar. Si la app cambia y no
   encuentra datosDiagnostico, no muestra el botón. */
(function(){
  "use strict";
  const aviso = m => { try { if (typeof toast === "function") toast(m); } catch (e) {} };
  const hora = iso => { const d = new Date(iso); return isNaN(d) ? "" : d.toLocaleString("es-AR", {day: "2-digit", month: "2-digit", year: "numeric", hour: "2-digit", minute: "2-digit"}); };
  const compartible = () => typeof navigator.share === "function" && /Android|iPhone|iPad/i.test(navigator.userAgent);

  async function texto(){
    const D = await datosDiagnostico();
    const errores = (D.errores || []).slice().reverse().slice(0, 15);
    const alm = D.almacenamiento && typeof D.almacenamiento === "object" ? `${String(D.almacenamiento.usadoMB).replace(".", ",")} MB de ${D.almacenamiento.cuotaMB} MB` : "no disponible";
    return [
      "Informe de problemas de Lapacho",
      `Versión: ${D.version}`,
      `Fecha: ${hora(D.fecha)}`,
      `Navegador: ${D.navegador}`,
      `Pantalla: ${D.pantalla} · Idioma: ${D.idioma} · ${D.enLinea ? "con internet" : "sin internet"}`,
      `Espacio usado: ${alm}`,
      "",
      errores.length ? `Últimos errores (${errores.length}):` : "No hay errores registrados.",
      ...errores.map(x => `- ${hora(x.f)} · ${x.mod} · ${x.nivel === "error" ? "Error" : "Aviso"}${x.n > 1 ? ` (${x.n} veces)` : ""}: ${x.msg}`),
      "",
      "Qué estaba haciendo cuando falló: "
    ].join("\n");
  }

  async function compartir(){
    let t;
    try { t = await texto(); } catch (e) { aviso("No se pudo armar el informe."); return; }
    if (compartible()){
      try { await navigator.share({title: "Informe de problemas de Lapacho", text: t}); return; }
      catch (e) { if (e && e.name === "AbortError") return; }
    }
    try { await navigator.clipboard.writeText(t); aviso("Informe copiado. Pegalo en un mensaje y contá qué estabas haciendo."); }
    catch (e) { try { copyTextFallback(t); } catch (e2) { aviso("No se pudo copiar el informe."); } }
  }

  function sumar(){
    if (typeof datosDiagnostico !== "function") return;
    const P = document.getElementById("diag-panel"); if (!P) return;
    const ex = P.querySelector('[data-dg="exportar"]'); if (!ex || P.querySelector("[data-lp-informe]")) return;
    const b = document.createElement("button");
    b.type = "button"; b.className = "btn btn-sm"; b.dataset.lpInforme = "1";
    b.textContent = compartible() ? "Compartir el informe" : "Copiar el informe";
    b.addEventListener("click", compartir);
    ex.insertAdjacentElement("afterend", b);
  }
  let pendiente = false;
  new MutationObserver(() => { if (pendiente) return; pendiente = true; requestAnimationFrame(() => { pendiente = false; sumar(); }); }).observe(document.documentElement, {childList: true, subtree: true});
})();
