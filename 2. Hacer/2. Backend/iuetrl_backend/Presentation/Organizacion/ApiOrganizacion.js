const express  = require('express');
const { InfrastructureOrganizacion } = require('../../Infrastructure/Organizacion/InfrastructureOrganizacion');

var router = express.Router();

/**
 * @swagger
 * /getorganizacion/:
 *   get:
 *     tags:
 *       - Organizacion
 *     summary: Get modelorganizacion
 *     responses:
 *       200:
 *         description: All items from modelorganizacion
 */
router.get('/getorganizacion', async(req, res)  => {
    const infraestructura = new InfrastructureOrganizacion(); 
    try {
        const organizaciones = await infraestructura.consultarOrganizaciones();
        if (organizaciones.length > 0) {
            res.status(200).json(organizaciones);
        } else {
            res.status(404).json({ mensaje: 'No se encontraron organizaciones' });
        }
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

/**
 * @swagger
 * /getorganizacion/total:
 *   get:
 *     tags:
 *       - Organizacion
 *     summary: Obtener el total de organizaciones activas
 *     description: Retorna el número total de organizaciones activas en el sistema.
 *     responses:
 *       200:
 *         description: Total de organizaciones activas
 *         content:
 *           application/json:
 *             schema:
 *               type: integer
 *               example: 5
 *       404:
 *         description: No se encontraron organizaciones
 *       500:
 *         description: Error interno del servidor
 */
router.get('/getorganizacion/total', async (req, res) => {
    const infraestructura = new InfrastructureOrganizacion(); 
    try {
        const totalOrganizaciones = await infraestructura.consultarTotalOrganizaciones();
        if (totalOrganizaciones != null) {
            res.status(200).json(totalOrganizaciones);
        } else {
            res.status(404).json({ mensaje: 'No se encontraron organizaciones' });
        }
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});


/**
 * @swagger
 * /getorganizacion/empresa/{empresa}:
 *   get:
 *     tags:
 *       - Organizacion
 *     summary: Get organization by company name
 *     parameters:
 *       - in: path
 *         name: empresa
 *         required: true
 *         schema:
 *           type: string
 *         description: Exact name of the company
 *     responses:
 *       200:
 *         description: List of organizations found with the given company name
 *       400:
 *         description: No records found for the specified company
 */
router.get('/getorganizacion/empresa/:empresa', async(req, res) =>{
    const infraestructura = new InfrastructureOrganizacion();
    const empresa = req.params.empresa;
    try {
        const organizacion = await infraestructura.consultarOrganizacionNombreEmpresa(empresa);
        if (organizacion.length > 0) {
            res.status(200).json(organizacion);
        } else {
            res.status(404).json({ mensaje : 'No se encontro organizacion para la empresa dada' });
        }
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

/**
 * @swagger
 * /getorganizacion/{id}:
 *   get:
 *     tags:
 *       - Organizacion
 *     summary: Get organization by id
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Exact id of the organization
 *     responses:
 *       200:
 *         description: List of organizations found with the given id
 *       400:
 *         description: No records found for the specified company
 */
router.get('/getorganizacion/:id', async (req, res) => {
    const infraestructura = new InfrastructureOrganizacion();
    const { id } = req.params;
    try  {
        const organizacion = await infraestructura.consultarOrganizacionId(id);
        if (organizacion) {
            res.status(200).json(organizacion);
        } else {
            res.status(404).json({ mensaje : 'No se encontro organizacion para el id otorgado' });
        }
    } catch (err) {
        res.status(500).json({error: err.message});
    }
})

/**
 * @swagger
 * /postorganizacion:
 *   post:
 *     tags:
 *       - Organizacion
 *     summary: Register a new organization
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               empresa:
 *                 type: string
 *               sede:
 *                 type: string
 *               direccionsede:
 *                 type: string
 *               area:
 *                 type: string
 *               tipoempresa:
 *                 type: string
 *               descripciontipo:
 *                 type: string
 *               nit:
 *                 type: string
 *               direccionmatriz:
 *                 type: string
 *               ciudad:
 *                 type: string
 *               region:
 *                 type: string
 *             example:
 *               empresa: "soluciones digitales s.a.s."
 *               sede: "sede principal medellín"
 *               direccionsede: "calle 50 #70-20"
 *               area: "tecnología e innovación"
 *               tipoempresa: "empresa privada"
 *               descripciontipo: "entidad con ánimo de lucro dedicada a soluciones tecnológicas"
 *               nit: "900987654-3"
 *               direccionmatriz: "av. el poblado #123, medellín"
 *               ciudad: "medellín"
 *               region: "antioquia"
 *     responses:
 *       200:
 *         description: Organization created successfully. The field "activo" is automatically set to true.
 *       500:
 *         description: Server error
 */
router.post('/postorganizacion', async (req, res) => {
    const datos = req.body;
    const infraestructura = new InfrastructureOrganizacion();
    try {
        const resultado = await infraestructura.ingresarOrganizacion(datos);
        if (resultado && resultado.insertedId) {
            res.status(201).json({
                mensaje: 'Organización registrada exitosamente',
                idInsertado: resultado.insertedId
            });
        } else {
            res.status(400).json({ mensaje: 'No se pudo registrar la organización' });
        }
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

/**
 * @swagger
 * /updateorganizacion/{id}:
 *   put:
 *     tags:
 *       - Organizacion
 *     summary: Update an existing organization by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: The MongoDB ObjectId of the organization to update
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               empresa:
 *                 type: string
 *               sede:
 *                 type: string
 *               direccionsede:
 *                 type: string
 *               area:
 *                 type: string
 *               tipoempresa:
 *                 type: string
 *               descripciontipo:
 *                 type: string
 *               nit:
 *                 type: string
 *               direccionmatriz:
 *                 type: string
 *               ciudad:
 *                 type: string
 *               region:
 *                 type: string
 *     responses:
 *       200:
 *         description: Organization successfully updated
 *       404:
 *         description: Organization not found
 *       500:
 *         description: Server error
 */
router.put('/updateorganizacion/:id', async (req, res) => {
    const datos = req.body;
    const { id } = req.params;
    const infraestructura = new InfrastructureOrganizacion();

    try {
        const resultado = await infraestructura.modificarOrganizacion(id, datos);
        if (resultado) {
            res.status(200).json({
                mensaje: 'Organización actualizada correctamente.',
                organizacion: resultado
            });
        } else {
            res.status(404).json({ mensaje: 'Organización no encontrada.' });
        }
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

/**
 * @swagger
 * /deleteorganizacion/{id}:
 *   put:
 *     tags:
 *       - Organizacion
 *     summary: Delete an active organization by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: The MongoDB ObjectId of the organization to delete (logical)
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Organization successfully deleted. The field "activo" is now set to false.
 *       404:
 *         description: Organization not found.
 *       500:
 *         description: Server error.
 */
router.put('/deleteorganizacion/:id', async (req, res) => {
    const { id } = req.params;
    const infraestructura = new InfrastructureOrganizacion();

    try {
        const resultado = await infraestructura.eliminarOrganizacion(id);
        if (resultado) {
            res.status(200).json({
                mensaje: 'Organización eliminada correctamente.',
                organizacion: resultado
            });
        } else {
            res.status(404).json({ mensaje: 'Organización no encontrada.' });
        }
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});


/**
 * @swagger
 * /activateorganizacion/{id}:
 *   put:
 *     tags:
 *       - Organizacion
 *     summary: Activate organization by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: MongoDB ObjectId of the organization
 *     responses:
 *       200:
 *         description: Organization successfully activated
 *       404:
 *         description: Organization not found
 *       500:
 *         description: Server error.
 */
router.put('/activateorganizacion/:id', async (req, res) => {
    const infraestructura = new InfrastructureOrganizacion();
    try {
        const resultado = await infraestructura.activarNivelOrganizacion(req.params.id);
        if (resultado) {
            res.status(200).json({
                mensaje: 'Organización activada correctamente.',
                nivel: resultado
            });
        } else {
            res.status(404).json({ mensaje: 'Organización no encontrada.' });
        }
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;

