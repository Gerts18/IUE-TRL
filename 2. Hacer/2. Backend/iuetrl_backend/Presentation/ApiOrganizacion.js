// ApiOrganizacion.js

const express  = require('express');

const {ModelOrganizacion} = require('../Domain/ModelOrganizacion')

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
 *         description: A single item of ModelOrganizacion
 */

router.get('/getorganizacion', async(req, res)  => {
    var _id = "12";
    var empresa = "Soluciones Digitales S.A.S.";
    var sede = "Sede Principal Medellín";
    var direccionSede = "Calle 50 #70-20";
    var area = "Tecnología e Innovación";
    var tipoEmpresa = "Empresa Privada";
    var descripcionTipo = "Entidad con ánimo de lucro dedicada a soluciones tecnológicas.";
    var nit = "900987654-3";
    var direccionMatriz = "Av. El Poblado #123, Medellín";
    var ciudad = "Medellín";
    var region = "Antioquia";
    try {
        const modeloorganizacion = new ModelOrganizacion(_id, empresa, sede, direccionSede, area, tipoEmpresa, descripcionTipo,
            nit, direccionMatriz, ciudad, region
        );
        res.status(200).json(modeloorganizacion);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;