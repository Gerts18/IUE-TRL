const { MongoClient, ObjectId } = require('mongodb');
const { ModelGeografia } = require('../../Domain/Geografia/ModelGeografia');

// Configuración de conexión
const uri = "mongodb+srv://dbaUsername:dbaPassword@cluster0.egdsted.mongodb.net/dbaIUETRL?retryWrites=true&w=majority&appName=Cluster0";
const dbName = "dbaIUETRL";
const collectionName = "Geografia";

class InfrastructureGeografia {
    constructor() {}

    // Listar todas las geografías
    async consultarGeografias() {
        const client = new MongoClient(uri);
        const db = client.db(dbName);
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
        } finally {
            await client.close();
        }
        return resultados;
    }

    // Obtener una geografía por ID
    async consultarGeografiaId(id) {
        const client = new MongoClient(uri);
        const db = client.db(dbName);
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
        } finally {
            await client.close();
        }
        return resultado;
    }

    // Buscar geografías por país
    async consultarGeografiaPorPais(pais) {
        const client = new MongoClient(uri);
        const db = client.db(dbName);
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
        } finally {
            await client.close();
        }
        return resultados;
    }

    // Insertar una nueva geografía
    async ingresarGeografia(cuerpo) {
        const client = new MongoClient(uri);
        const db = client.db(dbName);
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
        } finally {
            await client.close();
        }
        return result;
    }

    // Modificar una geografía existente
    async modificarGeografia(id, cuerpo) {
        const client = new MongoClient(uri);
        const db = client.db(dbName);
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
        } finally {
            await client.close();
        }
        return resultado;
    }

    // Eliminar una geografía (borrado lógico)
    async eliminarGeografia(id) {
        const client = new MongoClient(uri);
        const db = client.db(dbName);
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
        } finally {
            await client.close();
        }
        return resultado;
    }
}

module.exports = { InfrastructureGeografia };
