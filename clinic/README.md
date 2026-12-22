# Clínica Aura

Sitio de demostración con especialidades, profesionales, calendario y reservas. La fotografía es ilustrativa. Los perfiles y horarios de ejemplo están en `public/schedule.js`. Los horarios usan la zona de Lima.

## Agenda con servidor

Desde `clinic/`, con Node.js 24 o posterior, ejecuta `npm start`. Abre el puerto 3000 en el entorno de desarrollo. El servidor valida la combinación de especialidad, profesional, fecha y hora. SQLite impide duplicados para un mismo profesional y turno, y guarda las reservas en `data/bookings.sqlite`. Puedes definir `BOOKING_DB` para usar un disco persistente y `PORT` para cambiar el puerto. Usa datos de ejemplo.

## GitHub Pages

Desde `clinic/`, ejecuta `npm run build:pages` y publica el contenido de `dist/`. GitHub Pages sirve la demostración estática. El calendario y la confirmación funcionan en un navegador con almacenamiento local. La demostración guarda únicamente el identificador del turno y su código de reserva en ese navegador. Para una agenda compartida entre dispositivos se requiere el servidor y almacenamiento persistente.

Ejecuta `npm run check` para verificar la sintaxis.
