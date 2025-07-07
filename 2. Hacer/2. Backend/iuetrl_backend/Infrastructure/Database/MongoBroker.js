const { MongoClient } = require('mongodb');

const uri = "mongodb+srv://dbaUsername:dbaPassword@cluster0.egdsted.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0";
const dbName = "dbaIUETRL";
const client = new MongoClient(uri, { useUnifiedTopology: true });

let dbInstance = null;

async function conectarMongo() {
  if (dbInstance) {
    return dbInstance;
  }

  try {
    await client.connect();
    dbInstance = client.db(dbName);
    console.log("✅ Conectado a MongoDB");
    return dbInstance;
  } catch (error) {
    console.error("❌ Error al conectar a MongoDB", error);
    throw error;
  }
}

module.exports = { conectarMongo };
