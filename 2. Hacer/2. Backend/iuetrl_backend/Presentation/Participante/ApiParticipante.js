const express = require("express");
const { ObjectId } = require("mongodb");
const { InfrastructureParticipante } = require("../../Infrastructure/Participante/InfrastructureParticipante");
const infra = new InfrastructureParticipante();

const router = express.Router();
function esObjectIdValido(id) {
  return ObjectId.isValid(id);
}


/**
 * @swagger
 * /getParticipantes:
 *   get:
 *     tags:
 *       - Participante
 *     summary: Get all active participants
 *     responses:
 *       200:
 *         description: A list of participants
 *       500:
 *         description: Server error
 */
router.get("/getParticipantes", async (req, res) => {
  try {
    const data = await infra.consultarParticipante();
    res.json(data);
  } catch (error) {
    console.error("Error en /getParticipantes:", error.message);
    res.status(500).json({ error: "Error del servidor al obtener participantes" });
  }
});

/**
 * @swagger
 * /getParticipantes/total:
 *   get:
 *     tags:
 *       - Participante
 *     summary: Obtener el total de participantes activos
 *     description: Retorna el número total de participantes activos en el sistema.
 *     responses:
 *       200:
 *         description: Total de participantes activos
 *         content:
 *           application/json:
 *             schema:
 *               type: integer
 *               example: 15
 *       404:
 *         description: No se encontraron participantes
 *       500:
 *         description: Error interno del servidor
 */
router.get("/getParticipantes/total", async (req, res) => {
  try {
    const total = await infra.consultarTotalParticipantes();
    if (total != null) {
      res.status(200).json(total);
    } else {
      res.status(404).json({ mensaje: 'No se encontraron participantes' });
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

/**
 * @swagger
 * /getParticipante/{id}:
 *   get:
 *     tags:
 *       - Participante
 *     summary: Get a participant by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: MongoDB ObjectId of the participant
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: A single participant
 *       400:
 *         description: Invalid ID supplied
 *       500:
 *         description: Server error
 */
router.get("/getParticipante/:id", async (req, res) => {
  const { id } = req.params;
  if (!esObjectIdValido(id)) {
    return res.status(400).json({ error: "ID inválido" });
  }
  try {
    const data = await infra.consultarParticipanteId(id);
    res.json(data);
  } catch (error) {
    console.error("Error en /getParticipante/:id:", error.message);
    res.status(500).json({ error: "Error al obtener participante por ID" });
  }
});

/**
 * @swagger
 * /getParticipante/nombre/{nombre}:
 *   get:
 *     tags:
 *       - Participante
 *     summary: Get a participant by name
 *     parameters:
 *       - in: path
 *         name: nombre
 *         required: true
 *         description: Name of the participant
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: A single participant
 *       500:
 *         description: Server error
 */
router.get("/getParticipante/nombre/:nombre", async (req, res) => {
  const texto = req.params.nombre.toLowerCase();
  try {
    const data = await infra.consultarParticipanteNombre(texto);
    res.json(data);
  } catch (error) {
    console.error("Error en /getParticipante/nombre/:nombre:", error.message);
    res.status(500).json({ error: "Error al obtener participante por nombre" });
  }
});

/**
 * @swagger
 * /newParticipante:
 *   post:
 *     tags:
 *       - Participante
 *     summary: Insert a new participant
 *     description: Creates a new participant with complete personal and institutional data
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               nombres:        { type: string, example: Juan }
 *               apellidos:      { type: string, example: Pérez }
 *               identificacion: { type: string, example: "123456789" }
 *               usuario:        { type: string, example: juan.perez }
 *               clave:          { type: string, example: securePassword123 }
 *               correo:         { type: string, example: juan@gmail.com }
 *               telefono:       { type: string, example: 5551234567 }
 *               tipousuario:    { type: string, example: Consultant }
 *               institucion:    { type: string, example: National University }
 *               especialidad:   { type: string, example: Biotechnology }
 *               empresa:        { type: string, example: OpenAI }
 *               activo:         { type: boolean, example: true }
 *     responses:
 *       200:
 *         description: Participant successfully inserted
 *       500:
 *         description: Server error while inserting the participant
 */
router.post("/newParticipante", async (req, res) => {
  try {
    const data = await infra.insertarParticipante(req.body);
    res.json(data);
  } catch (error) {
    console.error("Error en /newParticipante:", error.message);
    res.status(500).json({ error: "Error al insertar participante" });
  }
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
 *         description: MongoDB ObjectId of the participant
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               nombres:        { type: string, example: Juan }
 *               apellidos:      { type: string, example: Pérez }
 *               identificacion: { type: string, example: "123456789" }
 *               usuario:        { type: string, example: juan.perez }
 *               clave:          { type: string, example: securePassword123 }
 *               correo:         { type: string, example: juan@example.com }
 *               telefono:       { type: string, example: 1234567890 }
 *               tipousuario:    { type: string, example: Consultant }
 *               institucion:    { type: string, example: Technological Institute }
 *               especialidad:   { type: string, example: Computer Systems }
 *               empresa:        { type: string, example: OpenAI }
 *               activo:         { type: boolean, example: true }
 *     responses:
 *       200:
 *         description: Participant successfully updated
 *       400:
 *         description: Invalid ID supplied
 *       500:
 *         description: Server error while updating the participant
 */
router.put("/updateParticipante/:id", async (req, res) => {
  const { id } = req.params;
  if (!esObjectIdValido(id)) {
    return res.status(400).json({ error: "ID inválido" });
  }
  try {
    const data = await infra.actualizarParticipante(id, req.body);
    res.json(data);
  } catch (error) {
    console.error("Error en /updateParticipante/:id:", error.message);
    res.status(500).json({ error: "Error al actualizar participante" });
  }
});

/**
 * @swagger
 * /deleteParticipante/{id}:
 *   put:
 *     tags:
 *       - Participante
 *     summary: Delete a participant by ID (logical delete)
 *     description: Performs a logical delete by setting "activo" to false
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: MongoDB ObjectId of the participant
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Participant logically deleted
 *       400:
 *         description: Invalid ID supplied
 *       404:
 *         description: Participant not found
 *       500:
 *         description: Server error
 */
router.put("/deleteParticipante/:id", async (req, res) => {
  const { id } = req.params;
  if (!esObjectIdValido(id)) {
    return res.status(400).json({ error: "ID inválido" });
  }
  try {
    const data = await infra.eliminarParticipante(id);
    res.json(data);
  } catch (error) {
    console.error("Error en /deleteParticipante/:id:", error.message);
    res.status(500).json({ error: "Error al eliminar participante" });
  }
});

module.exports = router;
