const { MongoClient, ObjectId } = require('mongodb');
const { ModelGeografia } = require('../../Domain/Geografia/ModelGeografia');
const { conectarMongo } = require("../Database/MongoBroker");


const uri = process.env.MONGODB_URI;
const dbName = process.env.MONGODB_DB_NAME;

const collectionName = "Geografia";

class InfrastructureGeografia {
    constructor() {}

    // Listar todas las geografías
    async consultarGeografias() {
         const db = await conectarMongo();
         const col = db.collection(collectionName);
        let resultados = [];
        try {
            const documentos = await col.find({"activo": true}).toArray();
            resultados = documentos.map(doc => new ModelGeografia(
                doc._id,
                doc.pais,
                doc.estado,
                doc.ciudad,
                doc.region,
                doc.activo
            ));
        } catch (err) {
            console.error("Error consultando geografías:", err.message);
        } 
        return resultados;
    }

    async consultarTotalGeografias() {
            const db = await conectarMongo();
            const col = db.collection(collectionName);
            let total = 0;
            try {
                total = await col.countDocuments({ "activo": true });
                console.log('Total de geografias activas:', total);
            } catch (err) {
                console.error("Error consultando total de geografias:", err.message);
            }
            return total;
        }

    // Obtener una geografía por ID
    async consultarGeografiaId(id) {
        const db = await conectarMongo();
        const col = db.collection(collectionName);
        let resultado = null;
        try {
            const doc = await col.findOne({ _id: new ObjectId(id) });
            if (doc) {
                resultado = new ModelGeografia(
                    doc._id,
                    doc.pais,
                    doc.estado,
                    doc.ciudad,
                    doc.region,
                    doc.activo
                );
            }
        } catch (err) {
            console.error("Error consultando geografía por ID:", err.message);
        } 
        return resultado;
    }

    // Buscar geografías por país
    async consultarGeografiaPorPais(pais) {
        const db = await conectarMongo();
        const col = db.collection(collectionName);
        let resultados = [];
        try {
            const documentos = await col.find({ pais, "activo": true}).toArray();
            resultados = documentos.map(doc => new ModelGeografia(
                doc._id,
                doc.pais,
                doc.estado,
                doc.ciudad,
                doc.region,
                doc.activo
            ));
        } catch (err) {
            console.error("Error consultando geografías por país:", err.message);
        }
        return resultados;
    }

    // Insertar una nueva geografía
    async ingresarGeografia(cuerpo) {
         const db = await conectarMongo();
         const col = db.collection(collectionName);
        let result = null;
        try {
            result = await col.insertOne({
                "pais": cuerpo.pais,
                "estado": cuerpo.estado,
                "ciudad": cuerpo.ciudad,
                "region": cuerpo.region,
                "activo": true
            });
            console.log('Geografía insertada con ID:', result.insertedId);
        } catch (err) {
            console.error("Error ingresando geografía:", err.message);
        } 
        return result;
    }

    // Modificar una geografía existente
    async modificarGeografia(id, cuerpo) {
         const db = await conectarMongo();
         const col = db.collection(collectionName);

        const camposActualizables = ['pais', 'estado', 'ciudad', 'region', 'activo'];
        const datosActualizar = {};

        for (let campo of camposActualizables) {
            if (cuerpo[campo] !== undefined && cuerpo[campo] !== '') {
                datosActualizar[campo] = cuerpo[campo];
            }
        }

        let resultado = null;
        try {
            resultado = await col.findOneAndUpdate(
                { _id: new ObjectId(id) },
                { $set: datosActualizar },
                { returnDocument: 'after' }
            );
            console.log('Geografía actualizada:', resultado.value);
        } catch (err) {
            console.error("Error modificando geografía:", err.message);
        } 
        return resultado;
    }

    // Eliminar una geografía (borrado lógico)
    async eliminarGeografia(id) {
        const db = await conectarMongo();
       const col = db.collection(collectionName);
        let resultado = null;
        try {
            resultado = await col.findOneAndUpdate(
                { _id: new ObjectId(id) },
                { $set: { activo: false } },
                { returnDocument: 'after' }
            );
            console.log('Geografía desactivada:', resultado.value);
        } catch (err) {
            console.error("Error desactivando geografía:", err.message);
        } 
        return resultado;
    }
}

module.exports = { InfrastructureGeografia };
