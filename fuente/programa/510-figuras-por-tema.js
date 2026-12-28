/* ============================================================
   Versión 82: figuras de acuerdo al tema
   Biblioteca propia de 24 figuras didácticas de Física (y el átomo, compartido con Química), dibujadas con código:
   sin conexión, sin IA y sin derechos de autor de terceros. Lapacho lee el tema, los contenidos y los saberes de la
   planificación y sugiere las que corresponden:
   - debajo del campo «Tema», con miniaturas y «Agregar» (siempre a la vista),
   - en la sección «Imágenes», con todas las que coinciden,
   - y al armar la planificación desde «Armá tu primera planificación», suma sola la que mejor coincide.
   Cada figura entra como imagen (kind "tema"): sale en la planificación, la ficha, Word, PDF y A4, con epígrafe.
   ============================================================ */
const FT_TINTA = "#1d2a24", FT_SUAVE = "#5b6762", FT_AZUL = "#245d9c", FT_ROJO = "#b3261e", FT_VERDE = "#1f6b52", FT_NARANJA = "#b36b00", FT_VIOLETA = "#6a49b8", FT_GRIS = "#8a948f";
const ftT = (x, y, s, o) => `<text x="${x}" y="${y}" font-size="${(o && o.fs) || 18}"${o && o.a ? ` text-anchor="${o.a}"` : ""}${o && o.b ? ' font-weight="700"' : ""} fill="${(o && o.c) || FT_TINTA}"${o && o.it ? ' font-style="italic"' : ""}>${esc(s)}</text>`;
function ftFlecha(x1, y1, x2, y2, c, w){
  const a = Math.atan2(y2 - y1, x2 - x1), L = 14 + (w || 3) * 1.5, s = 0.42;
  const bx = x2 - L * Math.cos(a), by = y2 - L * Math.sin(a);
  return `<line x1="${x1}" y1="${y1}" x2="${bx.toFixed(1)}" y2="${by.toFixed(1)}" stroke="${c}" stroke-width="${w || 3}" stroke-linecap="round"/><path d="M${x2} ${y2} L${(x2 - L * Math.cos(a - s)).toFixed(1)} ${(y2 - L * Math.sin(a - s)).toFixed(1)} L${(x2 - L * Math.cos(a + s)).toFixed(1)} ${(y2 - L * Math.sin(a + s)).toFixed(1)} Z" fill="${c}"/>`;
}
const ftSvg = (inner, h) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 ${h || 500}" font-family="Arial, Helvetica, sans-serif"><rect width="800" height="${h || 500}" fill="#ffffff"/>${inner}</svg>`;
/* gráfico con cuadrícula y números (versión 219): X y Y pasan de valores a puntos del dibujo */
function ftEjes(x, y, w, h, xm, xp, ym, yp, xl, yl){
  const X = v => +(x + v / xm * w).toFixed(1), Y = v => +(y + h - v / ym * h).toFixed(1); let o = "";
  for (let v = 0; v <= xm; v += xp) o += `<line x1="${X(v)}" y1="${y}" x2="${X(v)}" y2="${y + h}" stroke="#d9dfdc" stroke-width="1.5"/>${ftT(X(v), y + h + 24, v, {a:"middle", fs:17})}`;
  for (let v = 0; v <= ym; v += yp) o += `<line x1="${x}" y1="${Y(v)}" x2="${x + w}" y2="${Y(v)}" stroke="#d9dfdc" stroke-width="1.5"/>${v ? ftT(x - 9, Y(v) + 6, v, {a:"end", fs:17}) : ""}`;
  o += `<line x1="${x}" y1="${y + h}" x2="${x + w + 8}" y2="${y + h}" stroke="${FT_TINTA}" stroke-width="2.5"/><path d="M${x + w + 18} ${y + h} l-12 -6 v12z" fill="${FT_TINTA}"/><line x1="${x}" y1="${y + h}" x2="${x}" y2="${y - 8}" stroke="${FT_TINTA}" stroke-width="2.5"/><path d="M${x} ${y - 18} l-6 12 h12z" fill="${FT_TINTA}"/>${ftT(x + w + 16, y + h + 50, xl, {a:"end", b:true})}${ftT(x + 14, y - 10, yl, {b:true})}`;
  return {X, Y, o};
}
const ftCurva = (G, f, a, b, c) => { let d = ""; for (let i = 0; i <= 40; i++){ const t = a + (b - a) * i / 40; d += `${i ? "L" : "M"}${G.X(t)} ${G.Y(f(t))} `; } return `<path d="${d}" fill="none" stroke="${c}" stroke-width="4" stroke-linecap="round"/>`; };
const ftPuntos = (G, f, L, c) => L.map(t => `<circle cx="${G.X(t)}" cy="${G.Y(f(t))}" r="6" fill="#ffffff" stroke="${c}" stroke-width="3"/>`).join("");
const FIG_TEMA = [
  {id:"dcl", t:"Diagrama de cuerpo libre de un bloque que se arrastra sobre una mesa", k:/\bnewton|fuerza|\bdinamica|rozamiento|friccion|cuerpo libre|inercia|segunda ley|primera ley/, svg:() => ftSvg(`
    <rect x="60" y="330" width="490" height="22" fill="#d9cbb3"/><line x1="60" y1="330" x2="550" y2="330" stroke="${FT_TINTA}" stroke-width="2.5"/>
    <rect x="230" y="230" width="130" height="100" rx="6" fill="#e9f2ed" stroke="${FT_TINTA}" stroke-width="2.5"/>${ftT(255, 262, "5 kg", {fs:18, it:true})}
    ${ftFlecha(295, 280, 295, 447, FT_ROJO, 4)}${ftT(309, 442, "P (peso) = 49 N", {c:FT_ROJO, b:true})}
    ${ftFlecha(295, 280, 295, 113, FT_AZUL, 4)}${ftT(309, 128, "N (normal) = 49 N", {c:FT_AZUL, b:true})}
    ${ftFlecha(360, 280, 496, 280, FT_VERDE, 4)}${ftT(372, 264, "F (aplicada) = 40 N", {c:FT_VERDE, b:true, fs:17})}
    ${ftFlecha(230, 316, 179, 316, FT_NARANJA, 4)}${ftT(222, 296, "Fr (rozamiento) = 15 N", {c:FT_NARANJA, b:true, a:"end", fs:17})}
    ${ftFlecha(400, 190, 500, 190, FT_GRIS, 2.5)}${ftT(450, 176, "movimiento", {a:"middle", c:FT_SUAVE, fs:16})}
    <line x1="575" y1="80" x2="575" y2="440" stroke="#d9dfdc" stroke-width="2"/>
    ${ftT(595, 110, "En vertical", {b:true})}${ftT(595, 140, "N − P = 0", {fs:17})}${ftT(595, 166, "No sube ni baja.", {fs:16, c:FT_SUAVE})}
    ${ftT(595, 225, "En horizontal", {b:true})}${ftT(595, 255, "F − Fr = m · a", {fs:17})}${ftT(595, 283, "40 N − 15 N = 25 N", {fs:17})}${ftT(595, 311, "a = 25 N / 5 kg", {fs:17})}${ftT(595, 341, "a = 5 m/s²", {fs:18, b:true})}
    ${ftT(400, 485, "Las flechas están a escala: a más fuerza, flecha más larga.", {a:"middle", c:FT_SUAVE, fs:16})}`)},
  {id:"plano", t:"Fuerzas sobre un cuerpo apoyado en un plano inclinado", k:/plano inclinado|rampa|pendiente de una rampa/, svg:() => ftSvg(`
    <path d="M90 420 L710 420 L710 160 Z" fill="#efe7d8" stroke="${FT_TINTA}" stroke-width="2.5"/>
    <path d="M190 420 A100 100 0 0 0 186 392" fill="none" stroke="${FT_TINTA}" stroke-width="2"/>${ftT(205, 405, "α", {fs:22, it:true})}
    <g transform="translate(470 282) rotate(-22.75)"><rect x="-60" y="-70" width="120" height="70" rx="6" fill="#e9f2ed" stroke="${FT_TINTA}" stroke-width="2.5"/></g>
    ${ftFlecha(456, 252, 456, 400, FT_ROJO, 4)}${ftT(470, 392, "P", {c:FT_ROJO, b:true, fs:22})}
    ${ftFlecha(456, 252, 396, 109, FT_AZUL, 4)}${ftT(360, 120, "N", {c:FT_AZUL, b:true, fs:22})}
    ${ftFlecha(456, 252, 600, 192, FT_NARANJA, 4)}${ftT(610, 186, "Fr", {c:FT_NARANJA, b:true, fs:22})}
    ${ftT(90, 470, "P: peso · N: fuerza normal, perpendicular al plano · Fr: rozamiento, opuesto al deslizamiento", {fs:16, c:FT_SUAVE})}`)},
  {id:"mru", t:"MRU: gráficos de posición y de velocidad en función del tiempo", k:/\bmru\b|rectilineo uniforme|velocidad constante|cinematica|movimiento rectilineo/, svg:() => { const f = t => 2 + 3 * t, v = () => 3, P = ftEjes(60, 100, 290, 290, 4, 1, 16, 4, "t (s)", "x (m)"), Q = ftEjes(460, 100, 290, 290, 4, 1, 4, 1, "t (s)", "v (m/s)");
    return ftSvg(`${ftT(205, 40, "Posición en función del tiempo", {a:"middle", b:true})}${ftT(605, 40, "Velocidad en función del tiempo", {a:"middle", b:true})}
    ${P.o}${ftCurva(P, f, 0, 4, FT_VERDE)}${ftPuntos(P, f, [0, 1, 2, 3, 4], FT_VERDE)}${ftT(150, 180, "x = 2 m + 3 m/s · t", {fs:17, c:FT_VERDE, b:true, a:"middle"})}${ftT(74, 376, "x₀ = 2 m", {fs:16, c:FT_SUAVE})}
    <path d="M${Q.X(0)} ${Q.Y(0)} V${Q.Y(3)} H${Q.X(4)} V${Q.Y(0)} Z" fill="${FT_AZUL}" opacity=".13"/>${Q.o}${ftCurva(Q, v, 0, 4, FT_AZUL)}${ftPuntos(Q, v, [0, 1, 2, 3, 4], FT_AZUL)}
    ${ftT(605, 270, "área = desplazamiento", {a:"middle", fs:17, c:FT_AZUL, b:true})}${ftT(605, 296, "3 m/s · 4 s = 12 m", {a:"middle", fs:17, c:FT_AZUL})}
    ${ftT(400, 482, "En el MRU la velocidad no cambia: en cada segundo avanza la misma distancia.", {a:"middle", fs:17, c:FT_SUAVE})}`); }},
  {id:"mruv", t:"MRUV: gráficos de posición y de velocidad en función del tiempo", k:/\bmruv\b|uniformemente variado|aceleracion|acelerado|movimiento variado/, svg:() => { const f = t => 2 * t + t * t, v = t => 2 + 2 * t, P = ftEjes(60, 100, 290, 290, 4, 1, 24, 4, "t (s)", "x (m)"), Q = ftEjes(460, 100, 290, 290, 4, 1, 12, 2, "t (s)", "v (m/s)");
    return ftSvg(`${ftT(205, 40, "Posición en función del tiempo", {a:"middle", b:true})}${ftT(605, 40, "Velocidad en función del tiempo", {a:"middle", b:true})}
    ${P.o}${ftCurva(P, f, 0, 4, FT_VERDE)}${ftPuntos(P, f, [0, 1, 2, 3, 4], FT_VERDE)}${ftT(76, 170, "x = 2 m/s · t + 1 m/s² · t²", {fs:16, c:FT_VERDE, b:true})}
    ${Q.o}<path d="M${Q.X(2)} ${Q.Y(6)} H${Q.X(4)} V${Q.Y(10)}" fill="none" stroke="${FT_NARANJA}" stroke-width="2.5" stroke-dasharray="7 5"/>${ftCurva(Q, v, 0, 4, FT_AZUL)}${ftPuntos(Q, v, [0, 1, 2, 3, 4], FT_AZUL)}
    ${ftT(474, 170, "v = 2 m/s + 2 m/s² · t", {fs:16, c:FT_AZUL, b:true})}${ftT(474, 356, "v₀ = 2 m/s", {fs:16, c:FT_SUAVE})}
    ${ftT(742, 296, "a = Δv / Δt", {a:"end", fs:16, c:FT_NARANJA, b:true})}${ftT(742, 322, "= 4 m/s / 2 s = 2 m/s²", {a:"end", fs:16, c:FT_NARANJA, b:true})}
    ${ftT(400, 482, "Con aceleración constante, la velocidad cambia en forma lineal y la posición describe una parábola.", {a:"middle", fs:16, c:FT_SUAVE})}`); }},
  {id:"caida", t:"Caída libre: posición del cuerpo a intervalos iguales de tiempo", k:/caida libre|aceleracion de la gravedad|tiro vertical|gravedad\b/, svg:() => { const Y = m => +(62 + m * 4.75).toFixed(1), n = x => x.toFixed(1).replace(".", ","); let o = "";
    for (let m = 0; m <= 80; m += 10) o += `<line x1="92" y1="${Y(m)}" x2="250" y2="${Y(m)}" stroke="#d9dfdc" stroke-width="1.5"/>` + ftT(82, Y(m) + 6, m + " m", {a:"end", fs:16});
    o += `<line x1="92" y1="${Y(0)}" x2="92" y2="${Y(80)}" stroke="${FT_TINTA}" stroke-width="2.5"/>` + ftT(300, 32, "Tiempo", {b:true, a:"middle", fs:17}) + ftT(405, 32, "Caída", {b:true, a:"middle", fs:17}) + ftT(530, 32, "Velocidad", {b:true, a:"middle", fs:17});
    [0, 1, 2, 3, 4].forEach(t => { const d = 4.9 * t * t, y = Y(d); o += `<circle cx="170" cy="${y}" r="11" fill="${t ? "#e9f2ed" : FT_VERDE}" stroke="${FT_VERDE}" stroke-width="2.5"/>` + ftT(300, y + 6, t + " s", {fs:17, a:"middle"}) + ftT(405, y + 6, n(d) + " m", {fs:17, a:"middle"}) + ftT(530, y + 6, n(9.8 * t) + " m/s", {fs:17, a:"middle", c:FT_AZUL, b:true}) + (t && t < 4 ? ftFlecha(205, y, 205, y + t * 22, FT_AZUL, 3.5) : ""); });
    o += ftFlecha(690, 120, 690, 260, FT_ROJO, 4) + ftT(690, 100, "g = 9,8 m/s²", {c:FT_ROJO, b:true, a:"middle"}) + ftT(400, 484, "Sin aire: en cada segundo recorre más distancia y la velocidad aumenta 9,8 m/s.", {fs:17, c:FT_SUAVE, a:"middle"});
    return ftSvg(o); }},
  {id:"tiro", t:"Tiro oblicuo: trayectoria parabólica y componentes de la velocidad", k:/tiro oblicuo|proyectil|parabolico|tiro horizontal|lanzamiento/, svg:() => { const G = ftEjes(70, 130, 640, 240, 64, 8, 24, 8, "x (m)", "y (m)"), h = t => 19.6 * t - 4.9 * t * t, pt = t => [G.X(15 * t), G.Y(h(t))];
    let d = ""; for (let i = 0; i <= 40; i++){ const [x, y] = pt(i / 10); d += `${i ? "L" : "M"}${x} ${y} `; }
    let o = G.o + `<path d="${d}" fill="none" stroke="${FT_VERDE}" stroke-width="3" stroke-dasharray="9 6"/>`;
    [0, 1, 2, 3, 4].forEach(t => { const [x, y] = pt(t), vy = 19.6 - 9.8 * t; o += ftFlecha(x, y, x + 60, y, FT_AZUL, 3) + (t !== 2 ? ftFlecha(x, y, x, y - vy * 4, FT_ROJO, 3) : "") + `<circle cx="${x}" cy="${y}" r="8" fill="${FT_VERDE}"/>`; });
    o += ftT(370, 158, "altura máxima: 19,6 m a los 2 s", {a:"middle", fs:16, b:true}) + ftT(370, 222, "vᵧ = 0", {a:"middle", c:FT_ROJO, b:true, fs:16}) + ftT(203, 212, "1 s", {a:"end", fs:16}) + ftT(536, 206, "3 s", {fs:16});
    o += ftT(70, 46, "vₓ = 15 m/s: no cambia", {c:FT_AZUL, b:true}) + ftT(70, 74, "vᵧ = 19,6 m/s − 9,8 m/s² · t: cambia por la gravedad", {c:FT_ROJO, b:true}) + ftT(400, 480, "Cae a los 4 s: alcance = 15 m/s · 4 s = 60 m", {a:"middle", fs:17, c:FT_SUAVE});
    return ftSvg(o); }},
  {id:"tercera", t:"Tercera ley de Newton: fuerzas de acción y reacción", k:/tercera ley|accion y reaccion|interaccion entre cuerpos/, svg:() => ftSvg(`
    <line x1="60" y1="360" x2="740" y2="360" stroke="${FT_TINTA}" stroke-width="2.5"/>
    <rect x="200" y="240" width="170" height="120" rx="8" fill="#e9f2ed" stroke="${FT_TINTA}" stroke-width="2.5"/>${ftT(285, 310, "A", {a:"middle", b:true, fs:28})}
    <rect x="430" y="240" width="170" height="120" rx="8" fill="#efe7f7" stroke="${FT_TINTA}" stroke-width="2.5"/>${ftT(515, 310, "B", {a:"middle", b:true, fs:28})}
    ${ftFlecha(430, 200, 610, 200, FT_AZUL, 4)}${ftT(520, 186, "F de A sobre B", {a:"middle", c:FT_AZUL, b:true})}
    ${ftFlecha(370, 200, 190, 200, FT_ROJO, 4)}${ftT(280, 186, "F de B sobre A", {a:"middle", c:FT_ROJO, b:true})}
    ${ftT(400, 420, "Igual intensidad, igual dirección y sentidos opuestos.", {a:"middle"})}${ftT(400, 450, "Actúan sobre cuerpos distintos: no se anulan.", {a:"middle", c:FT_SUAVE, fs:16})}`)},
  {id:"energia", t:"Energía mecánica en un péndulo: potencial y cinética", k:/energia|potencial gravitatoria|cinetica|conservacion de la energia|pendulo|trabajo mecanico/, svg:() => { const L = 210, O = [400, 34], A = [-45, -31.4, 0, 31.4, 45], EP = [5, 2.5, 0, 2.5, 5], N = ["A", "B", "C", "D", "E"];
    const q = g => [+(O[0] + L * Math.sin(g * Math.PI / 180)).toFixed(1), +(O[1] + L * Math.cos(g * Math.PI / 180)).toFixed(1)], e1 = q(-45), e2 = q(45), num = v => String(v).replace(".", ",");
    let o = `<line x1="320" y1="34" x2="480" y2="34" stroke="${FT_TINTA}" stroke-width="5"/><path d="M${e1[0]} ${e1[1]} A${L} ${L} 0 0 0 ${e2[0]} ${e2[1]}" fill="none" stroke="${FT_GRIS}" stroke-width="1.5" stroke-dasharray="3 5"/>`;
    A.forEach((g, i) => { const [x, y] = q(g); o += `<line x1="400" y1="34" x2="${x}" y2="${y}" stroke="${i ? FT_GRIS : FT_TINTA}" stroke-width="2"${i ? ' stroke-dasharray="6 5"' : ""}/><circle cx="${x}" cy="${y}" r="17" fill="${i ? "#e9f2ed" : FT_VERDE}" stroke="${FT_VERDE}" stroke-width="2.5"/>${ftT(x, y + 6, N[i], {a:"middle", b:true, fs:17, c: i ? FT_TINTA : "#ffffff"})}`; });
    o += `<line x1="150" y1="${e1[1]}" x2="230" y2="${e1[1]}" stroke="${FT_AZUL}" stroke-width="1.5" stroke-dasharray="5 4"/><line x1="150" y1="244" x2="376" y2="244" stroke="${FT_AZUL}" stroke-width="1.5" stroke-dasharray="5 4"/><line x1="165" y1="${e1[1]}" x2="165" y2="244" stroke="${FT_AZUL}" stroke-width="3"/>${ftT(155, 218, "h = 0,51 m", {a:"end", fs:16, c:FT_AZUL, b:true})}${ftT(30, 60, "Masa: 1 kg", {fs:17})}`;
    N.forEach((n, i) => { const x = 90 + i * 135, p = EP[i] * 20, c = 100 - p; o += (p ? `<rect x="${x}" y="${420 - p}" width="80" height="${p}" fill="${FT_AZUL}"/>${ftT(x + 40, 426 - p / 2, num(EP[i]) + " J", {a:"middle", b:true, fs:16, c:"#ffffff"})}` : "") + (c ? `<rect x="${x}" y="320" width="80" height="${c}" fill="${FT_NARANJA}"/>${ftT(x + 40, 326 + c / 2, num(5 - EP[i]) + " J", {a:"middle", b:true, fs:16, c:"#ffffff"})}` : "") + ftT(x + 40, 442, n, {a:"middle", b:true}); });
    o += `<line x1="70" y1="420" x2="730" y2="420" stroke="${FT_TINTA}" stroke-width="2"/><rect x="600" y="52" width="16" height="16" fill="${FT_AZUL}"/>${ftT(624, 66, "Energía potencial", {fs:16})}<rect x="600" y="80" width="16" height="16" fill="${FT_NARANJA}"/>${ftT(624, 94, "Energía cinética", {fs:16})}`;
    return ftSvg(o + ftT(400, 482, "Sin rozamiento, en todos los puntos la suma es la misma: 5 J.", {a:"middle", fs:17, c:FT_SUAVE}), 500); }},
  {id:"palanca", t:"Palanca: punto de apoyo, potencia y resistencia", k:/palanca|maquinas simples|momento de una fuerza|torque|equilibrio de rotacion/, svg:() => ftSvg(`
    <path d="M400 330 L360 400 L440 400 Z" fill="#d9cbb3" stroke="${FT_TINTA}" stroke-width="2.5"/>${ftT(400, 430, "apoyo", {a:"middle", c:FT_SUAVE, fs:16})}
    <rect x="110" y="316" width="580" height="14" rx="4" fill="#c9a46a" stroke="${FT_TINTA}" stroke-width="2"/>
    <rect x="140" y="250" width="70" height="66" fill="#efe7f7" stroke="${FT_TINTA}" stroke-width="2"/>${ftFlecha(175, 260, 175, 200 + 160, FT_ROJO, 4)}${ftT(120, 240, "R (resistencia)", {c:FT_ROJO, b:true})}
    ${ftFlecha(650, 230, 650, 312, FT_VERDE, 4)}${ftT(570, 215, "F (potencia)", {c:FT_VERDE, b:true})}
    <path d="M175 370 L400 370" stroke="${FT_ROJO}" stroke-width="2" stroke-dasharray="6 4"/>${ftT(287, 392, "brazo de la resistencia", {a:"middle", fs:15, c:FT_ROJO})}
    <path d="M400 290 L650 290" stroke="${FT_VERDE}" stroke-width="2" stroke-dasharray="6 4"/>${ftT(525, 282, "brazo de la potencia", {a:"middle", fs:15, c:FT_VERDE})}
    ${ftT(400, 475, "En equilibrio: F · brazo de F = R · brazo de R", {a:"middle", b:true})}`)},
  {id:"arquimedes", t:"Principio de Arquímedes: peso y empuje sobre un cuerpo sumergido", k:/arquimedes|empuje|flotacion|\bflota|\bfluidos?\b|hidrostatica|\bpresion|\bdensidad/, svg:() => ftSvg(`
    <path d="M60 110 L60 430 L440 430 L440 110" fill="none" stroke="${FT_TINTA}" stroke-width="3"/><rect x="62" y="150" width="376" height="278" fill="#cfe3f5"/>
    <path d="M62 150 q24 -8 47 0 t47 0 t47 0 t47 0 t47 0 t47 0 t47 0 t47 0" fill="none" stroke="${FT_AZUL}" stroke-width="2"/>
    <rect x="190" y="240" width="120" height="90" rx="6" fill="#e9f2ed" stroke="${FT_TINTA}" stroke-width="2.5"/>${ftT(198, 262, "2 L", {fs:16, it:true})}${ftT(302, 262, "1,5 kg", {fs:16, it:true, a:"end"})}
    ${ftFlecha(250, 285, 250, 388, FT_ROJO, 4)}${ftT(264, 384, "P = 14,7 N", {c:FT_ROJO, b:true})}
    ${ftFlecha(250, 285, 250, 148, FT_AZUL, 4)}${ftT(264, 196, "E = 19,6 N", {c:FT_AZUL, b:true})}
    ${ftT(480, 130, "Peso", {b:true, c:FT_ROJO})}${ftT(480, 158, "P = m · g", {fs:17})}${ftT(480, 184, "P = 1,5 kg · 9,8 m/s² = 14,7 N", {fs:17})}
    ${ftT(480, 236, "Empuje", {b:true, c:FT_AZUL})}${ftT(480, 264, "E = ρ · g · V", {fs:17})}${ftT(480, 290, "V: volumen de líquido desalojado", {fs:16, c:FT_SUAVE})}${ftT(480, 318, "1 000 kg/m³ · 9,8 m/s² · 0,002 m³", {fs:17})}${ftT(480, 344, "E = 19,6 N", {fs:17})}
    ${ftT(480, 398, "E > P: el cuerpo sube", {b:true, c:FT_VERDE})}
    ${ftT(400, 480, "Si E > P el cuerpo sube y flota; si E < P, se hunde; si son iguales, queda entre dos aguas.", {a:"middle", fs:16, c:FT_SUAVE})}`)},
  {id:"calor", t:"Formas de transmisión del calor: conducción, convección y radiación", k:/calor|conduccion|conveccion|radiacion termica|transmision del calor|transferencia de energia|termico/, svg:() => ftSvg(`
    ${ftT(135, 50, "Conducción", {a:"middle", b:true})}${ftT(400, 50, "Convección", {a:"middle", b:true})}${ftT(665, 50, "Radiación", {a:"middle", b:true})}
    <rect x="40" y="200" width="190" height="22" rx="4" fill="#9aa6a1" stroke="${FT_TINTA}" stroke-width="2"/><path d="M60 270 q10 -30 20 -40 q0 25 12 30 q4 -18 14 -24 q6 28 -6 34 Z" fill="${FT_NARANJA}"/>
    ${ftFlecha(90, 190, 210, 190, FT_ROJO, 3)}${ftT(135, 160, "por contacto", {a:"middle", fs:15, c:FT_SUAVE})}
    <path d="M320 140 L320 300 L480 300 L480 140" fill="none" stroke="${FT_TINTA}" stroke-width="3"/><rect x="322" y="160" width="156" height="138" fill="#cfe3f5"/>
    <path d="M400 280 C350 280 350 180 400 180 C450 180 450 280 400 280" fill="none" stroke="${FT_ROJO}" stroke-width="3"/><path d="M394 180 l12 -6 v12z" fill="${FT_ROJO}"/>
    <path d="M370 340 q10 -30 20 -40 q0 25 12 30 q4 -18 14 -24 q6 28 -6 34 Z" fill="${FT_NARANJA}"/>${ftT(400, 380, "el fluido circula", {a:"middle", fs:15, c:FT_SUAVE})}
    <circle cx="600" cy="200" r="34" fill="#f2b84b"/>${[0, 1, 2].map(i => `<path d="M645 ${180 + i * 20} q15 -8 30 0 t30 0 t30 0" fill="none" stroke="${FT_NARANJA}" stroke-width="3"/>`).join("")}
    ${ftT(665, 300, "sin necesidad de", {a:"middle", fs:15, c:FT_SUAVE})}${ftT(665, 320, "un medio material", {a:"middle", fs:15, c:FT_SUAVE})}
    ${ftT(400, 460, "El calor pasa siempre del cuerpo más caliente al más frío.", {a:"middle"})}`)},
  {id:"termometro", t:"Escalas de temperatura: Celsius, Kelvin y Fahrenheit", k:/temperatura|termometro|celsius|kelvin|fahrenheit|escalas? termometric/, svg:() => { const F = [[100, 120], [60, 200], [0, 320]], term = (x, nom, v) => `<rect x="${x - 14}" y="80" width="28" height="300" rx="14" fill="#ffffff" stroke="${FT_TINTA}" stroke-width="2.5"/><circle cx="${x}" cy="395" r="26" fill="${FT_ROJO}"/><rect x="${x - 6}" y="200" width="12" height="190" fill="${FT_ROJO}"/>
      ${F.map(([, y], i) => `<rect x="${x + 22}" y="${y - 14}" width="82" height="28" fill="#ffffff"/><line x1="${x + 14}" y1="${y}" x2="${x + 24}" y2="${y}" stroke="${FT_TINTA}" stroke-width="2"/>${ftT(x + 30, y + 6, v[i], {b:true, c: i === 1 ? FT_ROJO : FT_TINTA})}`).join("")}${ftT(x, 452, nom, {a:"middle", b:true})}`;
    return ftSvg(`${F.map(([, y]) => `<line x1="130" y1="${y}" x2="770" y2="${y}" stroke="${FT_GRIS}" stroke-width="1.5" stroke-dasharray="6 6"/>`).join("")}${term(220, "Celsius", ["100 °C", "60 °C", "0 °C"])}${term(440, "Kelvin", ["373 K", "333 K", "273 K"])}${term(650, "Fahrenheit", ["212 °F", "140 °F", "32 °F"])}
      ${ftT(20, 116, "ebullición", {fs:16, c:FT_SUAVE})}${ftT(20, 136, "del agua", {fs:16, c:FT_SUAVE})}${ftT(20, 196, "esta", {fs:16, c:FT_ROJO})}${ftT(20, 216, "temperatura", {fs:16, c:FT_ROJO})}${ftT(20, 316, "fusión", {fs:16, c:FT_SUAVE})}${ftT(20, 336, "del hielo", {fs:16, c:FT_SUAVE})}${ftT(400, 490, "T(K) = T(°C) + 273   ·   T(°F) = 1,8 · T(°C) + 32", {a:"middle", fs:17, c:FT_SUAVE})}`, 500); }},
  {id:"f220-calentam", t:"Curva de calentamiento del agua: la temperatura no cambia mientras cambia de estado", k:/cambios? de estado|calor latente|calorimetr|calor especifico/, svg:() => { const G = ftEjes(80, 70, 640, 330, 3200, 400, 120, 20, "calor entregado (kJ)", "temperatura (°C)"), P = [[0, 0], [334, 0], [753, 100], [3010, 100], [3050, 120]], C = [FT_AZUL, FT_ROJO, FT_NARANJA, FT_ROJO];
    let o = G.o; P.slice(1).forEach((p, i) => { o += `<line x1="${G.X(P[i][0])}" y1="${G.Y(P[i][1])}" x2="${G.X(p[0])}" y2="${G.Y(p[1])}" stroke="${C[i]}" stroke-width="5" stroke-linecap="round"/>`; });
    o += ftT(170, 390, "se funde: 334 kJ", {b:true, fs:17, c:FT_AZUL}) + ftT(210, 270, "agua líquida: sube 1 °C", {b:true, fs:17, c:FT_ROJO}) + ftT(210, 293, "cada 4,19 kJ", {fs:17, c:FT_ROJO}) + ftT(455, 152, "hierve: 2 257 kJ y sigue a 100 °C", {a:"middle", b:true, fs:17, c:FT_NARANJA}) + ftT(676, 92, "vapor", {a:"end", b:true, fs:17, c:FT_ROJO});
    return ftSvg(o + ftT(400, 485, "1 kg de hielo a 0 °C, a presión normal: en los tramos horizontales el calor se usa para cambiar de estado.", {a:"middle", fs:15, c:FT_SUAVE}), 500); }},
  {id:"estados", t:"Estados de la materia y cambios de estado", k:/estados de (la )?materia|cambios? de estado|fusion|evaporacion|vaporizacion|condensacion|solidificacion|sublimacion|modelo de particulas|particulas/, svg:() => { const caja = (x, y, tipo, nom) => { let p = ""; if (tipo === 0){ for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) p += `<circle cx="${x + 22 + i * 22}" cy="${y + 22 + j * 22}" r="9" fill="${FT_AZUL}"/>`; } else if (tipo === 1){ [[20, 70], [44, 80], [70, 72], [96, 78], [30, 46], [58, 50], [86, 52], [40, 94], [66, 96], [92, 98], [18, 96]].forEach(([a, b]) => { p += `<circle cx="${x + a}" cy="${y + b}" r="9" fill="${FT_AZUL}"/>`; }); } else { [[20, 22], [80, 30], [50, 64], [98, 90], [24, 100], [70, 108]].forEach(([a, b]) => { p += `<circle cx="${x + a}" cy="${y + b}" r="9" fill="${FT_AZUL}"/>`; }); }
      return `<rect x="${x}" y="${y}" width="120" height="120" rx="8" fill="#f4f8fb" stroke="${FT_TINTA}" stroke-width="2"/>${p}${ftT(x + 60, y + 146, nom, {a:"middle", b:true})}`; };
    return ftSvg(`${caja(60, 300, 0, "Sólido")}${caja(340, 40, 1, "Líquido")}${caja(620, 300, 2, "Gaseoso")}
      ${ftFlecha(190, 330, 330, 150, FT_ROJO, 3)}${ftT(200, 220, "fusión", {c:FT_ROJO, b:true})}${ftFlecha(345, 175, 205, 355, FT_AZUL, 3)}${ftT(285, 300, "solidificación", {c:FT_AZUL, b:true})}
      ${ftFlecha(470, 150, 610, 330, FT_ROJO, 3)}${ftT(560, 215, "vaporización", {c:FT_ROJO, b:true})}${ftFlecha(605, 355, 465, 175, FT_AZUL, 3)}${ftT(445, 300, "condensación", {c:FT_AZUL, b:true})}
      ${ftFlecha(190, 400, 610, 400, FT_ROJO, 3)}${ftT(400, 390, "sublimación", {a:"middle", c:FT_ROJO, b:true})}${ftFlecha(610, 425, 190, 425, FT_AZUL, 3)}${ftT(400, 452, "sublimación inversa", {a:"middle", c:FT_AZUL, b:true})}
      ${ftT(400, 492, "Rojo: absorbe energía · Azul: libera energía", {a:"middle", fs:15, c:FT_SUAVE})}`, 500); }},
  {id:"seriepar", t:"Lámparas conectadas en serie y en paralelo", k:/\bserie\b|paralelo|asociacion de resistencias|resistencias en/, svg:() => { const lamp = (x, y) => `<circle cx="${x}" cy="${y}" r="20" fill="#fff7d6" stroke="${FT_TINTA}" stroke-width="2.5"/><path d="M${x - 14} ${y - 14} L${x + 14} ${y + 14} M${x + 14} ${y - 14} L${x - 14} ${y + 14}" stroke="${FT_TINTA}" stroke-width="2.5"/>`;
    const pila = (x, y) => `<rect x="${x - 20}" y="${y - 30}" width="40" height="60" fill="#ffffff"/><line x1="${x - 18}" y1="${y - 8}" x2="${x + 18}" y2="${y - 8}" stroke="${FT_TINTA}" stroke-width="3.5"/><line x1="${x - 10}" y1="${y + 8}" x2="${x + 10}" y2="${y + 8}" stroke="${FT_TINTA}" stroke-width="6"/>`;
    return ftSvg(`${ftT(200, 50, "En serie", {a:"middle", b:true})}${ftT(600, 50, "En paralelo", {a:"middle", b:true})}
      <path d="M60 120 L340 120 L340 360 L60 360 Z" fill="none" stroke="${FT_TINTA}" stroke-width="3"/>${pila(60, 240)}${lamp(150, 120)}${lamp(250, 120)}
      ${ftT(200, 410, "Un solo camino: la misma corriente", {a:"middle", fs:15, c:FT_SUAVE})}${ftT(200, 432, "pasa por las dos lámparas.", {a:"middle", fs:15, c:FT_SUAVE})}
      <path d="M460 120 L740 120 L740 360 L460 360 Z M600 120 L600 360" fill="none" stroke="${FT_TINTA}" stroke-width="3"/>${pila(460, 240)}${lamp(600, 240)}${lamp(740, 240)}
      ${ftT(600, 410, "Cada lámpara tiene su propio camino:", {a:"middle", fs:15, c:FT_SUAVE})}${ftT(600, 432, "si una se quema, la otra sigue encendida.", {a:"middle", fs:15, c:FT_SUAVE})}`); }},
  {id:"circuito", t:"Circuito eléctrico simple: pila, interruptor y lámpara", k:/circuito|corriente electrica|pila|bateria|lampara|resistencia electrica|ley de ohm|electricidad|tension electrica|intensidad de corriente/, svg:() => { const pila = (x, y) => `<rect x="${x - 26}" y="${y - 11}" width="52" height="22" fill="#ffffff"/><line x1="${x - 25}" y1="${y - 11}" x2="${x + 25}" y2="${y - 11}" stroke="${FT_TINTA}" stroke-width="4"/><line x1="${x - 14}" y1="${y + 11}" x2="${x + 14}" y2="${y + 11}" stroke="${FT_TINTA}" stroke-width="7"/>`;
    const lamp = (x, y, on) => `${on ? [-60, -30, 0, 30, 60].map(g => { const a = g * Math.PI / 180, c = Math.cos(a), s = Math.sin(a); return `<line x1="${(x + 40 * c).toFixed(1)}" y1="${(y + 40 * s).toFixed(1)}" x2="${(x + 56 * c).toFixed(1)}" y2="${(y + 56 * s).toFixed(1)}" stroke="#d97706" stroke-width="3.5" stroke-linecap="round"/>`; }).join("") : ""}<circle cx="${x}" cy="${y}" r="30" fill="${on ? "#ffe27a" : "#ffffff"}" stroke="${FT_TINTA}" stroke-width="3"/><path d="M${x - 21} ${y - 21} L${x + 21} ${y + 21} M${x + 21} ${y - 21} L${x - 21} ${y + 21}" stroke="${FT_TINTA}" stroke-width="3"/>`;
    const llave = (x, y, on) => `<rect x="${x - 32}" y="${y - 6}" width="64" height="12" fill="#ffffff"/><circle cx="${x - 32}" cy="${y}" r="6" fill="${FT_TINTA}"/><circle cx="${x + 32}" cy="${y}" r="6" fill="${FT_TINTA}"/><line x1="${x - 32}" y1="${y}" x2="${x + (on ? 32 : 24)}" y2="${on ? y : y - 32}" stroke="${FT_TINTA}" stroke-width="4"/>`;
    return ftSvg(`${ftT(250, 44, "Interruptor cerrado: circula corriente", {a:"middle", b:true})}<path d="M100 120 H400 V340 H100 Z" fill="none" stroke="${FT_TINTA}" stroke-width="3.5"/>${pila(100, 230)}${lamp(400, 230, true)}${llave(250, 120, true)}
    ${ftT(64, 226, "+", {fs:22, b:true, a:"middle"})}${ftT(64, 254, "−", {fs:22, b:true, a:"middle"})}${ftT(140, 224, "pila", {fs:17})}${ftT(140, 246, "9 V", {fs:17, b:true})}${ftT(355, 224, "lámpara", {fs:17, a:"end"})}${ftT(355, 246, "45 Ω", {fs:17, b:true, a:"end"})}${ftT(250, 98, "interruptor", {a:"middle", fs:17})}
    ${ftFlecha(130, 104, 190, 104, FT_ROJO, 3)}${ftFlecha(290, 356, 210, 356, FT_ROJO, 3)}${ftT(250, 386, "sentido convencional de la corriente (de + a −)", {a:"middle", c:FT_ROJO, fs:16})}
    ${ftT(650, 44, "Abierto: no circula", {a:"middle", b:true})}<path d="M570 150 H730 V310 H570 Z" fill="none" stroke="${FT_TINTA}" stroke-width="3.5"/>${pila(570, 230)}${lamp(730, 230, false)}${llave(650, 150, false)}${ftT(650, 352, "La lámpara queda apagada.", {a:"middle", fs:16, c:FT_SUAVE})}
    ${ftT(400, 440, "Ley de Ohm: I = V / R = 9 V / 45 Ω = 0,2 A", {a:"middle", b:true})}${ftT(400, 474, "La corriente es la misma en todo el circuito: no se gasta en la lámpara.", {a:"middle", fs:16, c:FT_SUAVE})}`); }},
  {id:"f220-ohm", t:"Ley de Ohm: corriente según la tensión en dos resistencias", k:/ley de ohm|resistencias? (electrica|en serie|en paralelo)|asociacion de resistencias/, svg:() => { const G = ftEjes(80, 70, 620, 330, 12, 2, 120, 20, "V (V)", "I (mA)"), A = v => 10 * v, B = v => 5 * v, L = [0, 3, 6, 9, 12];
    return ftSvg(`${G.o}<path d="M${G.X(6)} ${G.Y(0)} V${G.Y(60)} H${G.X(0)}" fill="none" stroke="${FT_NARANJA}" stroke-width="2" stroke-dasharray="7 5"/>${ftCurva(G, A, 0, 12, FT_VERDE)}${ftPuntos(G, A, L, FT_VERDE)}${ftCurva(G, B, 0, 12, FT_AZUL)}${ftPuntos(G, B, L, FT_AZUL)}
    ${ftT(480, 130, "R = 100 Ω", {a:"end", b:true, c:FT_VERDE})}${ftT(560, 300, "R = 200 Ω", {b:true, c:FT_AZUL})}${ftT(100, 172, "R = V / I = 6 V / 0,06 A = 100 Ω", {fs:17, b:true, c:FT_NARANJA})}
    ${ftT(400, 485, "La recta pasa por cero: si se duplica la tensión, se duplica la corriente. A mayor resistencia, menos corriente.", {a:"middle", fs:15, c:FT_SUAVE})}`, 500); }},
  {id:"cargas", t:"Cargas eléctricas y líneas de campo eléctrico", k:/carga electrica|cargas electricas|electrostatica|campo electrico|coulomb|electrizacion/, svg:() => { const rad = (x, y, sale, c) => { let o = ""; for (let i = 0; i < 12; i++){ const a = i * Math.PI / 6, x1 = x + 34 * Math.cos(a), y1 = y + 34 * Math.sin(a), x2 = x + 140 * Math.cos(a), y2 = y + 140 * Math.sin(a); o += sale ? ftFlecha(x1, y1, x2, y2, c, 2.5) : ftFlecha(x2, y2, x1, y1, c, 2.5); } return o; };
    return ftSvg(`${rad(220, 240, true, FT_ROJO)}<circle cx="220" cy="240" r="28" fill="${FT_ROJO}"/>${ftT(220, 250, "+", {a:"middle", fs:30, b:true, c:"#ffffff"})}
      ${rad(580, 240, false, FT_AZUL)}<circle cx="580" cy="240" r="28" fill="${FT_AZUL}"/>${ftT(580, 250, "−", {a:"middle", fs:30, b:true, c:"#ffffff"})}
      ${ftT(220, 425, "Carga positiva: las líneas salen", {a:"middle", fs:16})}${ftT(580, 425, "Carga negativa: las líneas entran", {a:"middle", fs:16})}
      ${ftT(400, 470, "Cargas de igual signo se repelen; de distinto signo se atraen.", {a:"middle", fs:16, c:FT_SUAVE})}`); }},
  {id:"espectro", t:"Espectro electromagnético", k:/espectro|electromagnetic|rayos x|infrarroj|ultraviolet|microondas|ondas de radio|radiacion electromagnetica/, svg:() => { const B = [["Radio", "#8a948f"], ["Microondas", "#6f7f78"], ["Infrarrojo", "#b3261e"], ["Visible", "url(#vis)"], ["Ultravioleta", "#6a49b8"], ["Rayos X", "#3c4a9a"], ["Gamma", "#1d2a24"]];
    let o = `<defs><linearGradient id="vis"><stop offset="0" stop-color="#d7263d"/><stop offset=".2" stop-color="#f28c28"/><stop offset=".4" stop-color="#f2d22e"/><stop offset=".6" stop-color="#3bb273"/><stop offset=".8" stop-color="#2e86de"/><stop offset="1" stop-color="#7b3fe4"/></linearGradient></defs>`;
    B.forEach(([n, c], i) => { const x = 40 + i * 103; o += `<rect x="${x}" y="200" width="100" height="70" fill="${c}"/>${ftT(x + 50, 300, n, {a:"middle", fs:15, b:true})}`; });
    let d = "", fase = 0; for (let i = 0; i <= 720; i++){ const x = 40 + i, f = 0.03 + (i / 720) ** 2 * 0.55; fase += f; d += `${i ? "L" : "M"}${x} ${(140 + 40 * Math.sin(fase)).toFixed(1)} `; }
    o += `<path d="${d}" fill="none" stroke="${FT_AZUL}" stroke-width="2.5"/>${ftFlecha(60, 370, 740, 370, FT_TINTA, 2.5)}${ftT(400, 400, "mayor frecuencia y energía · menor longitud de onda", {a:"middle", fs:16})}${ftT(400, 460, "La luz visible es una parte muy pequeña del espectro.", {a:"middle", fs:16, c:FT_SUAVE})}`;
    return ftSvg(o); }},
  {id:"iman", t:"Imán de barra y líneas de campo magnético", k:/\biman|\bimanes|\bmagnetismo|\bmagnetic|\bbrujula|\belectroiman|campo magnetico/, svg:() => { let o = `<rect x="280" y="215" width="120" height="70" fill="${FT_ROJO}"/><rect x="400" y="215" width="120" height="70" fill="${FT_AZUL}"/>${ftT(340, 260, "N", {a:"middle", fs:30, b:true, c:"#ffffff"})}${ftT(460, 260, "S", {a:"middle", fs:30, b:true, c:"#ffffff"})}`;
    [40, 80, 125, 175].forEach(h => { o += `<path d="M282 250 C200 ${250 - h * 1.4} 600 ${250 - h * 1.4} 518 250" fill="none" stroke="${FT_GRIS}" stroke-width="2.2"/><path d="M282 250 C200 ${250 + h * 1.4} 600 ${250 + h * 1.4} 518 250" fill="none" stroke="${FT_GRIS}" stroke-width="2.2"/>`; const yT = 250 - h * 1.05, yB = 250 + h * 1.05; o += `<path d="M406 ${yT} l-12 -6 v12z" fill="${FT_TINTA}"/><path d="M406 ${yB} l-12 -6 v12z" fill="${FT_TINTA}"/>`; });
    o += ftT(400, 470, "Por fuera del imán, las líneas van del polo norte al polo sur.", {a:"middle", fs:16, c:FT_SUAVE});
    return ftSvg(o); }},
  {id:"onda", t:"Onda transversal: amplitud y longitud de onda", k:/\bondas?\b|amplitud|longitud de onda|frecuencia|periodo de una onda|transversal/, svg:() => { const X = m => 70 + m * 80, Y = m => 240 - m * 160; let d = "", o = ""; for (let i = 0; i <= 200; i++){ const m = i / 25; d += `${i ? "L" : "M"}${X(m).toFixed(1)} ${Y(0.5 * Math.sin(m * Math.PI / 2)).toFixed(1)} `; }
    for (let m = 0; m <= 8; m++) o += `<line x1="${X(m)}" y1="140" x2="${X(m)}" y2="340" stroke="#d9dfdc" stroke-width="1.5"/>${ftT(X(m), 364, m, {a:"middle", fs:17})}`;
    [[0.5, "0,5"], [0, "0"], [-0.5, "−0,5"]].forEach(([v, t]) => { o += `<line x1="70" y1="${Y(v)}" x2="710" y2="${Y(v)}" stroke="${v ? "#d9dfdc" : FT_TINTA}" stroke-width="${v ? 1.5 : 2}"/>${ftT(60, Y(v) + 6, t, {a:"end", fs:17})}`; });
    return ftSvg(`${o}<line x1="70" y1="130" x2="70" y2="340" stroke="${FT_TINTA}" stroke-width="2"/><path d="${d}" fill="none" stroke="${FT_AZUL}" stroke-width="4"/>
      ${ftT(70, 110, "y (m)", {a:"middle", b:true, fs:17})}${ftT(718, 390, "x (m)", {a:"end", b:true, fs:17})}
      <path d="M150 156 V112 M470 156 V112" stroke="${FT_ROJO}" stroke-width="1.5" stroke-dasharray="4 4"/><line x1="160" y1="116" x2="460" y2="116" stroke="${FT_ROJO}" stroke-width="2.5"/><path d="M150 116 l13 -6 v12z M470 116 l-13 -6 v12z" fill="${FT_ROJO}"/>${ftT(310, 102, "λ = 4 m (longitud de onda)", {a:"middle", c:FT_ROJO, b:true})}
      ${ftFlecha(150, 240, 150, 164, FT_VERDE, 3)}${ftT(150, 264, "A = 0,5 m", {a:"middle", c:FT_VERDE, b:true, fs:17})}${ftT(560, 156, "cresta", {fs:17, c:FT_SUAVE})}<line x1="554" y1="151" x2="486" y2="157" stroke="${FT_SUAVE}" stroke-width="1.5"/>${ftT(400, 332, "valle", {fs:17, c:FT_SUAVE})}<line x1="394" y1="327" x2="324" y2="322" stroke="${FT_SUAVE}" stroke-width="1.5"/>
      ${ftT(400, 436, "v = λ · f = 4 m · 0,5 Hz = 2 m/s", {a:"middle", b:true})}${ftT(400, 470, "Con 0,5 Hz pasa una cresta cada 2 s. La onda avanza; el agua solo sube y baja.", {a:"middle", fs:16, c:FT_SUAVE})}`); }},
  {id:"f220-hooke", t:"Ley de Hooke: fuerza y estiramiento de un resorte", k:/hooke|\bresortes?\b|fuerza elastica|dinamometro/, svg:() => { const G = ftEjes(450, 90, 290, 300, 10, 2, 5, 1, "estiramiento (cm)", "F (N)"), f = x => 0.5 * x;
    const res = (x, est, txt) => { const L = 90 + est * 14; let d = `M${x} 90 `; for (let i = 0; i < 12; i++) d += `L${x + (i % 2 ? -14 : 14)} ${(90 + (i + 0.5) * L / 12).toFixed(1)} `; d += `L${x} ${90 + L}`; return `<path d="${d}" fill="none" stroke="${FT_TINTA}" stroke-width="2.5" stroke-linejoin="round"/>${txt ? `<rect x="${x - 26}" y="${90 + L}" width="52" height="40" rx="4" fill="#e9f2ed" stroke="${FT_TINTA}" stroke-width="2"/>${ftT(x, 116 + L, txt, {a:"middle", b:true, fs:17})}` : ""}`; };
    return ftSvg(`<rect x="40" y="74" width="330" height="16" fill="#d9cbb3" stroke="${FT_TINTA}" stroke-width="1.5"/><line x1="60" y1="180" x2="370" y2="180" stroke="${FT_GRIS}" stroke-width="1.5" stroke-dasharray="6 5"/>${res(90, 0, "")}${res(200, 4, "2 N")}${res(310, 8, "4 N")}
    <line x1="238" y1="180" x2="238" y2="236" stroke="${FT_AZUL}" stroke-width="3"/>${ftT(246, 214, "4 cm", {b:true, c:FT_AZUL, fs:17})}<line x1="348" y1="180" x2="348" y2="292" stroke="${FT_AZUL}" stroke-width="3"/>${ftT(356, 242, "8 cm", {b:true, c:FT_AZUL, fs:17})}${ftT(90, 212, "sin carga", {a:"middle", fs:16, c:FT_SUAVE})}
    ${G.o}${ftCurva(G, f, 0, 10, FT_VERDE)}${ftPuntos(G, f, [0, 2, 4, 6, 8, 10], FT_VERDE)}${ftT(466, 136, "k = 2 N / 0,04 m", {b:true, c:FT_VERDE, fs:17})}${ftT(466, 162, "k = 50 N/m", {b:true, c:FT_VERDE, fs:17})}
    ${ftT(400, 484, "F = k · x: con el doble de fuerza, el resorte se estira el doble (si no se lo fuerza de más).", {a:"middle", fs:16, c:FT_SUAVE})}`, 500); }},
  {id:"sonido", t:"Onda longitudinal (sonido): compresiones y rarefacciones", k:/sonido|longitudinal|acustica|ondas sonoras/, svg:() => { let o = ""; for (let i = 0; i < 70; i++){ const x = 70 + i * 9.5 + 18 * Math.sin(i / 70 * 6 * Math.PI); o += `<line x1="${x.toFixed(1)}" y1="160" x2="${x.toFixed(1)}" y2="300" stroke="${FT_AZUL}" stroke-width="2.4"/>`; }
    return ftSvg(`<rect x="20" y="170" width="40" height="120" rx="6" fill="#9aa6a1"/>${ftT(40, 330, "fuente", {a:"middle", fs:16, c:FT_SUAVE})}${o}
      ${ftT(205, 140, "compresión", {a:"middle", b:true, c:FT_ROJO})}${ftT(320, 345, "rarefacción", {a:"middle", b:true, c:FT_VERDE})}
      ${ftFlecha(560, 380, 720, 380, FT_TINTA, 3)}${ftT(640, 410, "propagación", {a:"middle", fs:16})}
      ${ftT(400, 460, "Las partículas del aire oscilan en la misma dirección en que viaja la onda.", {a:"middle", fs:16, c:FT_SUAVE})}`); }},
  {id:"f221-tono", t:"Sonido: grave y agudo según la frecuencia, fuerte y débil según la amplitud", k:/sonido|acustica|ondas sonoras/, svg:() => {
    const caja = (x, y, tit, sub, A, n, c) => { let d = ""; for (let i = 0; i <= 240; i++) d += `${i ? "L" : "M"}${(x + i * 1.4).toFixed(1)} ${(y + 85 - A * Math.sin(i / 240 * 2 * Math.PI * n)).toFixed(1)} `; return `<line x1="${x}" y1="${y + 85}" x2="${x + 336}" y2="${y + 85}" stroke="${FT_TINTA}" stroke-width="1.5"/><line x1="${x}" y1="${y + 28}" x2="${x}" y2="${y + 142}" stroke="${FT_TINTA}" stroke-width="1.5"/><path d="${d}" fill="none" stroke="${c}" stroke-width="3.5"/>${ftT(x, y + 14, tit, {b:true, c})}${ftT(x + 336, y + 14, sub, {a:"end", fs:16})}`; };
    return ftSvg(`${caja(40, 30, "Grave", "220 Hz: 2,2 ondas en 0,01 s", 38, 2.2, FT_AZUL)}${caja(430, 30, "Agudo", "880 Hz: 8,8 ondas en 0,01 s", 38, 8.8, FT_AZUL)}
    ${caja(40, 240, "Débil", "440 Hz, poca amplitud", 14, 4.4, FT_NARANJA)}${caja(430, 240, "Fuerte", "440 Hz, mucha amplitud", 48, 4.4, FT_NARANJA)}
    ${[[376, 192], [766, 192], [376, 402], [766, 402]].map(([x, y]) => ftT(x, y, "0,01 s", {a:"end", fs:15, c:FT_SUAVE})).join("")}
    ${ftT(400, 446, "La frecuencia decide si es grave o agudo; la amplitud, si es débil o fuerte.", {a:"middle", b:true, fs:17})}${ftT(400, 478, "Con «Espectro de audio» de phyphox se mide la frecuencia de una voz o de un silbido.", {a:"middle", fs:16, c:FT_SUAVE})}`, 500); }},
  {id:"luz", t:"Reflexión y refracción de la luz", k:/\bluz\b|reflexion|refraccion|optica|snell|espejos?|indice de refraccion/, svg:() => ftSvg(`
    <rect x="60" y="250" width="680" height="200" fill="#cfe3f5"/><line x1="60" y1="250" x2="740" y2="250" stroke="${FT_TINTA}" stroke-width="2.5"/>${ftT(80, 235, "aire", {c:FT_SUAVE, fs:16})}${ftT(80, 285, "agua (n = 1,33)", {c:FT_SUAVE, fs:16})}
    <line x1="400" y1="60" x2="400" y2="440" stroke="${FT_GRIS}" stroke-width="2" stroke-dasharray="8 6"/>${ftT(410, 80, "normal", {fs:16, c:FT_SUAVE})}
    ${ftFlecha(220, 70, 398, 248, "#d97706", 3.5)}${ftT(205, 62, "rayo incidente", {a:"end", fs:16, b:true})}
    ${ftFlecha(402, 248, 580, 70, "#d97706", 3)}${ftT(595, 62, "rayo reflejado", {fs:16, b:true})}
    ${ftFlecha(402, 252, 512, 428, FT_AZUL, 3.5)}${ftT(524, 425, "rayo refractado", {fs:16, b:true, c:FT_AZUL})}
    <path d="M400 180 A70 70 0 0 0 350.5 200.5" fill="none" stroke="${FT_TINTA}" stroke-width="2"/>${ftT(372, 170, "45°", {fs:18, b:true, a:"middle"})}<path d="M400 180 A70 70 0 0 1 449.5 200.5" fill="none" stroke="${FT_TINTA}" stroke-width="2"/>${ftT(430, 170, "45°", {fs:18, b:true, a:"middle"})}
    <path d="M400 330 A80 80 0 0 0 442.5 317.8" fill="none" stroke="${FT_TINTA}" stroke-width="2"/>${ftT(424, 354, "32°", {fs:18, b:true, a:"middle"})}
    ${ftT(80, 390, "n₁ · sen θ₁ = n₂ · sen θ₂", {fs:17, b:true})}${ftT(80, 418, "1,00 · sen 45° = 1,33 · sen 32°", {fs:17})}
    ${ftT(400, 485, "El reflejado sale con el mismo ángulo. Al entrar al agua, la luz se acerca a la normal.", {a:"middle", fs:16, c:FT_SUAVE})}`, 500)},
  {id:"lentes", t:"Lentes convergente y divergente", k:/\blentes?\b|\bconvergente|\bdivergente|distancia focal|\bfoco\b|\blupa/, svg:() => ftSvg(`
    ${ftT(200, 50, "Convergente", {a:"middle", b:true})}${ftT(600, 50, "Divergente", {a:"middle", b:true})}
    <path d="M200 110 Q240 240 200 370 Q160 240 200 110 Z" fill="#cfe3f5" stroke="${FT_AZUL}" stroke-width="2.5"/><line x1="40" y1="240" x2="370" y2="240" stroke="${FT_GRIS}" stroke-width="1.5" stroke-dasharray="6 5"/>
    ${[170, 240, 310].map(y => `<line x1="50" y1="${y}" x2="200" y2="${y}" stroke="#d97706" stroke-width="3"/>` + ftFlecha(200, y, 330, y + (240 - y) * 1.3, "#d97706", 3)).join("")}<circle cx="300" cy="240" r="6" fill="${FT_ROJO}"/>${ftT(300, 275, "F", {a:"middle", b:true, c:FT_ROJO})}
    <path d="M580 110 L620 110 Q590 240 620 370 L580 370 Q610 240 580 110 Z" fill="#cfe3f5" stroke="${FT_AZUL}" stroke-width="2.5"/><line x1="440" y1="240" x2="770" y2="240" stroke="${FT_GRIS}" stroke-width="1.5" stroke-dasharray="6 5"/>
    ${[170, 310].map(y => `<line x1="450" y1="${y}" x2="600" y2="${y}" stroke="#d97706" stroke-width="3"/>` + ftFlecha(600, y, 740, y + (y - 240) * 1.4, "#d97706", 3) + `<line x1="600" y1="${y}" x2="500" y2="240" stroke="#d97706" stroke-width="1.6" stroke-dasharray="5 5"/>`).join("")}<line x1="450" y1="240" x2="760" y2="240" stroke="#d97706" stroke-width="3"/><circle cx="500" cy="240" r="6" fill="${FT_ROJO}"/>${ftT(500, 275, "F", {a:"middle", b:true, c:FT_ROJO})}
    ${ftT(400, 450, "La convergente junta los rayos en el foco; la divergente los separa.", {a:"middle", fs:16, c:FT_SUAVE})}`)},
  {id:"fases", t:"Fases de la Luna según su posición alrededor de la Tierra", k:/\bluna\b|\bfases\b|\beclipse|sistema solar|astronomia|sol tierra luna/, svg:() => { let o = `<circle cx="400" cy="250" r="36" fill="${FT_AZUL}"/>${ftT(400, 256, "Tierra", {a:"middle", fs:14, b:true, c:"#ffffff"})}<circle cx="400" cy="250" r="160" fill="none" stroke="${FT_GRIS}" stroke-width="1.5" stroke-dasharray="5 6"/>`;
    o += [0, 1, 2].map(i => ftFlecha(30, 150 + i * 100, 120, 150 + i * 100, "#d97706", 3)).join("") + ftT(30, 120, "luz del Sol", {fs:16, c:"#b36b00", b:true});
    [["Llena", 180], ["Cuarto creciente", 270], ["Nueva", 0], ["Cuarto menguante", 90]].forEach(([n, ang]) => { const r = ang * Math.PI / 180, x = 400 - 160 * Math.cos(r), y = 250 - 160 * Math.sin(r);
      o += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="22" fill="#2b2b2b"/><path d="M${x.toFixed(1)} ${(y - 22).toFixed(1)} A22 22 0 0 0 ${x.toFixed(1)} ${(y + 22).toFixed(1)} Z" fill="#f4f1e6"/>${ftT(x, y + (ang === 90 ? 50 : ang === 270 ? -32 : 48), n, {a:"middle", fs:15, b:true})}`; });
    o += ftT(400, 485, "La mitad iluminada siempre mira al Sol; desde la Tierra vemos distintas partes de esa mitad.", {a:"middle", fs:15, c:FT_SUAVE});
    return ftSvg(o); }},
  {id:"atomo", t:"Modelo atómico de Bohr (esquema): núcleo y electrones en niveles de energía", k:/\batomo|atomico|electron|proton|neutron|nucleo atomico|bohr|estructura de la materia|modelo atomico/, svg:() => { let o = "";
    [70, 130, 190].forEach((r, i) => { o += `<circle cx="330" cy="250" r="${r}" fill="none" stroke="${FT_GRIS}" stroke-width="2"/>`; const n = [2, 8, 1][i]; for (let k = 0; k < n; k++){ const a = k * 2 * Math.PI / n + i; o += `<circle cx="${(330 + r * Math.cos(a)).toFixed(1)}" cy="${(250 + r * Math.sin(a)).toFixed(1)}" r="9" fill="${FT_AZUL}"/>`; } });
    [[-10, -8, 1], [10, -6, 0], [0, 10, 1], [-12, 10, 0], [12, 12, 1], [0, -16, 0]].forEach(([dx, dy, p]) => { o += `<circle cx="${330 + dx}" cy="${250 + dy}" r="11" fill="${p ? FT_ROJO : FT_GRIS}"/>`; });
    o += `<circle cx="590" cy="150" r="10" fill="${FT_ROJO}"/>${ftT(610, 156, "protón (+)", {fs:17})}<circle cx="590" cy="190" r="10" fill="${FT_GRIS}"/>${ftT(610, 196, "neutrón", {fs:17})}<circle cx="590" cy="230" r="9" fill="${FT_AZUL}"/>${ftT(610, 236, "electrón (−)", {fs:17})}`;
    o += ftT(560, 300, "Los electrones ocupan", {fs:16, c:FT_SUAVE}) + ftT(560, 322, "niveles de energía", {fs:16, c:FT_SUAVE}) + ftT(560, 344, "alrededor del núcleo.", {fs:16, c:FT_SUAVE});
    return ftSvg(o); }}
];
const ftNorm = s => String(s || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
function figurasTemaV88(){
  const tema = ftNorm(val("tema")), extra = ftNorm([val("contenidos"), val("nombre"), (state.lista || []).filter((_, i) => (state.saberesSel || state.lastAuto || []).includes(i)).join(" ")].join(" "));
  if (!tema.trim() && !extra.trim()) return [];
  const cont = ftNorm(val("contenidos"));
  /* los saberes del diseño suman, pero solos no alcanzan: tiene que coincidir el tema o lo que escribió el docente en contenidos */
  return FIG_TEMA.map(f => ({f, p:(f.k.test(tema) ? 3 : 0) + (f.k.test(extra) ? 1 : 0), base:f.k.test(tema) || f.k.test(cont)})).filter(x => x.base).sort((a, b) => b.p - a.p).map(x => x.f);
}
function ftYaEsta(f){ return state.images.some(im => im.kind === "tema" && im.fig === f.id); }
function ftImagenV83(f){ return {id:newId(), kind:"tema", fig:f.id, src:svgSrc(f.svg()), w:800, h:500, caption:f.t, momento:"desarrollo"}; }
function ftAgregar(id, silencio, mom){
  const f = FIG_TEMA.find(x => x.id === id); if (!f || ftYaEsta(f)) return false;
  addImage({...ftImagen(f), ...(mom ? {momento:mom} : {})}); if (!silencio) toast("Figura agregada. La ves en el documento y en «Imágenes».");
  ftRender(); return true;
}
let FT_PEND = 0;
function ftRenderV82(){
  clearTimeout(FT_PEND);
  FT_PEND = setTimeout(() => {
    try {
      const L = figurasTema(), tema = $("tema"); if (!tema) return;
      const campo = tema.closest(".f") || tema.parentElement;
      let box = $("ft-sug");
      if (!L.length || state.modo === "anual"){ if (box) box.remove(); const g = $("ft-sug-img"); if (g) g.hidden = true; return; }
      const fila = (fs, max) => fs.slice(0, max).map(f => { const ya = ftYaEsta(f); return `<li class="ft-it"><img src="${svgSrc(f.svg())}" alt="" width="120" height="75" loading="lazy"><span class="ft-t">${esc(f.t)}</span>${ya ? `<span class="ft-ya">Agregada</span>` : `<button type="button" class="btn btn-sm" data-ftadd="${esc(f.id)}" aria-label="Agregar la figura: ${esc(f.t)}">Agregar</button>`}</li>`; }).join("");
      const html = `<p class="ft-h">${lpSvg("imagen", "lp-ic")}Figuras para este tema</p><ul class="ft-l">${fila(L, 3)}</ul>${L.length > 3 ? `<button type="button" class="linkbtn" data-ftver="1">Ver las ${L.length} figuras</button>` : ""}`;
      if (!box){ campo.insertAdjacentHTML("afterend", `<div class="ft-sug f full" id="ft-sug" role="region" aria-label="Figuras para este tema"></div>`); box = $("ft-sug"); }
      if (box.innerHTML !== html) box.innerHTML = html;
      const g = $("ft-sug-img");
      if (g){
        const h2 = `<h2>Figuras de Lapacho para «${esc(val("tema") || "este tema")}»</h2><ul class="ft-l" tabindex="0" aria-label="Figuras para este tema">${fila(L, 12)}</ul>`;
        g.hidden = false; if (g.innerHTML !== h2) g.innerHTML = h2;
      }
    } catch (e) { logSilencioso(e); }
  }, 120);
}
function ftVerTodas(){
  try {
    const g = $("ft-sug-img"); if (!g) return;
    $("ig-mas").dataset.visto = igVisto(); for (let d = g.closest("details"); d; d = d.parentElement.closest("details")) d.open = true;
    const opc = $("opc-head"); if (opc && g.offsetParent === null && typeof state === "object"){ state.opcAbiertas = true; try { aplicarOpc(); } catch (e) { logSilencioso(e); } }
    setTimeout(() => { const t = $("ft-sug-img") || $("gallery"); if (t && t.scrollIntoView) t.scrollIntoView({block:"start", behavior:"smooth"}); }, 120);
  } catch (e) { logSilencioso(e); }
}
function init96(){
  try {
    const re = () => ftRender();
    ["tema", "contenidos", "materia", "anio"].forEach(id => { const el = $(id); if (el){ el.addEventListener("input", re); el.addEventListener("change", re); } });
    document.addEventListener("click", e => {
      const a = e.target.closest && e.target.closest("[data-ftadd]"); if (a){ const D = a.closest("#ig-mas"); ftAgregar(a.dataset.ftadd, false, D ? val("img-momento") : ""); return; }
      if (e.target.closest && e.target.closest("[data-ftver]")) ftVerTodas();
      /* «Armar mi planificación»: suma sola la figura que mejor coincide (si el docente no puso ninguna) */
      if (e.target.closest && e.target.closest("#empezar")) setTimeout(() => { try { const L = figurasTema(); if (L.length && !state.images.some(im => im.kind === "tema")){ ftAgregar(L[0].id, true); toast("Planificación armada, con una figura del tema. Completá lo resaltado en amarillo."); } } catch (er) { logSilencioso(er); } }, 700);
    });
    ftRender();
  } catch (e) { registrarError("init96", e, "aviso"); }
}
function imagesChanged(){ imagesChangedV81(); ftRender(); }
function aplicarV85(saved){ const r = aplicarV81(saved); ftRender(); return r; }
function kindLabelV88(img){ return img && img.kind === "tema" ? "Figura de Lapacho" : kindLabelV81(img); }

/* ============================================================
   Versión 83: Historia
   Seis libros de Historia, convertidos en material para planificar:
   - fichas de los seis libros en la Biblioteca (tipo «Historia argentina»), con su mirada y cómo citarlos;
   - una ficha por tema, de los pueblos originarios a la Argentina reciente, con un apartado para el Tucumán
     azucarero: síntesis propia con libro y páginas, conceptos, fechas, preguntas y actividades con fuentes;
   - figuras propias (líneas de tiempo y esquemas) que aparecen debajo del tema, igual que las de Física;
   - en la planificación, «Usar en la planificación» suma de una vez la bibliografía, las preguntas y la línea de tiempo.
   Nada de esto copia texto ni imágenes de los libros: las síntesis son propias y citan dónde leer más.
   ============================================================ */
BIB_TIPOS.his = "Historia argentina";
const HIS_LIBROS = [
  {id:"his-min", tipo:"his", t:"Historia argentina", a:"Ministerio de Educación de la Nación (equipo pedagógico de la Dirección Nacional de Fortalecimiento y Ampliación de Derechos Educativos)",
    ref:"Ministerio de Educación de la Nación (2015). Historia argentina. Buenos Aires: Ministerio de Educación de la Nación.",
    arch:"PDF completo que pasaste el 22/11/2026. La numeración impresa va dos páginas detrás de la del PDF.", lect:"Leí el índice completo y las seis unidades; tomé las páginas de los apartados principales.",
    porque:"Es un manual pensado para adultos que terminan la secundaria (Plan FinES): texto corto, láminas y actividades al final de cada unidad. Va de la Revolución de Mayo a 2015.",
    ideas:[
      ["Unidad 1: la Revolución de Mayo y la independencia.", "pp. 11-37"],
      ["Unidad 2: oligarquía, modelo agroexportador e inmigración.", "pp. 39-75 (modelo agroexportador p. 50; inmigración p. 52; república conservadora p. 54)"],
      ["Unidad 3: del golpe de 1930 a 1943.", "pp. 77-101 (golpe de Uriburu p. 82; década infame p. 85)"],
      ["Unidad 4: los años peronistas.", "pp. 103-133 (17 de octubre p. 109; Perón presidente p. 112; golpe de 1955 p. 122)"],
      ["Unidad 5: represión y neoliberalismo, de 1976 a 2001.", "pp. 135-173 (terrorismo de Estado p. 136; dictadura p. 146; Malvinas p. 154; democracia p. 155)"],
      ["Unidad 6: los gobiernos de 2003 a 2015.", "pp. 175-205"]],
    aula:["Cada unidad cierra con una lámina: sirve para abrir la clase con una imagen y preguntas.", "El lenguaje es accesible para 4.º y 5.º año y para adultos."],
    ojo:"Es un material oficial de 2015 y su mirada es la del gobierno de ese momento: las unidades 5 y 6 valoran de forma muy positiva las gestiones de 2003 a 2015. Para esos temas, sumá una fuente con otra mirada.",
    tags:"historia argentina revolucion de mayo independencia agroexportador inmigracion oligarquia decada infame peronismo dictadura terrorismo de estado malvinas democracia neoliberalismo kirchner",
    anios:["9", "10", "11", "12"]},
  {id:"his-aique", tipo:"his", t:"Historia argentina 1976-2013. Proyectos de país en pugna", a:"María Ernestina Alonso, Enrique C. Vázquez y Julia Rosenberg",
    ref:"Alonso, M. E., Vázquez, E. C. y Rosenberg, J. (2013). Historia argentina: proyectos de país en pugna. De la última dictadura cívico-militar al kirchnerismo, 1976-2013. Buenos Aires: Aique.",
    arch:"PDF completo que pasaste el 22/11/2026. La numeración impresa va una página detrás de la del PDF.", lect:"Leí el índice y los tres capítulos; anoté las páginas de cada etapa y de las fuentes.",
    porque:"El más completo de tus libros para la historia reciente. Cada capítulo trae «voces» de historiadores y una sección de fuentes para trabajar en clase.",
    ideas:[
      ["La dictadura de 1976-1983: terrorismo de Estado y concentración económica.", "cap. 1, pp. 14-73"],
      ["La crisis del régimen militar y Malvinas.", "cap. 1, pp. 41-59"],
      ["Fuentes de la dictadura: Walsh, Madres, Abuelas y Malvinas.", "cap. 1, pp. 60-67"],
      ["Alfonsín, Juicio a las Juntas, Plan Austral e hiperinflación.", "cap. 2, pp. 74-90"],
      ["Menem, De la Rúa y la crisis de 2001.", "cap. 2, pp. 91-109; fuentes pp. 110-117"],
      ["Duhalde, Néstor Kirchner y Cristina Fernández de Kirchner.", "cap. 3, pp. 118-155"]],
    aula:["Las secciones de fuentes están listas para trabajar en grupo: quién habla, cuándo, para quién y qué quiere lograr.", "La introducción sobre historia y memoria sirve para empezar el año con 5.º o 6.º."],
    ojo:"El subtítulo lo dice: lee el período como una pugna entre proyectos de país, y el capítulo 3 es favorable a los gobiernos kirchneristas. Para 2003-2013 conviene contrastar con otras fuentes.",
    tags:"dictadura terrorismo de estado desaparecidos madres abuelas malvinas alfonsin juicio a las juntas menem convertibilidad privatizaciones de la rua 2001 duhalde kirchner historia reciente memoria",
    anios:["11", "12"]},
  {id:"his-kap", tipo:"his", t:"Historia de la Argentina. Desde los pueblos originarios hasta la actualidad", a:"Victoria Basualdo, Diego Bentivegna, Roberto Elisalde, Mariana Pérez, Valeria Snitcofsky y otros",
    ref:"Basualdo, V. y otros (2013). Historia de la Argentina. Desde los pueblos originarios hasta la actualidad. Buenos Aires: Kapelusz.",
    arch:"PDF escaneado que pasaste el 22/11/2026.", lect:"El escaneo no trae texto: leí el índice con reconocimiento de caracteres. Por eso las fichas lo citan por capítulo y no por página.",
    porque:"Es el que cubre todo el recorrido, en quince capítulos: de los pueblos originarios a 2011. Suma arte, cultura y vida cotidiana en cada etapa.",
    ideas:[
      ["Caps. 1 y 2: pueblos originarios, Conquista y sociedad colonial (hasta 1806).", "según el índice"],
      ["Caps. 3 a 6: revolución, independencia, unitarios y federales, formación del Estado (1806-1880).", "según el índice"],
      ["Caps. 7 a 10: economía agroexportadora, radicalismo, restauración oligárquica y peronismo (1880-1955).", "según el índice"],
      ["Caps. 11 a 15: de 1955 a 2011, con el terrorismo de Estado en el cap. 13.", "según el índice"]],
    aula:["Los apartados «El arte, la historia y la gente» y «En palabras de…» sirven como fuentes para abrir o cerrar un tema."],
    ojo:"Las páginas del índice escaneado no se leen bien: antes de citar una página, revisala en el libro.",
    tags:"historia argentina pueblos originarios conquista colonia virreinato revolucion de mayo independencia rosas unitarios federales organizacion nacional agroexportador radicalismo yrigoyen decada infame peronismo onganiato dictadura democracia",
    anios:["8", "9", "10", "11", "12"]},
  {id:"his-egg", tipo:"his", t:"Historia argentina contemporánea 1810-2002", a:"Teresa Eggers-Brass",
    ref:"Eggers-Brass, T. (2002). Historia argentina contemporánea 1810-2002. Ituzaingó: Maipue.",
    arch:"PDF escaneado que pasaste el 22/11/2026.", lect:"Leí el índice con reconocimiento de caracteres. Las páginas son aproximadas.",
    porque:"Un manual clásico de la secundaria, muy ordenado por subtemas. Cada etapa argentina tiene al lado un apartado «¿Qué pasaba en el mundo?».",
    ideas:[
      ["De 1810 a 1852, en el capítulo I.", "según el índice"],
      ["Las primeras presidencias radicales.", "pp. 121-129 aprox."],
      ["La década infame (1930-1943).", "pp. 147-165 aprox."],
      ["El proyecto peronista (1943-1955): 17 de octubre, voto de la mujer, reforma constitucional.", "pp. 167-200 aprox."],
      ["De 1955 a 1976.", "pp. 203-273 aprox."],
      ["La dictadura (1976-1983) y de 1983 a 2002.", "pp. 275-347 aprox."]],
    aula:["Al presentar cada etapa trae varias interpretaciones («versiones») de un mismo hecho: sirven para trabajar la multiperspectividad."],
    ojo:"Es de 2002: termina con la crisis de 2001 y no llega a lo que vino después.",
    tags:"historia argentina contemporanea revolucion independencia rosas radicales yrigoyen decada infame peronismo 17 de octubre voto femenino onganiato cordobazo dictadura democracia 2001",
    anios:["10", "11", "12"]},
  {id:"his-santi", tipo:"his", t:"Historia argentina y el mundo. La primera mitad del siglo XX", a:"Andrea N. Andújar, María Morichetti, Alejandra G. Pasino, Valeria S. Pita, Victoria M. Vissani y Cecilia Wahren",
    ref:"Andújar, A. N., Morichetti, M., Pasino, A. G., Pita, V. S., Vissani, V. M. y Wahren, C. (s. f.). Historia argentina y el mundo. La primera mitad del siglo XX. Buenos Aires: Santillana (Saberes clave).",
    arch:"PDF escaneado que pasaste el 22/11/2026. No encontré el año de edición.", lect:"Leí el índice con reconocimiento de caracteres. Las páginas son aproximadas.",
    porque:"Pone la Argentina en contexto mundial: imperialismo, América Latina, Revolución Mexicana, las dos guerras, la Revolución Rusa, la crisis del 30 y los totalitarismos.",
    ideas:[
      ["Imperialismo y América Latina a comienzos del siglo XX.", "pp. 10-31 aprox."],
      ["Revolución Mexicana.", "pp. 44-51 aprox."],
      ["De la Primera Guerra Mundial a la crisis del 30.", "pp. 54 y siguientes"],
      ["Yrigoyen y la política argentina.", "pp. 128-133 aprox."],
      ["Segunda Guerra Mundial y la Argentina ante la guerra.", "pp. 160-190 aprox."],
      ["El peronismo y «Memoria, verdad y justicia».", "pp. 194-204 y 225-233 aprox."]],
    aula:["Ideal para 4.º año: cada tema argentino tiene su contexto mundial en el mismo libro.", "Las secciones «En profundidad» sirven para trabajos en grupo."],
    ojo:"Revisá en el libro las páginas antes de citarlas: salen de un índice escaneado.",
    tags:"historia mundial imperialismo america latina revolucion mexicana primera guerra mundial revolucion rusa crisis del 29 totalitarismos fascismo nazismo segunda guerra mundial yrigoyen decada infame peronismo",
    anios:["9", "10", "11"]},
  {id:"his-bravo", tipo:"his", t:"Los pueblos azucareros frente al colapso. Resistencias locales al cierre de ingenios en Tucumán", a:"María Celia Bravo (coord.), Leandro Lichtmajer, Florencia Gutiérrez, Lucía Santos Lepera e Ignacio Sánchez",
    ref:"Bravo, M. C. (coord.) (2022). Los pueblos azucareros frente al colapso. Resistencias locales al cierre de ingenios en Tucumán. Buenos Aires: Teseo.",
    arch:"PDF completo que pasaste el 22/11/2026. Las páginas coinciden con las del PDF.", lect:"Leí la introducción completa y ubiqué los cuatro capítulos y los datos principales.",
    porque:"Investigación de historiadores de la UNT y el CONICET sobre el cierre de ingenios de 1966. Mira cada pueblo por separado: por qué algunos resistieron y otros no. Es historia de Tucumán, cerca de tus alumnos.",
    ideas:[
      ["En agosto de 1966, el decreto-ley 16.926 intervino siete ingenios para desmantelarlos: Bella Vista, Esperanza, La Florida, Lastenia, La Trinidad, Nueva Baviera y Santa Ana.", "Introducción, p. 28"],
      ["El cierre de once ingenios hizo caer cerca del 30 % de la producción, dejó sin cupo a miles de cañeros y sin trabajo a miles de obreros.", "Introducción, p. 29"],
      ["Santa Ana cerró en 1966; Bella Vista revirtió el cierre por la movilización de su comunidad; en San Pablo la racionalización desató un fuerte conflicto laboral.", "Introducción, pp. 11-12"],
      ["Surgieron actores nuevos, como las comisiones pro defensa y las cooperativas, mientras la FOTIA se debilitaba.", "Introducción, p. 12"],
      ["En 1967 fue asesinada en Bella Vista la dirigente peronista Hilda Guerrero de Molina.", "cap. 2, p. 124"]],
    aula:["Con 4.º o 5.º año: entrevistas a familiares sobre la zafra y los ingenios, y comparación entre pueblos.", "La tapa (machetas zafreras grabadas con el retrato de Hilda Guerrero de Molina) sirve para abrir el tema."],
    ojo:"Es un libro académico: para los chicos conviene leer fragmentos breves elegidos por vos, con un glosario (cupo, racionalización, cañero, zafra).",
    tags:"tucuman ingenio ingenios azucar azucarero zafra canero caneros fotia onganiato onganía cierre de ingenios bella vista santa ana san pablo operativo tucuman tucumanazo historia local historia regional",
    anios:["10", "11", "12"]}
];
BIB_LIBROS.push(...HIS_LIBROS);

/* ---------- Fichas por tema ---------- */
const HIS_TEMAS = [
  {id:"originarios", t:"Pueblos originarios, conquista y sociedad colonial", per:"hasta 1806",
    k:/pueblos originarios|\bconquista (espanola|de america)|sociedad colonial|epoca colonial|\bcolonia\b|virreinato|encomienda|\bmita\b|diaguita|calchaqui|quilmes|\bincas?\b|tawantinsuyu|ibatin/,
    sint:[["Antes de la conquista, en el actual territorio argentino vivían pueblos muy distintos: agricultores del noroeste (diaguitas-calchaquíes), zonas integradas al Tawantinsuyu incaico y cazadores-recolectores en la llanura y la Patagonia.", "his-kap", "cap. 1"],
      ["La conquista avanzó en el siglo XVI desde el Perú y Chile, fundando ciudades. San Miguel de Tucumán se fundó en 1565 en Ibatín y se trasladó en 1685 a su lugar actual.", "his-kap", "caps. 1 y 2"],
      ["La economía colonial giró alrededor de la plata de Potosí: trabajo indígena forzado (encomienda, mita) y regiones que la abastecían con mulas, tejidos y alimentos.", "his-kap", "cap. 2"],
      ["Los pueblos calchaquíes resistieron más de un siglo (guerras calchaquíes, 1560-1667); vencidos, muchos fueron trasladados lejos, como los quilmes a Buenos Aires.", "his-kap", "cap. 1"],
      ["En 1776 se creó el Virreinato del Río de la Plata, con capital en Buenos Aires, y el comercio libre de 1778 fortaleció el puerto.", "his-kap", "cap. 2"]],
    conceptos:["pueblos originarios", "conquista", "encomienda y mita", "economía colonial", "resistencia indígena", "virreinato"],
    fechas:[["1536", "Primera fundación de Buenos Aires"], ["1565", "Fundación de San Miguel de Tucumán en Ibatín"], ["1667", "Fin de las guerras calchaquíes"], ["1685", "Tucumán se traslada a su sitio actual"], ["1776", "Virreinato del Río de la Plata"], ["1778", "Reglamento de comercio libre"]],
    preg:["¿Quiénes vivían en los valles de Tucumán antes de la llegada de los españoles y cómo lo sabemos?", "¿Por qué la plata de Potosí cambió la vida de regiones que estaban a cientos de kilómetros?", "¿Qué nombres de lugares de la provincia vienen de lenguas originarias?"],
    act:["Mapa de la provincia con pueblos originarios, la primera Tucumán (Ibatín) y la ciudad actual.", "Comparar dos relatos de la conquista: uno escrito por un conquistador y otro desde la mirada indígena.", "Visita o recorrido virtual por las ruinas de Quilmes o de Ibatín: qué cuentan los restos materiales."],
    fuentes:[["his-kap", "caps. 1 y 2"]]},
  {id:"mayo", t:"La Revolución de Mayo", per:"1806-1813",
    k:/revolucion de mayo|semana de mayo|\b1810\b|primera junta|cabildo abierto|invasiones inglesas|25 de mayo|revolucion rioplatense/,
    sint:[["Las invasiones inglesas (1806 y 1807) mostraron la debilidad del poder español y armaron milicias criollas que pasaron a pesar en la política de Buenos Aires.", "his-kap", "cap. 3"],
      ["En 1808 Napoleón ocupó España y el rey Fernando VII quedó preso. Cuando cayó la Junta de Sevilla (1810), en Buenos Aires se discutió quién podía gobernar: si no había rey, el poder volvía a los pueblos.", "his-min", "Unidad 1, pp. 11-20"],
      ["El cabildo abierto del 22 de mayo destituyó al virrey Cisneros, y el 25 asumió la Primera Junta presidida por Cornelio Saavedra, con Mariano Moreno y Juan José Paso como secretarios.", "his-min", "Unidad 1, pp. 20-25"],
      ["La Junta juró en nombre de Fernando VII, pero abrió una guerra con los realistas y una disputa con las provincias sobre cómo organizar el poder: Junta Grande, triunviratos y Asamblea del Año XIII.", "his-egg", "cap. I"]],
    conceptos:["soberanía", "criollos y peninsulares", "milicias", "cabildo abierto", "revolución", "centralismo"],
    fechas:[["1806", "Primera invasión inglesa"], ["1807", "Segunda invasión inglesa"], ["1808", "Napoleón ocupa España"], ["1810", "Primera Junta y, en diciembre, Junta Grande"], ["1811", "Primer Triunvirato"], ["1813", "Asamblea del Año XIII"]],
    preg:["Si la Primera Junta juraba fidelidad al rey Fernando VII, ¿por qué decimos que en 1810 empezó una revolución?", "¿Quiénes participaron del cabildo abierto y quiénes quedaron afuera?", "¿Qué cambió y qué siguió igual después de 1810 para un peón, un comerciante y una persona esclavizada?"],
    act:["Leer un fragmento del acta del cabildo del 25 de mayo: quién habla, en nombre de quién y qué decide.", "Cuadro de causas externas e internas, y debate sobre cuál pesó más.", "Comparar la imagen escolar del 25 de mayo (paraguas, escarapelas) con lo que dicen los documentos."],
    fuentes:[["his-min", "Unidad 1, pp. 11-37"], ["his-kap", "cap. 3"], ["his-egg", "cap. I"]]},
  {id:"indep", t:"Guerras de independencia y Congreso de Tucumán", per:"1810-1820",
    k:/declaracion de la independencia|congreso de tucuman|\b1816\b|9 de julio|san martin|belgrano|guemes|cruce de los andes|exodo jujeno|batalla de tucuman|guerras? de (la )?independencia|independencia argentina|ejercito de los andes/,
    sint:[["Entre 1810 y 1820 la revolución se sostuvo con la guerra: expediciones al Alto Perú, al Paraguay y a la Banda Oriental, y la defensa del norte.", "his-kap", "cap. 4"],
      ["En el norte, Belgrano ordenó el Éxodo Jujeño y ganó en Tucumán (1812) y en Salta (1813). Después, Güemes y sus gauchos frenaron a los realistas con la guerra de guerrillas.", "his-kap", "cap. 4"],
      ["El Congreso reunido en San Miguel de Tucumán declaró la independencia el 9 de julio de 1816, cuando en Europa volvía el absolutismo. Las provincias del Litoral y la Banda Oriental, enfrentadas con Buenos Aires, no participaron.", "his-min", "Unidad 1, p. 27"],
      ["San Martín armó el Ejército de los Andes en Cuyo, cruzó la cordillera en 1817, ganó en Chacabuco y Maipú, y siguió por mar hacia Lima.", "his-egg", "cap. I"],
      ["La guerra se pagó con levas, impuestos y vidas, y creció el rechazo al centralismo porteño: en 1820 cayó el Directorio.", "his-kap", "cap. 4"]],
    conceptos:["independencia", "guerra de guerrillas", "realistas y patriotas", "centralismo", "soberanía"],
    fechas:[["1812", "Éxodo Jujeño y batalla de Tucumán"], ["1813", "Batalla de Salta"], ["1816", "Declaración de la independencia en Tucumán"], ["1817", "Cruce de los Andes y Chacabuco"], ["1818", "Batalla de Maipú"], ["1820", "Cae el Directorio"]],
    preg:["¿Por qué el Congreso se reunió en Tucumán y no en Buenos Aires?", "¿Qué significaba declararse independiente en 1816, si en Europa los reyes estaban recuperando el poder?", "¿Quiénes pusieron el cuerpo en la guerra y qué ganaron o perdieron?"],
    act:["Leer el acta del 9 de julio y buscar qué provincias firmaron y cuáles no.", "Recorrido por la Casa Histórica (presencial o virtual) con una guía de observación.", "Línea de tiempo de las campañas militares sobre un mapa de Sudamérica."],
    fuentes:[["his-min", "Unidad 1, pp. 26-29"], ["his-kap", "cap. 4"], ["his-egg", "cap. I"]]},
  {id:"federal", t:"Unitarios, federales y la época de Rosas", per:"1820-1852",
    k:/unitarios|federales|\brosas\b|caudillos|anarquia del ano 20|confederacion argentina|pacto federal|caseros|facundo|quiroga|restaurador|vuelta de obligado|rivadavia/,
    sint:[["Desde 1820 no hubo un gobierno central: cada provincia se gobernó por su cuenta y se vinculó con las otras por pactos, como el Pacto Federal de 1831.", "his-kap", "cap. 5"],
      ["Los unitarios querían un poder central fuerte con capital en Buenos Aires; los federales, autonomía para las provincias. Las provincias rechazaron la Constitución unitaria de 1826.", "his-egg", "cap. I"],
      ["Rosas gobernó Buenos Aires (1829-1832 y 1835-1852) con la suma del poder público y manejó las relaciones exteriores de la Confederación. Su federalismo protegió sobre todo el puerto y la aduana porteña.", "his-kap", "cap. 5"],
      ["Persiguió a los opositores con la Mazorca y enfrentó los bloqueos francés y anglofrancés (Vuelta de Obligado, 1845). Urquiza, gobernador de Entre Ríos, lo derrotó en Caseros en 1852.", "his-egg", "cap. I"]],
    conceptos:["caudillo", "federalismo", "unitarismo", "aduana", "suma del poder público", "confederación"],
    fechas:[["1820", "Cae el poder central"], ["1826", "Constitución unitaria"], ["1829", "Rosas, gobernador"], ["1831", "Pacto Federal"], ["1835", "Suma del poder público"], ["1845", "Vuelta de Obligado"], ["1852", "Batalla de Caseros"]],
    preg:["¿Por qué la aduana de Buenos Aires era el centro de la pelea entre provincias?", "¿Qué tenía de federal el gobierno de Rosas y qué no?", "¿Qué caudillos tuvo el Norte y qué defendían?"],
    act:["Debate en dos grupos, unitarios y federales, con fuentes de cada lado.", "Leer un fragmento de Facundo de Sarmiento: cómo describe a los caudillos y desde qué lugar escribe.", "Cuadro comparativo de los proyectos de país."],
    fuentes:[["his-kap", "cap. 5"], ["his-egg", "cap. I"]]},
  {id:"estado", t:"La organización del Estado nacional", per:"1852-1880",
    k:/organizacion nacional|organizacion del estado|constitucion de 1853|\bpavon\b|guerra del paraguay|triple alianza|\bmitre\b|sarmiento|avellaneda|estado nacional|conquista del desierto|campana del desierto|federalizacion/,
    sint:[["La Constitución de 1853 organizó una república representativa y federal. Buenos Aires se separó y se incorporó después de Cepeda (1859) y Pavón (1861).", "his-kap", "cap. 6"],
      ["Mitre, Sarmiento y Avellaneda construyeron el Estado: ejército nacional, justicia federal, escuelas, ferrocarriles y el primer censo nacional (1869).", "his-kap", "cap. 6"],
      ["El Estado se impuso contra resistencias: los levantamientos federales del interior (Peñaloza, Varela) y la guerra de la Triple Alianza contra el Paraguay (1865-1870).", "his-kap", "cap. 6"],
      ["Las campañas militares sobre la Pampa y la Patagonia (desde 1878) sometieron a los pueblos originarios; sus tierras pasaron a pocos propietarios.", "his-kap", "cap. 6"],
      ["En 1880 se federalizó la ciudad de Buenos Aires y Roca llegó a la presidencia: se cerraba la organización nacional.", "his-kap", "cap. 6"]],
    conceptos:["Estado nacional", "constitución", "monopolio de la fuerza", "frontera", "federalización"],
    fechas:[["1852", "Caseros"], ["1853", "Constitución nacional"], ["1861", "Batalla de Pavón"], ["1865", "Guerra de la Triple Alianza"], ["1869", "Primer censo nacional"], ["1879", "Campaña de Roca al sur"], ["1880", "Federalización de Buenos Aires"]],
    preg:["¿Qué necesita un Estado para existir: territorio, leyes, ejército, impuestos?", "¿Qué significó la «Conquista del Desierto» para los pueblos que vivían allí? ¿Por qué se discute ese nombre?", "¿Por qué Buenos Aires no quería ser parte de la Confederación?"],
    act:["Leer artículos de la Constitución de 1853 y buscar cuáles siguen vigentes.", "Comparar dos imágenes de la campaña de 1879: la pintura oficial y un testimonio indígena.", "Mapa del territorio antes y después de 1880."],
    fuentes:[["his-kap", "cap. 6"]]},
  {id:"agro", t:"Modelo agroexportador, inmigración y orden conservador", per:"1880-1916",
    k:/agroexportador|inmigracion|inmigrantes|generacion del 80|orden conservador|republica conservadora|oligarqui|ley saenz pena|conventillo|division internacional del trabajo|granero del mundo|ley de residencia/,
    sint:[["La Argentina se integró a la división internacional del trabajo como productora de carnes, cereales y lanas, sobre todo para Gran Bretaña, que aportaba capitales, ferrocarriles y manufacturas.", "his-min", "Unidad 2, p. 50"],
      ["Llegaron millones de inmigrantes europeos, en su mayoría italianos y españoles. En 1914, cerca de un tercio de la población había nacido en otro país; muchos vivían en conventillos de las ciudades del Litoral.", "his-min", "Unidad 2, p. 52"],
      ["Gobernaba una élite (el PAN) que controlaba las elecciones con voto cantado y fraude: una república conservadora.", "his-min", "Unidad 2, p. 54"],
      ["Hubo oposición: la Revolución del Parque (1890), la Unión Cívica Radical, y anarquistas y socialistas entre los trabajadores. El Estado respondió con la Ley de Residencia (1902) y la represión.", "his-kap", "cap. 7"],
      ["En Tucumán, la llegada del ferrocarril (1876) impulsó la industria azucarera, protegida para el mercado interno.", "his-bravo", "Introducción, pp. 15-16"],
      ["La Ley Sáenz Peña (1912) estableció el voto secreto y obligatorio para los varones argentinos.", "his-min", "Unidad 2, pp. 56-64"]],
    conceptos:["modelo agroexportador", "división internacional del trabajo", "inmigración", "oligarquía", "fraude electoral", "movimiento obrero"],
    fechas:[["1876", "El ferrocarril llega a Tucumán"], ["1880", "Roca, presidente"], ["1890", "Revolución del Parque"], ["1902", "Ley de Residencia"], ["1912", "Ley Sáenz Peña"], ["1914", "3 de cada 10 habitantes nacieron en otro país"]],
    preg:["¿Quiénes ganaban y quiénes perdían con el modelo agroexportador?", "¿Por qué el Estado quería inmigrantes y después sancionó una ley para expulsarlos?", "¿De dónde vinieron las familias de tu barrio? ¿Hay apellidos de inmigrantes en el curso?"],
    act:["Esquema de lo que la Argentina vendía y compraba, y a quién.", "Analizar fotos de conventillos y avisos de la época: cómo vivían los recién llegados.", "Árbol genealógico simple con el origen de la familia, para ver la inmigración en el curso."],
    fuentes:[["his-min", "Unidad 2, pp. 39-75"], ["his-kap", "cap. 7"], ["his-santi", "América Latina y la economía agroexportadora, pp. 26-31 aprox."]]},
  {id:"radical", t:"Los gobiernos radicales", per:"1916-1930",
    k:/radicalismo|gobiernos? radical|\byrigoyen|\balvear\b|semana tragica|patagonia rebelde|reforma universitaria|\b1916\b|\bucr\b/,
    sint:[["Con la Ley Sáenz Peña, en 1916 ganó Hipólito Yrigoyen (UCR): el primer presidente elegido con voto secreto y obligatorio masculino.", "his-egg", "pp. 121-123 aprox."],
      ["Yrigoyen gobernó con minoría en el Congreso, intervino provincias y mantuvo la neutralidad en la Primera Guerra Mundial.", "his-egg", "pp. 123-129 aprox."],
      ["Con los trabajadores combinó el arbitraje en algunos conflictos con represiones muy duras: la Semana Trágica (1919) y las huelgas de la Patagonia (1920-1922).", "his-kap", "cap. 8"],
      ["La Reforma Universitaria (Córdoba, 1918) reclamó autonomía, cogobierno y libertad de cátedra, y se extendió por América Latina.", "his-egg", "p. 127 aprox."],
      ["Siguió Alvear (1922-1928) y volvió Yrigoyen (1928). La crisis mundial de 1929 y el golpe de 1930 cortaron el ciclo.", "his-santi", "pp. 128-133 aprox."]],
    conceptos:["democracia ampliada", "sufragio universal masculino", "conflicto obrero", "reforma universitaria", "neutralidad"],
    fechas:[["1912", "Ley Sáenz Peña"], ["1916", "Yrigoyen, presidente"], ["1918", "Reforma Universitaria"], ["1919", "Semana Trágica"], ["1922", "Alvear, presidente"], ["1928", "Yrigoyen vuelve"], ["1930", "Golpe de Estado"]],
    preg:["¿Alcanza con votar para que haya democracia? ¿Quiénes seguían sin votar después de 1912?", "¿Por qué un gobierno elegido por el pueblo reprimió huelgas obreras?", "¿Qué pedían los estudiantes de 1918 y qué queda hoy de eso en la universidad?"],
    act:["Leer fragmentos del Manifiesto Liminar de 1918 y relacionarlos con la universidad actual.", "Comparar dos versiones de la Semana Trágica: un diario de la época y un relato de los obreros.", "Gráfico de cuántas personas votaron antes y después de 1912."],
    fuentes:[["his-egg", "pp. 121-129 aprox."], ["his-kap", "cap. 8"], ["his-santi", "pp. 128-133 aprox."]]},
  {id:"mundo", t:"El mundo en la primera mitad del siglo XX", per:"1870-1945",
    k:/primera guerra mundial|gran guerra|segunda guerra mundial|revolucion rusa|totalitarism|fascismo|nazismo|crisis del (29|30)|crisis de 1929|\bcrack\b|imperialismo|revolucion mexicana|entreguerras|holocausto/,
    sint:[["Entre 1870 y 1914 las potencias industriales se repartieron África y Asia; América Latina quedó como proveedora de materias primas.", "his-santi", "pp. 10-31 aprox."],
      ["La Primera Guerra Mundial (1914-1918) fue la primera guerra total. En 1917 la Revolución Rusa creó el primer Estado socialista.", "his-santi", "pp. 54-63 aprox."],
      ["La crisis de 1929, iniciada en la bolsa de Nueva York, llevó al mundo al desempleo, al proteccionismo y a la caída del comercio.", "his-santi", "secc. 2"],
      ["En entreguerras llegaron los totalitarismos: el fascismo en Italia (1922), el nazismo en Alemania (1933) y el estalinismo en la URSS.", "his-egg", "pp. 145-146 y 165-166 aprox."],
      ["La Segunda Guerra Mundial (1939-1945) dejó decenas de millones de muertos y el Holocausto, y terminó con las bombas atómicas sobre Hiroshima y Nagasaki.", "his-santi", "pp. 160-179 aprox."]],
    conceptos:["imperialismo", "guerra total", "revolución", "crisis económica", "totalitarismo", "genocidio"],
    fechas:[["1910", "Revolución Mexicana"], ["1914", "Primera Guerra Mundial"], ["1917", "Revolución Rusa"], ["1929", "Crisis mundial"], ["1933", "Hitler llega al poder"], ["1939", "Segunda Guerra Mundial"], ["1945", "Fin de la guerra"]],
    preg:["¿Cómo llegaba a la Argentina lo que pasaba en Europa? ¿Qué se vendía y qué dejaba de comprarse?", "¿Por qué millones de personas apoyaron a gobiernos totalitarios?", "¿Qué tiene que ver la crisis de 1929 con la industria argentina de los años 30?"],
    act:["Línea de tiempo doble: el mundo arriba y la Argentina abajo, en el mismo período.", "Analizar afiches de propaganda de la guerra: a quién hablan y qué quieren provocar.", "Leer un testimonio del Holocausto y trabajar la idea de genocidio."],
    fuentes:[["his-santi", "secciones 1 a 3; Segunda Guerra Mundial pp. 160-179 aprox."], ["his-egg", "«¿Qué pasaba en el mundo?», pp. 145-146 y 165-166 aprox."]]},
  {id:"d30", t:"La década infame", per:"1930-1943",
    k:/decada infame|restauracion conservadora|golpe de 1930|uriburu|\bjusto\b|fraude patriotico|roca.runciman|concordancia|sustitucion de importaciones|\bisi\b|decada del 30/,
    sint:[["El 6 de septiembre de 1930 el general Uriburu derrocó a Yrigoyen: fue el primer golpe de Estado del siglo XX en la Argentina.", "his-min", "Unidad 3, p. 82"],
      ["Volvieron al poder los conservadores (la Concordancia) con el llamado «fraude patriótico»: por eso el período se conoce como década infame.", "his-min", "Unidad 3, p. 85"],
      ["Ante la crisis mundial, el Estado intervino en la economía: juntas reguladoras, Banco Central (1935) y el pacto Roca-Runciman (1933), que aseguró la venta de carne a Gran Bretaña con concesiones a los frigoríficos británicos.", "his-min", "Unidad 3, pp. 89-91"],
      ["Como se importaba menos, creció la industria que sustituía importaciones, y llegaron a las ciudades migrantes del interior.", "his-egg", "pp. 147-165 aprox."],
      ["El golpe del 4 de junio de 1943 cerró la etapa.", "his-kap", "cap. 9"]],
    conceptos:["golpe de Estado", "fraude electoral", "intervención del Estado", "sustitución de importaciones", "migración interna"],
    fechas:[["1930", "Golpe de Uriburu"], ["1932", "Justo, presidente"], ["1933", "Pacto Roca-Runciman"], ["1935", "Banco Central"], ["1938", "Ortiz, presidente"], ["1943", "Golpe del 4 de junio"]],
    preg:["¿Por qué un golpe militar tuvo apoyo de una parte de la sociedad en 1930?", "¿A quién beneficiaba el pacto Roca-Runciman?", "¿Por qué la crisis de 1929 terminó impulsando fábricas en la Argentina?"],
    act:["Esquema de causas y consecuencias de la sustitución de importaciones.", "Leer las denuncias de Lisandro de la Torre sobre el comercio de carnes y armar una línea de argumentos.", "Buscar fotos de elecciones de los años 30: qué muestran del fraude."],
    fuentes:[["his-min", "Unidad 3, pp. 77-101"], ["his-kap", "cap. 9"], ["his-egg", "cap. IV, pp. 147-165 aprox."]]},
  {id:"peronismo", t:"El peronismo", per:"1943-1955",
    k:/peronismo|\bperon\b|\bevita\b|eva peron|17 de octubre|justicialismo|constitucion de 1949|fundacion eva peron|voto femenino|primer peronismo|bombardeo de (la )?plaza/,
    sint:[["Desde la Secretaría de Trabajo y Previsión (1943), Perón impulsó leyes laborales y ganó el apoyo de los sindicatos. En 1945 se extendieron por decreto las vacaciones pagas, que los empleados de comercio tenían desde 1934, y se estableció el aguinaldo.", "his-min", "Unidad 4, pp. 103-108; decretos 1740 y 33.302 de 1945"],
      ["El 17 de octubre de 1945, miles de trabajadores llegaron a la Plaza de Mayo para pedir su libertad. En 1946 ganó las elecciones presidenciales.", "his-min", "Unidad 4, pp. 109-112"],
      ["Su gobierno nacionalizó ferrocarriles y servicios, usó el IAPI, creado en mayo de 1946, para comerciar las cosechas, impulsó la industria y amplió los derechos sociales, como las jubilaciones.", "his-egg", "pp. 189-190 aprox.; decreto 15.350 de 1946"],
      ["Con el impulso de Eva Perón se sancionó el voto femenino (1947); las mujeres votaron por primera vez en una elección nacional en 1951. La Constitución de 1949 sumó los derechos del trabajador y permitió la reelección.", "his-min", "Unidad 4, pp. 119-120"],
      ["La oposición denunció el autoritarismo: control de la prensa, persecución de opositores. En 1955, después del bombardeo a la Plaza de Mayo (16 de junio), un golpe militar lo derrocó en septiembre.", "his-min", "Unidad 4, pp. 122-124"]],
    conceptos:["Estado de bienestar", "justicia social", "sindicatos", "derechos sociales", "voto femenino", "polarización política"],
    fechas:[["1943", "Golpe y Secretaría de Trabajo"], ["1945", "17 de octubre"], ["1946", "Perón, presidente"], ["1947", "Ley de voto femenino"], ["1949", "Reforma constitucional"], ["1951", "Las mujeres votan en una elección nacional"], ["1955", "Bombardeo y golpe"]],
    preg:["¿Qué derechos laborales de hoy aparecieron en esos años?", "¿Por qué el peronismo despertó tanta adhesión y tanto rechazo a la vez?", "¿Qué cambió en la vida de las mujeres con el voto de 1947?"],
    act:["Comparar dos fuentes del 17 de octubre: una crónica favorable y una opositora. Qué palabras usa cada una.", "Entrevista a abuelos o vecinos sobre lo que les contaron de esos años.", "Leer artículos de la Constitución de 1949 y compararlos con el 14 bis de 1957."],
    fuentes:[["his-min", "Unidad 4, pp. 103-133"], ["his-kap", "cap. 10"], ["his-egg", "pp. 167-200 aprox."], ["his-santi", "pp. 194-204 aprox."]]},
  {id:"prosc", t:"Proscripción, inestabilidad y movilización", per:"1955-1976",
    k:/revolucion libertadora|proscripcion|resistencia peronista|frondizi|\billia\b|onganiato|ongania|cordobazo|tucumanazo|bastones largos|lanusse|camporismo|\bcampora\b|tercer peronismo|ezeiza|triple a|operativo independencia/,
    sint:[["Desde 1955 el peronismo estuvo proscripto: no podía presentarse a elecciones. Los presidentes civiles elegidos con esa restricción, Frondizi e Illia, fueron derrocados (1962 y 1966).", "his-kap", "cap. 11"],
      ["Onganía (1966) prohibió los partidos, intervino las universidades (Noche de los Bastones Largos) y aplicó una política económica que golpeó a economías regionales como la tucumana.", "his-kap", "cap. 12"],
      ["Creció la protesta obrera y estudiantil: el Cordobazo (1969) y, en Tucumán, el Tucumanazo (1970).", "his-bravo", "Introducción, pp. 31 y 90"],
      ["Aparecieron organizaciones armadas. En 1973 volvió el peronismo con Cámpora y luego con Perón, que murió en 1974.", "his-min", "Unidad 5, p. 144"],
      ["Con Isabel Perón se agravaron la crisis y la violencia paraestatal (Triple A). En 1975 empezó en Tucumán el Operativo Independencia, antecedente directo del terrorismo de Estado.", "his-min", "Unidad 5, p. 146"]],
    conceptos:["proscripción", "inestabilidad política", "dictadura", "movilización social", "violencia política"],
    fechas:[["1955", "Golpe: Revolución Libertadora"], ["1958", "Frondizi, presidente"], ["1963", "Illia, presidente"], ["1966", "Golpe de Onganía"], ["1969", "Cordobazo"], ["1970", "Tucumanazo"], ["1973", "Regreso definitivo de Perón"], ["1975", "Operativo Independencia"]],
    preg:["¿Puede haber democracia si el partido más votado no puede presentarse?", "¿Por qué en 1969 y 1970 obreros y estudiantes salieron juntos a la calle?", "¿Qué pasó en Tucumán en esos años que no pasó en otras provincias?"],
    act:["Línea de tiempo de presidentes: civiles en un color, militares en otro. Qué patrón aparece.", "Fotos del Cordobazo y del Tucumanazo: quiénes aparecen y qué reclaman.", "Leer fragmentos de diarios tucumanos de 1970 (hemeroteca o archivo de La Gaceta)."],
    fuentes:[["his-kap", "caps. 11 y 12"], ["his-egg", "pp. 203-273 aprox."], ["his-min", "Unidad 5, pp. 136-146"]]},
  {id:"ingenios", t:"Tucumán: el cierre de los ingenios", per:"1966-1970",
    k:/ingenios?\b|azucar|azucarer|\bzafra|\bfotia\b|caneros?\b|16\.?926|bella vista|santa ana|san pablo|operativo tucuman|economia tucumana|historia de tucuman|pueblos? azucarer/,
    sint:[["En agosto de 1966 la dictadura de Onganía dictó el decreto-ley 16.926, que intervino siete ingenios tucumanos para desmantelarlos: Bella Vista, Esperanza, La Florida, Lastenia, La Trinidad, Nueva Baviera y Santa Ana.", "his-bravo", "p. 28"],
      ["Hacia 1968 eran once las fábricas cerradas. Cayó cerca del 30 % de la producción azucarera, miles de cañeros perdieron su cupo y miles de obreros su trabajo; cerraron también comercios y talleres ligados al azúcar.", "his-bravo", "pp. 29 y 146"],
      ["El libro propone mirar pueblo por pueblo: Santa Ana cerró en 1966; Bella Vista revirtió el cierre gracias a la movilización de su comunidad; en San Pablo, sin amenaza de cierre, la racionalización desató un fuerte conflicto laboral.", "his-bravo", "pp. 11-12"],
      ["Junto a una FOTIA debilitada aparecieron actores nuevos: comisiones pro defensa, cooperativas, curas párrocos, comerciantes y mujeres de los pueblos.", "his-bravo", "pp. 11-14"],
      ["En 1967, durante las protestas, fue asesinada en las calles de Bella Vista la dirigente peronista Hilda Guerrero de Molina.", "his-bravo", "p. 124"],
      ["Como «atenuantes», el Estado lanzó el Operativo Tucumán para diversificar la producción y creó en 1970 la empresa estatal CONASA.", "his-bravo", "p. 29"]],
    conceptos:["monoproducción", "cupo de producción", "racionalización", "diversificación productiva", "pueblo azucarero", "historia local"],
    fechas:[["1966", "Decreto-ley 16.926: siete ingenios intervenidos"], ["1966", "Cierra el ingenio Santa Ana"], ["1967", "Asesinato de Hilda Guerrero de Molina"], ["1968", "Once ingenios cerrados; conflicto en San Pablo"], ["1969", "Bella Vista: huelga de hambre y cooperativa"], ["1970", "CONASA y Tucumanazo"]],
    preg:["¿Por qué el cierre de un ingenio afectaba a todo el pueblo y no solo a los obreros?", "¿Por qué Bella Vista pudo resistir el cierre y Santa Ana no?", "¿Qué saben en tu familia de la zafra y de los ingenios? ¿Qué quedó de esos pueblos?"],
    act:["Entrevista a un familiar o vecino sobre la zafra y los ingenios, con un guion armado en clase.", "Mapa de la provincia con los ingenios cerrados en 1966-1968 y los que siguen funcionando.", "En grupos, un pueblo cada uno (Santa Ana, Bella Vista, San Pablo): qué pasó, quiénes actuaron, cómo terminó. Puesta en común.", "Analizar la tapa del libro de Bravo: machetas zafreras grabadas con el retrato de Hilda Guerrero de Molina. ¿Por qué el artista eligió ese objeto?"],
    fuentes:[["his-bravo", "Introducción, pp. 11-40; Santa Ana, p. 41; Bella Vista, p. 89; San Pablo, p. 137; Comisión Pro Defensa, p. 181"], ["his-kap", "cap. 12"]]},
  {id:"dictadura", t:"Terrorismo de Estado y última dictadura", per:"1976-1983",
    k:/ultima dictadura|dictadura (militar|civico.militar) de 1976|dictadura de 1976|terrorismo de estado|proceso de reorganizacion|golpe de 1976|24 de marzo|desaparecidos|madres de plaza de mayo|abuelas de plaza de mayo|\bvidela\b|martinez de hoz|centros clandestinos|memoria,? verdad y justicia/,
    sint:[["El 24 de marzo de 1976 una Junta Militar (Videla, Massera y Agosti) derrocó a Isabel Perón y se llamó a sí misma Proceso de Reorganización Nacional.", "his-aique", "cap. 1, pp. 14-22"],
      ["Aplicó un plan sistemático de represión: secuestros, centros clandestinos de detención, torturas, asesinatos, desaparición de personas y apropiación de niños. La Justicia y la historiografía lo llaman terrorismo de Estado.", "his-min", "Unidad 5, pp. 136 y 146-150"],
      ["La política económica de Martínez de Hoz abrió la economía, favoreció la especulación financiera, golpeó a la industria y multiplicó la deuda externa.", "his-min", "Unidad 5, p. 151"],
      ["Hubo resistencia: las Madres de Plaza de Mayo (desde 1977), las Abuelas, los organismos de derechos humanos y la Carta Abierta de Rodolfo Walsh (1977).", "his-aique", "cap. 1, fuentes pp. 60-67"],
      ["La derrota en Malvinas (1982) aceleró la salida. Hubo elecciones el 30 de octubre de 1983.", "his-aique", "cap. 1, pp. 41-73"]],
    conceptos:["terrorismo de Estado", "desaparición forzada", "derechos humanos", "deuda externa", "memoria, verdad y justicia"],
    fechas:[["1976", "Golpe del 24 de marzo"], ["1977", "Primeras rondas de las Madres"], ["1978", "Mundial de fútbol"], ["1979", "Visita de la CIDH"], ["1982", "Guerra de Malvinas"], ["1983", "Elecciones del 30 de octubre"]],
    preg:["¿Qué diferencia hay entre un gobierno que comete delitos y el terrorismo de Estado?", "¿Por qué las Madres caminaban en ronda los jueves?", "¿Qué sitios de memoria hay en Tucumán y qué funcionaba allí?"],
    act:["Leer la Carta Abierta de Walsh (fragmentos): qué denuncia y con qué datos.", "Visita o recorrido virtual a un sitio de memoria de Tucumán (ex Jefatura de Policía, ex Arsenal Miguel de Azcuénaga).", "Trabajo con el informe Nunca Más: un capítulo por grupo, con acompañamiento y cuidado de los temas sensibles."],
    fuentes:[["his-aique", "cap. 1, pp. 14-73"], ["his-min", "Unidad 5, pp. 146-155"], ["his-kap", "cap. 13"], ["his-egg", "cap. VIII, pp. 275-291 aprox."], ["his-santi", "«Memoria, verdad y justicia», pp. 225-233 aprox."]]},
  {id:"malvinas", t:"La guerra de Malvinas", per:"1833-1994",
    k:/malvinas|atlantico sur|2 de abril|ex combatientes|veteranos de guerra|crucero general belgrano|\bgaltieri\b|thatcher/,
    sint:[["Gran Bretaña ocupa las Malvinas desde 1833 y la Argentina nunca dejó de reclamar su soberanía; en 1965 la ONU pidió a los dos países que negociaran.", "his-kap", "cap. 13"],
      ["El 2 de abril de 1982 la Junta encabezada por Galtieri desembarcó en las islas, en medio de una crisis económica y de protestas crecientes contra la dictadura.", "his-aique", "cap. 1, pp. 41-50"],
      ["Gran Bretaña envió una flota con apoyo de Estados Unidos. La guerra terminó con la rendición argentina el 14 de junio; murieron 649 argentinos.", "his-min", "Unidad 5, p. 154"],
      ["Muchos soldados eran conscriptos de 18 a 20 años, mal equipados; hubo maltratos de sus propios superiores, que hoy se investigan.", "his-aique", "cap. 1, fuentes pp. 60-67"],
      ["La derrota precipitó el fin de la dictadura. La Constitución de 1994 incluyó el reclamo de soberanía.", "his-aique", "cap. 1, pp. 70-73"]],
    conceptos:["soberanía", "colonialismo", "conscripción", "memoria de la guerra", "veteranos"],
    fechas:[["1833", "Ocupación británica"], ["1965", "Resolución 2065 de la ONU"], ["2/4/1982", "Desembarco argentino"], ["2/5/1982", "Hundimiento del crucero General Belgrano"], ["14/6/1982", "Rendición argentina"], ["1994", "El reclamo, en la Constitución"]],
    preg:["¿Por qué una dictadura que reprimía decidió una guerra que tuvo apoyo popular?", "¿Qué vivieron los soldados de 18 años? ¿Hay veteranos tucumanos cerca de la escuela?", "¿Qué significa hoy reclamar la soberanía por la vía diplomática?"],
    act:["Charla con un veterano de Malvinas preparada con preguntas del curso.", "Comparar las tapas de revistas de abril y de junio de 1982: qué decían y qué ocultaban.", "Mapa del Atlántico Sur con las islas, la plataforma continental y las distancias."],
    fuentes:[["his-aique", "cap. 1, pp. 41-67"], ["his-min", "Unidad 5, p. 154"], ["his-kap", "cap. 13"]]},
  {id:"democracia", t:"Democracia, neoliberalismo y crisis", per:"1983-2001",
    k:/alfonsin|retorno de la democracia|recuperacion democratica|\bconadep\b|juicio a las juntas|plan austral|hiperinflacion|\bmenem|convertibilidad|privatizacion|neoliberal|de la rua|crisis de 2001|\b2001\b|corralito|cacerolazo|piquete|punto final|obediencia debida|reforma constitucional de 1994/,
    sint:[["Raúl Alfonsín (UCR) asumió el 10 de diciembre de 1983. La CONADEP reunió testimonios en el informe Nunca Más (1984) y en 1985 se juzgó a las Juntas militares.", "his-aique", "cap. 2, pp. 74-83"],
      ["Bajo presión militar se dictaron las leyes de Punto Final (1986) y Obediencia Debida (1987).", "his-aique", "cap. 2, pp. 81-88"],
      ["La deuda y la inflación no se resolvieron (Plan Austral, 1985). La hiperinflación de 1989 adelantó el traspaso del mando a Carlos Menem (PJ).", "his-aique", "cap. 2, pp. 84-90"],
      ["Menem indultó a los condenados, aplicó la convertibilidad (un peso igual a un dólar, 1991), privatizó empresas públicas y abrió la economía: bajó la inflación, pero subieron el desempleo y la pobreza.", "his-aique", "cap. 2, pp. 91-103"],
      ["La reforma constitucional de 1994 permitió la reelección y dio rango constitucional a los tratados de derechos humanos.", "his-kap", "cap. 14"],
      ["De la Rúa (Alianza, 1999) mantuvo la convertibilidad. En diciembre de 2001, con el corralito, saqueos y movilizaciones, renunció; la represión del 19 y 20 de diciembre dejó decenas de muertos.", "his-aique", "cap. 2, pp. 104-109"]],
    conceptos:["transición democrática", "derechos humanos", "deuda externa", "neoliberalismo", "privatización", "crisis de representación"],
    fechas:[["1983", "Alfonsín, presidente"], ["1984", "Informe Nunca Más"], ["1985", "Juicio a las Juntas"], ["1989", "Hiperinflación; asume Menem"], ["1991", "Convertibilidad"], ["1994", "Reforma constitucional"], ["2001", "Crisis y renuncia de De la Rúa"]],
    preg:["¿Qué significó juzgar a las Juntas en 1985, cuando en otros países no se hizo?", "¿Por qué la convertibilidad tuvo tanto apoyo al principio y terminó en crisis?", "¿Qué recuerdan tus familiares de diciembre de 2001?"],
    act:["Ver un fragmento del alegato de Strassera en el Juicio a las Juntas y analizar sus argumentos.", "Gráfico de inflación y desempleo de 1983 a 2001: qué muestran juntos.", "Entrevistas a adultos sobre 2001: el corralito, el trabajo, el barrio."],
    fuentes:[["his-aique", "cap. 2, pp. 74-117"], ["his-min", "Unidad 5, pp. 155-173"], ["his-kap", "cap. 14"], ["his-egg", "pp. 292-347 aprox."]]},
  {id:"reciente", t:"La Argentina reciente", per:"2002-2015",
    k:/\bduhalde|kirchner|kirchnerismo|cristina fernandez|resolucion 125|conflicto (con el|del) campo|asignacion universal|matrimonio igualitario|ley de medios|servicios de comunicacion audiovisual|reapertura de los juicios|argentina reciente|historia reciente/,
    sint:[["Después de la crisis, Eduardo Duhalde (2002-2003) salió de la convertibilidad con una fuerte devaluación y amplió los planes sociales (Jefes y Jefas de Hogar).", "his-aique", "cap. 3, pp. 118-123"],
      ["Néstor Kirchner (2003-2007) renegoció la deuda e impulsó la anulación de las leyes de Punto Final y Obediencia Debida (2003); en 2005 la Corte Suprema las declaró inconstitucionales y se reabrieron los juicios por crímenes de lesa humanidad.", "his-aique", "cap. 3, pp. 124-135"],
      ["Con Cristina Fernández de Kirchner (2007-2015): conflicto con las entidades del campo por las retenciones móviles (2008), fin de las AFJP (2008), Asignación Universal por Hijo (2009), ley de Servicios de Comunicación Audiovisual (2009) y matrimonio igualitario (2010).", "his-aique", "cap. 3, pp. 136-155"],
      ["Es historia reciente y en disputa. Para unos, fueron años de crecimiento y ampliación de derechos; para otros, de inflación, conflicto institucional y estadísticas oficiales cuestionadas. Conviene trabajar con fuentes de distintas posiciones.", "his-min", "Unidad 6, pp. 175-205"]],
    conceptos:["historia reciente", "derechos humanos", "políticas sociales", "conflicto distributivo", "ampliación de derechos"],
    fechas:[["2001", "Crisis de diciembre"], ["2002", "Fin de la convertibilidad"], ["2003", "Néstor Kirchner, presidente"], ["2005", "La Corte declara inconstitucionales las leyes de impunidad"], ["2008", "Conflicto por la resolución 125"], ["2009", "Asignación Universal por Hijo"], ["2010", "Matrimonio igualitario"]],
    preg:["¿Se puede estudiar como historia algo que vivieron nuestros padres?", "¿Qué derechos de hoy se sancionaron en esos años?", "¿Por qué las opiniones sobre esta etapa están tan divididas?"],
    act:["Comparar dos editoriales de diarios con miradas opuestas sobre un mismo hecho (por ejemplo, el conflicto de 2008).", "Línea de tiempo de leyes y derechos, con la fuente de cada una.", "Entrevista a un adulto sobre cómo vivió un hecho de esos años."],
    fuentes:[["his-aique", "cap. 3, pp. 118-155"], ["his-min", "Unidad 6, pp. 175-205"], ["his-kap", "cap. 15"]]}
];
const hisLibro = id => HIS_LIBROS.find(L => L.id === id);
const hisCorto = id => ({"funes":"Funes (s. f.)", "efemerides":"Guralnik, Silber y Moszkowicz Rubel (s. f.)", "his-min":"Ministerio de Educación (2015)", "his-aique":"Alonso, Vázquez y Rosenberg (2013)", "his-kap":"Basualdo y otros (2013)", "his-egg":"Eggers-Brass (2002)", "his-santi":"Andújar y otras (s. f.)", "his-bravo":"Bravo (coord.) (2022)"})[id] || "";

/* ---------- Figuras de Historia: líneas de tiempo y esquemas propios ---------- */
const HIS_COL = [FT_AZUL, FT_VERDE, FT_NARANJA, FT_VIOLETA, FT_ROJO];
const HIS_CLARO = {azul:"#e6eef8", verde:"#e5f2ec", naranja:"#fbefdc", rojo:"#f8e3e1", violeta:"#eee8f8", gris:"#f0f2f1"};
function hisWrap(s, n){
  const out = []; let l = "";
  String(s).split(/\s+/).forEach(w => { if ((l + " " + w).trim().length > n && l){ out.push(l); l = w; } else l = (l + " " + w).trim(); });
  if (l) out.push(l); return out;
}
function hisTxtLineas(x, y, lines, o){ return lines.map((t, i) => ftT(x, y + i * ((o && o.lh) || 19), t, o)).join(""); }
function hisCaja(x, y, w, h, fondo, borde, lines, o){
  const fs = (o && o.fs) || 16, lh = fs + 3, y0 = y + h / 2 - (lines.length - 1) * lh / 2 + fs * 0.35;
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" fill="${fondo}" stroke="${borde}" stroke-width="2"/>` + lines.map((t, i) => ftT(x + w / 2, y0 + i * lh, t, {a:"middle", fs:o && o.b1 && i < o.b1 ? fs + 2 : fs, b:(o && o.b) || (o && o.b1 && i < o.b1)})).join("");
}
function hisLinea(T){
  const F = T.fechas, n = F.length, x0 = 112, x1 = 688, dx = n > 1 ? (x1 - x0) / (n - 1) : 0, eje = 285;
  const ancho = Math.max(14, Math.min(22, Math.floor(2 * dx / 9.2)));
  let o = ftT(40, 50, "Línea de tiempo: " + T.t, {fs:hisWrap(T.t, 40).length > 1 ? 20 : 23, b:true}) + ftT(40, 80, T.per, {fs:17, c:FT_SUAVE});
  o += `<line x1="50" y1="${eje}" x2="742" y2="${eje}" stroke="${FT_TINTA}" stroke-width="3"/><path d="M758 ${eje} l-16 -8 v16z" fill="${FT_TINTA}"/>`;
  F.forEach(([a, h], i) => {
    const x = n > 1 ? x0 + i * dx : 400, arriba = i % 2 === 0, c = HIS_COL[i % HIS_COL.length];
    const L = hisWrap(h, ancho).slice(0, 4);
    o += `<circle cx="${x.toFixed(1)}" cy="${eje}" r="9" fill="${c}" stroke="#fff" stroke-width="2"/>`;
    if (arriba){
      const yA = eje - 40, yT = yA - 30 - (L.length - 1) * 21;
      o += `<line x1="${x.toFixed(1)}" y1="${eje - 10}" x2="${x.toFixed(1)}" y2="${yA + 8}" stroke="${c}" stroke-width="2"/>`;
      o += ftT(x, yA, a, {a:"middle", b:true, fs:a.length > 6 ? 17 : 22, c}) + hisTxtLineas(x, yT, L, {a:"middle", fs:17, lh:21});
    } else {
      const yA = eje + 56;
      o += `<line x1="${x.toFixed(1)}" y1="${eje + 10}" x2="${x.toFixed(1)}" y2="${yA - 22}" stroke="${c}" stroke-width="2"/>`;
      o += ftT(x, yA, a, {a:"middle", b:true, fs:a.length > 6 ? 17 : 22, c}) + hisTxtLineas(x, yA + 30, L, {a:"middle", fs:17, lh:21});
    }
  });
  o += ftT(40, 482, "Esquema de Lapacho. Las distancias entre fechas no son proporcionales al tiempo.", {fs:13, c:FT_SUAVE});
  return ftSvg(o);
}
const HIS_ESQ = {
  mayo:{t:"Causas de la Revolución de Mayo: externas e internas", svg:() => {
    let o = ftT(400, 44, "¿Por qué hubo una revolución en 1810?", {a:"middle", fs:23, b:true});
    o += ftT(205, 92, "Causas externas", {a:"middle", b:true, c:FT_AZUL}) + ftT(595, 92, "Causas internas", {a:"middle", b:true, c:FT_VERDE});
    ["Napoleón ocupa España y el rey queda preso (1808)", "Ideas de la Ilustración", "Independencia de EE. UU. y Revolución Francesa"].forEach((s, i) => { o += hisCaja(40, 108 + i * 72, 330, 60, HIS_CLARO.azul, FT_AZUL, hisWrap(s, 34), {fs:16}); });
    ["Invasiones inglesas y milicias criollas (1806-1807)", "Comerciantes que piden comercio libre", "Criollos relegados de los cargos de gobierno"].forEach((s, i) => { o += hisCaja(430, 108 + i * 72, 330, 60, HIS_CLARO.verde, FT_VERDE, hisWrap(s, 34), {fs:16}); });
    o += ftFlecha(205, 330, 320, 382, FT_AZUL, 3) + ftFlecha(595, 330, 480, 382, FT_VERDE, 3);
    o += hisCaja(200, 386, 400, 74, HIS_CLARO.naranja, FT_NARANJA, ["Mayo de 1810:", "cabildo abierto y Primera Junta"], {fs:18, b:true});
    return ftSvg(o + ftT(40, 488, "Esquema de Lapacho para discutir en clase: ¿cuál de las causas pesó más?", {fs:13, c:FT_SUAVE})); }},
  agro:{t:"El modelo agroexportador: qué vendía y qué compraba la Argentina", svg:() => {
    let o = ftT(400, 44, "El modelo agroexportador (1880-1930)", {a:"middle", fs:23, b:true});
    o += hisCaja(30, 120, 200, 220, HIS_CLARO.verde, FT_VERDE, ["Argentina", "", "Tierras de la", "pampa húmeda", "Estancias y chacras", "Puertos y ferrocarriles"], {fs:16, b1:1});
    o += hisCaja(570, 120, 200, 220, HIS_CLARO.azul, FT_AZUL, ["Gran Bretaña", "y Europa", "", "Fábricas", "Bancos", "Población que emigra"], {fs:16, b1:2});
    o += ftFlecha(240, 175, 560, 175, FT_VERDE, 4) + ftT(400, 162, "Exporta: carnes, cereales y lanas", {a:"middle", fs:16, b:true, c:FT_VERDE});
    o += ftFlecha(560, 240, 240, 240, FT_AZUL, 4) + ftT(400, 227, "Importa: manufacturas y capitales", {a:"middle", fs:16, b:true, c:FT_AZUL}) + ftT(400, 262, "(ferrocarriles, frigoríficos, préstamos)", {a:"middle", fs:14, c:FT_SUAVE});
    o += ftFlecha(560, 310, 240, 310, FT_NARANJA, 4) + ftT(400, 297, "Llegan inmigrantes: mano de obra", {a:"middle", fs:16, b:true, c:FT_NARANJA});
    o += hisTxtLineas(400, 400, ["División internacional del trabajo: la Argentina vende materias primas", "y compra productos industriales. ¿Qué pasa si los compradores dejan de comprar?"], {a:"middle", fs:16, lh:24});
    return ftSvg(o + ftT(40, 488, "Esquema de Lapacho.", {fs:13, c:FT_SUAVE})); }},
  d30:{t:"La sustitución de importaciones después de la crisis de 1929", svg:() => {
    let o = ftT(400, 44, "De la crisis de 1929 a la industria nacional", {a:"middle", fs:23, b:true});
    const B = [[30, 90, "Crisis mundial de 1929", HIS_CLARO.rojo, FT_ROJO], [290, 90, "Caen las exportaciones y entran menos divisas", HIS_CLARO.naranja, FT_NARANJA], [550, 90, "Se importa menos: faltan productos industriales", HIS_CLARO.naranja, FT_NARANJA], [160, 300, "Crecen fábricas locales que sustituyen lo que antes se importaba", HIS_CLARO.verde, FT_VERDE], [440, 300, "Migración del interior a las ciudades: nuevos obreros", HIS_CLARO.azul, FT_AZUL]];
    B.forEach(([x, y, s, f, c]) => { o += hisCaja(x, y, 220, 110, f, c, hisWrap(s, 22), {fs:16}); });
    o += ftFlecha(252, 145, 286, 145, FT_TINTA, 3) + ftFlecha(512, 145, 546, 145, FT_TINTA, 3);
    o += `<path d="M660 202 C660 260 300 250 275 292" fill="none" stroke="${FT_TINTA}" stroke-width="3"/><path d="M270 298 l1 -16 l12 9z" fill="${FT_TINTA}"/>`;
    o += ftFlecha(382, 355, 436, 355, FT_TINTA, 3);
    o += ftT(400, 448, "Esto se llama industrialización por sustitución de importaciones.", {a:"middle", fs:16, b:true});
    return ftSvg(o + ftT(40, 488, "Esquema de Lapacho.", {fs:13, c:FT_SUAVE})); }},
  ingenios:{t:"Actores del cierre de ingenios en Tucumán (1966-1968)", svg:() => {
    let o = ftT(400, 36, "El cierre de ingenios en Tucumán: quiénes actuaron", {a:"middle", fs:22, b:true});
    const A = [[30, 62, "Estado nacional: decreto-ley 16.926 (1966)"], [570, 62, "Industriales: cierres y racionalización"], [20, 215, "Obreros y FOTIA"], [580, 215, "Cañeros que pierden su cupo"], [30, 368, "Comisiones pro defensa y cooperativas"], [570, 368, "Curas párrocos, comerciantes y mujeres"]];
    A.forEach(([x, y]) => { o += `<line x1="400" y1="250" x2="${x + 100}" y2="${y + 35}" stroke="${FT_GRIS}" stroke-width="2"/>`; });
    A.forEach(([x, y, s], i) => { o += hisCaja(x, y, 200, 70, i < 2 ? HIS_CLARO.gris : HIS_CLARO.azul, i < 2 ? FT_SUAVE : FT_AZUL, hisWrap(s, 24), {fs:15}); });
    o += hisCaja(265, 205, 270, 90, HIS_CLARO.rojo, FT_ROJO, ["Cierre de ingenios", "en Tucumán (1966-1968)"], {fs:18, b:true});
    o += ftT(400, 470, "7 ingenios intervenidos en agosto de 1966 → 11 cerrados hacia 1968", {a:"middle", fs:16, b:true, c:FT_ROJO});
    return ftSvg(o + ftT(40, 492, "Esquema de Lapacho a partir de Bravo (coord.), 2022, pp. 11-29.", {fs:13, c:FT_SUAVE})); }}
};
/* Las figuras de Historia entran en la misma lista que las de Física: aparecen debajo del tema y en «Imágenes» */
HIS_TEMAS.forEach(T => {
  FIG_TEMA.push({id:"h-" + T.id, t:`Línea de tiempo: ${T.t} (${T.per})`, k:T.k, his:T.id, svg:() => hisLinea(T)});
  if (HIS_ESQ[T.id]) FIG_TEMA.push({id:"h-esq-" + T.id, t:HIS_ESQ[T.id].t, k:T.k, his:T.id, svg:HIS_ESQ[T.id].svg});
});

/* ---------- Qué tema de Historia corresponde a la planificación ---------- */
function hisTemas(){
  const tema = ftNorm(val("tema")), cont = ftNorm([val("contenidos"), val("nombre")].join(" "));
  if (!tema.trim() && !cont.trim()) return [];
  return HIS_TEMAS.map(T => ({T, p:(T.k.test(tema) ? 3 : 0) + (T.k.test(cont) ? 1 : 0)})).filter(x => x.p > 0).sort((a, b) => b.p - a.p).map(x => x.T);
}
/* Agrega texto a un campo sin avisar (el aviso lo da quien llama). Devuelve "ok", "ya" o "no". */
function hisCampo(id, texto){
  const el = $(id);
  /* Desde «Hoy» o «Más» en el celular el campo no se ve, pero la planificación lo tiene */
  if (!el || (!camposPrompt("plan").includes(id) && (el.closest("[hidden]") || (!el.getClientRects().length && !el.closest("details:not([open])"))))) return "no";
  const v = el.value.trim();
  if (v && norm(v).includes(norm(texto).slice(0, 60))) return "ya";
  const guion = id === "bibliografia" && /^- /m.test(v) && !/^- /.test(texto) ? "- " : "";
  el.value = v ? `${v}\n${guion}${texto}` : texto;
  el.dispatchEvent(new Event("input", {bubbles:true}));
  return "ok";
}
function hisPreguntasTexto(T){ return `Preguntas para abrir el tema (${T.t}):\n${T.preg.map(q => "- " + q).join("\n")}`; }
function hisUsar(id){
  const T = HIS_TEMAS.find(x => x.id === id); if (!T) return;
  const antes = foto(), en = [], libros = T.fuentes.map(([l]) => hisLibro(l)).filter((L, i, A) => L && A.indexOf(L) === i && !bbmCitado(L));
  libros.forEach(L => hisCampo("bibliografia", L.ref));
  if (libros.length) en.push(libros.length === 1 ? "un libro en la bibliografía" : `${libros.length} libros en la bibliografía`);
  const k = bbmDest("ini") || bbmDest("diag"), P = hisPreguntasTexto(T);
  if (k && !bbmHay(k, P)){
    const el = $(k), v = el.value.trim(); el.value = !v ? P : k === "sc1_a" || k === "etapa1" ? `${P}\n${v}` : `${v}\n${P}`;
    el.dispatchEvent(new Event("input", {bubbles:true})); en.push(`las preguntas en «${etiquetaDe(k)}»`);
  }
  if (ftAgregar("h-" + T.id, true)) en.push("la línea de tiempo en las figuras");
  if (en.length) toast(`Quedaron ${listaNatural(en)}.`, {label:"Deshacer", fn:() => { aplicar(antes); refresh(); hisRender(); bibRefrescarVista(); hisRefrescarFicha(); }});
  else toast("Todo eso ya está en la planificación.");
  hisRender(); bibRefrescarVista(); hisRefrescarFicha();
}
function hisFichaTexto(T){
  return [`${T.t} (${T.per})`, "", "Síntesis:", ...T.sint.map(([s, l, p]) => `- ${s} (${hisCorto(l)}, ${p})`), "", "Conceptos: " + T.conceptos.join(", ") + ".", "", "Fechas:", ...T.fechas.map(([a, h]) => `- ${a}: ${h}`), "", "Preguntas:", ...T.preg.map(q => "- " + q), "", "Actividades con fuentes:", ...T.act.map(a => "- " + a), "", "Para leer más:", ...T.fuentes.map(([l, p]) => `- ${(hisLibro(l) || {}).ref} ${p}.`)].join("\n");
}
function htmlHisFicha(T, enDialogo){
  const figs = FIG_TEMA.filter(f => f.his === T.id);
  return `<div class="his-f">
    <p class="bib-h">Síntesis</p><ul class="his-sint">${T.sint.map(([s, l, p]) => `<li>${esc(s)} <small class="bib-d">(${esc(hisCorto(l))}, ${esc(p)})</small></li>`).join("")}</ul>
    <p class="bib-h">Conceptos</p><ul class="his-con">${T.conceptos.map(c => `<li>${esc(c)}</li>`).join("")}</ul>
    <p class="bib-h">Fechas</p><ol class="his-fe">${T.fechas.map(([a, h]) => `<li><b>${esc(a)}</b> ${esc(h)}</li>`).join("")}</ol>
    <p class="bib-h">Preguntas para abrir el tema</p><ul>${T.preg.map(q => `<li>${esc(q)}</li>`).join("")}</ul>
    <div class="cur-bar"><button type="button" class="btn btn-sm" data-his-preg="${esc(T.id)}">Agregar las preguntas</button></div>
    <p class="bib-h">Actividades con fuentes</p><ul class="his-act">${T.act.map((a, i) => `<li><span>${esc(a)}</span><button type="button" class="btn btn-sm" data-his-act="${esc(T.id)}|${i}" aria-label="Agregar a la planificación: ${esc(a)}">Agregar</button></li>`).join("")}</ul>
    ${figs.length ? `<p class="bib-h">Figuras</p><ul class="ft-l">${figs.map(f => { const ya = ftYaEsta(f); return `<li class="ft-it"><img src="${svgSrc(f.svg())}" alt="" width="120" height="75" loading="lazy"><span class="ft-t">${esc(f.t)}</span>${ya ? `<span class="ft-ya">Agregada</span>` : `<button type="button" class="btn btn-sm" data-ftadd="${esc(f.id)}" aria-label="Agregar la figura: ${esc(f.t)}">Agregar</button>`}</li>`; }).join("")}</ul>` : ""}
    <p class="bib-h">Para leer más</p><ul class="his-fu">${T.fuentes.map(([l, p]) => { const L = hisLibro(l); return L ? `<li><b>${esc(L.t)}</b> <small class="bib-d">${esc(L.a)}: ${esc(p)}</small> <button type="button" class="linkbtn" data-bib-ref="${esc(L.id)}" data-his-ref="${esc(L.id)}">${bbmCitado(L) ? "Está en la bibliografía" : "Agregar a la bibliografía"}</button>${L.url ? ` <a class="linkbtn" href="${esc(L.url)}" target="_blank" rel="noopener">Abrir en Drive</a>` : ""}</li>` : ""; }).join("")}</ul>
    <div class="cur-bar"><button type="button" class="btn btn-sm btn-primary" data-his-usar="${esc(T.id)}">Usar en la planificación</button><button type="button" class="btn btn-sm" data-his-copiar="${esc(T.id)}">Copiar la ficha</button>${enDialogo ? "" : ""}</div>
    <p class="hint">Síntesis propia de Lapacho a partir de los libros citados. Antes de citar una página marcada «aprox.», revisala en el libro.</p>
  </div>`;
}
function abrirHisFicha(id){
  const T = HIS_TEMAS.find(x => x.id === id); if (!T) return;
  if (!$("his-ficha")) document.body.insertAdjacentHTML("beforeend", `<dialog class="lib bancodlg" id="his-ficha" aria-labelledby="his-ficha-t"><div class="lib-in"><div class="lib-head"><h2 id="his-ficha-t">Ficha de Historia</h2><button type="button" class="linkbtn" data-cerrar="his-ficha">Cerrar</button></div><p class="hint" id="his-ficha-per"></p><div id="his-ficha-doc"></div></div></dialog>`);
  $("his-ficha").dataset.tema = id;
  $("his-ficha-t").textContent = T.t;
  $("his-ficha-per").textContent = `${T.per}. Para Historia, Formación Ética y Ciudadana o Ciencias Sociales.`;
  $("his-ficha-doc").innerHTML = htmlHisFicha(T, true);
  abrirDialogo("his-ficha");
}
let HIS_PEND = 0;
function hisRender(){
  clearTimeout(HIS_PEND);
  HIS_PEND = setTimeout(() => {
    try {
      const tema = $("tema"); if (!tema) return;
      const L = hisTemas(); let box = $("his-sug");
      if (!L.length || state.modo === "anual"){ if (box) box.remove(); return; }
      const T = L[0];
      const html = `<p class="ft-h">${lpSvg("libro", "lp-ic")}Ficha de Historia: ${esc(T.t)} <small>(${esc(T.per)})</small></p>
        <p class="his-res">${esc(T.sint[0][0])}</p>
        <p class="hint">Síntesis, fechas, preguntas y actividades con fuentes.</p>
        <div class="cur-bar"><button type="button" class="btn btn-sm btn-primary" data-his-usar="${esc(T.id)}">Usar en la planificación</button><button type="button" class="btn btn-sm" data-his-ver="${esc(T.id)}">Ver la ficha</button></div>
        ${L.length > 1 ? `<p class="his-otras">También puede servir: ${L.slice(1, 4).map(o => `<button type="button" class="linkbtn" data-his-ver="${esc(o.id)}">${esc(o.t)}</button>`).join(" · ")}</p>` : ""}`;
      if (!box){
        const ref = $("ft-sug") || tema.closest(".f") || tema.parentElement;
        ref.insertAdjacentHTML("afterend", `<div class="ft-sug his-sug f full" id="his-sug" role="region" aria-label="Ficha de Historia para este tema"></div>`); box = $("his-sug");
      } else {
        const ft = $("ft-sug"); if (ft && box.previousElementSibling !== ft) ft.insertAdjacentElement("afterend", box);
      }
      if (box.innerHTML !== html) box.innerHTML = html;
    } catch (e) { logSilencioso(e); }
  }, 180);
}
function ftRenderV88(){ ftRenderV82(); hisRender(); }

/* ---------- Biblioteca: pestaña «Historia» ---------- */
function bbmHtmlHis(){
  const L = hisTemas(), R = HIS_TEMAS.filter(T => !L.includes(T)), f = (T, ab) => bbmDet("h-" + T.id, esc(T.t), esc(T.per), htmlHisFicha(T), ab);
  return `<p class="hint">Una ficha por tema, de los pueblos originarios a la Argentina reciente: síntesis con libro y página, conceptos, fechas, preguntas y actividades con fuentes.</p>
    ${L.length ? `<h3 class="bbm-h">Para tu planificación</h3>${L.map((T, i) => f(T, i === 0)).join("")}<h3 class="bbm-h">Los demás temas</h3>` : ""}${R.map(T => f(T, false)).join("")}`;
}
function init97(){
  try {
    if (init97.ok) return; init97.ok = true;
    document.addEventListener("click", e => {
      const t = e.target; if (!t.closest) return;
      const de = id => HIS_TEMAS.find(x => x.id === id);
      const u = t.closest("[data-his-usar]"); if (u){ hisUsar(u.dataset.hisUsar); return; }
      const v = t.closest("[data-his-ver]"); if (v){ abrirHisFicha(v.dataset.hisVer); return; }
      const p = t.closest("[data-his-preg]"); if (p){ const T = de(p.dataset.hisPreg); if (T) bbmPoner([[bbmDest("ini") ? "ini" : "diag", hisPreguntasTexto(T)]]); return; }
      const a = t.closest("[data-his-act]"); if (a){ const [id, i] = a.dataset.hisAct.split("|"), T = de(id); if (T) bbmPoner([["des", `- Actividad con fuentes: ${T.act[+i]}`]]); return; }
      const c = t.closest("[data-his-copiar]"); if (c){ const T = de(c.dataset.hisCopiar); if (T) copiarTexto(hisFichaTexto(T), "Copié la ficha completa."); return; }
      /* «Agregar a la bibliografía» fuera del diálogo de la Biblioteca (en la ficha que se abre desde el tema) */
      const r = t.closest("[data-his-ref]"); if (r && !r.closest("#biblio")){ const L = hisLibro(r.dataset.hisRef); if (L) bbmPoner([["bib", L.ref, L]]); return; }
      if (t.closest('[data-cerrar="his-ficha"]')) cerrarDialogo("his-ficha");
      if (t.closest("#his-ficha [data-ftadd]")) setTimeout(hisRefrescarFicha, 60);
    });
    hisRender();
  } catch (e) { registrarError("init97", e, "aviso"); }
}
function hisRefrescarFicha(){ const D = $("his-ficha"); if (D && D.open){ const T = HIS_TEMAS.find(x => x.id === D.dataset.tema); if (T) $("his-ficha-doc").innerHTML = htmlHisFicha(T, true); } }
CT_RUTAS.push({id:"historia", t:"Fichas de Historia", d:"Síntesis, fechas, preguntas y actividades con fuentes para cada tema de Historia argentina.", a:() => abrirBiblio("his"), p:[[/\b(fichas? de historia|historia argentina|linea de tiempo de historia|ingenios|cierre de ingenios|revolucion de mayo|peronismo|dictadura|malvinas)\b/, 3]]});

