const { MongoClient, ObjectId } = require('mongodb');
const { ModelInvestigacion } = require('../../Domain/Investigacion/ModelInvestigacion.js');
const uri = "mongodb+srv://dbaUsername:dbaPassword@cluster0.egdsted.mongodb.net/dbaIUETRL?retryWrites=true&w=majority&appName=Cluster0";
const dbName = "dbaIUETRL";
const collectionName = "Investigacion";

class InfrastructureInvestigacion {
	constructor() {
		this.client = new MongoClient(uri, { useUnifiedTopology: true });
	}

	async connect() {
		if (!this.client.isConnected?.()) {
			await this.client.connect();
		}
		this.db = this.client.db(dbName);
		this.collection = this.db.collection(collectionName);
		
	}

	async create(investigacion) {
		await this.connect();
		const result = await this.collection.insertOne(investigacion);
		return result.insertedId;
	}

	async getById(id) {
	await this.connect();

	if (!/^[a-f\d]{24}$/i.test(id)) {
		throw new Error('ID inválido: no es un ObjectId válido');
	}

	const data = await this.collection.findOne({
		_id: new ObjectId(id),
		activo: true
	});

	if (!data) return null;

	return new ModelInvestigacion(
		data._id, 
		data.titulo,
		data.inicio,
		data.fin,		
		data.descripcion,
		data.proyecto,
		data.detalleProyecto,
		data.tipoProyecto,
		data.nivel,
		data.resultadoEsperado,
		data.tipoEtapa,
		data.empresa,
		data.detalleInvestigacion,
        data.activo = true  
	);
}


	async getAll() {
	await this.connect();

	const result = await this.collection.find({ activo: true }).toArray();

	return result.map(doc => new ModelInvestigacion(
		doc._id, 
		doc.titulo,
		doc.inicio,
		doc.fin,		
		doc.descripcion,
		doc.proyecto,
		doc.detalleProyecto,
		doc.tipoProyecto,
		doc.nivel,
		doc.resultadoEsperado,
		doc.tipoEtapa,
		doc.empresa,
		doc.detalleInvestigacion,
        doc.activo = true  
	));
}


	async update(id, updatedFields) {
		await this.connect();
		const result = await this.collection.updateOne(
			{ _id: new ObjectId(id) },
			{ $set: updatedFields }
		);
		return result.modifiedCount > 0;
	}

	async delete(id) {
	await this.connect();

	console.log("🧨 Eliminando ID:", id);

	const result = await this.collection.updateOne(
		{ _id: new ObjectId(id), activo: { $ne: false } },
		{ $set: { activo: false } }
	);

	console.log("🔍 Resultado:", result);

	return result.matchedCount > 0; // O result.modifiedCount > 0 si solo cuenta cuando cambia, de lo contrario, si solo se marca como inactivo
}


}

module.exports = { InfrastructureInvestigacion };