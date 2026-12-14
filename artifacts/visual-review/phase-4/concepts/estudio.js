// Láminas aisladas para revisión. Todos los datos de invitado y del reloj son sintéticos.
const propuestas = [
  ['A', 'Fine Art Champagne', 'Una orquídea grabada enlaza el sello, el pliego y la tarjeta de la familia.'],
  ['B', 'Timeless Romance', 'La cinta se abre sobre el papel en relieve. La cursiva da paso a la firma.'],
  ['C', 'Modern Luxury Editorial', 'Un arco de luz enmarca la fecha. El paisaje se dibuja al llegar la tarde.'],
]
const familia = { nombre: 'Familia del Valle', pases: 4 }
const capitulos = ['El sobre', 'Los novios', 'Pases', 'El gran día', 'Celebración', 'Regalos', 'RSVP futuro', 'Despedida']
const monogramas = {
  A: '<path d="M17 19h14l15 39 16-39h11v1h-5v48h6v1H55v-1h6V25L43 70 24 23v39q0 6 7 6v1H17v-1q6 0 6-6V20h-6Zm23 27h24c34 0 34 44 0 44H40v-1h7V47h-7Zm14 1v42h9c25 0 25-42 0-42Z" fill-rule="evenodd"/><path fill="none" stroke="currentColor" d="M10 54Q-1 17 39 9M11 31Q4 29 6 18Q13 24 11 31M20 17Q24 8 34 6Q30 13 20 17M79 32Q87 33 91 43M75 26Q86 26 91 35Q83 34 75 26"/>',
  B: '<g fill="none" stroke="currentColor" stroke-linecap="round"><path d="M6 60C-7 31 63 5 42 25S-7 91 25 64L60 19 38 76 82 16Q59 47 55 68C50 94 98 79 92 47S14 62 38 70Q47 72 59 56M76 41C61 45 59 103 24 86S88 69 84 93" stroke-width="1.5"/><path d="M82 16Q55 52 54 67M59 21 37 76M75 42Q67 42 52 74" stroke-width="3"/></g>',
  C: '<path d="M14 13h6l23 28 22-28h4v63h-4V16L43 44 18 15v61h-2V14h-2Zm28 29c61 0 61 44 0 44v-1c55 0 55-42 0-42Zm-1 0h4v51h-4Z"/>',
}
const marca = id => '<svg aria-hidden="true" class="mark" viewBox="0 0 100 100" fill="currentColor">'+monogramas[id]+'</svg>'
const flor = '<svg class="flor" viewBox="0 0 112 68" aria-hidden="true" fill="none" stroke="currentColor"><path d="M3 61Q52 59 78 21M23 59Q9 49 9 36Q23 39 23 59M34 55Q45 66 58 58Q43 52 34 55M49 46Q41 39 42 29Q53 36 49 46M58 40Q65 51 82 43Q72 37 58 40M68 33Q76 8 52 6Q53 34 76 24Q65-1 83 2T81 22Q95-2 108 15T82 25Q109 27 97 39T79 27Q84 36 73 37T75 25M77 20q-7-3-5 3t10 0Z"/></svg>'
const regalo = '<svg class="gift" viewBox="0 0 160 116" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.3"><path d="M26 54 80 17l54 37v59H26ZM26 54l54 36 54-36M27 111l43-28m63 28L90 83M42 65V35h76v30M49 69V42h62v27M80 52q-10-10-10 1 0 4 10 12 10-8 10-12 0-11-10-1ZM8 48v16m-6-8h12m128-29v20m-7-10h14M49 11v14m-5-7h10m47-16v16m-6-8h12"/></svg>'
const date = '<span class="date cap">16 de enero de 2027</span>'
const nombres = id => '<div class="names"><span>Mario <small>Portillo</small></span><i>&amp;</i><span>Dorita <small>España</small></span></div>'
const reloj = '<div class="time">'+['34 Días','07 Horas','42 Minutos','18 Segundos'].map(item=>{
  const [num,label]=item.split(' ')
  return '<span>'+num+'<small>'+label+'</small></span>'
}).join('')+'</div>'
const esquemas = {
  A: ['lacrado','pliego','tarjeta','reloj','ramo','sobre','accion','firma'],
  B: ['cinta','arco','pliego','reloj','tarjeta','sobre','accion','arco'],
  C: ['noche','noche','lateral','reloj','paisaje','lateral','accion','noche'],
}
function esquema(id) {
  return '<div class="wire">'+capitulos.map((nombre,i)=>'<div><div class="mini '+esquemas[id][i]+'">'+
    (i===3?'<b>00 · 00 · 00 · 00</b>':i===6?'<span class="slot">Fase 5</span>':i===0||i===5?regalo:i===2?'<b>04</b>':i===4?flor:marca(id))+
    '<em></em><em></em></div><span>'+ (i+1)+' · '+nombre+'</span></div>').join('')+'</div>'
}
function escena(id,n) {
  const paginas = [
    '<div class="vellum"></div><div class="hint"><b>Abrir invitación</b><small>Omitir apertura</small></div>',
    '<div class="composition">'+marca(id)+'<span class="cap">Nuestra boda</span>'+nombres(id)+date+'<span class="down">↓</span></div>',
    '<div class="insert">'+(id==='A'?flor:marca(id))+'<span class="cap">Con cariño, para</span><strong>'+familia.nombre+'</strong><p>Hemos reservado para ustedes</p><b>'+String(familia.pases).padStart(2,'0')+'</b><span class="cap">Pases</span><i class="line"></i></div>',
    '<div class="day"><span class="cap">El gran día</span><strong>16 <i>de enero</i></strong><span class="cap">Sábado · 2027</span>'+reloj+'<span class="action">Guardar la fecha</span></div><div class="venue">'+(id==='A'?flor:id==='B'?'<i class="rings"></i>':'<i class="sun">✧</i>')+'<span class="cap">Celebración · 6:00 p. m.</span><strong>Balneario Atulapa</strong><p>Aldea Atulapa, Esquipulas,<br>Chiquimula, Guatemala</p><span class="action">Ver ubicación ↗</span></div>',
    '<div class="detail">'+regalo+'<strong>Lluvia de sobres</strong><p>Compartir este día con ustedes es nuestro mejor regalo. Si desean tener un detalle con nosotros, habrá una lluvia de sobres.</p></div><div class="signature">'+marca(id)+'<p>Gracias por celebrar con nosotros.<br>Nos alegrará verlos el 16 de enero.</p><i>Con cariño,</i><strong>Mario y Dorita</strong></div>',
    esquema(id),
  ]
  return '<div class="scene '+id+' scene'+n+'">'+paginas[n]+'</div>'
}
let current = 0
const main = document.querySelector('main')
const modal = document.querySelector('dialog')
const tabs = document.querySelectorAll('[data-view]')
function mostrar(n) {
  current=n
  tabs.forEach((el,i)=>el.setAttribute('aria-pressed',i===n))
  main.innerHTML = propuestas.map(([id,nombre,bajada])=>'<article><h2><i>'+id+'</i>'+nombre+'</h2><button class="preview" aria-label="Ampliar '+nombre+'">'+escena(id,n)+'</button><p>'+bajada+'</p></article>').join('')
  main.querySelectorAll('.preview').forEach((button,i)=>button.onclick=()=>{
    const [id,nombre]=propuestas[i]
    document.getElementById('wide-title').textContent=nombre+' · '+tabs[current].textContent
    document.getElementById('large').innerHTML=escena(id,current)
    modal.showModal()
  })
}
tabs.forEach((el,i)=>el.onclick=()=>mostrar(i))
document.getElementById('close').onclick=()=>modal.close()
mostrar(0)
