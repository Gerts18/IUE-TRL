const express = require('express');
const router = express.Router();
const { InfrastructureInvestigacion } = require('../../Infrastructure/Investigacion/InfrastructureInvestigacion.js');

const infraestructura = new InfrastructureInvestigacion();

/**
 * @swagger
 * /:
 *   get:
 *     summary: Obtener todas las investigaciones activas
 *     tags: [Investigacion]
 *     responses:
 *       200:
 *         description: Lista de investigaciones activas
 */
router.get('/', async (req, res) => {
	try {
		const investigaciones = await infraestructura.getAll();
		res.status(200).json(investigaciones);
	} catch (err) {
		console.error('Error al consultar investigaciones:', err);
		res.status(500).json({ error: 'Error al consultar investigaciones' });
	}
});

/**
 * @swagger
 * /{id}:
 *   get:
 *     summary: Obtener una investigación por ID
 *     tags: [Investigacion]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: ID de la investigación
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Investigación encontrada
 *       404:
 *         description: Investigación no encontrada
 */
router.get('/:id', async (req, res) => {
	const { id } = req.params;
	try {
		const investigacion = await infraestructura.getById(id);
		if (!investigacion) {
			return res.status(404).json({ mensaje: 'Investigación no encontrada' });
		}
		res.status(200).json(investigacion);
	} catch (err) {
		console.error('Error al consultar por ID:', err);
		res.status(500).json({ error: 'Error al consultar por ID' });
	}
});


/**
 * @swagger
 * /:
 *   post:
 *     summary: Crear una nueva investigación
 *     tags: [Investigacion]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - _id
 *               - titulo
 *               - inicio
 *               - fin
 *               - descripcion
 *               - proyecto
 *               - detalleProyecto
 *               - tipoProyecto
 *               - nivel
 *               - resultadoEsperado
 *               - tipoEtapa
 *               - empresa
 *               - detalleInvestigacion
 *             properties:
 *               _id:
 *                 type: string
 *                 example: INV001
 *               titulo:
 *                 type: string
 *                 example: Estudio de soluciones basadas en la naturaleza
 *               inicio:
 *                 type: string
 *                 format: date
 *                 example: 2025-01-01
 *               fin:
 *                 type: string
 *                 format: date
 *                 example: 2025-06-30
 *               descripcion:
 *                 type: string
 *                 example: Investigación sobre la implementación de soluciones basadas en la naturaleza en entornos urbanos.
 *               proyecto:
 *                 type: string
 *                 example: SbN en campus universitarios
 *               detalleProyecto:
 *                 type: string
 *                 example: Implementación de sensores y análisis de datos ambientales
 *               tipoProyecto:
 *                 type: string
 *                 example: Científico
 *               nivel:
 *                 type: string
 *                 example: Universitario
 *               resultadoEsperado:
 *                 type: string
 *                 example: Mejora en la gestión ambiental del campus
 *               tipoEtapa:
 *                 type: string
 *                 example: Exploratoria
 *               empresa:
 *                 type: string
 *                 example: Pontificia Universidad Javeriana Cali
 *               detalleInvestigacion:
 *                 type: string
 *                 example: Se utilizaron sensores de nivel de agua, turbidez y calidad del aire para evaluar el impacto de las SbN.
 *               activo:
 *                 type: boolean
 *                 default: true
 *     responses:
 *       201:
 *         description: Investigación creada
 *       400:
 *         description: Datos faltantes
 */


router.post('/', async (req, res) => {
	const cuerpo = req.body;

	if (!cuerpo.titulo || !cuerpo.descripcion) {
		return res.status(400).json({ error: 'Faltan campos requeridos' });
	}

	try {
		const insertedId = await infraestructura.create(cuerpo);
		res.status(201).json({ mensaje: 'Investigación creada', id: insertedId });
	} catch (err) {
		console.error('Error al ingresar investigación:', err);
		res.status(500).json({ error: 'Error al ingresar investigación' });
	}
});

/**
 * @swagger
 * /{id}:
 *   put:
 *     summary: Actualizar una investigación por ID
 *     tags: [Investigacion]
 */
router.put('/:id', async (req, res) => {
	const { id } = req.params;
	const cuerpo = req.body;

	try {
		const actualizado = await infraestructura.update(id, cuerpo);
		if (!actualizado) {
			return res.status(404).json({ mensaje: 'Investigación no encontrada o no actualizada' });
		}
		res.status(200).json({ mensaje: 'Investigación actualizada' });
	} catch (err) {
		console.error('Error al actualizar investigación:', err);
		res.status(500).json({ error: 'Error al actualizar investigación' });
	}
});

/**
 * @swagger
 * /{id}:
 *   delete:
 *     summary: Eliminar (lógicamente) una investigación
 *     tags: [Investigacion]
 */
router.delete('/:id', async (req, res) => {
	const { id } = req.params;

	try {
		const eliminada = await infraestructura.delete(id);
		if (!eliminada) {
			return res.status(404).json({ mensaje: 'Investigación no encontrada o ya eliminada' });
		}
		res.status(200).json({ mensaje: 'Investigación eliminada' });
	} catch (err) {
		console.error('Error al eliminar investigación:', err);
		res.status(500).json({ error: 'Error al eliminar investigación' });
	}
});

module.exports = router;
