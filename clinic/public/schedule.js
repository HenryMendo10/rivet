export const timeZone = 'America/Lima';

export const areas = [
  { id: 'general', name: 'Medicina general', icon: 'stethoscope', description: 'Controles, chequeos y orientación para el cuidado de tu salud.' },
  { id: 'pediatria', name: 'Pediatría', icon: 'child_care', description: 'Atención y seguimiento para bebés, niñas, niños y adolescentes.' },
  { id: 'dermatologia', name: 'Dermatología', icon: 'dermatology', description: 'Consulta especializada para el cuidado de la piel, el cabello y las uñas.' },
  { id: 'cardiologia', name: 'Cardiología', icon: 'cardiology', description: 'Evaluación y seguimiento de la salud de tu corazón.' },
];

export const doctors = [
  { id: 'valeria', area: 'general', name: 'Dra. Valeria Mendoza', initials: 'VM', days: [1, 2, 4, 5, 6], times: ['09:00', '09:30', '10:00', '10:30', '11:30', '14:00', '14:30', '15:00'] },
  { id: 'diego', area: 'general', name: 'Dr. Diego Salazar', initials: 'DS', days: [1, 3, 4, 6], times: ['08:30', '09:00', '11:30', '13:30', '15:30', '16:00'] },
  { id: 'camila', area: 'pediatria', name: 'Dra. Camila Torres', initials: 'CT', days: [1, 2, 3, 5], times: ['09:00', '09:30', '10:30', '11:00', '14:00', '14:30'] },
  { id: 'mateo', area: 'pediatria', name: 'Dr. Mateo Rojas', initials: 'MR', days: [2, 4, 5, 6], times: ['08:30', '09:30', '10:00', '13:30', '14:00', '15:30'] },
  { id: 'lucia', area: 'dermatologia', name: 'Dra. Lucía Herrera', initials: 'LH', days: [1, 3, 5], times: ['10:00', '10:30', '11:30', '14:00', '14:30', '16:00'] },
  { id: 'andres', area: 'cardiologia', name: 'Dr. Andrés Rivera', initials: 'AR', days: [2, 4, 6], times: ['08:30', '09:00', '09:30', '10:00', '11:30'] },
];

const clinicClock = new Intl.DateTimeFormat('sv-SE', {
  timeZone, year: 'numeric', month: '2-digit', day: '2-digit',
  hour: '2-digit', minute: '2-digit', hourCycle: 'h23',
});

export function bookingWindow(now = new Date()) {
  const [today, time] = clinicClock.format(now).split(' ');
  const end = new Date(today + 'T00:00:00Z');
  end.setUTCDate(end.getUTCDate() + 90);
  return { today, time, lastDate: end.toISOString().slice(0, 10) };
}

export function scheduledTimes(doctor, date, { today, time, lastDate }) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || date < today || date > lastDate) return [];
  const day = new Date(date + 'T00:00:00Z');
  if (Number.isNaN(day.valueOf()) || day.toISOString().slice(0, 10) !== date) return [];
  if (!doctor.days.includes(day.getUTCDay())) return [];
  return date === today ? doctor.times.filter(slot => slot > time) : doctor.times;
}

export function openDays(doctor, month, window, occupied) {
  const days = {};
  for (let day = 1; day <= 31; day++) {
    const date = month + '-' + String(day).padStart(2, '0');
    const times = scheduledTimes(doctor, date, window).filter(time => !occupied.has(date + ' ' + time));
    if (times.length) days[date] = times;
  }
  return days;
}

export function publicCatalog() {
  return {
    areas, doctors: doctors.map(({ id, area, name, initials }) => ({ id, area, name, initials })),
    timeZone, ...bookingWindow(),
  };
}
