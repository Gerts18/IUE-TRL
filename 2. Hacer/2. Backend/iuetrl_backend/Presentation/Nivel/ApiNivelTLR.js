const express = require('express');
const { InfrastructureNivelTLR } = require('../../Infrastructure/Nivel/InfrastructureNivelTLR');
const { NivelTLRRequestDTO } = require('./DTOs/NivelTLRRequestDTO');
const { NivelTLRResponseDTO } = require('./DTOs/NivelTLRResponseDTO');

const router = express.Router();

/**
 * @swagger
 * /getniveltlr:
 *   get:
 *     tags:
 *       - NivelTLR
 *     summary: Get all active NivelTLR
 *     responses:
 *       200:
 *         description: All active NivelTLR
 */
router.get('/getniveltlr', async (req, res) => {
    const infraestructura = new InfrastructureNivelTLR();
    try {
        const niveles = await infraestructura.consultarNiveles();
        if (niveles.length > 0) {
            const responseDTO = NivelTLRResponseDTO.fromModelArray(niveles);
            res.status(200).json(responseDTO);
        } else {
            res.status(404).json({ mensaje: 'No se encontraron niveles' });
        }
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

/**
 * @swagger
 * /getniveltlr/total:
 *   get:
 *     tags:
 *       - NivelTLR
 *     summary: Obtener el total de niveles TLR activos
 *     description: Retorna el número total de niveles TLR activos en el sistema.
 *     responses:
 *       200:
 *         description: Total de niveles TLR activos
 *         content:
 *           application/json:
 *             schema:
 *               type: integer
 *               example: 7
 *       404:
 *         description: No se encontraron niveles TLR
 *       500:
 *         description: Error interno del servidor
 */
router.get('/getniveltlr/total', async (req, res) => {
    const infraestructura = new InfrastructureNivelTLR();
    try {
        const totalNiveles = await infraestructura.consultarTotalNiveles();
        if (totalNiveles != null) {
            res.status(200).json(totalNiveles);
        } else {
            res.status(404).json({ mensaje: 'No se encontraron niveles TLR' });
        }
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

/**
 * @swagger
 * /getniveltlr/{id}:
 *   get:
 *     tags:
 *       - NivelTLR
 *     summary: Get NivelTLR by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: MongoDB ObjectId of the NivelTLR
 *     responses:
 *       200:
 *         description: NivelTLR found
 *       404:
 *         description: NivelTLR not found
 */
router.get('/getniveltlr/:id', async (req, res) => {
    const infraestructura = new InfrastructureNivelTLR();
    try {
        const id = req.params.id;
        console.log('API: Searching for nivel TLR with ID:', id);
        console.log('API: ID type:', typeof id);
        console.log('API: ID length:', id ? id.length : 'undefined');
        
        // Validar que el ID existe y tiene el formato correcto
        if (!id) {
            return res.status(400).json({ mensaje: 'ID es requerido' });
        }
        
        if (id.length !== 24) {
            return res.status(400).json({ mensaje: 'ID debe tener 24 caracteres' });
        }
        
        const nivel = await infraestructura.consultarNivelPorId(id);
        console.log('API: Found nivel TLR:', nivel);
        if (nivel) {
            const responseDTO = NivelTLRResponseDTO.fromModel(nivel);
            res.status(200).json(responseDTO);
        } else {
            console.log('API: Nivel not found');
            res.status(404).json({ mensaje: 'Nivel no encontrado' });
        }
    } catch (err) {
        console.error('API: Error finding nivel TLR:', err);
        res.status(500).json({ error: err.message });
    }
});

/**
 * @swagger
 * /postniveltlr:
 *   post:
 *     tags:
 *       - NivelTLR
 *     summary: Register a new NivelTLR
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               nivel:
 *                 type: string
 *               descripcion:
 *                 type: string
 *               tipoEntorno:
 *                 type: string
 *               tipoNivel:
 *                 type: string
 *             example:
 *               nivel: "TLR 1"
 *               descripcion: "Principios básicos observados"
 *               tipoEntorno: "Laboratorio"
 *               tipoNivel: "Invención"
 *     responses:
 *       201:
 *         description: NivelTLR creado exitosamente
 *       500:
 *         description: Error del servidor
 */
router.post('/postniveltlr', async (req, res) => {
    const infraestructura = new InfrastructureNivelTLR();
    try {
        const requestDTO = new NivelTLRRequestDTO(req.body);
        const validation = requestDTO.validate();
        
        if (!validation.isValid) {
            return res.status(400).json({ 
                mensaje: 'Datos inválidos', 
                errores: validation.errors 
            });
        }
        
        const modelData = requestDTO.toModel();
        const resultado = await infraestructura.ingresarNivelTLR(modelData);
        
        if (resultado && resultado.insertedId) {
            res.status(201).json({
                mensaje: 'NivelTLR registrado exitosamente',
                idInsertado: resultado.insertedId
            });
        } else {
            res.status(400).json({ mensaje: 'No se pudo registrar el nivel' });
        }
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

/**
 * @swagger
 * /updateniveltlr/{id}:
 *   put:
 *     tags:
 *       - NivelTLR
 *     summary: Update NivelTLR by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: MongoDB ObjectId of the NivelTLR
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               nivel:
 *                 type: string
 *               descripcion:
 *                 type: string
 *               tipoEntorno:
 *                 type: string
 *               tipoNivel:
 *                 type: string
 *     responses:
 *       200:
 *         description: NivelTLR actualizado correctamente
 *       404:
 *         description: NivelTLR no encontrado
 *       500:
 *         description: Error del servidor
 */
router.put('/updateniveltlr/:id', async (req, res) => {
    const infraestructura = new InfrastructureNivelTLR();
    try {
        const requestDTO = new NivelTLRRequestDTO(req.body);
        const validation = requestDTO.validate();
        
        if (!validation.isValid) {
            return res.status(400).json({ 
                mensaje: 'Datos inválidos', 
                errores: validation.errors 
            });
        }
        
        const modelData = requestDTO.toModel();
        const resultado = await infraestructura.modificarNivelTLR(req.params.id, modelData);
        
        if (resultado) {
            res.status(200).json({
                mensaje: 'NivelTLR actualizado correctamente.',
                nivel: resultado.insertedId
            });
        } else {
            res.status(404).json({ mensaje: 'NivelTLR no encontrado.' });
        }
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

/**
 * @swagger
 * /deactivateniveltlr/{id}:
 *   put:
 *     tags:
 *       - NivelTLR
 *     summary: Deactivate (logical delete) NivelTLR by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: MongoDB ObjectId of the NivelTLR
 *     responses:
 *       200:
 *         description: NivelTLR desactivado correctamente
 *       404:
 *         description: NivelTLR no encontrado
 *       500:
 *         description: Error del servidor
 */
router.put('/deactivateniveltlr/:id', async (req, res) => {
    const infraestructura = new InfrastructureNivelTLR();
    try {
        const resultado = await infraestructura.eliminarNivelTLR(req.params.id);
        if (resultado) {
            res.status(200).json({
                mensaje: 'NivelTLR desactivado correctamente.',
                nivel: resultado
            });
        } else {
            res.status(404).json({ mensaje: 'NivelTLR no encontrado.' });
        }
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

/**
 * @swagger
 * /activateniveltlr/{id}:
 *   put:
 *     tags:
 *       - NivelTLR
 *     summary: Activate NivelTLR by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: MongoDB ObjectId of the NivelTLR
 *     responses:
 *       200:
 *         description: NivelTLR activado correctamente
 *       404:
 *         description: NivelTLR no encontrado
 *       500:
 *         description: Error del servidor
 */
router.put('/activateniveltlr/:id', async (req, res) => {
    const infraestructura = new InfrastructureNivelTLR();
    try {
        const resultado = await infraestructura.activarNivelTLR(req.params.id);
        if (resultado) {
            res.status(200).json({
                mensaje: 'NivelTLR activado correctamente.',
                nivel: resultado
            });
        } else {
            res.status(404).json({ mensaje: 'NivelTLR no encontrado.' });
        }
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

/**
 * @swagger
 * /getallniveltlr:
 *   get:
 *     tags:
 *       - NivelTLR
 *     summary: Get all NivelTLR (active and inactive)
 *     responses:
 *       200:
 *         description: All NivelTLR
 */
router.get('/getallniveltlr', async (req, res) => {
    const infraestructura = new InfrastructureNivelTLR();
    try {
        const niveles = await infraestructura.consultarTodosLosNiveles();
        if (niveles.length > 0) {
            const responseDTO = NivelTLRResponseDTO.fromModelArray(niveles);
            res.status(200).json(responseDTO);
        } else {
            res.status(404).json({ mensaje: 'No se encontraron niveles' });
        }
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});



module.exports = router;
