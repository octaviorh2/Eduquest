import { Router, type Request, type Response } from 'express';
import { pool, recargarVidasSiCorresponde, actualizarRachaSiCorresponde } from '../db.js';

const router = Router();

// Obtener datos del estudiante y progreso de gamificación
router.get('/estudiante/progreso/:estudianteId', async (req: Request, res: Response) => {
  try {
    const estudianteId = String(req.params.estudianteId);
    await recargarVidasSiCorresponde(estudianteId);

    const [usuarios]: any = await pool.query(
      'SELECT id, nombre, correo, rol, nombre_institucion, experiencia_total, vidas, gemas, dias_racha, etapa_actual, ultima_recarga_vidas FROM usuarios WHERE id = ?',
      [estudianteId]
    );

    if (usuarios.length === 0) {
      return res.status(404).json({ error: 'Estudiante no encontrado.' });
    }

    const [progreso]: any = await pool.query(
      'SELECT * FROM progreso_estudiantes WHERE estudiante_id = ?',
      [estudianteId]
    );

    res.json({
      perfil: usuarios[0],
      progreso
    });
  } catch (error) {
    console.error('Error al obtener progreso de estudiante:', error);
    res.status(500).json({ error: 'Error al consultar el progreso del estudiante.' });
  }
});

// Obtener mapa de trivias y materias para una etapa académica
router.get('/estudiante/ruta/:etapa', async (req: Request, res: Response) => {
  try {
    const { etapa } = req.params;
    const [materias]: any = await pool.query(
      'SELECT * FROM materias WHERE esta_activa = TRUE ORDER BY nombre ASC'
    );

    const [niveles]: any = await pool.query(
      'SELECT * FROM niveles WHERE etapa_academica = ? ORDER BY numero_orden ASC',
      [String(etapa).toUpperCase()]
    );

    res.json({
      materias,
      niveles
    });
  } catch (error) {
    console.error('Error al obtener ruta académica:', error);
    res.status(500).json({ error: 'Error al obtener la ruta de trivia del estudiante.' });
  }
});

// Obtener preguntas para jugar un nivel.
// No se envía `es_correcta` ni `explicacion_formativa`: ambas revelarían la respuesta
// antes de tiempo si un estudiante inspecciona la respuesta de red. Se entregan recién
// al comprobar la respuesta en /estudiante/comprobar-respuesta.
router.get('/estudiante/trivia-juego/:nivelId', async (req: Request, res: Response) => {
  try {
    const { nivelId } = req.params;

    const [preguntas]: any = await pool.query(
      'SELECT id, nivel_id, materia_id, enunciado, puntos, pista FROM preguntas WHERE nivel_id = ? AND esta_activa = TRUE',
      [nivelId]
    );

    const preguntasConOpciones = await Promise.all(
      preguntas.map(async (p: any) => {
        const [opciones]: any = await pool.query(
          'SELECT id, texto FROM opciones WHERE pregunta_id = ? ORDER BY RAND()',
          [p.id]
        );
        return { ...p, opciones };
      })
    );

    res.json(preguntasConOpciones);
  } catch (error) {
    console.error('Error al cargar trivia para jugar:', error);
    res.status(500).json({ error: 'Error al cargar las preguntas de la trivia.' });
  }
});

// Validar en el servidor la opción elegida por el estudiante (evita trampas por consola/red)
router.post('/estudiante/comprobar-respuesta', async (req: Request, res: Response) => {
  try {
    const { preguntaId, opcionId } = req.body;
    if (!preguntaId || !opcionId) {
      return res.status(400).json({ error: 'Debes indicar la pregunta y la opción seleccionada.' });
    }

    const [preguntas]: any = await pool.query(
      'SELECT explicacion_formativa FROM preguntas WHERE id = ?',
      [preguntaId]
    );
    if (preguntas.length === 0) {
      return res.status(404).json({ error: 'Pregunta no encontrada.' });
    }

    const [opciones]: any = await pool.query(
      'SELECT id, es_correcta FROM opciones WHERE pregunta_id = ?',
      [preguntaId]
    );
    const opcionCorrecta = opciones.find((o: any) => Boolean(o.es_correcta));
    const esCorrecta = Boolean(opcionCorrecta) && opcionCorrecta.id === opcionId;

    res.json({
      esCorrecta,
      opcionCorrectaId: opcionCorrecta?.id ?? null,
      explicacionFormativa: preguntas[0].explicacion_formativa
    });
  } catch (error) {
    console.error('Error al comprobar respuesta:', error);
    res.status(500).json({ error: 'Error al comprobar la respuesta.' });
  }
});

