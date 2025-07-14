const express = require('express');
const { ModelSecurity } = require('../../Domain/Security/ModelSecurity');
const { InfrastructureSecurity } = require('../../Infrastructure/Security/InfrastructureSecurity');

const router = express.Router();
const jwt = require('jsonwebtoken');

require('dotenv').config();

const jwt_secret = "TRLIUE_jwt_secret"

const security = new InfrastructureSecurity();

// POST Register
/**
 * @swagger
 * /postregister:
 *   post:
 *     tags:
 *       - Security
 *     summary: Register
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               nombres:
 *                 type: string
 *               apellidos:
 *                 type: string
 *               identificacion:
 *                 type: string
 *               usuario:
 *                 type: string
 *               clave:
 *                 type: string
 *               correo:
 *                 type: string
 *               telefono:
 *                 type: string
 *               tipousuario:
 *                 type: string
 *               institucion:
 *                 type: string
 *               especialidad:
 *                 type: string
 *               empresa:
 *                 type: string
 *               activo:
 *                 type: string 
 *             example:
 *               nombres: "Nombres"
 *               apellidos: "Apellidos"
 *               identificacion: "Identificacion"
 *               usuario: "Usuario" 
 *               clave: "Clave"
 *               correo: "Correo"
 *               telefono: "Telefono"
 *               tipousuario: "Tipousuario"
 *               institucion: "Institucion"
 *               especialidad: "Especialidad"
 *               empresa: "Empresa"
 *               activo: "Activo" 
 *     responses:
 *       201:
 *         description: Login successfully
 *       500:
 *         description: Server error
 */
router.post('/postregister', async (req, res) => {
    const datos = req.body;
    try {
        const respuestasecurity = await security.register(datos);
        if (respuestasecurity && respuestasecurity.insertedId) {
            res.status(201).json({ mensaje: 'Participante registrado exitosamente', idInsertado: respuestasecurity.insertedId });
        } else {
            res.status(400).json({ mensaje: 'No se pudo registrar el participante', respuestasecurity });
        }
    } catch (err) {
        res.status(500).json({ error: err.message });
    }	
});

// POST Login
/**
 * @swagger
 * /postlogin:
 *   post:
 *     tags:
 *       - Security
 *     summary: Login
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               identificacion:
 *                 type: string
 *               clave:
 *                 type: string
 *             example:
 *               identificacion: "Identificacion"
 *               clave: "Clave"
 *     responses:
 *       201:
 *         description: Login successfully
 *       500:
 *         description: Server error
 */
router.post('/postlogin', async (req, res) => {
  const datos = req.body;
	try {
		const respuestasecurity = await security.login(datos);
        if (respuestasecurity) {
            res.status(201).json({ respuestasecurity });
        } else {
            res.status(400).json({ mensaje: 'No se pudo autenticar el participante', respuestasecurity });
        }
    } catch (err) {
        res.status(500).json({ error: err.message });
    }	
});

// POST Authorization
/**
 * @swagger
 * /postauthorization:
 *   post:
 *     tags:
 *       - Security
 *     summary: Authorization
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               token:
 *                 type: string
 *             example:
 *               token: "token"
 *     responses:
 *       201:
 *         description: Authorization successfully
 *       500:
 *         description: Server error
 */
router.post('/postauthorization', async (req, res) => {
	//const token = req.headers['token'] || req.cookies.token;
	const token = req.body.token;
	console.log(token);
	if (!token) 
		return res.status(403).json({ message: 'Acceso denegado' });

	jwt.verify(token, jwt_secret, (err, decoded) => {
		if (err) return res.status(401).json({ message: 'Token no válido' });
		console.log(decoded.identificacion);
		res.json({ message: 'Autenticado', identificacion: decoded.identificacion });
	});
});

module.exports = router;
