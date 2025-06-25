// Aqui va la logica de la API 

// ApiGeografia.js

const express = require('express');

const { ModelGeografia } = require('../../Domain/Geografia/ModelGeografia');

var router = express.Router();

// GET
/**
 * @swagger
 * /getgeografia:
 *   get:
 *     summary: Get all ModelGeografia
 *     responses:
 *       200:
 *         description: List of ModelGeografia
 */
router.get('/getgeografia', async (req, res) => {
	var _id = "1";
	var pais = "Mexico";
	var	estado = "DF";
	var	ciudad = "DF";	
	var region = "ABC";
	try {		
        const modelgeografia = new ModelGeografia(_id, pais, estado, ciudad, region);
        res.status(200).json(modelgeografia);	

	} catch (err) {
		res.status(500).json({ error: err.message });
	}
});

module.exports = router;
