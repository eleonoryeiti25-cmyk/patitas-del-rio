# Patitas del Río: registro de animales de un refugio

Aplicación web hecha con **Node.js + Express, EJS, Bootstrap 5 y MySQL**.
Evaluación del 3er parcial, UT San Juan del Río.

## Qué pide la evaluación y dónde se cumple

| Requisito | Dónde está |
|---|---|
| Aplicación con EJS y Bootstrap | `views/` (EJS) y Bootstrap 5.3 por CDN en `views/partials/header.ejs` |
| Base de datos MySQL | `db.js` (conexión y creación automática de la tabla `animales`), `database/schema.sql` |
| Misma estructura en todas las páginas (menú, pie de página) | `views/partials/header.ejs` y `footer.ejs`, incluidos en cada vista |
| Insertar | `GET/POST /animales/nuevo` |
| Consultar | `GET /animales` (búsqueda y filtros por especie y estado) y `GET /animales/:id` |
| Modificar | `GET/POST /animales/:id/editar` |
| Eliminar | `POST /animales/:id/eliminar` (con ventana de confirmación) |
| Temática: refugio para animales (no es de productos) | Todo el proyecto |

## Qué guarda cada ficha

Nombre, especie (perro, gato u otro), raza o tipo, sexo, edad en años, tamaño, estado
(En refugio, En tratamiento, En adopción o Adoptado), si está esterilizado, fecha de ingreso,
quién lo adoptó (solo cuando el estado es Adoptado) y notas de salud y carácter.

## Ejecutarla en tu computadora

1. Instala Node.js 18 o más y MySQL (o MariaDB).
2. Crea la base de datos vacía:
   ```sql
   CREATE DATABASE refugio CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
   ```
3. Copia `.env.example` como `.env` y escribe tu usuario y contraseña de MySQL.
4. Instala y arranca:
   ```bash
   npm install
   npm start
   ```
5. Abre http://localhost:3000. La tabla y 8 animales de ejemplo se crean solos la primera vez.

## Estructura

```
app.js                      servidor, página de inicio y manejo de errores
db.js                       conexión MySQL, tabla y datos de ejemplo
routes/animales.js          el CRUD completo, filtros y validaciones
views/partials/             header (menú), footer (pie) y tabla reutilizable
views/                      inicio, acerca, error
views/animales/             lista, formulario (nuevo y editar), ficha del animal
public/css/style.css        identidad visual sobre Bootstrap
database/schema.sql         script SQL opcional
```

## Hostear la aplicación y la base de datos

Necesitan dos cosas en línea: la app Node y un MySQL accesible desde internet.
Los planes gratuitos cambian seguido, así que **revisen qué ofrece cada proveedor hoy**.

1. **Base de datos MySQL en línea.** Opciones comunes: Railway, Aiven, TiDB Cloud o Clever Cloud.
   Crea el servicio y anota host, puerto, usuario, contraseña y nombre de la base.
2. **Sube el código a GitHub** (sin `node_modules` ni `.env`; el `.gitignore` ya los excluye).
3. **Aplicación Node.** Opciones comunes: Render o Railway. Conecta el repositorio y configura:
   - Build command: `npm install`
   - Start command: `npm start`
   - Variables de entorno: `DB_HOST`, `DB_PORT`, `DB_USER`, `DB_PASSWORD`, `DB_NAME`
     y `DB_SSL=true` si el proveedor de MySQL exige conexión segura.
   - No definan `PORT`: la plataforma lo asigna y la app ya lo lee.
4. Al primer arranque la app crea la tabla y los datos de ejemplo en la base en línea.
5. Abre la URL pública y prueba insertar, consultar, modificar y eliminar. Esa es la URL que se entrega.

## Entregables (fecha límite: viernes 4 de diciembre)

- [ ] Código en `.zip` o enlace al repositorio de GitHub
- [ ] URL de la aplicación hosteada
- [ ] Video de 5 minutos como máximo, con la participación de todos los integrantes
- [ ] Cambiar los nombres de "Integrante 1 a 4" en `views/acerca.ejs`

## Guion sugerido para el video (5 minutos, 4 integrantes)

| Tiempo | Quién | Qué muestra |
|---|---|---|
| 0:00 a 1:00 | Integrante 1 | Presenta al equipo y la temática del refugio. Recorre la página de inicio y explica para qué sirve. |
| 1:00 a 2:15 | Integrante 2 | Muestra `header.ejs` y `footer.ejs`, cómo se incluyen en cada vista y cómo Bootstrap da el menú adaptable. Navega por varias páginas para probar que todas comparten estructura. |
| 2:15 a 3:45 | Integrante 3 | La base de datos: `db.js` y la tabla. Hace en vivo un insertar, una consulta con búsqueda y filtros, una modificación (por ejemplo, pasar un animal a Adoptado) y una eliminación, mostrando el código de `routes/animales.js`. |
| 3:45 a 5:00 | Integrante 4 | Muestra el repositorio y la aplicación en la URL pública con su base de datos en línea. Repite una operación ahí y cierra con conclusiones. |

Si son tres en el equipo, el integrante 4 reparte su parte entre los demás.
