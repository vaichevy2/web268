const { MongoClient, ServerApiVersion } = require('mongodb');

// Try standard connection string format (non-SRV)
const uri = "mongodb://cepikunaefi32_db_user:AhmadGiandraAl-Fatih2015-@web268-shard-00-00.p0j3qaz.mongodb.net:27017,web268-shard-00-01.p0j3qaz.mongodb.net:27017,web268-shard-00-02.p0j3qaz.mongodb.net:27017/sdn268_cms?ssl=true&replicaSet=atlas-xyz-shard-0&authSource=admin&retryWrites=true&w=majority";

const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  }
});

async function testConnection() {
  try {
    console.log('Attempting to connect to MongoDB using standard connection string...');
    await client.connect();
    console.log('✅ Successfully connected to MongoDB!');

    // Test database access
    const database = client.db('sdn268_cms');
    console.log('✅ Database accessed successfully');

    // Test collection access
    const collections = await database.collections();
    console.log(`✅ Found ${collections.length} collections`);

    // Test ping
    await client.db('admin').command({ ping: 1 });
    console.log('✅ Ping successful');

  } catch (error) {
    console.error('❌ MongoDB connection failed:', error.message);
    console.error('Error details:', error);
  } finally {
    await client.close();
    console.log('Connection closed');
  }
}

testConnection();
