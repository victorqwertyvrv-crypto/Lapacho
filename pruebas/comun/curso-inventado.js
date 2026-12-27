/* curso inventado: doce estudiantes, dos trimestres, evaluaciones, asistencia y temas */
module.exports=()=>{const N=['Acosta, Lía','Brito, Teo','Cruz, Mora','Díaz, Uma','Funes, Gael','Gómez, Ian','Luna, Sol','Medina, Noa','Paz, Bruno','Ríos, Emi','Sosa, Luz','Vega, Nico'];
const c=cursoNuevo({curso:'2.º A',materia:'fisica',anio:'8',ciclo:'2026',escuela:'Escuela Uno',docente:'Docente de Prueba',alumnos:N});c.horario=[{dia:1,ini:'08:00',fin:'09:20'},{dia:3,ini:'08:00',fin:'09:20'}];
const P=c.periodos,ev=(id,n,f,p)=>{c.evals.push({id,t:n,f,p});return id};
const e1=ev('e1','Prueba de cinemática','2026-05-04',0),e2=ev('e2','Trabajo práctico 1','2026-05-20',0),e3=ev('e3','Prueba de dinámica','2026-08-05',1),e4=ev('e4','Trabajo práctico 2','2026-08-26',1);
const G=[[8,9,7,8],[5,6,4,5],[10,9,9,10],[6,7,3,''],[7,7,6,7],[4,5,5,4],[9,8,8,9],[7,6,'A',7],[3,6,2,4],[8,8,7,''],[6,6,6,6],[9,10,8,9]];
c.alumnos.forEach((a,i)=>{[e1,e2,e3,e4].forEach((e,k)=>{const v=G[i][k];if(v!==''){(c.notas[a.id]=c.notas[a.id]||{})[e]=String(v)}})});
const E=cpEstado(c,'2026-09-02');[...E.est].forEach(([f,x],k)=>{if(x.k!=='no'&&f<'2026-09-02'){c.asis[f]={};c.alumnos.forEach((a,i)=>c.asis[f][a.id]=(i===8&&k%3===0)||(i===5&&k%5===0)||(k%11===i)?'A':'P');if(k%6)c.temas.push({id:'t'+k,f,tema:'Tema '+k,act:''})}});
c.fichas={};c.fichas[c.alumnos[1].id]={tel:'381 555 0101'};c.fichas[c.alumnos[8].id]={tel:'381 555 0102'};
const d=cdatos();d.cursos.push(c);d.sel=c.id;cguardar();prefSet('respaldo',Date.now());renderTuDia();return JSON.stringify(P)};
