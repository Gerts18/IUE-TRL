const { MongoClient, ObjectId } = require('mongodb');
const { ModelOrganizacion } = require('../../Domain/Organizacion/ModelOrganizacion');

const uri = "mongodb+srv://dbaUsername:dbaPassword@cluster0.egdsted.mongodb.net/dbaIUETRL?retryWrites=true&w=majority&appName=Cluster0";
const dbName = "dbaIUETRL";
const collectionName = "Organizacion";

class InfrastructureOrganizacion {
    constructor () {}

    async consultarOrganizaciones() {
        const client = new MongoClient(uri);
        const db = client.db(dbName);
        const col = db.collection(collectionName);
        let resultados = [];

        try {
            const documentos = await col.find({ "activo": true }).toArray();
            console.log('Documentos encontrados:', documentos.length);

            resultados = documentos.map(doc => new ModelOrganizacion(
                doc._id,
                doc.empresa,
                doc.sede,
                doc.direccionsede,
                doc.area,
                doc.tipoempresa,
                doc.descripciontipo,
                doc.nit,
                doc.direccionmatriz,
                doc.ciudad,
                doc.region,
                doc.activo
            ));
        } catch (err) {
            console.error("Error consultando organizaciones:", err.message);
        } finally {
            await client.close();
        }

        return resultados;
    }

    async consultarOrganizacionId(id) {
        const client = new MongoClient(uri);
        const db = client.db(dbName);
        const col = db.collection(collectionName);
        let results = [];
        try {
            results = await col.find({ "_id": new ObjectId(id), "activo": true }).toArray();
            console.log('Documentos encontrados:', results.length);
            console.log(results);
        } catch (err) {
            console.error(err.message);
        } finally {
            await client.close();
        }
        return results;
    }

   async consultarOrganizacionNombreEmpresa(nombreempresa) {
    const client = new MongoClient(uri);
    const db = client.db(dbName);
    const col = db.collection(collectionName);
    let results = [];

    const texto = nombreempresa.toLowerCase(); 

    try {
        results = await col.aggregate([
            {
                $match: {
                    activo: true,
                    empresa: { $regex: texto, $options: 'i' }  // Búsqueda parcial insensible a mayúsculas
                }
            }
        ]).toArray();

        console.log('Documentos encontrados:', results.length);
    } catch (err) {
        console.error("Error en consultarOrganizacionNombreEmpresa:", err.message);
    } finally {
        await client.close();
    }

    return results;
}


    async ingresarOrganizacion(cuerpo) {
        const client = new MongoClient(uri);
        const db = client.db(dbName);
        const col = db.collection(collectionName);
        let results = [];
        try {
            results = await col.insertOne({
                "empresa": cuerpo.empresa,
                "sede": cuerpo.sede,
                "direccionsede": cuerpo.direccionsede,
                "area": cuerpo.area,
                "tipoempresa": cuerpo.tipoempresa,
                "descripciontipo": cuerpo.descripciontipo,
                "nit": cuerpo.nit,
                "direccionmatriz": cuerpo.direccionmatriz,
                "ciudad": cuerpo.ciudad,
                "region": cuerpo.region,
                "activo": true
            });
            console.log('Documento insertado con ID:', results.insertedId);
        } catch (err) {
            console.error(err.message);
        } finally {
            await client.close();
        }
        return results;
    }

    async modificarOrganizacion(id, cuerpo) {
        const client = new MongoClient(uri);
        const db = client.db(dbName);
        const col = db.collection(collectionName);

        const camposActualizables = [
            "empresa", "sede", "direccionsede", "area", "tipoempresa",
            "descripciontipo", "nit", "direccionmatriz", "ciudad", "region"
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
                { _id: new ObjectId(id), "activo": true },
                { $set: datosActualizar },
                { returnDocument: "after" }
            );
            console.log("Resultado de actualización:", resultado);  
        } catch (err) {
            console.error("Error al modificar la organizacion: ", err.message);
        } finally {
            await client.close();
        }

        return resultado;
    }

    async eliminarOrganizacion(id) {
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
            console.log("Organización desactivada (borrado lógico):", resultado);
        } catch (err) {
            console.error("Error al desactivar la organización:", err.message);
        } finally {
            await client.close();
        }

        return resultado;
    }

    async activarNivelOrganizacion(id) {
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

module.exports = { InfrastructureOrganizacion };
