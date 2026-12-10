# 📘 Manual de Usuario — EduQuest

Guía práctica para usar EduQuest una vez el proyecto está corriendo. Para instalar
y levantar el proyecto por primera vez, sigue el [README.md](README.md); este
manual asume que `npm run dev` ya está corriendo (backend en `http://localhost:5000`
y frontend en `http://localhost:5173`).

---

## 📖 Contenido

1. [Datos de prueba (seed)](#-datos-de-prueba-seed)
2. [Cuentas de prueba listas para usar](#-cuentas-de-prueba-listas-para-usar)
3. [Manual del Estudiante](#-manual-del-estudiante)
4. [Manual del Docente](#-manual-del-docente)
5. [Preguntas frecuentes y solución de problemas](#-preguntas-frecuentes-y-solución-de-problemas)
6. [Qué NO incluye esta versión](#-qué-no-incluye-esta-versión)

---

## 🌱 Datos de Prueba (Seed)

El proyecto incluye un script para poblar la base de datos con contenido de
demostración: estudiantes y un docente de prueba, y preguntas/niveles para
**las 7 materias y las 3 etapas académicas** (Infantil, Secundaria y Avanzado),
de modo que al entrar siempre haya algo para jugar sin importar qué materia o
etapa elijas. Matemáticas, Ciencias Naturales, Programación y Algoritmos y
Química tienen varias preguntas por etapa (4 a 6) para poder hacer pruebas más
largas.

Para ejecutarlo (con el contenedor de MySQL ya corriendo):

```bash
npm run seed:demo --prefix api
```

Es **seguro ejecutarlo varias veces**: no duplica datos ni borra lo que ya exista
(usa `INSERT IGNORE`, comparando por `id`). Si quieres agregar tus propias
preguntas de prueba, puedes editar `api/src/seed-demo.ts` y volver a correrlo.

---

## 🔑 Cuentas de Prueba Listas para Usar

Después de correr el seed, estas cuentas de **estudiante** ya existen y tienen
experiencia, vidas, gemas y racha variadas (para que el ranking se vea poblado):

| Nombre | Correo | Contraseña | Institución | Etapa |
|---|---|---|---|---|
| Sofia Gómez | `sofia.gomez@demo.eduquest.com` | `estudiante123` | Colegio San Martín | Infantil |
| Mateo Rodríguez | `mateo.rodriguez@demo.eduquest.com` | `estudiante123` | Universidad Nacional | Avanzado |
| Valentina Torres | `valentina.torres@demo.eduquest.com` | `estudiante123` | Colegio San Martín | Secundaria |
| Samuel Pérez | `samuel.perez@demo.eduquest.com` | `estudiante123` | Instituto Técnico Central | Secundaria |
| Isabella Ramírez | `isabella.ramirez@demo.eduquest.com` | `estudiante123` | Universidad Nacional | Avanzado |
| Juan Martínez | `juan.martinez@demo.eduquest.com` | `estudiante123` | Colegio Sagrado Corazón | Infantil |

> Todas comparten la misma contraseña (`estudiante123`) solo para facilitar las
> pruebas; en un entorno real cada quien usaría la suya.

También hay una cuenta de **docente** de prueba, ya con materias y preguntas
cargadas (ideal para mostrar el panel docente sin tener que crear nada):

| Nombre | Correo | Contraseña | Institución |
|---|---|---|---|
| Camila Fernández | `camila.fernandez@demo.eduquest.com` | `docente123` | Colegio San Martín |

Si prefieres una cuenta propia, también puedes **registrarte como docente**
desde la pantalla de inicio — toma menos de un minuto y se explica en la
siguiente sección.

---

## 🎒 Manual del Estudiante

### 1. Registro e inicio de sesión
1. Entra a `http://localhost:5173` y pulsa **"Empezar Ahora"** (o "Ingresar" si ya
   tienes cuenta).
2. Elige el rol **"Soy Estudiante"**.
3. Completa nombre, correo, contraseña (mínimo 6 caracteres) y, si quieres, el
   nombre de tu colegio o universidad (es un campo de texto libre, no necesitas
   que tu institución esté precargada en ningún listado).
4. Al crear la cuenta entras directo a tu panel de estudiante.

### 2. El panel del estudiante
En la parte superior ves, de izquierda a derecha:
- **❤️ Vidas** (empiezas con 5): cada respuesta incorrecta descuenta una. Si
  llegas a 0 no puedes empezar más trivias hasta que se recarguen.
- **🔥 Racha**: sube en 1 cada día distinto que completes al menos una trivia.
  Si dejas de jugar un día entero, la racha vuelve a 1.
- **💎 Gemas**: las ganas al terminar cualquier intento (más si apruebas).
- **⚡ XP**: tu experiencia acumulada; es lo que define tu posición en el ranking.

### 3. Elegir zona y materia
1. En "Zona de Aprendizaje" elige **Infantil**, **Secundaria** o **Avanzado**.
2. Debajo verás una tarjeta por cada materia con niveles disponibles para esa
   etapa (hoy: Matemáticas, Ciencias Naturales, Programación y Algoritmos,
   Química, Historia Universal, Robótica y Mecatrónica, y las materias que cree
   cada docente).
3. Pulsa **"JUGAR TRIVIA"** en el nivel que quieras resolver.

### 4. Jugar una trivia
- Cada pregunta tiene 4 opciones; selecciona una y pulsa **"COMPROBAR"**.
- Si quieres ayuda antes de responder, pulsa **"¿Necesitas una pista?"** (no
  todas las preguntas tienen pista).
- Al comprobar, verás si acertaste o no, cuál era la opción correcta, y una
  **explicación formativa** de por qué. Pulsa **"CONTINUAR"** para la siguiente
  pregunta.
- Si tus vidas llegan a 0 a mitad de una trivia, esta termina ahí mismo.
- Al terminar todas las preguntas (o quedarte sin vidas), ves un resumen con el
  XP ganado y tus vidas restantes. Desde ahí puedes **"Repetir"** el nivel o
  **"Continuar"** de vuelta al mapa.

### 5. Vidas, recarga y racha
- Cada vida perdida se descuenta de verdad en el servidor (no solo en tu
  navegador), así que se mantiene aunque cierres sesión o cambies de dispositivo.
- Las vidas se recargan solas: **1 vida cada 30 minutos**, hasta un máximo de 5.
  No necesitas hacer nada para que esto pase; se calcula automáticamente la
  próxima vez que entras o consultas tu perfil.
- Para que tu racha suba, basta con completar un intento (apruebes o no) un día
  distinto al anterior.

### 6. Tabla de líderes (ranking)
A la derecha del mapa de niveles verás la **Tabla de Líderes**: el top 10 global
de estudiantes por experiencia (XP). Tu propia fila se resalta en verde con la
etiqueta "(Tú)".

---

## 🧑‍🏫 Manual del Docente

### 1. Registro e inicio de sesión
Igual que el estudiante, pero eligiendo **"Soy Docente"** al registrarte. Un
docente no pertenece a una sola institución: las materias y preguntas que crea
quedan disponibles para todos los estudiantes de la plataforma.

### 2. El panel del docente
Tiene un menú lateral (colapsable con el botón de hamburguesa) con dos
secciones principales: **Dashboard** (métricas) y **Preguntas** (banco de
trivia).

### 3. Ver métricas (Dashboard)
Muestra de un vistazo: cuántas preguntas activas hay en total, cuántas materias,
cuántos niveles, el XP total disponible en el banco de preguntas, y cómo se
reparten las preguntas entre Infantil, Secundaria y Avanzado.

### 4. Crear una materia nueva
1. Ve a la pestaña **Preguntas** y pulsa **"Nueva Pregunta"**.
2. En el selector de materia, elige la opción para crear una materia nueva
   (puedes escribir el nombre y elegir un color de la paleta).
3. Al guardarla, el sistema crea automáticamente un nivel base ("Nivel 1") para
   cada una de las 3 etapas académicas, para que puedas empezar a agregarle
   preguntas de inmediato.

### 5. Crear una pregunta
1. Elige la **materia** y la **etapa académica** (Infantil / Secundaria /
   Avanzado): el nivel se asigna automáticamente.
2. Escribe el **enunciado** de la pregunta y los **puntos (XP)** que otorga al
   responderla bien.
3. Completa las **4 opciones de respuesta** y marca cuál es la correcta.
4. Escribe la **explicación formativa**: el texto que verá el estudiante
   después de responder, explicando por qué esa es la respuesta correcta.
5. Opcionalmente, agrega una **pista** breve.
6. Guarda: la pregunta queda disponible de inmediato para cualquier estudiante
   en esa materia y etapa.

### 6. Editar o eliminar una pregunta
Desde la lista de preguntas puedes editar cualquiera de sus campos (incluidas
las opciones) o eliminarla. Al eliminarla, deja de aparecer para los
estudiantes inmediatamente; no se puede deshacer desde la interfaz.

> **Importante sobre seguridad:** desde la versión actual, la opción correcta y
> la explicación formativa de una pregunta **no se envían al navegador del
> estudiante hasta que responde** (antes sí viajaban, lo que permitía hacer
> trampa inspeccionando la red del navegador). Esto aplica solo al lado del
> estudiante; como docente sí ves todo el contenido al editar.

---

## ❓ Preguntas Frecuentes y Solución de Problemas

**"No se pudo conectar con el servidor backend" al iniciar sesión o registrarme.**
El backend (`api`) no está corriendo o no puede conectarse a MySQL. Verifica que
el contenedor de Docker (`mysql-dev`) esté activo y que `npm run dev` esté
corriendo sin errores en la terminal (revisa los 3 pasos obligatorios del
[README.md](README.md)).

**Un estudiante se quedó sin vidas (❤️ 0) y quiere seguir jugando ya.**
No hay forma de "comprar" o forzar vidas desde la interfaz actual; hay que
esperar la recarga pasiva (1 cada 30 minutos). Para pruebas rápidas, puedes
actualizar manualmente el valor en la base de datos:
```sql
UPDATE usuarios SET vidas = 5 WHERE correo = 'correo@ejemplo.com';
```

**Un nivel aparece sin preguntas ("Este nivel aún no tiene preguntas activas").**
Significa que esa materia no tiene preguntas creadas todavía para esa etapa
académica específica. Un docente puede entrar y crearlas (ver sección anterior),
o puedes correr `npm run seed:demo --prefix api` para poblar el contenido de
demostración.

**Quiero empezar de cero con la base de datos.**
Detén el backend, borra el contenedor de Docker (`docker rm -f mysql-dev`) y
vuelve a crearlo siguiendo el Paso 2 del README. Las tablas y los datos semilla
mínimos se recrean solos al iniciar `npm run dev`; para el contenido de
demostración más completo, corre después `npm run seed:demo --prefix api`.

---

## 🚧 Qué NO Incluye Esta Versión

Para que no haya sorpresas al revisar el proyecto, esto es lo que el roadmap
original contemplaba pero **todavía no está construido**:

- Ranking por institución educativa o por etapa académica (hoy solo existe un
  ranking global).
- Estado visual de "nivel completado" o "nivel bloqueado" en el mapa (hoy todos
  los niveles se ven siempre disponibles para jugar).
- "Modo mixto" para practicar todas las materias de una etapa mezcladas en una
  sola trivia.
- Carga masiva de preguntas para docentes (hoy se crean una por una).
- Efectos de sonido y cálculo de estrellas (1 a 3) por precisión en el resumen
  final.
- Despliegue en la nube (requiere cuentas y credenciales propias del equipo en
  un proveedor de hosting).

Ver `requerimientos/fases_del_proyecto.txt` y
`requerimientos/bitacora_construccion_proyecto.txt` (no incluidos en el
repositorio de GitHub, son de uso interno del equipo) para el detalle completo
de qué se construyó en cada fase y por qué.
