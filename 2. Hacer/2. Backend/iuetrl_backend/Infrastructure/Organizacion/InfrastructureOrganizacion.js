
const { MongoClient, ObjectId } = require('mongodb');
const { ModelOrganizacion, modelorganizacion } = require('../../Domain/Organizacion/ModelOrganizacion');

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
            const documentos = await col.find({"Activo" : true}).toArray();
            console.log('Documentos encontrados:', documentos.length);

            // Convertimos los documentos crudos en objetos ModelOrganizacion
            resultados = documentos.map(doc => new ModelOrganizacion(
                doc._id,
                doc.Empresa,
                doc.Sede,
                doc.DireccionSede,
                doc.Area,
                doc.TipoEmpresa,
                doc.DescripcionTipo,
                doc.NIT,
                doc.DireccionMatriz,
                doc.Ciudad,
                doc.Region,
                doc.Activo
            ));
        } catch (err) {
            console.error("Error consultando organizaciones:", err.message);
        } finally {
            await client.close();
        }

        return resultados;

    }

    async consultarOrganizacionId(id){
            const client = new MongoClient(uri);
            const db = client.db(dbName);
            const col = db.collection(collectionName);
            let results = [];
            try {
                results = await col.find({ "_id": ObjectId(id), "Activo" : true }).toArray();
                console.log('Documentos encontrados:', results.length);
                console.log(results);
            } catch (err) {
                console.error(err);
                console.error(err.message);
            } finally {
                await client.close();
            }
            return results;	
    }

    async consultarOrganizacionNombreEmpresa(nombreEmpresa) {
        const client = new MongoClient(uri);
        const db = client.db(dbName);
        const col = db.collection(collectionName);
        let results = [];

        try {
            results = await col.find({"Empresa" : nombreEmpresa, "Activo": true}).toArray();
            console.log('Documentos encontrados:', results.length);
        } catch (err) {
            console.error(err.message);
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
                "Empresa": cuerpo.Empresa,
                "Sede" : cuerpo.Sede,
                "DireccionSede" : cuerpo.DireccionSede,
                "Area" : cuerpo.Area,
                "TipoEmpresa" : cuerpo.TipoEmpresa,
                "DescripcionTipo" : cuerpo.DescripcionTipo,
                "NIT" : cuerpo.NIT,
                "DireccionMatriz" : cuerpo.DireccionMatriz,
                "Ciudad" : cuerpo.Ciudad,
                "Region" : cuerpo.Region,
                "Activo" : true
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
        "Empresa", "Sede", "DireccionSede", "Area", "TipoEmpresa",
        "DescripcionTipo", "NIT", "DireccionMatriz", "Ciudad", "Region"
        ];

        const datosActualizar = {};
        for (let campo of camposActualizables) {
            if (cuerpo[campo] !== undefined && cuerpo[campo] != ""){
                datosActualizar[campo] = cuerpo[campo];
            }
        }

        let resultado = null;
        try {
            resultado = await col.findOneAndUpdate(
                {_id: new ObjectId(id), "Activo" : true},
                {$set: datosActualizar},
                {returnDocument: "after"} //devuelve el documento actualizado
            );
             console.log("Resultado de actualización:", resultado); // Debu
        } catch (err) {
            console.error("Error al modificar la organizacion: ",err.message);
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
                {_id: new ObjectId(id), "Activo": true},
                {$set: {"Activo": false}},
                {returnDocument : "after"}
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
                { _id: new ObjectId(id), "Activo": false },
                { $set: { "Activo": true } },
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

module.exports = {InfrastructureOrganizacion};