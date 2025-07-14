const { MongoClient, ObjectId } = require("mongodb");

//conexcion con db
const uri = process.env.MONGODB_URI;
const dbName = process.env.MONGODB_DB_NAME;

const { ModelParticipante } = require("../../Domain/Participante/ModelParticipante");
const { conectarMongo } = require("../Database/MongoBroker");

const collectionName = "Participante";


class InfrastructureParticipante {
  constructor() {}

  async consultarParticipante() {
    
    const db = await conectarMongo();
    const col = db.collection(collectionName);
    let results = [];

    try {
      results = await col.find({ activo: true }).toArray();
      console.log("Participantes encontrados:", results.length);
    } catch (error) {
      console.error(error);
    } 

    return results;
  }

  async consultarTotalParticipantes() {
            const db = await conectarMongo();
            const col = db.collection(collectionName);
            let total = 0;
            try {
                total = await col.countDocuments({ "activo": true });
                console.log('Total de participantes activos:', total);
            } catch (err) {
                console.error("Error consultando total de participantes:", err.message);
            }
            return total;
        }

  async consultarParticipanteId(id) {
      const db = await conectarMongo();
    const col = db.collection(collectionName);
    let results = [];

    try {
      results = await col.find({ _id: new ObjectId(id), activo: true }).toArray();
      console.log("Documentos encontrados:", results.length);
    } catch (error) {
      console.error(error);
    } 


    return results;
  }
async consultarParticipanteNombre(nombre) {
    const db = await conectarMongo();
    const col = db.collection(collectionName);
  let results = [];

  const texto = nombre.toLowerCase(); // convierte el nombre buscado a minúsculas

  try {
    results = await col.aggregate([
      {
        $addFields: {
          nombreCompleto: {
            $concat: [
              { $toLower: "$nombres" },
              " ",
              { $toLower: "$apellidos" }
            ]
          }
        }
      },
      {
        $match: {
          nombreCompleto: { $regex: texto, $options: 'i' }
        }
      }
      
    ]).toArray();

    console.log("Documentos encontrados:", results.length);
  } catch (error) {
    console.error("Error en consultarParticipanteNombre:", error.message);
  }  
  return results;
}

  async insertarParticipante(newParticipante) {
     const db = await conectarMongo();
    const col = db.collection(collectionName);
    let results = [];

    try {
      results = await col.insertOne({
        nombres: newParticipante.nombres,
        apellidos: newParticipante.apellidos,
        identificacion: newParticipante.identificacion,
        usuario: newParticipante.usuario,
        clave: newParticipante.clave,
        correo: newParticipante.correo,
        telefono: newParticipante.telefono,
        tipousuario: newParticipante.tipousuario,
        institucion: newParticipante.institucion,
        especialidad: newParticipante.especialidad,
        empresa: newParticipante.empresa,
        activo: true,
      });
    } catch (error) {
      console.error("Error al insertar participante:", error.message);
    } 
    return results;
  }

  async actualizarParticipante(id, actualizarParticipante) {
     const db = await conectarMongo();
    const col = db.collection(collectionName);
    let results = [];

    try {
      results = await col.findOneAndUpdate(
        { _id: new ObjectId(id) },
        {
          $set: {
            nombres: actualizarParticipante.nombres,
            apellidos: actualizarParticipante.apellidos,
            identificacion: actualizarParticipante.identificacion,
            usuario: actualizarParticipante.usuario,
            clave: actualizarParticipante.clave,
            correo: actualizarParticipante.correo,
            telefono: actualizarParticipante.telefono,
            tipousuario: actualizarParticipante.tipousuario,
            institucion: actualizarParticipante.institucion,
            especialidad: actualizarParticipante.especialidad,
            empresa: actualizarParticipante.empresa,
            activo: true,
          },
        }
      );
    } catch (error) {
      console.error(error);
    } 
    return results;
  }

  async eliminarParticipante(id) {
      const db = await conectarMongo();
    const col = db.collection(collectionName);
    let results = [];

    try {
      results = await col.findOneAndUpdate(
        { _id: new ObjectId(id) },
        {
          $set: {
            activo: false,
          },
        }
      );
    } catch (error) {
      console.error(error);
    } 
    return results;
  }
}

module.exports = { InfrastructureParticipante };
