const express = require('express');
const router = express.Router();
const { InfrastructureInvestigacion } = require('../../Infrastructure/Investigacion/InfrastructureInvestigacion.js');

const infraestructura = new InfrastructureInvestigacion();

/**
 * @swagger
 * /investigacion:
 *   get:
 *     summary: Obtener todas las investigaciones activas
 *     tags: [Investigacion]
 *     responses:
 *       200:
 *         description: Lista de las investigaciones activas
 */
router.get('/investigacion', async (req, res) => {
    try {
        console.log('Iniciando consulta de todas las investigaciones'); // Log de inicio
        const investigaciones = await infraestructura.getAll();
        
        console.log(`Se encontraron ${investigaciones.length} investigaciones`); // Log de cantidad
        res.status(200).json(investigaciones);
    } catch (err) {
        console.error('Error al consultar investigaciones:', {
            error: err,
            message: err.message,
            stack: err.stack,
            timestamp: new Date().toISOString() // Marca de tiempo del error
        }); // Log detallado del error
        
        res.status(500).json({ 
            error: 'Error al consultar investigaciones',
            details: process.env.NODE_ENV === 'development' ? err.message : undefined
        });
    }
});

/**
 * @swagger
 * /investigacion/total:
 *   get:
 *     tags:
 *       - Investigacion
 *     summary: Obtener el total de investigaciones activas
 *     description: Retorna el número total de investigaciones activas en el sistema.
 *     responses:
 *       200:
 *         description: Total de investigaciones activas
 *         content:
 *           application/json:
 *             schema:
 *               type: integer
 *               example: 10
 *       404:
 *         description: No se encontraron investigaciones
 *       500:
 *         description: Error interno del servidor
 */
