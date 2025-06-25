// ApiOrganizacion.js

const express  = require('express');

const {ModelOrganizacion} = require('../../Domain/Organizacion/ModelOrganizacion')
const { InfrastructureOrganizacion } = require('../../Infrastructure/Organizacion/InfrastructureOrganizacion');


var router = express.Router();

// GET
/**
 * @swagger
 * /getorganizacion/:
 *   get:
 *     tags:
 *       - Organizacion
 *     summary: Get ModelOrganizacion
 *     responses:
 *       200:
 *         description: All items from ModelOrganizacion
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
 * /getorganizacion/{empresa}:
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

router.get('/getorganizacion/:empresa', async(req, res) =>{

    const infraestructura = new InfrastructureOrganizacion();
    const empresa = req.params.empresa;

    try{
        const organizacion = await infraestructura.consultarOrganizacionNombreEmpresa(empresa);

        if (organizacion.length > 0) {
            res.status(200).json(organizacion);
        } else {
            res.status(404).json({mensaje : 'No se encontro organizacion para la empresa dada'});
        }
    } catch (err) {
        res.status(500).json({error: err.message});
    }
});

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
 *               Empresa:
 *                 type: string
 *               Sede:
 *                 type: string
 *               DireccionSede:
 *                 type: string
 *               Area:
 *                 type: string
 *               TipoEmpresa:
 *                 type: string
 *               DescripcionTipo:
 *                 type: string
 *               NIT:
 *                 type: string
 *               DireccionMatriz:
 *                 type: string
 *               Ciudad:
 *                 type: string
 *               Region:
 *                 type: string
 *             example:
 *               Empresa: "Soluciones Digitales S.A.S."
 *               Sede: "Sede Principal Medellín"
 *               DireccionSede: "Calle 50 #70-20"
 *               Area: "Tecnología e Innovación"
 *               TipoEmpresa: "Empresa Privada"
 *               DescripcionTipo: "Entidad con ánimo de lucro dedicada a soluciones tecnológicas"
 *               NIT: "900987654-3"
 *               DireccionMatriz: "Av. El Poblado #123, Medellín"
 *               Ciudad: "Medellín"
 *               Region: "Antioquia"
 *     responses:
 *       200:
 *         description: Organization created successfully. The field "Activo" is automatically set to true.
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
 *               Empresa:
 *                 type: string
 *               Sede:
 *                 type: string
 *               DireccionSede:
 *                 type: string
 *               Area:
 *                 type: string
 *               TipoEmpresa:
 *                 type: string
 *               DescripcionTipo:
 *                 type: string
 *               NIT:
 *                 type: string
 *               DireccionMatriz:
 *                 type: string
 *               Ciudad:
 *                 type: string
 *               Region:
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
        console.log(resultado);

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
 *         description: The MongoDB ObjectId of the organization to update
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Organization successfully deleted. The field "Activo" is now set to false.
 *       404:
 *         description: Organization not found.
 *       500:
 *         description: Server error.
 */

router.put('/deleteorganizacion/:id', async (req, res) => {
   
    const {id} = req.params;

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

    } catch (err){
        res.status(500).json({error: err.message});
    }

});

/**
 * @swagger
 * /activateorganizacion/{id}:
 *   put:
 *     tags:
 *       - Organizacion
 *     summary: Activate Organizacion by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: MongoDB ObjectId of the Organizacion
 *     responses:
 *       200:
 *         description: Organizacion succesfully activated
 *       404:
 *         description: Organizacion not found
 *       500:
 *         description: Server error.
 */
router.put('/activateorganizacion/:id', async (req, res) => {
    const infraestructura = new InfrastructureOrganizacion();
    try {
        const resultado = await infraestructura.activarNivelOrganizacion(req.params.id);
        if (resultado) {
            res.status(200).json({
                mensaje: 'Organizacion activada correctamente.',
                nivel: resultado
            });
        } else {
            res.status(404).json({ mensaje: 'Organizacion no encontrada.' });
        }
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});





module.exports = router;