const { MongoClient, ObjectId } = require('mongodb');
const { ModelGeografia } = require('../../Domain/Security/ModelSecurity');

const dotenv = require('dotenv');

// Configuración de conexión
const uri = "mongodb+srv://dbaUsername:dbaPassword@cluster0.egdsted.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0/dbaIUETRL";
const jwt_secret = "TRLIUE_jwt_secret"
const dbName = "dbaIUETRL";
const collectionName = "Participante";

const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const crypto = require('crypto-js');

dotenv.config();

class InfrastructureSecurity {
    constructor() {}

    async register(cuerpo) {
        const client = new MongoClient(uri);
        const db = client.db(dbName);
        const col = db.collection(collectionName);
        let result = null;
        try {
			
			const claveCifrada = crypto.AES.encrypt(cuerpo.clave, cuerpo.clave).toString();	
			
			console.log(claveCifrada);
	
			const existingUser = await col.findOne({ identificacion: cuerpo.identificacion });			

			console.log(existingUser);

			if (existingUser) {
				return { "msg": 'Usuario ya registrado' };
			}
			
            result = await col.insertOne({
                "nombres": cuerpo.nombres,
                "apellidos": cuerpo.apellidos,
                "identificacion": cuerpo.identificacion,				
                "usuario": cuerpo.usuario,
                "clave": claveCifrada,
                "correo": cuerpo.correo,
                "telefono": cuerpo.telefono,
                "tipousuario": cuerpo.tipousuario,		
                "institucion": cuerpo.institucion,
                "especialidad": cuerpo.especialidad,
                "empresa": cuerpo.empresa,					
                "activo": true
            });
            console.log('Participante registrado exitosamente con ID:', result.insertedId);
        } catch (err) {
            console.error("Error registrando Participante:", err.message);
        } finally {
            await client.close();
        }
        return result;
    }

    async login(cuerpo) {
        const client = new MongoClient(uri);
        const db = client.db(dbName);
        const col = db.collection(collectionName);
		let results = [];
		try {
			//const claveCifrada = crypto.AES.encrypt(cuerpo.clave, cuerpo.clave).toString();	
			
			const results = await col.findOne({ "identificacion": cuerpo.identificacion });

			console.log(results);

			if (!results) {
				return { msg: 'Identificacion no encontrada' };
			}
			
			console.log(results.clave);
						
			console.log(cuerpo.clave);
			
			const bytes = crypto.AES.decrypt(results.clave, cuerpo.clave);
			
			const claveDecifrada = bytes.toString(crypto.enc.Utf8);	

			if (claveDecifrada !== cuerpo.clave) {
				return { msg: 'Clave incorrecta' };
			}	

			/*
			const payload = {
				usuario: {
					identificacion: results.identificacion
				}
			};
			*/
			
			const payload = { identificacion: results.identificacion };
			
			const token = jwt.sign(payload, jwt_secret, { expiresIn: '1h' });

			console.log(token);

			return { msg: 'Autenticación exitosa', token };

		} catch (err) {
			console.error(err);
			console.error(err.message);
		} finally {
			await client.close();
		}
		return results;
    }
	
}

module.exports = { InfrastructureSecurity };
