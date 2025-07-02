const { MongoClient, ObjectId } = require('mongodb');
const { ModelNivelTLR } = require('../../Domain/Nivel/ModelNivelTLR');

const uri = "mongodb+srv://dbaUsername:dbaPassword@cluster0.egdsted.mongodb.net/dbaIUETRL?retryWrites=true&w=majority&appName=Cluster0";
const dbName = "dbaIUETRL";
const collectionName = "TRL";

class InfrastructureNivelTLR {
    constructor() {}

    async consultarNiveles() {
        const client = new MongoClient(uri);
        const db = client.db(dbName);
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
        } finally {
            await client.close();
        }
        return resultados;
    }

    async consultarTodosLosNiveles() {
        const client = new MongoClient(uri);
        const db = client.db(dbName);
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
        } finally {
            await client.close();
        }
        return resultados;
    }

    async consultarNivelPorId(id) {
        const client = new MongoClient(uri);
        const db = client.db(dbName);
        const col = db.collection(collectionName);
        let resultado = null;
        try {
            const doc = await col.findOne({ _id: new ObjectId(id), "activo": true });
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
        } catch (err) {
            console.error("Error consultando nivel por id:", err.message);
        } finally {
            await client.close();
        }
        return resultado;
    }

    async ingresarNivelTLR(cuerpo) {
        const client = new MongoClient(uri);
        const db = client.db(dbName);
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
        } finally {
            await client.close();
        }
        return resultado;
    }

    async modificarNivelTLR(id, cuerpo) {
        const client = new MongoClient(uri);
        const db = client.db(dbName);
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
        } finally {
            await client.close();
        }
        return resultado;
    }

    async eliminarNivelTLR(id) {
        const client = new MongoClient(uri);
        const db = client.db(dbName);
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
        } finally {
            await client.close();
        }
        return resultado;
    }

    async activarNivelTLR(id) {
        const client = new MongoClient(uri);
        const db = client.db(dbName);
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
        } finally {
            await client.close();
        }
        return resultado;
    }
}

module.exports = { InfrastructureNivelTLR };
