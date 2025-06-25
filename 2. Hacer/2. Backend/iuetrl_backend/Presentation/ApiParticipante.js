// ApiParticipante.js

const express = require('express');
const { ModelParticipante } = require('../Domain/ModelParticipante');
var router = express.Router();
const infra = require('../Infrastructure/InfrastructureParticipante');



// GET ejemplo de ModelParticipante (estático)
router.get('/getParticipante', async (req, res) => {
    const _id = "1";
    const nombre = "Antonio";
    const correo = "antonio@gmail.com";
    const telefono = "1234567890";
    const tipo_usuario_nombre = "Estudiante";
    const institucion = "IUE";
    const especialidad = "Sistemas";
    const empresa = "OpenAI";

	try {		
        const modelParticipante = new ModelParticipante(_id, nombre, correo, telefono, tipo_usuario_nombre, institucion, especialidad, empresa);
        res.status(200).json(modelParticipante);
	} catch (err) {
		res.status(500).json({ error: err.message });
	}
});

/**
 * @swagger
 * /getParticipantes
 *   get:
 *     tags:
 *       - Participante
 *     summary: Get ModelParticipante
 *     responses:
 *       200:
 *         description: A single item of ModelParticipante
 */
// GET todos los participantes activos
router.get('/getParticipantes', async (req, res) => {
	const data = await infra.consultarParticipante();
	res.json(data);
})

/**
 * @swagger
 * /getParticipante/{id}:
 *   get:
 *     tags:
 *       - Participante
 *     summary: Get ModelParticipante by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: id of the participante
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: A single participant object
 */
// GET por ID 
router.get('/getParticipante/:id', async (req, res) => {
	const data = await infra.consultarParticipanteId(req.params.id);
	res.json(data);
});


/**
 * @swagger
 * /getParticipante/nombre/{nombre}:
 *   get:
 *     tags:
 *       - Participante
 *     summary: Get ModelParticipante by name
 *     parameters:
 *       - in: path
 *         name: nombre
 *         required: true
 *         description: name of the participante
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: A single participant object
 */
// GET por nombre 
router.get('/getParticipante/nombre/:nombre', async (req, res) => {
	const data = await infra.consultarParticipanteNombre(req.params.nombre);
	res.json(data);
});

/**
 * @swagger
 * /newParticipante:
 *   post:
 *     tags:
 *       - Participante
 *     summary: Insert a new participant
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               nombre:
 *                 type: string
 *                 example: Juan Pérez
 *               correo:
 *                 type: string
 *                 example: juan@gmail.com
 *               telefono:
 *                 type: string
 *                 example: 5551234567
 *               tipo_usuario_nombre:
 *                 type: string
 *                 example: Student
 *               institucion:
 *                 type: string
 *                 example: IUE
 *               especialidad:
 *                 type: string
 *                 example: Computer Systems
 *               empresa:
 *                 type: string
 *                 example: OpenAI
 *     responses:
 *       200:
 *         description: Participant successfully inserted
 */
// POST insertar nuevo participante
router.post('/newParticipante', async (req, res) => {
	const data = await infra.insertarParticipante(req.body);
	res.json(data);
});

/**
 * @swagger
 * /updateParticipante/{id}:
 *   put:
 *     tags:
 *       - Participante
 *     summary: Update a participant by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: The ID of the participant to update
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               nombre:
 *                 type: string
 *                 example: Juan Pérez
 *               correo:
 *                 type: string
 *                 example: juan@example.com
 *               telefono:
 *                 type: string
 *                 example: 1234567890
 *               tipo_usuario_nombre:
 *                 type: string
 *                 example: Student
 *               institucion:
 *                 type: string
 *                 example: Technological Institute
 *               especialidad:
 *                 type: string
 *                 example: Computer Systems
 *               empresa:
 *                 type: string
 *                 example: OpenAI
 *     responses:
 *       200:
 *         description: Participant successfully updated
 *       500:
 *         description: Error updating participant
 */

// PUT actualizar participante
router.put('/updateParticipante/:id', async (req, res) => {
	const data = await infra.actualizarParticipante(req.params.id, req.body);
	res.json(data);
});

/**
 * @swagger
 * /deleteParticipante/{id}:
 *   put:
 *     tags:
 *       - Participante
 *     summary: Delete an active participante by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: The MongoDB ObjectId of the Participante to update
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Participante successfully deleted. The field "Activo" is now set to false.
 *       404:
 *         description: Organization not found.
 *       500:
 *         description: Server error.
 */
// PUT para eliminación lógica (activo = false)
router.put('/deleteParticipante/:id', async (req, res) => {
	const data = await infra.eliminarParticipante(req.params.id);
	res.json(data);
});


module.exports = router;
