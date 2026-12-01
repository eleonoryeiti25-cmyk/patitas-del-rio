require('dotenv').config();
const express = require('express');
const path = require('path');
const { pool, init } = require('./db');

const app = express();
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

// Datos disponibles en todas las vistas
app.locals.ESTADO_COLOR = {
  'En refugio': '#3b6fd4', 'En tratamiento': '#e08a00', 'En adopción': '#2f9e44', 'Adoptado': '#7a52c7'
};
app.locals.ICONO = { Perro: '🐶', Gato: '🐱', Otro: '🐾' };
app.locals.fmtFecha = f => (f ? String(f).split('-').reverse().join('/') : '');
app.locals.fmtEdad = n => (n === 0 ? 'Menos de 1 año' : n === 1 ? '1 año' : n + ' años');
app.use((req, res, next) => {
  res.locals.ruta = req.path;
  res.locals.title = 'Patitas del Río';
  next();
});

app.get('/', async (req, res) => {
  const [[stats]] = await pool.query(
    `SELECT COUNT(*) AS total,
            COALESCE(SUM(estado = 'En adopción'), 0) AS adopcion,
            COALESCE(SUM(estado = 'En tratamiento'), 0) AS tratamiento,
            COALESCE(SUM(estado = 'Adoptado'), 0) AS adoptados
     FROM animales`
  );
  const [[destacado]] = await pool.query(
    `SELECT * FROM animales WHERE estado = 'En adopción' ORDER BY fecha_ingreso DESC, id DESC LIMIT 1`
  );
  const [recientes] = await pool.query('SELECT * FROM animales ORDER BY fecha_ingreso DESC, id DESC LIMIT 5');
  res.render('index', { title: 'Inicio', stats, destacado, recientes });
});

app.get('/acerca', (req, res) => res.render('acerca', { title: 'Acerca del proyecto' }));
app.use('/animales', require('./routes/animales'));

app.use((req, res) =>
  res.status(404).render('error', { title: 'Página no encontrada', mensaje: 'La dirección que buscas no existe.' })
);
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).render('error', { title: 'Algo salió mal', mensaje: 'No pudimos completar la acción. Intenta de nuevo en un momento.' });
});

const PORT = process.env.PORT || 3000;
init()
  .then(() => app.listen(PORT, () => console.log(`Patitas del Río disponible en http://localhost:${PORT}`)))
  .catch(err => {
    console.error('No se pudo conectar con la base de datos:', err.message);
    process.exit(1);
  });
