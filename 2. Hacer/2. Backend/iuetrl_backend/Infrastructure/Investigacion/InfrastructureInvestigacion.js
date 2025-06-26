const { MongoClient, ObjectId } = require('mongodb');
const { ModelInvestigacion } = require('../../Domain/Investigacion/ModelInvestigacion.js');
const uri = "mongodb+srv://dbaUsername:dbaPassword@cluster0.egdsted.mongodb.net/dbaIUETRL?retryWrites=true&w=majority&appName=Cluster0";
const dbName = 'dbaIUETRL';
const collectionName = 'Investigacion';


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
		const data = await this.collection.findOne({ _id: new ObjectId(id) });
		if (!data) return null;
		return new ModelInvestigacion(
			data._id,
			data.titulo,
			data.descripcion,
			data.proyecto,
			data.detalleProyecto,
			data.tipoProyecto
		);
	}

	async getAll() {
		await this.connect();
		const result = await this.collection.find({}).toArray();
		return result.map(doc => new ModelInvestigacion(
			doc._id,
			doc.titulo,
			doc.descripcion,
			doc.proyecto,
			doc.detalleProyecto,
			doc.tipoProyecto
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
	const result = await this.collection.updateOne(
		{ _id: new ObjectId(id) },
		{ $set: { activo: false } }
	);
	return result.modifiedCount > 0;
}

}

module.exports = { InfrastructureInvestigacion };