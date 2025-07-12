const { ModelTrazabilidad } = require('../../Domain/Trazabilidad/ModelTrazabilidad');
const { conectarMongo } = require('../../Infrastructure/Database/MongoBroker');
const { ObjectId } = require('mongodb');

const uri = process.env.MONGODB_URI;
const dbName = process.env.MONGODB_DB_NAME;

const collectionName = 'Trazabilidad';

class InfrastructureTrazabilidad {
  constructor() {}

  //get 
  async obtenerTrazabilidades() {
    const db = await conectarMongo();
    const col = db.collection(collectionName);

    
    const trazabilidadesDoc = await col.findOne({});
    console.log("Documento original:", JSON.stringify(trazabilidadesDoc, null, 2));

    const trazabilidades = await col.aggregate([
      // Añadir campo con conversión de ID para organizaciones
      {
        $addFields: {
          organizacion_ids: {
            $map: {
              input: "$idorganizacion",
              as: "org",
              in: { $toObjectId: "$$org.idorg" }
            }
          },
          consultor_ids: {
            $map: {
              input: "$idparticipanteconsultor",
              as: "cons",
              in: { $toObjectId: "$$cons.idpar" }
            }
          },
          investigador_id: { $toObjectId: "$idparticipanteinvestigador" },
          geografia_id: { $toObjectId: "$idgeografia" },
          nivel_id: { $toObjectId: "$idniveltrl" },
          inv_id: { $toObjectId: "$idinvestigacion" }
        }
      },
      // Lookups con los nuevos campos convertidos
      {
        $lookup: {
          from: "Organizacion",
          localField: "organizacion_ids",
          foreignField: "_id",
          as: "organizaciones_detalle"
        }
      },
      {
        $lookup: {
          from: 'Participante',
          localField: 'consultor_ids',
          foreignField: '_id',
          as: 'consultores_detalle'
        }
      },
      {
        $lookup: {
          from: 'Participante',
          localField: 'investigador_id',
          foreignField: '_id',
          as: 'investigador_detalle'
        }
      },
      {
        $lookup: {
          from: 'Geografia',
          localField: 'geografia_id',
          foreignField: '_id',
          as: 'geografia_detalle'
        }
      },
      {
        $lookup: {
          from: 'TRL',
          localField: 'nivel_id',
          foreignField: '_id',
          as: 'niveltrl_detalle'
        }
      },
      {
        $lookup: {
          from: 'Investigacion',
          localField: 'inv_id',
          foreignField: '_id',
          as: 'investigacion_detalle'
        }
      },
      {
        $project: {
          _id: 1,
          observaciones: 1,
          fecha: 1,
          activo: 1,
          organizaciones: '$organizaciones_detalle.empresa',
          consultores: {
            $map: {
              input: "$consultores_detalle",
              as: "consultor",
              in: { $concat: ["$$consultor.nombres", " ", "$$consultor.apellidos"] }
            }
          },
          investigador: { 
            $let: {
              vars: {
                inv: { $arrayElemAt: ['$investigador_detalle', 0] }
              },
              in: { $concat: ["$$inv.nombres", " ", "$$inv.apellidos"] }
            }
          },
          geografia: { $arrayElemAt: ['$geografia_detalle.ciudad', 0] },
          nivelTRL: { $arrayElemAt: ['$niveltrl_detalle.nivel', 0] },
          investigacion: { $arrayElemAt: ['$investigacion_detalle.titulo', 0] }
        }
      }
    ]).toArray();

    return trazabilidades;
  }

  async consultarTotalTrazabilidades() {
    const db = await conectarMongo();
    const col = db.collection(collectionName);
    let total = 0;
    try {
        total = await col.countDocuments({"activo" : true});
        console.log('Total de trazabilidades activas:', total);
    } catch (err) {
        console.error("Error consultando total de organizaciones:", err.message);
    }
    return total;
  }

  async ingresarTrazabilidad(cuerpo) {
    const db = await conectarMongo();
    const col = db.collection(collectionName);
    let results = [];
  
    try {
      
      const organizaciones = Array.isArray(cuerpo.idorganizacion) 
        ? cuerpo.idorganizacion.map(id => ({ idorg: id })) 
        : [{ idorg: cuerpo.idorganizacion }];
        
      const consultores = Array.isArray(cuerpo.idparticipanteconsultor) 
        ? cuerpo.idparticipanteconsultor.map(id => ({ idpar: id })) 
        : [{ idpar: cuerpo.idparticipanteconsultor }];
      
      
      const fechaActual = cuerpo.fecha || new Date().toLocaleDateString('es-ES', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric'
      }).replace(/\//g, '-');

      results = await col.insertOne({
        "idinvestigacion": cuerpo.idinvestigacion,
        "idgeografia": cuerpo.idgeografia,
        "idniveltrl": cuerpo.idniveltrl,
        "idorganizacion": organizaciones,
        "idparticipanteconsultor": consultores,
        "idparticipanteinvestigador": cuerpo.idparticipanteinvestigador,
        "observaciones": cuerpo.observaciones || "",
        "fecha": fechaActual,
        "activo": true
      });
      
      console.log('Trazabilidad insertada con ID:', results.insertedId);
    } catch (err) {
      console.error("Error al insertar trazabilidad:", err.message);
    }
    
    return results;
  }


