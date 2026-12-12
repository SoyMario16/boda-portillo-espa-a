const view = document.querySelector('#view');
const review = document.querySelector('.review');
let response = 'pending';
let people = 0;
let playing = false;
let timer;

const monogram = '<span class="mark large" aria-hidden="true">M&amp;D</span>';
const diamond = '<span class="diamond" aria-hidden="true"></span>';
const date = '<p class="eyebrow">16 de enero de 2027</p>';
const couple = '<h1 tabindex="-1">Mario <span>&amp; Dorita</span></h1>';
const envelope = `
  <div class="envelope" aria-hidden="true">
    <svg viewBox="0 0 420 258" fill="none">
      <path d="M1 1H419V257H1Z" fill="var(--paper)" stroke="var(--gold)"/>
      <path d="M1 257L210 109L419 257H1Z" stroke="var(--gold)"/>
      <path d="M1 1H419L238 140Q210 162 182 140Z" fill="var(--champagne)" stroke="var(--gold)"/>
      <path d="M8 5L184 134Q210 153 236 134L412 5" stroke="var(--canvas)"/>
    </svg>
    <span class="seal">M&amp;D</span>
    <svg class="botanical" viewBox="0 0 120 190" fill="none" stroke="currentColor" stroke-linecap="round">
      <path d="M7 182C40 156 53 126 62 94S86 44 111 12M49 131C32 127 19 114 15 97C33 101 45 113 49 131ZM59 105C82 104 98 89 104 71C82 73 67 89 59 105ZM70 73C53 66 44 50 46 33C63 40 72 55 70 73ZM84 50C99 50 113 41 117 27C101 29 92 35 84 50ZM28 161C15 156 8 145 8 134C22 137 28 149 28 161Z"/>
    </svg>
  </div>`;

function button(label, target, variant = '', extra = '') {
  return `<button type="button" class="button ${variant}" data-view="${target}" ${extra}>${label}</button>`;
}

function group(...buttons) {
  return `<div class="button-group">${buttons.join('')}</div>`;
}

function card(status, title, detail, controls = '', tail = '') {
  return `<section class="screen"><div class="state-card">
    ${monogram}<p class="eyebrow">${status}</p><h1 tabindex="-1">${title}</h1>
    <p>${detail}</p>${controls}${tail}
  </div></section>`;
}

const backToInvitation = button('Volver a la invitación', 'invitation', 'secondary');
const backToForm = button('Volver al formulario', 'pending', 'secondary');
const responseLabels = {
  pending: 'Confirmar asistencia',
  confirmed: 'Ver mi respuesta',
  declined: 'Ver mi respuesta',
  closed: 'Consultar estado de confirmación',
};

