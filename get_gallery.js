const { MongoClient, ServerApiVersion } = require('mongodb');

// MongoDB Atlas connection string
const uri = "mongodb+srv://cepikunaefi32_db_user:AhmadGiandraAl-Fatih2015-@web268.p0j3qaz.mongodb.net/?appName=web268";

const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  }
});

async function getGalleryPhotos() {
  try {
    console.log('Connecting to MongoDB Atlas...');
    await client.connect();
    console.log('✅ Connected to MongoDB Atlas');

    // Access the database (using 'dashboardDB' as per server.js, assuming 'dasboardDB' is a typo)
    const database = client.db('dashboardDB');
    console.log('✅ Database accessed: dashboardDB');

    // Access the collection 'galeri' as specified in the task
    const collection = database.collection('galeri');
    console.log('✅ Collection accessed: galeri');

    // Fetch all documents from the collection
    const photos = await collection.find({}).sort({ uploadedAt: -1 }).toArray();
    console.log(`✅ Retrieved ${photos.length} gallery photos`);

    // Display the results
    console.log('\n=== GALERI FOTO SEKOLAH ===\n');
    photos.forEach((photo, index) => {
      console.log(`${index + 1}. ${photo.title || 'Untitled'}`);
      console.log(`   ID: ${photo.id}`);
      console.log(`   Category: ${photo.category || 'N/A'}`);
      console.log(`   Uploaded At: ${photo.uploadedAt || 'N/A'}`);
      console.log(`   Description: ${photo.description || 'N/A'}`);
      if (photo.driveViewLink) {
        console.log(`   View Link: ${photo.driveViewLink}`);
      }
      console.log('---');
    });

    return photos;
  } catch (error) {
    console.error('❌ Error fetching gallery photos:', error.message);
    throw error;
  } finally {
    await client.close();
    console.log('Connection closed');
  }
}

// Run the function
getGalleryPhotos().catch(console.error);
