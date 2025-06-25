
const express = require('express');
const router = express.Router();
const { InfrastructureInvestigacion } = require('../../Infrastructure/Investigacion/InfrastructureInvestigacion.js');

const infraestructura = new InfrastructureInvestigacion();


/**
 * @swagger
 * /api/investigacion:
 *   get:
 *     summary: Obtener todas las investigaciones activas
 *     tags: [Investigacion]
 *     responses:
 *       200:
 *         description: Lista de investigaciones activas
 */


router.get('/', async (req, res) => {
	try {
		const investigaciones = await infraestructura.consultarInvestigaciones();
		res.status(200).json(investigaciones);
	} catch (err) {
		res.status(500).json({ error: 'Error al consultar investigaciones' });
	}
});

/**
 * @swagger
 * /api/investigacion/{id}:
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
		const investigacion = await infraestructura.consultarInvestigacionId(id);
		if (investigacion.length === 0) {
			return res.status(404).json({ mensaje: 'Investigación no encontrada' });
		}
		res.status(200).json(investigacion[0]);
	} catch (err) {
		res.status(500).json({ error: 'Error al consultar por ID' });
	}
});

/**
 * @swagger
 * /api/investigacion:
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
 *               - titulo
 *               - descripcion
 *             properties:
 *               titulo:
 *                 type: string
 *               descripcion:
 *                 type: string
 *               proyecto:
 *                 type: string
 *               detalleProyecto:
 *                 type: string
 *               tipoProyecto:
 *                 type: string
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
		const resultado = await infraestructura.ingresarInvestigacion(cuerpo);
		res.status(201).json({ mensaje: 'Investigación creada', id: resultado.insertedId });
	} catch (err) {
		res.status(500).json({ error: 'Error al ingresar investigación' });
	}
});


/**
 * @swagger
 * /api/investigacion/{id}:
 *   put:
 *     summary: Actualizar una investigación por ID
 *     tags: [Investigacion]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: ID de la investigación a actualizar
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               titulo:
 *                 type: string
 *               descripcion:
 *                 type: string
 *               proyecto:
 *                 type: string
 *               detalleProyecto:
 *                 type: string
 *               tipoProyecto:
 *                 type: string
 *     responses:
 *       200:
 *         description: Investigación actualizada
 *       404:
 *         description: Investigación no encontrada
 */

router.put('/:id', async (req, res) => {
	const { id } = req.params;
	const cuerpo = req.body;

	try {
		const resultado = await infraestructura.modificarInvestigacion(id, cuerpo);
		if (!resultado.value) {
			return res.status(404).json({ mensaje: 'Investigación no encontrada o inactiva' });
		}
		res.status(200).json({ mensaje: 'Investigación actualizada', data: resultado.value });
	} catch (err) {
		res.status(500).json({ error: 'Error al actualizar investigación' });
	}
});

/**
 * @swagger
 * /api/investigacion/{id}:
 *   delete:
 *     summary: Eliminar (lógicamente) una investigación
 *     tags: [Investigacion]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: ID de la investigación a eliminar
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Investigación eliminada
 *       404:
 *         description: Investigación no encontrada
 */


router.delete('/:id', async (req, res) => {
	const { id } = req.params;

	try {
		const resultado = await infraestructura.eliminarInvestigacion(id);
		if (!resultado) {
			return res.status(404).json({ mensaje: 'Investigación no encontrada o ya eliminada' });
		}
		res.status(200).json({ mensaje: 'Investigación eliminada' });
	} catch (err) {
		res.status(500).json({ error: 'Error al eliminar investigación' });
	}
});


module.exports = router;