const express = require('express');
const { ModelSecurity } = require('../../Domain/Security/ModelSecurity');
const { InfrastructureSecurity } = require('../../Infrastructure/Security/InfrastructureSecurity');

const router = express.Router();
const jwt = require('jsonwebtoken');

require('dotenv').config();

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
 *               usuario:
 *                 type: string
 *               clave:
 *                 type: string
 *             example:
 *               usuario: "Usuario"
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

const authMiddleware = (req, res, next) => {
  const token = req.headers['authorization'] || req.cookies.token;
  if (!token) {
    return res.status(401).json({ msg: 'No autorizado' });
  }

  try {
    const decoded = jwt.verify(token, "TRLIUE_jwt_secret");
    req.user = decoded.user;
    next();
  } catch (err) {
    res.status(401).json({ msg: 'Token no válido' });
  }
};


// Get User
/**
 * @swagger
 * /getuser/:
 *   get:
 *     tags:
 *       - Security
 *     summary: User
 *     parameters:
 *       - name: token
 *         in: query
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       201:
 *         description: User successfully
 *       500:
 *         description: Server error
 */
router.get('/getuser', authMiddleware, async (req, res) => {
	console.log(req.user);
  res.json({ msg: 'Usuario autenticado', user: req.user });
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
 *               authorization:
 *                 type: string
 *             example:
 *               authorization: "Authorization"
 *     responses:
 *       201:
 *         description: Authorization successfully
 *       500:
 *         description: Server error
 */
router.post('/postauthorization', async (req, res) => {
	const token = req.headers['authorization'] || req.cookies.token;
	if (!token) 
		return res.status(403).json({ message: 'Acceso denegado' });

	jwt.verify(token, process.env.JWT_SECRET, (err, decoded) => {
		if (err) return res.status(401).json({ message: 'Token no válido' });

		res.json({ message: 'Autenticado', usuario: decoded.usuario });
	});
});

module.exports = router;
