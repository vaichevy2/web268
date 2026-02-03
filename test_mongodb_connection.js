const { MongoClient, ServerApiVersion } = require('mongodb');

const uri = "mongodb+srv://cepikunaefi32_db_user:AhmadGiandraAl-Fatih2015-@web268.p0j3qaz.mongodb.net/?appName=web268";

const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  }
});

async function testConnection() {
  try {
    console.log('Attempting to connect to MongoDB...');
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
