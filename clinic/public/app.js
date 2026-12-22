import { transport } from './transport.js';
import { browserDemo } from './site-mode.js';

const el = id => document.getElementById(id);
const areaSelect = el('area');
const doctorSelect = el('doctor');
const calendar = el('calendar-days');
const monthTitle = el('month-title');
const prev = el('month-prev');
const next = el('month-next');
const slots = el('slots');
const timesDate = el('times-date');
const continueButton = el('continue');
const availabilityError = el('availability-error');
const retry = el('retry');
const dialog = el('booking-dialog');
const form = el('booking-form');
const submit = el('submit-booking');
const bookingError = el('booking-error');

const monthFormat = new Intl.DateTimeFormat('es-PE', { month: 'long', year: 'numeric', timeZone: 'UTC' });
const dateFormat = new Intl.DateTimeFormat('es-PE', { weekday: 'long', day: 'numeric', month: 'long', timeZone: 'UTC' });
const isoDate = value => new Date(value + 'T00:00:00Z');
const dateLabel = value => dateFormat.format(isoDate(value));

let catalog;
let month;
let date;
let time;
let days = {};
let updateId = 0;
let saving = false;

function element(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text) node.textContent = text;
  return node;
}

function icon(name) {
  const node = element('span', 'icon', name);
  node.setAttribute('aria-hidden', 'true');
  return node;
}

function changeMonth(value, offset) {
  const first = isoDate(value + '-01');
  first.setUTCMonth(first.getUTCMonth() + offset);
  return first.toISOString().slice(0, 7);
}

function choices(select, items) {
  select.replaceChildren(...items.map(item => new Option(item.name, item.id)));
}

function renderCalendar() {
  const first = isoDate(month + '-01');
  const last = new Date(Date.UTC(first.getUTCFullYear(), first.getUTCMonth() + 1, 0));
  const blanks = (first.getUTCDay() + 6) % 7;
  const cells = [];

  monthTitle.textContent = monthFormat.format(first);
  for (let blank = 0; blank < blanks; blank++) cells.push(element('span'));
  for (let day = 1; day <= last.getUTCDate(); day++) {
    const key = month + '-' + String(day).padStart(2, '0');
    const button = element('button', days[key] ? 'day available' : 'day', String(day));
    button.type = 'button';
    button.disabled = !days[key];
    button.setAttribute('aria-label', dateLabel(key));
    button.setAttribute('aria-pressed', String(date === key));
    button.addEventListener('click', () => {
      date = key;
      time = undefined;
      calendar.querySelector('[aria-pressed="true"]')?.setAttribute('aria-pressed', 'false');
      button.setAttribute('aria-pressed', 'true');
      renderSlots();
    });
    cells.push(button);
  }
  calendar.replaceChildren(...cells);
  prev.disabled = month <= catalog.today.slice(0, 7);
  next.disabled = month >= catalog.lastDate.slice(0, 7);
}

function renderSelection() {
  continueButton.disabled = !time;
  el('selection').textContent = time ? dateLabel(date) + ' · ' + time : 'Selecciona una hora para continuar.';
}

function renderSlots(status) {
  slots.replaceChildren();
  const times = days[date] ?? [];
  timesDate.textContent = status || (date ? dateLabel(date) : 'No hay horarios disponibles en este mes.');
  const sections = [
    { name: 'Mañana', times: times.filter(hour => hour < '12:00') },
    { name: 'Tarde', times: times.filter(hour => hour >= '12:00') },
  ];
  for (const section of sections) {
    if (!section.times.length) continue;
    const group = element('div', 'slot-group');
    const grid = element('div', 'slot-grid');
    group.append(element('h4', '', section.name), grid);
    for (const hour of section.times) {
      const button = element('button', 'slot', hour);
      button.type = 'button';
      button.setAttribute('aria-pressed', String(time === hour));
      button.addEventListener('click', () => {
        time = hour;
        slots.querySelector('[aria-pressed="true"]')?.setAttribute('aria-pressed', 'false');
        button.setAttribute('aria-pressed', 'true');
        renderSelection();
      });
      grid.append(button);
    }
    slots.append(group);
  }
  renderSelection();
}

function showAvailabilityError() {
  availabilityError.textContent = 'No pudimos cargar la agenda. Intenta nuevamente.';
  availabilityError.hidden = false;
  retry.hidden = false;
}

async function loadAvailability({ preferDate, advanceIfEmpty = false } = {}) {
  const request = ++updateId;
  const doctor = doctorSelect.value;
  availabilityError.hidden = true;
  retry.hidden = true;
  date = undefined;
  time = undefined;
  days = {};
  renderCalendar();
  renderSlots('Cargando disponibilidad…');
  calendar.setAttribute('aria-busy', 'true');

  try {
    let result = await transport.getAvailability(doctor, month);
    while (request === updateId && advanceIfEmpty && !Object.keys(result.days).length && month < result.lastDate.slice(0, 7)) {
      month = changeMonth(month, 1);
      result = await transport.getAvailability(doctor, month);
    }
    if (request !== updateId) return;
    catalog.today = result.today;
    catalog.lastDate = result.lastDate;
    days = result.days;
    date = days[preferDate] ? preferDate : Object.keys(days)[0];
    renderCalendar();
    renderSlots();
  } catch {
    if (request !== updateId) return;
    renderSlots('Disponibilidad temporalmente no disponible.');
    showAvailabilityError();
  } finally {
    if (request === updateId) calendar.removeAttribute('aria-busy');
  }
}

