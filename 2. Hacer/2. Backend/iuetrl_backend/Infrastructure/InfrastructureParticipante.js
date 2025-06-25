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
        console.log('Documentos encontrados:', results.length);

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

//insertar
async function insertarParticipante(newParticipante){
    const client = new MongoClient(uri); 
    const db = client.db(dbName); 
    const col = db.collection(collectionName); 
    let results = [];
    try {
        results = await col.insertOne({
            "nombre" : newParticipante.nombre,
            "correo" : newParticipante.correo,
            "telefono" : newParticipante.telefono,
            "tipo_usuario_nombre" : newParticipante.tipo_usuario_nombre,
            "institucion" : newParticipante.institucion,
            "especialidad" : newParticipante.especialidad,
            "empresa" : newParticipante.empresa,
            "activo": true
         });

    } catch (error) {
        console.error(error);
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
            {"_id": new ObjectId(id)},
            {"$set":
                {
                "nombre" : actualizarParticipante.nombre,
                "correo" : actualizarParticipante.correo,
                "telefono" : actualizarParticipante.telefono,
                "tipo_usuario_nombre" : actualizarParticipante.tipo_usuario_nombre,
                "institucion" : actualizarParticipante.institucion,
                "especialidad" : actualizarParticipante.especialidad,
                "empresa" : actualizarParticipante.empresa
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