router.get('/investigacion/total', async (req, res) => {
    try {
        const total = await infraestructura.consultarTotalInvestigaciones();
        if (total != null) {
            res.status(200).json(total);
        } else {
            res.status(404).json({ mensaje: 'No se encontraron investigaciones' });
        }
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

/**
 * @swagger
 *  /investigacion/{id}:
 *   get:
 *     summary: Obtener una investigación por ID
 *     tags: [Investigacion]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: ID de la investigación
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Investigación encontrada
 *       404:
 *         description: Investigación no encontrada
 */
router.get('/investigacion/:id', async (req, res) => {
	const { id } = req.params;
	try {
		const investigacion = await infraestructura.getById(id);
		if (!investigacion) {
			return res.status(404).json({ mensaje: 'Investigación no encontrada' });
		}
		res.status(200).json(investigacion);
	} catch (err) {
		console.error('🛑 Error al consultar por ID:\n', err.stack || err);
		res.status(500).json({ error: 'Error al consultar por ID' });
	}
});



/**
 * @swagger
 *   /investigacion:
 *  post:
 *     summary: Crear una nueva investigación
 *     tags: [Investigacion]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - _id
 *               - titulo
 *               - inicio
 *               - fin
 *               - descripcion
 *               - proyecto
 *               - detalleProyecto
 *               - tipoProyecto
 *               - nivel
 *               - resultadoEsperado
 *               - tipoEtapa
 *               - empresa
 *               - detalleInvestigacion
 *             properties:
 *              
 *               titulo:
 *                 type: string
 *                 example: Estudio de soluciones basadas en la naturaleza
 *               inicio:
 *                 type: string
 *                 format: date
 *                 example: 2025-01-01
 *               fin:
 *                 type: string
 *                 format: date
 *                 example: 2025-06-30
 *               descripcion:
 *                 type: string
 *                 example: Investigación sobre la implementación de soluciones basadas en la naturaleza en entornos urbanos.
 *               proyecto:
 *                 type: string
 *                 example: SbN en campus universitarios
 *               detalleProyecto:
 *                 type: string
 *                 example: Implementación de sensores y análisis de datos ambientales
 *               tipoProyecto:
 *                 type: string
 *                 example: Científico
 *               nivel:
 *                 type: string
 *                 example: Universitario
 *               resultadoEsperado:
 *                 type: string
 *                 example: Mejora en la gestión ambiental del campus
 *               tipoEtapa:
 *                 type: string
 *                 example: Exploratoria
 *               empresa:
 *                 type: string
 *                 example: Pontificia Universidad Javeriana Cali
 *               detalleInvestigacion:
 *                 type: string
 *                 example: Se utilizaron sensores de nivel de agua, turbidez y calidad del aire para evaluar el impacto de las SbN.
 *               activo:
 *                 type: boolean
 *                 default: true
 *     responses:
 *       201:
 *         description: Investigación creada
 *       400:
 *         description: Datos faltantes
 */


router.post('/investigacion', async (req, res) => {
	const cuerpo = req.body;

	if (!cuerpo.titulo || !cuerpo.descripcion) {
		return res.status(400).json({ error: 'Faltan campos requeridos' });
	}

	try {
		const insertedId = await infraestructura.create(cuerpo);
		res.status(201).json({ mensaje: 'Investigación creada', id: insertedId });
	} catch (err) {
		console.error('Error al ingresar investigación:', err);
		res.status(500).json({ error: 'Error al ingresar investigación' });
	}
});

/**
 * @swagger
 * /investigacion/{id}:
 *   put:
 *     summary: Actualizar una investigación por ID
 *     description: Modifica los campos de una investigación existente. Solo se actualizan los campos enviados en el cuerpo.
 *     tags: [Investigacion]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: ID de la investigación a actualizar
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               titulo:
 *                 type: string
 *                 example: Estudio actualizado sobre soluciones naturales
 *               descripcion:
 *                 type: string
 *                 example: Investigación enfocada en nuevos parámetros de sostenibilidad urbana
 *               proyecto:
 *                 type: string
 *                 example: SbN en campus universitarios
 *               detalleProyecto:
 *                 type: string
 *                 example: Nuevas mediciones con sensores más precisos
 *               tipoProyecto:
 *                 type: string
 *                 example: Científico
 *     responses:
 *       200:
 *         description: Investigación actualizada exitosamente
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 mensaje:
 *                   type: string
 *                   example: Investigación actualizada
 *       404:
 *         description: Investigación no encontrada o no actualizada
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 mensaje:
 *                   type: string
 *                   example: Investigación no encontrada o no actualizada
 *       500:
 *         description: Error interno del servidor
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 error:
 *                   type: string
 *                   example: Error al actualizar investigación
 */

router.put('/investigacion/:id', async (req, res) => {
  const { id } = req.params;
  const cuerpo = req.body;
  delete cuerpo._id;

  try {
    const actualizado = await infraestructura.update(id, cuerpo);
    if (!actualizado) {
      return res.status(404).json({ mensaje: 'Investigación no encontrada o no actualizada' });
    }
    res.status(200).json({ mensaje: 'Investigación actualizada' });
  } catch (err) {
    console.error('Error al actualizar investigación:', err);
    res.status(500).json({ error: 'Error al actualizar investigación' });
  }
});



/**
 * @swagger
 * /investigacion/{id}:
 *   delete:
 *     summary: Eliminar (lógicamente) una investigación por ID
 *     description: Marca la investigación como inactiva en lugar de eliminarla físicamente de la base de datos.
 *     tags: [Investigacion]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: ID de la investigación a eliminar
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Investigación eliminada correctamente
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 mensaje:
 *                   type: string
 *                   example: Investigación eliminada
 *       404:
 *         description: Investigación no encontrada o ya eliminada
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 mensaje:
 *                   type: string
 *                   example: Investigación no encontrada o ya eliminada
 *       500:
 *         description: Error interno del servidor al eliminar la investigación
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 error:
 *                   type: string
 *                   example: Error al eliminar investigación
 */

router.delete('/investigacion/:id', async (req, res) => {
	const { id } = req.params;

	try {
		const eliminada = await infraestructura.delete(id);
		if (!eliminada) {
			return res.status(404).json({ mensaje: 'Investigación no encontrada o ya eliminada' });
		}
		res.status(200).json({ mensaje: 'Investigación eliminada' });
	} catch (err) {
		console.error('Error al eliminar investigación:', err);
		res.status(500).json({ error: 'Error al eliminar investigación' });
	}
});

module.exports = router;
