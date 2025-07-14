const { MongoClient, ObjectId } = require('mongodb');
const { ModelNivelTLR } = require('../../Domain/Nivel/ModelNivelTLR');
const { conectarMongo } = require("../Database/MongoBroker");


const uri = process.env.MONGODB_URI;
const dbName = process.env.MONGODB_DB_NAME;

const collectionName = "TRL";

class InfrastructureNivelTLR {
    constructor() {}

    async consultarNiveles() {
       const db = await conectarMongo();
       const col = db.collection(collectionName);
        let resultados = [];
        try {
            const documentos = await col.find({ "activo": true }).toArray();
            resultados = documentos.map(doc => new ModelNivelTLR(
                doc._id,
                doc.nivel,
                doc.descripcion,
                doc.tipoEntorno,
                doc.tipoNivel,
                doc.activo
            ));
        } catch (err) {
            console.error("Error consultando niveles:", err.message);
        } 
        return resultados;
    }

     async consultarTotalNiveles() {
        const db = await conectarMongo();
        const col = db.collection(collectionName);
        let total = 0;
        try {
            total = await col.countDocuments({ "activo": true });
            console.log('Total de niveles activos:', total);
        } catch (err) {
            console.error("Error consultando total de niveles:", err.message);
        }
        return total;
    }

    async consultarTodosLosNiveles() {
       const db = await conectarMongo();
       const col = db.collection(collectionName);
        let resultados = [];
        try {
            const documentos = await col.find({}).toArray();
            resultados = documentos.map(doc => new ModelNivelTLR(
                doc._id,
                doc.nivel,
                doc.descripcion,
                doc.tipoEntorno,
                doc.tipoNivel,
                doc.activo
            ));
        } catch (err) {
            console.error("Error consultando todos los niveles:", err.message);
        } 
        return resultados;
    }

    async consultarNivelPorId(id) {
        const db = await conectarMongo();
        const col = db.collection(collectionName);
        let resultado = null;
        try {
            // Remove the activo filter to allow finding any level by ID
            const doc = await col.findOne({ _id: new ObjectId(id) });
            if (doc) {
                resultado = new ModelNivelTLR(
                    doc._id,
                    doc.nivel,
                    doc.descripcion,
                    doc.tipoEntorno,
                    doc.tipoNivel,
                    doc.activo
                );
            }
            console.log('Found nivel TLR:', resultado);
        } catch (err) {
            console.error("Error consultando nivel por id:", err.message);
        }
        return resultado;
    }

    async ingresarNivelTLR(cuerpo) {
       const db = await conectarMongo();
       const col = db.collection(collectionName);
        let resultado = null;
        try {
            resultado = await col.insertOne({
                "nivel": cuerpo.nivel,
                "descripcion": cuerpo.descripcion,
                "tipoEntorno": cuerpo.tipoEntorno,
                "tipoNivel": cuerpo.tipoNivel,
                "activo": true
            });
        } catch (err) {
            console.error("Error insertando nivel:", err.message);
        }
        return resultado;
    }

    async modificarNivelTLR(id, cuerpo) {
        const db = await conectarMongo();
        const col = db.collection(collectionName);

        const camposActualizables = [
            "nivel", "descripcion", "tipoEntorno", "tipoNivel"
        ];
        const datosActualizar = {};
        for (let campo of camposActualizables) {
            if (cuerpo[campo] !== undefined && cuerpo[campo] !== "") {
                datosActualizar[campo] = cuerpo[campo];
            }
        }

        let resultado = null;
        try {
            resultado = await col.findOneAndUpdate(
                { _id: new ObjectId(id)},
                { $set: datosActualizar },
                { returnDocument: "after" }
            );
        } catch (err) {
            console.error("Error modificando nivel:", err.message);
        } 
        return resultado;
    }

    async eliminarNivelTLR(id) {
       const db = await conectarMongo();
       const col = db.collection(collectionName);

        let resultado = null;
        try {
            resultado = await col.findOneAndUpdate(
                { _id: new ObjectId(id), "activo": true },
                { $set: { "activo": false } },
                { returnDocument: "after" }
            );
        } catch (err) {
            console.error("Error eliminando nivel:", err.message);
        } 
        return resultado;
    }

    async activarNivelTLR(id) {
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
            console.error("Error activando nivel:", err.message);
        }
        return resultado;
    }
}

module.exports = { InfrastructureNivelTLR };
