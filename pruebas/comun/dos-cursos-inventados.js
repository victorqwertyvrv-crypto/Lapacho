/* dos cursos inventados, tres clases por semana, listas cargadas, dos semanas de uso */
module.exports=()=>{const N=['Acosta, Lía','Brito, Teo','Cruz, Mora','Díaz, Uma','Funes, Gael','Gómez, Ian','Luna, Sol','Medina, Noa'];
const d=cdatos();const mk=(curso,anio,hor)=>{const c=cursoNuevo({curso,materia:'fisica',anio,ciclo:'2026',escuela:'Escuela Uno',docente:'Docente de Prueba',alumnos:N});c.horario=hor;d.cursos.push(c);return c};
const a=mk('2.º A','8',[{dia:1,ini:'08:00',fin:'09:20'},{dia:3,ini:'08:00',fin:'09:20'}]),b=mk('4.º B','10',[{dia:2,ini:'14:00',fin:'15:20'},{dia:4,ini:'14:00',fin:'15:20'}]);
[a,b].forEach(c=>{const E=cpEstado(c);[...E.est].forEach(([f,x],k)=>{if(x.k!=='no'&&f<'2026-08-10'&&f>'2026-07-26'){c.asis[f]={};c.alumnos.forEach((s,i)=>c.asis[f][s.id]=k%7===i?'A':'P');c.temas.push({id:'t'+k,f,tema:'Fuerzas '+k,act:''})}});c.clDesde='2026-07-27'});
d.sel=a.id;cguardar();prefSet('respaldo',Date.now());renderTuDia();return [a.id,b.id]};
