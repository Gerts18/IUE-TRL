//InfrastructureParticpante.js

const { MongoClient, ObjectId } = require('mongodb');
const { ModelParticipante } = require('../Domain/ModelParticipante');

//conexcion con db
const uri = "mongodb+srv://dbaUsername:dbaPassword@cluster0.egdsted.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0/dbaIUETRL";
const dbName = "dbaIUETRL";
const collectionName = "Participante";

//consultar todo
async function consultarParticipante(){
    const client = new MongoClient(uri); //hacemos la instancia de la conexcion
    const db = client.db(dbName); // hacemos una instancia de la base de datos
    const col = db.collection(collectionName); // hacemos una instancia de la la base de datos (Participante)
    let results = [];
    try {
        results = await col.find({activo: true}).toArray();
        console.log('Participante encontrados:', results.length);

    } catch (error) {
        console.error(error);
    } finally {
        await client.close();
    }
    	return results;

}
//consultar por id 
async function consultarParticipanteId(id){
    const client = new MongoClient(uri); 
    const db = client.db(dbName); 
    const col = db.collection(collectionName); 
    let results = [];
    try {
        results = await col.find({ "_id": new ObjectId(id), activo: true}).toArray();
        console.log('Documentos encontrados:', results.length);

    } catch (error) {
        console.error(error);
    } finally {
        await client.close();
    }
    	return results;

}
//consultar por nombre 
async function consultarParticipanteNombre(nombre){
    const client = new MongoClient(uri); 
    const db = client.db(dbName); 
    const col = db.collection(collectionName); 
    let results = [];
    try {
        results = await col.find({ "nombre": nombre, activo: true}).toArray();
        console.log('Documentos encontrados:', results.length);

    } catch (error) {
        console.error(error);
    } finally {
        await client.close();
    }
    	return results;

}

//insartar
async function insertarParticipante(newParticipante) {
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
            activo: true  
        });
    } catch (error) {
        console.error("Error al insertar participante:", error.message);
    } finally {
        await client.close();
    }
    return results;
}

//actualizar
async function actualizarParticipante(id,actualizarParticipante){
    const client = new MongoClient(uri); 
    const db = client.db(dbName); 
    const col = db.collection(collectionName); 
    let results = [];
    try {
        results = await col.findOneAndUpdate(
            {"_id":  new ObjectId(id) },
            {"$set":
                {
                    "nombres": actualizarParticipante.nombres,
                    "apellidos": actualizarParticipante.apellidos,
                    "identificacion": actualizarParticipante.identificacion,
                    "usuario": actualizarParticipante.usuario,
                    "clave": actualizarParticipante.clave,
                    "correo": actualizarParticipante.correo,
                    "telefono": actualizarParticipante.telefono,
                    "tipousuario": actualizarParticipante.tipousuario,
                    "institucion": actualizarParticipante.institucion,
                    "especialidad": actualizarParticipante.especialidad,
                    "empresa": actualizarParticipante.empresa,
                    "activo":  true
                }
            }
        );
    } catch (error) {
        console.error(error);
    } finally {
        await client.close();
    }
    	return results;

}

//eliminar
async function eliminarParticipante(id){
    const client = new MongoClient(uri); 
    const db = client.db(dbName); 
    const col = db.collection(collectionName); 
    let results = [];
    try {
       results = await col.findOneAndUpdate(
            {"_id": new ObjectId(id)},
            {"$set":
                {
                activo: false 
                }
            }
        );
        
    } catch (error) {
        console.error(error);
    } finally {
        await client.close();
    }
    	return results;

}
module.exports = {
    consultarParticipanteNombre,
   consultarParticipanteId,
   insertarParticipante,
   actualizarParticipante,
   eliminarParticipante
};