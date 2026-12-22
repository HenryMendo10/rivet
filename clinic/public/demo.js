import { areas, doctors, openDays, publicCatalog, bookingWindow, scheduledTimes } from './schedule.js';

const storageKey = 'clinica-aura-demo-bookings-v1';

function reservations() {
  try {
    return JSON.parse(localStorage.getItem(storageKey) ?? '{}');
  } catch {
    throw new Error('Activa el almacenamiento de este navegador para probar la agenda.');
  }
}

export const getCatalog = async () => publicCatalog();

export async function getAvailability(doctorId, month) {
  const doctor = doctors.find(person => person.id === doctorId);
  const window = bookingWindow();
  const occupied = new Set(Object.keys(reservations()[doctorId] ?? {}));
  return { ...window, days: openDays(doctor, month, window, occupied) };
}

export async function createBooking({ area, doctor: doctorId, date, time }) {
  // Indexed Web Locks serialize writes across tabs sharing this browser origin.
  return navigator.locks.request(storageKey, () => {
    const doctor = doctors.find(person => person.id === doctorId && person.area === area);
    const all = reservations();
    const slots = all[doctorId] ?? {};
    const key = date + ' ' + time;
    if (!doctor || !scheduledTimes(doctor, date, bookingWindow()).includes(time) || slots[key]) {
      throw Object.assign(new Error('Este horario ya no está disponible. Elige otro para continuar.'), { status: 409 });
    }
    const id = crypto.randomUUID();
    slots[key] = id;
    all[doctorId] = slots;
    localStorage.setItem(storageKey, JSON.stringify(all));
    return { id, date, time, doctor: doctor.name, area: areas.find(item => item.id === area).name };
  });
}
