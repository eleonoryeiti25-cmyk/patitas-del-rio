require('dotenv').config();
const mysql = require('mysql2/promise');

const pool = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  port: Number(process.env.DB_PORT) || 3306,
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'refugio',
  ssl: process.env.DB_SSL === 'true' ? { rejectUnauthorized: false } : undefined,
  dateStrings: true, // las fechas llegan como 'AAAA-MM-DD'
  waitForConnections: true,
  connectionLimit: 10
});

// nombre, especie, raza, sexo, edad_anios, tamano, estado, esterilizado, fecha_ingreso, adoptante, notas
const semilla = [
  ['Canela', 'Perro', 'Criollo', 'Hembra', 3, 'Mediano', 'En adopción', 1, '2026-09-12', null, 'Cariñosa y juguetona. Se lleva bien con niños.'],
  ['Michi', 'Gato', 'Doméstico de pelo corto', 'Macho', 1, 'Pequeño', 'En adopción', 1, '2026-10-03', null, 'Muy curioso. Ya usa arenero.'],
  ['Rocky', 'Perro', 'Pastor mestizo', 'Macho', 5, 'Grande', 'En tratamiento', 0, '2026-11-02', null, 'Se recupera de una herida en la pata trasera.'],
  ['Luna', 'Gato', 'Siamés mestizo', 'Hembra', 2, 'Pequeño', 'Adoptado', 1, '2026-08-20', 'Familia Ramírez', 'Adoptada en octubre.'],
  ['Tobi', 'Perro', 'Salchicha mestizo', 'Macho', 0, 'Pequeño', 'En refugio', 0, '2026-11-20', null, 'Cachorro rescatado. Faltan sus vacunas.'],
  ['Pelusa', 'Otro', 'Conejo', 'Hembra', 1, 'Pequeño', 'En adopción', 0, '2026-10-25', null, 'Conejita tranquila. Come heno y verduras.'],
  ['Bruno', 'Perro', 'Labrador mestizo', 'Macho', 7, 'Grande', 'Adoptado', 1, '2026-07-14', 'Sr. Hernández', 'Adoptado en septiembre.'],
  ['Nala', 'Gato', 'Atigrada', 'Hembra', 0, 'Pequeño', 'En refugio', 0, '2026-11-26', null, 'Gatita rescatada en la calle. En observación.']
];

// Crea la tabla y datos de ejemplo si no existen (útil al hostear la BD).
async function init() {
  await pool.query(`CREATE TABLE IF NOT EXISTS animales (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(60) NOT NULL,
    especie ENUM('Perro','Gato','Otro') NOT NULL,
    raza VARCHAR(80) NULL,
    sexo ENUM('Macho','Hembra') NOT NULL,
    edad_anios TINYINT UNSIGNED NOT NULL DEFAULT 0,
    tamano ENUM('Pequeño','Mediano','Grande') NOT NULL,
    estado ENUM('En refugio','En tratamiento','En adopción','Adoptado') NOT NULL DEFAULT 'En refugio',
    esterilizado TINYINT(1) NOT NULL DEFAULT 0,
    fecha_ingreso DATE NOT NULL,
    adoptante VARCHAR(100) NULL,
    notas TEXT NULL,
    creado_en TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_estado (estado)
  ) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci`);

  const [[{ total }]] = await pool.query('SELECT COUNT(*) AS total FROM animales');
  if (total === 0) {
    await pool.query(
      `INSERT INTO animales (nombre, especie, raza, sexo, edad_anios, tamano, estado, esterilizado, fecha_ingreso, adoptante, notas) VALUES ?`,
      [semilla]
    );
  }
}

module.exports = { pool, init };
