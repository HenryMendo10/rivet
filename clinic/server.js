import { createServer } from 'node:http';
import { randomUUID } from 'node:crypto';
import { mkdirSync, readFileSync } from 'node:fs';
import { dirname, extname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { DatabaseSync } from 'node:sqlite';
import { areas, doctors, bookingWindow, scheduledTimes, openDays, publicCatalog } from './public/schedule.js';

const databasePath = process.env.BOOKING_DB || fileURLToPath(new URL('./data/bookings.sqlite', import.meta.url));
if (databasePath !== ':memory:') mkdirSync(dirname(databasePath), { recursive: true, mode: 0o700 });
const database = new DatabaseSync(databasePath);
database.exec(`
  PRAGMA busy_timeout = 3000;
  CREATE TABLE IF NOT EXISTS bookings (
    id TEXT PRIMARY KEY,
    doctor TEXT NOT NULL,
    date TEXT NOT NULL,
    time TEXT NOT NULL,
    name TEXT NOT NULL,
    email TEXT NOT NULL,
    UNIQUE (doctor, date, time)
  ) STRICT;
`);
const occupiedInMonth = database.prepare('SELECT date, time FROM bookings WHERE doctor = ? AND date BETWEEN ? AND ?');
const reserve = database.prepare('INSERT INTO bookings VALUES (?, ?, ?, ?, ?, ?) ON CONFLICT (doctor, date, time) DO NOTHING');

const publicFiles = new Set(['index.html', 'style.css', 'app.js', 'schedule.js', 'transport.js', 'demo.js', 'site-mode.js', 'assets/doctor.webp', 'assets/jakarta.woff2', 'assets/symbols.woff2']);
const contentTypes = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.webp': 'image/webp', '.woff2': 'font/woff2' };

function json(response, status, body) {
  response.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' });
  response.end(JSON.stringify(body));
}

async function bookingRequest(request, response) {
  if (request.headers['content-type']?.split(';')[0].trim().toLowerCase() !== 'application/json') {
    return json(response, 415, { message: 'Envía la reserva en formato JSON.' });
  }

  let body = '';
  request.setEncoding('utf8');
  for await (const chunk of request) {
    body += chunk;
    if (Buffer.byteLength(body) > 4096) return json(response, 413, { message: 'Los datos de la reserva son demasiado largos.' });
  }

  let payload;
  try {
    payload = JSON.parse(body);
  } catch {
    return json(response, 400, { message: 'Revisa los datos de la reserva.' });
  }

  const { doctor: doctorId, area, date, time } = payload ?? {};
  const doctor = doctors.find(person => person.id === doctorId && person.area === area);
  const name = typeof payload?.name === 'string' ? payload.name.trim() : '';
  const email = typeof payload?.email === 'string' ? payload.email.trim() : '';
  if (!doctor || typeof date !== 'string' || typeof time !== 'string' ||
      name.length < 2 || name.length > 100 || email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return json(response, 400, { message: 'Revisa la especialidad, el profesional y tus datos de contacto.' });
  }
  if (!scheduledTimes(doctor, date, bookingWindow()).includes(time)) {
    return json(response, 409, { message: 'Este horario ya no está disponible. Elige otro para continuar.' });
  }

  const id = randomUUID();
  const result = reserve.run(id, doctor.id, date, time, name, email);
  if (result.changes === 0) return json(response, 409, { message: 'Alguien acaba de reservar este horario. Elige otro para continuar.' });

  return json(response, 201, { id, date, time, doctor: doctor.name, area: areas.find(item => item.id === area).name });
}

const server = createServer(async (request, response) => {
  response.setHeader('X-Content-Type-Options', 'nosniff');
  response.setHeader('Referrer-Policy', 'same-origin');
  response.setHeader('Content-Security-Policy', "default-src 'self'; base-uri 'none'; frame-ancestors 'self'; form-action 'self'; object-src 'none'");

  try {
    const url = new URL(request.url, 'http://localhost');
    if (request.method === 'GET' && url.pathname === '/api/catalog') {
      return json(response, 200, publicCatalog());
    }

    if (request.method === 'GET' && url.pathname === '/api/availability') {
      const doctor = doctors.find(person => person.id === url.searchParams.get('doctor'));
      const month = url.searchParams.get('month') ?? '';
      if (!doctor || !/^\d{4}-(0[1-9]|1[0-2])$/.test(month)) {
        return json(response, 400, { message: 'Selecciona un profesional y un mes válidos.' });
      }
      const window = bookingWindow();
      const occupied = new Set(occupiedInMonth.all(doctor.id, month + '-01', month + '-31').map(slot => slot.date + ' ' + slot.time));
      return json(response, 200, { ...window, days: openDays(doctor, month, window, occupied) });
    }

    if (request.method === 'POST' && url.pathname === '/api/bookings') {
      return await bookingRequest(request, response);
    }

    const file = url.pathname === '/' ? 'index.html' : url.pathname.slice(1);
    if ((request.method === 'GET' || request.method === 'HEAD') && publicFiles.has(file)) {
      const contents = readFileSync(new URL('./public/' + file, import.meta.url));
      response.writeHead(200, { 'Content-Type': contentTypes[extname(file)], 'Content-Length': contents.length });
      return response.end(request.method === 'HEAD' ? undefined : contents);
    }

    return json(response, 404, { message: 'Página no encontrada.' });
  } catch (error) {
    if (error.code === 'ENOENT') return json(response, 404, { message: 'Recurso no encontrado.' });
    console.error('Error del servidor:', error.code || error.name);
    if (!response.headersSent && !response.destroyed) return json(response, 500, { message: 'Ocurrió un error. Intenta nuevamente.' });
    response.destroy();
  }
});

server.listen(Number(process.env.PORT || 3000), process.env.HOST || '0.0.0.0', () => {
  console.log('Clínica Aura disponible en el puerto ' + server.address().port);
});
