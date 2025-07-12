const express = require('express');
const { InfrastructureTrazabilidad } = require('../../Infrastructure/Trazabilidad/InfrastructureTrazabilidad');

var router = express.Router();

/**
 * @swagger
 * /gettrazabilidad:
 *   get:
 *     tags:
 *       - Trazabilidad
 *     summary: Get modeltrazabilidad
 *     responses:
 *       200:
 *         description: All items from modeltrazabilidad
 */
router.get('/gettrazabilidad', async (req, res) => {
    const infraestructura = new InfrastructureTrazabilidad();
    try {
        const trazabilidades = await infraestructura.obtenerTrazabilidades();
        if (trazabilidades.length > 0){
            res.status(200).json(trazabilidades);
        } else {
            res.status(404).json({ mensaje: 'No se encontraron trazabilidades' });
        }
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});


/**
 * @swagger
 * /gettrazabilidad/total:
 *   get:
 *     tags:
 *       - Trazabilidad
 *     summary: Obtener el total de trazabilidades activas
 *     description: Retorna el número total de registros de trazabilidad activos en el sistema.
 *     responses:
 *       200:
 *         description: Total de trazabilidades activas
 *         content:
 *           application/json:
 *             schema:
 *               type: integer
 *               example: 12
 *       404:
 *         description: No se encontraron trazabilidades
 *       500:
 *         description: Error interno del servidor
 */
router.get('/gettrazabilidad/total', async (req, res) => {
    const infraestructura = new InfrastructureTrazabilidad();
    try {
        const total = await infraestructura.consultarTotalTrazabilidades();
        if (total != null) {
            res.status(200).json(total);
        } else {
            res.status(404).json({ mensaje: 'No se encontraron trazabilidades' });
        }
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});


/**
 * @swagger
 * /posttrazabilidad:
 *   post:
 *     tags:
 *       - Trazabilidad
 *     summary: Registrar nueva trazabilidad
 *     description: Crea un nuevo registro de trazabilidad asociando investigación, geografía, nivel TRL, organizaciones y participantes.
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - idinvestigacion
 *               - idgeografia
 *               - idniveltrl
 *               - idorganizacion
 *               - idparticipanteconsultor
 *               - idparticipanteinvestigador
 *             properties:
 *               idinvestigacion:
 *                 type: string
 *                 description: ID de la investigación
 *                 example: "68647dda3f69f22d0eb54c7d"
 *               idgeografia:
 *                 type: string
 *                 description: ID de la geografía
 *                 example: "685b53fa56cc64b1e2ecbc95"
 *               idniveltrl:
 *                 type: string
 *                 description: ID del nivel TRL
 *                 example: "68575504ec23ccc949ca423d"
 *               idorganizacion:
 *                 type: array
 *                 description: Lista de IDs de organizaciones
 *                 items:
 *                   type: string
 *                 example: ["685999b0e6f10d209a5e7227", "6859d963b12d34375fda26be"]
 *               idparticipanteconsultor:
 *                 type: array
 *                 description: Lista de IDs de consultores
 *                 items:
 *                   type: string
 *                 example: ["685f4bcefe90f2f31c90a571", "68674e0f44a1998128736531"]
 *               idparticipanteinvestigador:
 *                 type: string
 *                 description: ID del investigador principal
 *                 example: "686b3c2a4727699013a23b63"
 *               observaciones:
 *                 type: string
 *                 description: Observaciones sobre la trazabilidad
 *                 example: "Todo bien"
 *               fecha:
 *                 type: string
 *                 description: Fecha en formato DD-MM-YYYY (opcional, usa fecha actual por defecto)
 *                 example: "09-07-2025"
 *     responses:
 *       201:
 *         description: Trazabilidad creada correctamente
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 mensaje:
 *                   type: string
 *                   example: "Trazabilidad registrada correctamente"
 *                 id:
 *                   type: string
 *                   example: "686ee2e6e0c9b838b0308c84"
 *       400:
 *         description: Datos inválidos
 *       500:
 *         description: Error interno del servidor
 */
router.post('/posttrazabilidad', async (req, res) => {
    const infraestructura = new InfrastructureTrazabilidad();
    try {
        // Validar campos obligatorios
        const camposRequeridos = [
            'idinvestigacion', 
            'idgeografia', 
            'idniveltrl', 
            'idorganizacion', 
            'idparticipanteconsultor', 
            'idparticipanteinvestigador'
        ];
        
        const camposFaltantes = camposRequeridos.filter(campo => !req.body[campo]);
        
        if (camposFaltantes.length > 0) {
            return res.status(400).json({ 
                error: `Faltan campos requeridos: ${camposFaltantes.join(', ')}` 
            });
        }

        const resultado = await infraestructura.ingresarTrazabilidad(req.body);
        
        if (resultado && resultado.insertedId) {
            res.status(201).json({
                mensaje: 'Trazabilidad registrada correctamente',
                id: resultado.insertedId.toString()
            });
        } else {
            res.status(500).json({ error: 'Error al registrar la trazabilidad' });
        }
    } catch (err) {
        console.error('Error en API de trazabilidad:', err);
        res.status(500).json({ error: err.message });
    }
});


/**
 * @swagger
 * /puttrazabilidad/{id}:
 *   put:
 *     tags:
 *       - Trazabilidad
 *     summary: Actualizar trazabilidad existente
 *     description: Modifica un registro de trazabilidad existente. Permite actualizar campos individuales y añadir/eliminar organizaciones o consultores.
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: ID de la trazabilidad a modificar
 *     requestBody:
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               idgeografia:
 *                 type: string
 *                 description: ID de la geografía
 *               idniveltrl:
 *                 type: string
 *                 description: ID del nivel TRL
 *               idparticipanteinvestigador:
 *                 type: string
 *                 description: ID del investigador principal
 *               observaciones:
 *                 type: string
 *                 description: Observaciones sobre la trazabilidad
 *               fecha:
 *                 type: string
 *                 description: Fecha en formato DD-MM-YYYY
 *               activo:
 *                 type: boolean
 *                 description: Estado de la trazabilidad
 *               idorganizacion:
 *                 type: array
 *                 description: Lista de IDs de organizaciones (reemplaza todas las existentes)
 *                 items:
 *                   type: string
 *               agregarOrganizaciones:
 *                 type: array
 *                 description: IDs de organizaciones a agregar (mantiene las existentes)
 *                 items:
 *                   type: string
 *               eliminarOrganizaciones:
 *                 type: array
 *                 description: IDs de organizaciones a eliminar
 *                 items:
 *                   type: string
 *               idparticipanteconsultor:
 *                 type: array
 *                 description: Lista de IDs de consultores (reemplaza todos los existentes)
 *                 items:
 *                   type: string
 *               agregarConsultores:
 *                 type: array
 *                 description: IDs de consultores a agregar (mantiene los existentes)
 *                 items:
 *                   type: string
 *               eliminarConsultores:
 *                 type: array
 *                 description: IDs de consultores a eliminar
 *                 items:
 *                   type: string
 *     responses:
 *       200:
 *         description: Trazabilidad actualizada correctamente
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 mensaje:
 *                   type: string
 *                   example: "Trazabilidad actualizada correctamente"
 *                 modificados:
 *                   type: integer
 *                   example: 1
 *       400:
 *         description: ID inválido o datos incorrectos
 *       404:
 *         description: Trazabilidad no encontrada
 *       500:
 *         description: Error interno del servidor
 */
router.put('/puttrazabilidad/:id', async (req, res) => {
    const infraestructura = new InfrastructureTrazabilidad();
    try {
        const { id } = req.params;
        
        if (!id) {
            return res.status(400).json({ error: 'Se requiere un ID válido' });
        }
        
        
        const resultado = await infraestructura.modificarTrazabilidad(id, req.body);
        
        if (resultado && resultado.modifiedCount > 0) {
            res.status(200).json({
                mensaje: 'Trazabilidad actualizada correctamente',
                modificados: resultado.modifiedCount
            });
        } else if (resultado && resultado.matchedCount > 0 && resultado.modifiedCount === 0) {
            res.status(200).json({
                mensaje: 'No se realizaron cambios en la trazabilidad',
                modificados: 0
            });
        } else {
            res.status(500).json({ error: 'Error al actualizar la trazabilidad' });
        }
    } catch (err) {
        console.error('Error en API de trazabilidad:', err);
        if (err.message === 'ID inválido') {
            res.status(400).json({ error: 'ID de trazabilidad inválido' });
        } else {
            res.status(500).json({ error: err.message });
        }
    }
});

/**
 * @swagger
 * /activatetrazabilidad/{id}:
 *   put:
 *     tags:
 *       - Trazabilidad
 *     summary: Activar trazabilidad por ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: MongoDB ObjectId de la trazabilidad
 *     responses:
 *       200:
 *         description: Trazabilidad activada correctamente
 *       404:
 *         description: Trazabilidad no encontrada
 *       500:
 *         description: Error del servidor
 */
router.put('/activatetrazabilidad/:id', async (req, res) => {
    const infraestructura = new InfrastructureTrazabilidad();
    try {
        const resultado = await infraestructura.activarTrazabilidad(req.params.id);
        if (resultado) {
            res.status(200).json({
                mensaje: 'Trazabilidad activada correctamente.',
                trazabilidad: resultado.value
            });
        } else {
            res.status(404).json({ mensaje: 'Trazabilidad no encontrada.' });
        }
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

/**
 * @swagger
 * /deactivatetrazabilidad/{id}:
 *   put:
 *     tags:
 *       - Trazabilidad
 *     summary: Desactivar trazabilidad por ID (borrado lógico)
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: MongoDB ObjectId de la trazabilidad
 *     responses:
 *       200:
 *         description: Trazabilidad desactivada correctamente. El campo "activo" ahora es false.
 *       404:
 *         description: Trazabilidad no encontrada.
 *       500:
 *         description: Error del servidor.
 */
router.put('/deactivatetrazabilidad/:id', async (req, res) => {
    const infraestructura = new InfrastructureTrazabilidad();
    try {
        const resultado = await infraestructura.eliminarTrazabilidad(req.params.id);
        if (resultado) {
            res.status(200).json({
                mensaje: 'Trazabilidad desactivada correctamente.',
                trazabilidad: resultado.value
            });
        } else {
            res.status(404).json({ mensaje: 'Trazabilidad no encontrada.' });
        }
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});





module.exports = router;