// Guardar resultado de trivia completada
router.post('/estudiante/completar-trivia', async (req: Request, res: Response) => {
  try {
    const { estudianteId, nivelId, xpGanada, aprobada, preguntasCorrectas, preguntasTotales, vidasPerdidas } = req.body;

    if (!estudianteId || !nivelId) {
      return res.status(400).json({ error: 'Datos incompletos para registrar el resultado.' });
    }

    // 1. Guardar intento
    const intentoId = `int-${Date.now()}`;
    await pool.query(
      `INSERT INTO intentos_trivia (id, estudiante_id, nivel_id, preguntas_correctas, preguntas_totales, xp_ganada, aprobado)
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [intentoId, estudianteId, nivelId, preguntasCorrectas || 0, preguntasTotales || 0, xpGanada || 0, Boolean(aprobada)]
    );

    // 2. Aplicar recarga pasiva pendiente antes de descontar las vidas perdidas en esta trivia
    await recargarVidasSiCorresponde(estudianteId);

    // 3. Actualizar XP, gemas y vidas del usuario (las vidas nunca bajan de 0)
    await pool.query(
      `UPDATE usuarios
       SET experiencia_total = experiencia_total + ?,
           gemas = gemas + ?,
           vidas = GREATEST(0, vidas - ?)
       WHERE id = ?`,
      [Number(xpGanada) || 0, aprobada ? 15 : 5, Math.max(0, Number(vidasPerdidas) || 0), estudianteId]
    );

    // 4. Actualizar racha diaria de aprendizaje
    await actualizarRachaSiCorresponde(estudianteId);

    // 3. Actualizar progreso del nivel
    await pool.query(
      `INSERT INTO progreso_estudiantes (id, estudiante_id, nivel_id, ha_completado, intentos_realizados)
       VALUES (?, ?, ?, ?, 1)
       ON DUPLICATE KEY UPDATE 
         ha_completado = IF(VALUES(ha_completado) = TRUE, TRUE, ha_completado),
         intentos_realizados = intentos_realizados + 1`,
      [`prg-usr-${Date.now()}`, estudianteId, nivelId, Boolean(aprobada)]
    );

    const [usuarioActualizado]: any = await pool.query(
      'SELECT id, experiencia_total, vidas, gemas, dias_racha FROM usuarios WHERE id = ?',
      [estudianteId]
    );

    res.json({
      mensaje: '¡Resultado guardado con éxito!',
      usuario: usuarioActualizado[0]
    });
  } catch (error) {
    console.error('Error al registrar resultado de trivia:', error);
    res.status(500).json({ error: 'Error al registrar el resultado en la base de datos.' });
  }
});

// Ranking global de estudiantes por experiencia acumulada
router.get('/estudiante/ranking', async (req: Request, res: Response) => {
  try {
    const [filas]: any = await pool.query(
      `SELECT id, nombre, nombre_institucion, experiencia_total, dias_racha
       FROM usuarios
       WHERE rol = 'ESTUDIANTE'
       ORDER BY experiencia_total DESC, dias_racha DESC
       LIMIT 10`
    );
    res.json(filas);
  } catch (error) {
    console.error('Error al obtener el ranking de estudiantes:', error);
    res.status(500).json({ error: 'Error al obtener el ranking de estudiantes.' });
  }
});

export default router;