  async modificarTrazabilidad(id, cuerpo) {
    const db = await conectarMongo();
    const col = db.collection(collectionName);
    let result = null;

    try {
      if (!ObjectId.isValid(id)) {
        throw new Error('ID inválido');
      }

      const actualizaciones = {};

      const camposSimples = [
        "idgeografia", "idniveltrl", "idparticipanteinvestigador", 
        "observaciones", "fecha", "activo"
      ];

      camposSimples.forEach(campo => {
        if (cuerpo[campo] !== undefined && cuerpo[campo] !== null && cuerpo[campo] !== "") {
          actualizaciones[campo] = cuerpo[campo];
        }
      });

      if (cuerpo.agregarOrganizaciones) {
        const trazabilidad = await col.findOne({ _id: new ObjectId(id) });
        
        const nuevasOrganizaciones = Array.isArray(cuerpo.agregarOrganizaciones) 
          ? cuerpo.agregarOrganizaciones.map(id => ({ idorg: id }))
          : [{ idorg: cuerpo.agregarOrganizaciones }];
        
        const orgExistentesIds = trazabilidad.idorganizacion.map(org => org.idorg);
        const orgUnicas = nuevasOrganizaciones.filter(org => !orgExistentesIds.includes(org.idorg));
        
        actualizaciones.idorganizacion = [...trazabilidad.idorganizacion, ...orgUnicas];
      } 
      else if (cuerpo.eliminarOrganizaciones) {
        const trazabilidad = await col.findOne({ _id: new ObjectId(id) });
        const idsAEliminar = Array.isArray(cuerpo.eliminarOrganizaciones) 
          ? cuerpo.eliminarOrganizaciones 
          : [cuerpo.eliminarOrganizaciones];
        
        actualizaciones.idorganizacion = trazabilidad.idorganizacion
          .filter(org => !idsAEliminar.includes(org.idorg));
      }

      if (cuerpo.agregarConsultores) {
        const trazabilidad = await col.findOne({ _id: new ObjectId(id) });

        const nuevosConsultores = Array.isArray(cuerpo.agregarConsultores) 
          ? cuerpo.agregarConsultores.map(id => ({ idpar: id }))
          : [{ idpar: cuerpo.agregarConsultores }];

        const consultExistentesIds = trazabilidad.idparticipanteconsultor.map(cons => cons.idpar);
        const consultUnicos = nuevosConsultores.filter(cons => !consultExistentesIds.includes(cons.idpar));
        
        actualizaciones.idparticipanteconsultor = [...trazabilidad.idparticipanteconsultor, ...consultUnicos];
      } 
      else if (cuerpo.eliminarConsultores) {
        const trazabilidad = await col.findOne({ _id: new ObjectId(id) });
        const idsAEliminar = Array.isArray(cuerpo.eliminarConsultores) 
          ? cuerpo.eliminarConsultores 
          : [cuerpo.eliminarConsultores];
        
        actualizaciones.idparticipanteconsultor = trazabilidad.idparticipanteconsultor
          .filter(cons => !idsAEliminar.includes(cons.idpar));
      }

      if (Object.keys(actualizaciones).length > 0) {
        result = await col.updateOne(
          { _id: new ObjectId(id) }, 
          { $set: actualizaciones }
        );
        
        console.log(`Trazabilidad ${id} actualizada:`, result.modifiedCount);
      } else {
        console.log('No se proporcionaron campos para actualizar');
      }

      return result;
    } catch (err) {
      console.error(`Error al actualizar la trazabilidad ${id}:`, err.message);
      throw err;
    }
  }

  async eliminarTrazabilidad(id) {
         const db = await conectarMongo();
          const col = db.collection(collectionName);
  
          let resultado = null;
  
          try {
              resultado = await col.findOneAndUpdate(
                  { _id: new ObjectId(id), "activo": true },
                  { $set: { "activo": false } },
                  { returnDocument: "after" }
              );
              console.log("Trazabilidad desactivada (borrado lógico):", resultado);
          } catch (err) {
              console.error("Error al desactivar la trazabilidad:", err.message);
          }
          return resultado;
      }

  async activarTrazabilidad(id) {
         const db = await conectarMongo();
          const col = db.collection(collectionName);
          let resultado = null;
          try {
              resultado = await col.findOneAndUpdate(
                  { _id: new ObjectId(id), "activo": false },
                  { $set: { "activo": true } },
                  { returnDocument: "after" }
              );
          } catch (err) {
              console.error("Error activando trazabilidad:", err.message);
          } 
          return resultado;
      }

    }



module.exports = { InfrastructureTrazabilidad };