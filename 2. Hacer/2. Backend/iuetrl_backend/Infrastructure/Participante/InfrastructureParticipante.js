const { MongoClient, ObjectId } = require("mongodb");
const { ModelParticipante } = require("../../Domain/Participante/ModelParticipante");

const uri = "mongodb+srv://dbaUsername:dbaPassword@cluster0.egdsted.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0";
const dbName = "dbaIUETRL";
const collectionName = "Participante";

class InfrastructureParticipante {
  constructor() {}

  async consultarParticipante() {
    const client = new MongoClient(uri);
    const db = client.db(dbName);
    const col = db.collection(collectionName);
    let results = [];

    try {
      results = await col.find({ activo: true }).toArray();
      console.log("Participante encontrados:", results.length);
    } catch (error) {
      console.error(error);
    } finally {
      await client.close();
    }

    return results;
  }

  async consultarParticipanteId(id) {
    const client = new MongoClient(uri);
    const db = client.db(dbName);
    const col = db.collection(collectionName);
    let results = [];

    try {
      results = await col.find({ _id: new ObjectId(id), activo: true }).toArray();
      console.log("Documentos encontrados:", results.length);
    } catch (error) {
      console.error(error);
    } finally {
      await client.close();
    }

    return results;
  }
async consultarParticipanteNombre(nombre) {
  const client = new MongoClient(uri);
  const db = client.db(dbName);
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
  } finally {
    await client.close();
  }

  return results;
}

  async insertarParticipante(newParticipante) {
    const client = new MongoClient(uri);
    const db = client.db(dbName);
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
    } finally {
      await client.close();
    }

    return results;
  }

  async actualizarParticipante(id, actualizarParticipante) {
    const client = new MongoClient(uri);
    const db = client.db(dbName);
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
    } finally {
      await client.close();
    }

    return results;
  }

  async eliminarParticipante(id) {
    const client = new MongoClient(uri);
    const db = client.db(dbName);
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
    } finally {
      await client.close();
    }

    return results;
  }
}

module.exports = { InfrastructureParticipante };
