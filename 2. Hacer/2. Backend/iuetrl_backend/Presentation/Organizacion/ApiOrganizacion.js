
// ApiOrganizacion.js

const express = require('express');

const { ModelOrganizacion } = require('../../Domain/Organizacion/ModelOrganizacion');

var router = express.Router();

// GET
/**
 * @swagger
 * /getorganizacion:
 *   get:
 *     summary: Get all ModelOrganizacion
 *     responses:
 *       200:
 *         description: List of ModelOrganizacion
 */
router.get('/getorganizacion', async (req, res) => {
	var _id = "1";
	var pais = "Mexico";
	var	estado = "DF";
	var	ciudad = "DF";	
	var region = "ABC";
	try {		
        const modelorganizacion = new ModelOrganizacion(_id, pais, estado, ciudad, region);
        res.status(200).json(modelorganizacion);	

	} catch (err) {
		res.status(500).json({ error: err.message });
	}
});

module.exports = router;