import { browserDemo } from './site-mode.js';

async function json(path, options) {
  const response = await fetch(new URL(path, import.meta.url), options);
  const result = await response.json();
  if (!response.ok) throw Object.assign(new Error(result.message), { status: response.status });
  return result;
}

const api = {
  getCatalog: () => json('./api/catalog'),
  getAvailability: (doctor, month) => json('./api/availability?' + new URLSearchParams({ doctor, month })),
  createBooking: booking => json('./api/bookings', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(booking),
  }),
};

export const transport = browserDemo ? await import('./demo.js') : api;
