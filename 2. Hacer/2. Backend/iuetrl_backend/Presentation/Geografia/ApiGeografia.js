const express = require('express');
const { ModelGeografia } = require('../../Domain/Geografia/ModelGeografia');
const { InfrastructureGeografia } = require('../../Infrastructure/Geografia/InfrastructureGeografia');

const router = express.Router();
const infraestructura = new InfrastructureGeografia();

// GET all geografías
/**
 * @swagger
 * /getgeografia:
 *   get:
 *     tags:
 *       - Geografia
 *     summary: Retrieve all Geografia records
 *     responses:
 *       200:
 *         description: List of Geografia
 */
router.get('/getgeografia', async (req, res) => {
    try {
        const geografias = await infraestructura.consultarGeografias();
        if (geografias.length > 0) {
            res.status(200).json(geografias);
        } else {
            res.status(404).json({ mensaje: 'No se encontraron registros de geografía' });
        }
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

/**
 * @swagger
 * /getgeografia/total:
 *   get:
 *     tags:
 *       - Geografia
 *     summary: Obtener el total de geografías activas
 *     description: Retorna el número total de geografías activas en el sistema.
 *     responses:
 *       200:
 *         description: Total de geografías activas
 *         content:
 *           application/json:
 *             schema:
 *               type: integer
 *               example: 12
 *       404:
 *         description: No se encontraron geografías
 *       500:
 *         description: Error interno del servidor
 */
router.get('/getgeografia/total', async (req, res) => {
    try {
        const total = await infraestructura.consultarTotalGeografias();
        if (total != null) {
            res.status(200).json(total);
        } else {
            res.status(404).json({ mensaje: 'No se encontraron geografías' });
        }
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// GET Geografia by ID
/**
 * @swagger
 * /getgeografia/{id}:
 *   get:
 *     tags:
 *       - Geografia
 *     summary: Get Geografia by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: MongoDB ObjectId of the Geografia
 *     responses:
 *       200:
 *         description: Geografia found
 *       404:
 *         description: Geografia not found
 */
router.get('/getgeografia/:id', async (req, res) => {
    const { id } = req.params;
    try {
        const geo = await infraestructura.consultarGeografiaId(id);
        if (geo) {
            res.status(200).json(geo);
        } else {
            res.status(404).json({ mensaje: 'Geografía no encontrada' });
        }
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// GET Geografia by country
/**
 * @swagger
 * /getgeografia/pais/{pais}:
 *   get:
 *     tags:
 *       - Geografia
 *     summary: Get Geografia records by country
 *     parameters:
 *       - in: path
 *         name: pais
 *         required: true
 *         schema:
 *           type: string
 *         description: Country name to filter by
 *     responses:
 *       200:
 *         description: List of Geografia records for given country
 *       404:
 *         description: No records found
 */
router.get('/getgeografia/pais/:pais', async (req, res) => {
    const { pais } = req.params;
    try {
        const resultados = await infraestructura.consultarGeografiaPorPais(pais);
        if (resultados.length > 0) {
            res.status(200).json(resultados);
        } else {
            res.status(404).json({ mensaje: 'No se encontraron registros para el país dado' });
        }
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// POST add new Geografia
/**
 * @swagger
 * /postgeografia:
 *   post:
 *     tags:
 *       - Geografia
 *     summary: Create a new Geografia record
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               pais:
 *                 type: string
 *               estado:
 *                 type: string
 *               ciudad:
 *                 type: string
 *               region:
 *                 type: string
 *               activo:
 *                 type: boolean
 *             example:
 *               pais: "Colombia"
 *               estado: "Antioquia"
 *               ciudad: "Medellín"
 *               region: "Andina"
 *               activo: true
 *     responses:
 *       201:
 *         description: Geografia created successfully
 *       500:
 *         description: Server error
 */
router.post('/postgeografia', async (req, res) => {
    const datos = req.body;
    try {
        const resultado = await infraestructura.ingresarGeografia(datos);
        if (resultado && resultado.insertedId) {
            res.status(201).json({ mensaje: 'Geografía registrada exitosamente', idInsertado: resultado.insertedId });
        } else {
            res.status(400).json({ mensaje: 'No se pudo registrar la geografía' });
        }
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// PUT update Geografia by ID
/**
 * @swagger
 * /updategeografia/{id}:
 *   put:
 *     tags:
 *       - Geografia
 *     summary: Update an existing Geografia by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: MongoDB ObjectId of the Geografia to update
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               pais:
 *                 type: string
 *               estado:
 *                 type: string
 *               ciudad:
 *                 type: string
 *               region:
 *                 type: string
 *               activo:
 *                 type: boolean
 *     responses:
 *       200:
 *         description: Geografia updated successfully
 *       404:
 *         description: Geografia not found
 *       500:
 *         description: Server error
 */
router.put('/updategeografia/:id', async (req, res) => {
    const { id } = req.params;
    const datos = req.body;
    try {
        const resultado = await infraestructura.modificarGeografia(id, datos);
        if (resultado) {
            res.status(200).json({ mensaje: 'Geografía actualizada correctamente', geografia: resultado.value });
        } else {
            res.status(404).json({ mensaje: 'Geografía no encontrada' });
        }
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// DELETE Geografia by ID
/**
 * @swagger
 * /deletegeografia/{id}:
 *   delete:
 *     tags:
 *       - Geografia
 *     summary: Deactivate a Geografia record by ID (logical delete)
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: MongoDB ObjectId of the Geografia to deactivate
 *     responses:
 *       200:
 *         description: Geografia deactivated successfully
 *       404:
 *         description: Geografia not found
 *       500:
 *         description: Server error
 */
router.delete('/deletegeografia/:id', async (req, res) => {
    const { id } = req.params;
    try {
        const resultado = await infraestructura.eliminarGeografia(id);
        if (resultado) {
            res.status(200).json({ mensaje: 'Geografía desactivada correctamente', geografia: resultado.value });
        } else {
            res.status(404).json({ mensaje: 'Geografía no encontrada' });
        }
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;