function choose(area, doctor) {
  areaSelect.value = area;
  choices(doctorSelect, catalog.doctors.filter(person => person.area === area));
  if (doctor) doctorSelect.value = doctor;
  month = catalog.today.slice(0, 7);
  void loadAvailability({ advanceIfEmpty: true });
}

function agendaLink(label, onClick) {
  const link = element('a', 'inline-link', label);
  link.href = '#agenda';
  link.append(icon('arrow_outward'));
  link.addEventListener('click', onClick);
  return link;
}

function renderDirectory() {
  for (const area of catalog.areas) {
    const card = element('article', 'area-card');
    card.append(icon(area.icon), element('h3', '', area.name), element('p', '', area.description),
      agendaLink('Ver horarios', () => choose(area.id)));
    el('area-cards').append(card);
  }
  for (const doctor of catalog.doctors) {
    const card = element('article', 'doctor-card');
    const details = element('div');
    const area = catalog.areas.find(item => item.id === doctor.area);
    details.append(element('h3', '', doctor.name), element('p', '', area.name));
    const link = agendaLink('', () => choose(doctor.area, doctor.id));
    link.setAttribute('aria-label', 'Ver horarios de ' + doctor.name);
    card.append(element('span', 'avatar', doctor.initials), details, link);
    el('doctor-cards').append(card);
  }
}

async function init() {
  availabilityError.hidden = true;
  retry.hidden = true;
  try {
    catalog = await transport.getCatalog();
    choices(areaSelect, catalog.areas);
    areaSelect.disabled = false;
    doctorSelect.disabled = false;
    renderDirectory();
    choose(catalog.areas[0].id);
  } catch {
    renderSlots('Disponibilidad temporalmente no disponible.');
    showAvailabilityError();
  }
}

areaSelect.addEventListener('change', () => choose(areaSelect.value));
doctorSelect.addEventListener('change', () => choose(areaSelect.value, doctorSelect.value));
prev.addEventListener('click', () => {
  month = changeMonth(month, -1);
  void loadAvailability();
});
next.addEventListener('click', () => {
  month = changeMonth(month, 1);
  void loadAvailability();
});
retry.addEventListener('click', () => catalog ? loadAvailability() : init());

if (browserDemo) {
  document.querySelector('.demo-note').textContent = 'Las reservas de prueba se guardan solo en este navegador.';
  form.querySelectorAll('label.field').forEach(field => {
    field.hidden = true;
    field.querySelector('input').disabled = true;
  });
}

continueButton.addEventListener('click', () => {
  const doctor = catalog.doctors.find(person => person.id === doctorSelect.value);
  el('booking-details').hidden = false;
  el('booking-confirmation').hidden = true;
  dialog.setAttribute('aria-labelledby', 'dialog-title');
  bookingError.hidden = true;
  submit.disabled = false;
  el('dialog-summary').textContent = doctor.name + '\n' + dateLabel(date) + ' · ' + time;
  dialog.showModal();
  (browserDemo ? submit : el('patient-name')).focus();
});

function closeDialog() {
  if (saving) return;
  dialog.close();
  (continueButton.disabled ? doctorSelect : continueButton).focus({ preventScroll: true });
}

el('close-dialog').addEventListener('click', closeDialog);
el('done').addEventListener('click', closeDialog);
dialog.addEventListener('cancel', event => {
  event.preventDefault();
  closeDialog();
});

form.addEventListener('submit', async event => {
  event.preventDefault();
  if (saving || !date || !time) return;
  const booking = { ...Object.fromEntries(new FormData(form)), area: areaSelect.value, doctor: doctorSelect.value, date, time };
  saving = true;
  submit.disabled = true;
  el('close-dialog').disabled = true;
  bookingError.hidden = true;

  try {
    const result = await transport.createBooking(booking);
    el('confirmation-summary').textContent = result.doctor + '\n' + dateLabel(result.date) + ' · ' + result.time;
    el('booking-code').textContent = result.id;
    el('booking-details').hidden = true;
    el('booking-confirmation').hidden = false;
    dialog.setAttribute('aria-labelledby', 'confirmation-title');
    el('confirmation-title').focus();
    form.reset();
    void loadAvailability({ preferDate: booking.date });
  } catch (error) {
    bookingError.textContent = error.status ? error.message : 'No se pudo confirmar la reserva. Intenta de nuevo.';
    bookingError.hidden = false;
    if (error.status === 409) {
      void loadAvailability({ preferDate: booking.date });
    }
  } finally {
    saving = false;
    submit.disabled = !time;
    el('close-dialog').disabled = false;
  }
});

void init();