const screens = {
  cover: () => `<section class="screen cover">
    <div class="couple"><p class="eyebrow">Con mucha ilusión</p>${couple}${date}${diamond}</div>
    ${envelope}
    ${group(button('Abrir invitación', 'invitation', '', 'data-motion'), button('Omitir apertura', 'invitation', 'tertiary'))}
  </section>`,
  invitation: () => `<section class="screen invitation">
    <div class="couple">${monogram}${couple}${date}<p>Nos casamos y nos hace mucha ilusión celebrar este día con ustedes.</p></div>
    <div class="paper">
      ${diamond}<h2>Grupo de prueba</h2><p>Hemos reservado 2 pases para ustedes.</p>
      ${group(button(responseLabels[response], response), button('Ver detalles', 'details', 'secondary'))}
    </div>
  </section>`,
  details: () => `<section class="screen centered">
    <h1 tabindex="-1">El gran día</h1>${date}
    <div class="details-grid">
      <div class="agenda">
        <article><h2>Ceremonia</h2><p>Lugar y horario por confirmar</p></article>
        <article><h2>Recepción</h2><p>Lugar y horario por confirmar</p></article>
        <div class="calendar"><p>Cuenta regresiva · inicio por confirmar</p><p>Calendario · horario pendiente</p></div>
      </div>
      <div class="paper gift">
        ${diamond}<h2>Lluvia de sobres</h2>
        <p>Compartir este día con ustedes es nuestro mejor regalo. Si desean tener un detalle con nosotros, habrá una lluvia de sobres.</p>
        ${group(button('Ver control de música', 'music', 'tertiary'), button('Leer despedida', 'farewell', 'tertiary'))}
      </div>
    </div>
    ${group(backToInvitation)}
  </section>`,
  loading: () => card('Cargando', 'Preparando la invitación', 'Un momento, por favor.'),
  error: () => card('Error de carga', 'No pudimos abrir la invitación', 'Puedes intentar abrirla de nuevo.',
    group(button('Intentar de nuevo', 'loading'), button('Volver al inicio', 'cover', 'secondary'))),
  invalid: () => card('Enlace no disponible', 'Este enlace no está disponible', 'Revisa que estés usando el enlace que recibiste.',
    group(button('Volver al inicio', 'cover'))),
  pending: () => card('Respuesta pendiente', '¿Nos acompañan?', 'Grupo de prueba · 2 pases reservados.<br>Fecha límite: 5 de enero de 2027.',
    group(button('Sí, asistiré', 'attendees'), button('No podré asistir', 'declineReview', 'secondary'),
      button('Ver opción de WhatsApp', 'whatsapp', 'tertiary'), backToInvitation)),
  attendees: () => card('Pases reservados · 2', '¿Cuántas personas asistirán?', 'Elige la cantidad para confirmar tu asistencia en el prototipo.',
    group(button('Confirmar 1 persona', 'confirmed', '', 'data-sample="1"'), button('Confirmar 2 personas', 'confirmed', 'secondary', 'data-sample="2"'), backToForm)),
  declineReview: () => card('Revisar respuesta', '¿No podrán asistir?', 'En este paso se registra la negativa del grupo de prueba.',
    group(button('Confirmar que no asistiré', 'declined', '', 'data-sample="0"'), backToForm)),
  confirmed: () => card('Asistencia confirmada', 'Gracias por confirmar',
    `Queda registrada la asistencia de ${people === 1 ? '1 persona' : '2 personas'} del grupo de prueba.`, group(backToInvitation)),
  declined: () => card('Respuesta registrada', 'Gracias por avisar',
    'La respuesta del grupo de prueba quedó registrada. Les agradecemos por acompañarnos en la distancia.', group(backToInvitation)),
  closed: () => card('Confirmaciones cerradas', 'El plazo para confirmar terminó',
    'Puedes volver a la invitación para consultar los detalles del evento.', group(backToInvitation)),
  whatsapp: () => card('Canal WhatsApp', 'Confirmación por WhatsApp',
    'Este prototipo no envía mensajes. En la invitación final, el operador registrará la respuesta recibida.', group(backToForm)),
  music: () => card('Música · Demostración', playing ? 'Música en reproducción' : 'Música en pausa',
    'Control de prueba. La pista y el permiso de uso están por confirmar.',
    group(button(playing ? 'Simular pausa' : 'Simular reproducción', 'music', '', 'data-toggle'),
      button('Volver a los detalles', 'details', 'secondary'))),
  farewell: () => card('Gracias', 'Con cariño', 'Gracias por celebrar con nosotros. Nos alegrará verlos el 16 de enero.',
    group(backToInvitation), '<p class="signature">Mario y Dorita.</p>'),
};

function show(key, { moveFocus = true, motion = false } = {}) {
  window.clearTimeout(timer);
  view.innerHTML = screens[key]();
  view.setAttribute('aria-busy', key === 'loading' ? 'true' : 'false');
  if (motion) view.firstElementChild.classList.add('reveal');
  if (moveFocus) {
    view.querySelector('h1').focus({ preventScroll: true });
    window.scrollTo(0, 0);
  }
  if (key === 'loading') timer = window.setTimeout(() => show('cover'), 650);
}

document.addEventListener('click', (event) => {
  const control = event.target.closest('button[data-view]');
  if (!control || !Object.hasOwn(screens, control.dataset.view)) return;
  if (control.hasAttribute('data-reset')) {
    response = 'pending';
    people = 0;
    playing = false;
  }
  if (control.hasAttribute('data-sample')) {
    response = control.dataset.view;
    people = Number(control.dataset.sample) || 0;
  }
  if (control.hasAttribute('data-toggle')) playing = !playing;
  if (review.contains(control)) review.open = false;
  show(control.dataset.view, { motion: control.hasAttribute('data-motion') });
});

show('cover', { moveFocus: false });
