const express = require('express');
const { MongoClient, ServerApiVersion } = require('mongodb');
const cors = require('cors');
const bodyParser = require('express').json;
const fs = require('fs');
const path = require('path');

const app = express();
const port = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(bodyParser());

// Load connection configuration
let config;
try {
  const configPath = path.join(__dirname, 'connection.json');
  config = JSON.parse(fs.readFileSync(configPath, 'utf8'));
} catch (error) {
  console.error('Error loading connection.json:', error.message);
  process.exit(1);
}

// MongoDB connection - extract URI from Compass format
const uri = config.connections && config.connections[0] && config.connections[0].connectionOptions
  ? config.connections[0].connectionOptions.connectionString
  : 'mongodb://localhost:27017'; // fallback
const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  }
});

// Database collections
let cmsCollection;
let galleryCollection;
let komentarCollection;
let mutasiSiswaCollection;
let kontakCollection;

// Connect to MongoDB
async function connectToMongoDB() {
  try {
    await client.connect();
    console.log("Connected to MongoDB!");

    const database = client.db('dashboardDB');
    cmsCollection = database.collection('konten_website');
    galleryCollection = database.collection('galeri');
    komentarCollection = database.collection('komentar');
    mutasiSiswaCollection = database.collection('mutasi_siswa');
    kontakCollection = database.collection('kontak');

    // Create indexes
    await cmsCollection.createIndex({ page: 1, section: 1 }, { unique: true });
    await galleryCollection.createIndex({ id: 1 }, { unique: true });
    await galleryCollection.createIndex({ category: 1 });
    await galleryCollection.createIndex({ uploadedAt: -1 });
    await komentarCollection.createIndex({ id: 1 }, { unique: true });
    await komentarCollection.createIndex({ approved: 1 });
    await komentarCollection.createIndex({ timestamp: -1 });
    await mutasiSiswaCollection.createIndex({ studentName: 1 });
    await mutasiSiswaCollection.createIndex({ timestamp: -1 });
    await kontakCollection.createIndex({ name: 1 });
    await kontakCollection.createIndex({ timestamp: -1 });

    console.log("Database collections initialized");
    return true;
  } catch (error) {
    console.error("MongoDB connection error:", error);
    console.log("Server will continue without MongoDB - sync features will show connection errors");
    return false;
  }
}

// API Routes

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

// CMS Content Routes

// Get all content
app.get('/api/content', async (req, res) => {
  try {
    const content = await cmsCollection.find({}).toArray();
    res.json(content);
  } catch (error) {
    console.error('Error fetching content:', error);
    res.status(500).json({ error: 'Failed to fetch content' });
  }
});

// Get content for a specific page
app.get('/api/content/:page', async (req, res) => {
  try {
    const { page } = req.params;
    const content = await cmsCollection.find({ page }).toArray();
    res.json(content);
  } catch (error) {
    console.error('Error fetching page content:', error);
    res.status(500).json({ error: 'Failed to fetch page content' });
  }
});

// Save/update content
app.post('/api/content', async (req, res) => {
  try {
    const { page, section, content, timestamp, version } = req.body;

    const doc = {
      page,
      section,
      content,
      timestamp: timestamp || new Date().toISOString(),
      version: version || 1,
      lastModified: new Date()
    };

    const result = await cmsCollection.updateOne(
      { page, section },
      { $set: doc },
      { upsert: true }
    );

    res.json({
      success: true,
      operation: result.upsertedCount > 0 ? 'inserted' : 'updated',
      id: result.upsertedId || null
    });
  } catch (error) {
    console.error('Error saving content:', error);
    res.status(500).json({ error: 'Failed to save content' });
  }
});

// Delete content
app.delete('/api/content/:page/:section', async (req, res) => {
  try {
    const { page, section } = req.params;
    const result = await cmsCollection.deleteOne({ page, section });

    res.json({
      success: true,
      deletedCount: result.deletedCount
    });
  } catch (error) {
    console.error('Error deleting content:', error);
    res.status(500).json({ error: 'Failed to delete content' });
  }
});

// Bulk save content
app.post('/api/content/bulk', async (req, res) => {
  try {
    const { contentItems } = req.body;

    if (!Array.isArray(contentItems)) {
      return res.status(400).json({ error: 'contentItems must be an array' });
    }

    const operations = contentItems.map(item => ({
      updateOne: {
        filter: { page: item.page, section: item.section },
        update: {
          $set: {
            ...item,
            lastModified: new Date()
          }
        },
        upsert: true
      }
    }));

    const result = await cmsCollection.bulkWrite(operations);

    res.json({
      success: true,
      insertedCount: result.insertedCount,
      modifiedCount: result.modifiedCount,
      upsertedCount: result.upsertedCount
    });
  } catch (error) {
    console.error('Error bulk saving content:', error);
    res.status(500).json({ error: 'Failed to bulk save content' });
  }
});

// Gallery Routes

// Get all gallery photos
app.get('/api/gallery', async (req, res) => {
  try {
    const photos = await galleryCollection.find({}).sort({ uploadedAt: -1 }).toArray();
    res.json(photos);
  } catch (error) {
    console.error('Error fetching gallery:', error);
    res.status(500).json({ error: 'Failed to fetch gallery' });
  }
});

// Get gallery photos by category
app.get('/api/gallery/category/:category', async (req, res) => {
  try {
    const { category } = req.params;
    const photos = await galleryCollection.find({ category }).sort({ uploadedAt: -1 }).toArray();
    res.json(photos);
  } catch (error) {
    console.error('Error fetching gallery by category:', error);
    res.status(500).json({ error: 'Failed to fetch gallery by category' });
  }
});

// Save gallery photo
app.post('/api/gallery', async (req, res) => {
  try {
    const photoData = req.body;

    const doc = {
      ...photoData,
      uploadedAt: photoData.uploadedAt || new Date().toISOString(),
      lastModified: new Date()
    };

    const result = await galleryCollection.updateOne(
      { id: photoData.id },
      { $set: doc },
      { upsert: true }
    );

    res.json({
      success: true,
      operation: result.upsertedCount > 0 ? 'inserted' : 'updated',
      id: result.upsertedId || photoData.id
    });
  } catch (error) {
    console.error('Error saving gallery photo:', error);
    res.status(500).json({ error: 'Failed to save gallery photo' });
  }
});

// Delete gallery photo
app.delete('/api/gallery/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const result = await galleryCollection.deleteOne({ id });

    res.json({
      success: true,
      deletedCount: result.deletedCount
    });
  } catch (error) {
    console.error('Error deleting gallery photo:', error);
    res.status(500).json({ error: 'Failed to delete gallery photo' });
  }
});

// Bulk save gallery photos
app.post('/api/gallery/bulk', async (req, res) => {
  try {
    const { photos } = req.body;

    if (!Array.isArray(photos)) {
      return res.status(400).json({ error: 'photos must be an array' });
    }

    const operations = photos.map(photo => ({
      updateOne: {
        filter: { id: photo.id },
        update: {
          $set: {
            ...photo,
            lastModified: new Date()
          }
        },
        upsert: true
      }
    }));

    const result = await galleryCollection.bulkWrite(operations);

    res.json({
      success: true,
      insertedCount: result.insertedCount,
      modifiedCount: result.modifiedCount,
      upsertedCount: result.upsertedCount
    });
  } catch (error) {
    console.error('Error bulk saving gallery photos:', error);
    res.status(500).json({ error: 'Failed to bulk save gallery photos' });
  }
});

// Sync endpoints

// Sync content from IndexedDB to MongoDB
app.post('/api/sync/content/push', async (req, res) => {
  try {
    const { contentItems } = req.body;

    if (!Array.isArray(contentItems)) {
      return res.status(400).json({ error: 'contentItems must be an array' });
    }

    const operations = contentItems.map(item => ({
      updateOne: {
        filter: { page: item.page, section: item.section },
        update: {
          $set: {
            ...item,
            syncedAt: new Date(),
            lastModified: new Date()
          }
        },
        upsert: true
      }
    }));

    const result = await cmsCollection.bulkWrite(operations);

    res.json({
      success: true,
      message: 'Content synced to MongoDB',
      insertedCount: result.insertedCount,
      modifiedCount: result.modifiedCount,
      upsertedCount: result.upsertedCount
    });
  } catch (error) {
    console.error('Error syncing content to MongoDB:', error);
    res.status(500).json({ error: 'Failed to sync content to MongoDB' });
  }
});

// Sync gallery from IndexedDB to MongoDB
app.post('/api/sync/gallery/push', async (req, res) => {
  try {
    const { photos } = req.body;

    if (!Array.isArray(photos)) {
      return res.status(400).json({ error: 'photos must be an array' });
    }

    const operations = photos.map(photo => ({
      updateOne: {
        filter: { id: photo.id },
        update: {
          $set: {
            ...photo,
            syncedAt: new Date(),
            lastModified: new Date()
          }
        },
        upsert: true
      }
    }));

    const result = await galleryCollection.bulkWrite(operations);

    res.json({
      success: true,
      message: 'Gallery synced to MongoDB',
      insertedCount: result.insertedCount,
      modifiedCount: result.modifiedCount,
      upsertedCount: result.upsertedCount
    });
  } catch (error) {
    console.error('Error syncing gallery to MongoDB:', error);
    res.status(500).json({ error: 'Failed to sync gallery to MongoDB' });
  }
});

// Sync content from MongoDB to client
app.get('/api/sync/content/pull', async (req, res) => {
  try {
    const { since } = req.query;
    let query = {};

    if (since) {
      query.lastModified = { $gt: new Date(since) };
    }

    const content = await cmsCollection.find(query).toArray();

    res.json({
      success: true,
      content,
      count: content.length,
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    console.error('Error pulling content from MongoDB:', error);
    res.status(500).json({ error: 'Failed to pull content from MongoDB' });
  }
});

// Sync gallery from MongoDB to client
app.get('/api/sync/gallery/pull', async (req, res) => {
  try {
    const { since } = req.query;
    let query = {};

    if (since) {
      query.lastModified = { $gt: new Date(since) };
    }

    const photos = await galleryCollection.find(query).sort({ uploadedAt: -1 }).toArray();

    res.json({
      success: true,
      photos,
      count: photos.length,
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    console.error('Error pulling gallery from MongoDB:', error);
    res.status(500).json({ error: 'Failed to pull gallery from MongoDB' });
  }
});

// Komentar Routes

// Get all komentar
app.get('/api/komentar', async (req, res) => {
  try {
    const komentar = await komentarCollection.find({}).sort({ timestamp: -1 }).toArray();
    res.json(komentar);
  } catch (error) {
    console.error('Error fetching komentar:', error);
    res.status(500).json({ error: 'Failed to fetch komentar' });
  }
});

// Get komentar by approval status
app.get('/api/komentar/status/:approved', async (req, res) => {
  try {
    const { approved } = req.params;
    const isApproved = approved === 'true';
    const komentar = await komentarCollection.find({ approved: isApproved }).sort({ timestamp: -1 }).toArray();
    res.json(komentar);
  } catch (error) {
    console.error('Error fetching komentar by status:', error);
    res.status(500).json({ error: 'Failed to fetch komentar by status' });
  }
});

// Save komentar
app.post('/api/komentar', async (req, res) => {
  try {
    const komentarData = req.body;

    const doc = {
      ...komentarData,
      timestamp: komentarData.timestamp || new Date().toISOString(),
      approved: komentarData.approved || false,
      lastModified: new Date()
    };

    const result = await komentarCollection.updateOne(
      { id: komentarData.id },
      { $set: doc },
      { upsert: true }
    );

    res.json({
      success: true,
      operation: result.upsertedCount > 0 ? 'inserted' : 'updated',
      id: result.upsertedId || komentarData.id
    });
  } catch (error) {
    console.error('Error saving komentar:', error);
    res.status(500).json({ error: 'Failed to save komentar' });
  }
});

// Approve komentar
app.put('/api/komentar/:id/approve', async (req, res) => {
  try {
    const { id } = req.params;
    const result = await komentarCollection.updateOne(
      { id },
      { $set: { approved: true, lastModified: new Date() } }
    );

    res.json({
      success: true,
      modifiedCount: result.modifiedCount
    });
  } catch (error) {
    console.error('Error approving komentar:', error);
    res.status(500).json({ error: 'Failed to approve komentar' });
  }
});

// Delete komentar
app.delete('/api/komentar/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const result = await komentarCollection.deleteOne({ id });

    res.json({
      success: true,
      deletedCount: result.deletedCount
    });
  } catch (error) {
    console.error('Error deleting komentar:', error);
    res.status(500).json({ error: 'Failed to delete komentar' });
  }
});

// Bulk save komentar
app.post('/api/komentar/bulk', async (req, res) => {
  try {
    const { komentarItems } = req.body;

    if (!Array.isArray(komentarItems)) {
      return res.status(400).json({ error: 'komentarItems must be an array' });
    }

    const operations = komentarItems.map(komentar => ({
      updateOne: {
        filter: { id: komentar.id },
        update: {
          $set: {
            ...komentar,
            lastModified: new Date()
          }
        },
        upsert: true
      }
    }));

    const result = await komentarCollection.bulkWrite(operations);

    res.json({
      success: true,
      insertedCount: result.insertedCount,
      modifiedCount: result.modifiedCount,
      upsertedCount: result.upsertedCount
    });
  } catch (error) {
    console.error('Error bulk saving komentar:', error);
    res.status(500).json({ error: 'Failed to bulk save komentar' });
  }
});

// Sync komentar from IndexedDB to MongoDB
app.post('/api/sync/komentar/push', async (req, res) => {
  try {
    const { komentarItems } = req.body;

    if (!Array.isArray(komentarItems)) {
      return res.status(400).json({ error: 'komentarItems must be an array' });
    }

    const operations = komentarItems.map(komentar => ({
      updateOne: {
        filter: { id: komentar.id },
        update: {
          $set: {
            ...komentar,
            syncedAt: new Date(),
            lastModified: new Date()
          }
        },
        upsert: true
      }
    }));

    const result = await komentarCollection.bulkWrite(operations);

    res.json({
      success: true,
      message: 'Komentar synced to MongoDB',
      insertedCount: result.insertedCount,
      modifiedCount: result.modifiedCount,
      upsertedCount: result.upsertedCount
    });
  } catch (error) {
    console.error('Error syncing komentar to MongoDB:', error);
    res.status(500).json({ error: 'Failed to sync komentar to MongoDB' });
  }
});

// Sync komentar from MongoDB to client
app.get('/api/sync/komentar/pull', async (req, res) => {
  try {
    const { since } = req.query;
    let query = {};

    if (since) {
      query.lastModified = { $gt: new Date(since) };
    }

    const komentar = await komentarCollection.find(query).sort({ timestamp: -1 }).toArray();

    res.json({
      success: true,
      komentar,
      count: komentar.length,
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    console.error('Error pulling komentar from MongoDB:', error);
    res.status(500).json({ error: 'Failed to pull komentar from MongoDB' });
  }
});

// Mutasi Siswa Routes

// Get all mutasi siswa
app.get('/api/mutasi-siswa', async (req, res) => {
  try {
    const mutasiSiswa = await mutasiSiswaCollection.find({}).sort({ timestamp: -1 }).toArray();
    res.json(mutasiSiswa);
  } catch (error) {
    console.error('Error fetching mutasi siswa:', error);
    res.status(500).json({ error: 'Failed to fetch mutasi siswa' });
  }
});

// Save mutasi siswa
app.post('/api/mutasi-siswa', async (req, res) => {
  try {
    const mutasiData = req.body;

    const doc = {
      ...mutasiData,
      timestamp: mutasiData.timestamp || new Date().toISOString(),
      lastModified: new Date()
    };

    const result = await mutasiSiswaCollection.insertOne(doc);

    res.json({
      success: true,
      id: result.insertedId
    });
  } catch (error) {
    console.error('Error saving mutasi siswa:', error);
    res.status(500).json({ error: 'Failed to save mutasi siswa' });
  }
});

// Update mutasi siswa
app.put('/api/mutasi-siswa/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const updateData = req.body;

    const result = await mutasiSiswaCollection.updateOne(
      { _id: require('mongodb').ObjectId(id) },
      { $set: { ...updateData, lastModified: new Date() } }
    );

    res.json({
      success: true,
      modifiedCount: result.modifiedCount
    });
  } catch (error) {
    console.error('Error updating mutasi siswa:', error);
    res.status(500).json({ error: 'Failed to update mutasi siswa' });
  }
});

// Delete mutasi siswa
app.delete('/api/mutasi-siswa/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const result = await mutasiSiswaCollection.deleteOne({ _id: require('mongodb').ObjectId(id) });

    res.json({
      success: true,
      deletedCount: result.deletedCount
    });
  } catch (error) {
    console.error('Error deleting mutasi siswa:', error);
    res.status(500).json({ error: 'Failed to delete mutasi siswa' });
  }
});

// Bulk save mutasi siswa
app.post('/api/mutasi-siswa/bulk', async (req, res) => {
  try {
    const { mutasiItems } = req.body;

    if (!Array.isArray(mutasiItems)) {
      return res.status(400).json({ error: 'mutasiItems must be an array' });
    }

    const operations = mutasiItems.map(mutasi => ({
      insertOne: {
        document: {
          ...mutasi,
          timestamp: mutasi.timestamp || new Date().toISOString(),
          lastModified: new Date()
        }
      }
    }));

    const result = await mutasiSiswaCollection.bulkWrite(operations);

    res.json({
      success: true,
      insertedCount: result.insertedCount
    });
  } catch (error) {
    console.error('Error bulk saving mutasi siswa:', error);
    res.status(500).json({ error: 'Failed to bulk save mutasi siswa' });
  }
});

// Sync mutasi siswa from localStorage to MongoDB
app.post('/api/sync/mutasi-siswa/push', async (req, res) => {
  try {
    const { mutasiItems } = req.body;

    if (!Array.isArray(mutasiItems)) {
      return res.status(400).json({ error: 'mutasiItems must be an array' });
    }

    const operations = mutasiItems.map(mutasi => ({
      updateOne: {
        filter: { studentName: mutasi.studentName, timestamp: mutasi.timestamp },
        update: {
          $set: {
            ...mutasi,
            syncedAt: new Date(),
            lastModified: new Date()
          }
        },
        upsert: true
      }
    }));

    const result = await mutasiSiswaCollection.bulkWrite(operations);

    res.json({
      success: true,
      message: 'Mutasi siswa synced to MongoDB',
      insertedCount: result.insertedCount,
      modifiedCount: result.modifiedCount,
      upsertedCount: result.upsertedCount
    });
  } catch (error) {
    console.error('Error syncing mutasi siswa to MongoDB:', error);
    res.status(500).json({ error: 'Failed to sync mutasi siswa to MongoDB' });
  }
});

// Sync mutasi siswa from MongoDB to client
app.get('/api/sync/mutasi-siswa/pull', async (req, res) => {
  try {
    const { since } = req.query;
    let query = {};

    if (since) {
      query.lastModified = { $gt: new Date(since) };
    }

    const mutasiSiswa = await mutasiSiswaCollection.find(query).sort({ timestamp: -1 }).toArray();

    res.json({
      success: true,
      mutasiSiswa,
      count: mutasiSiswa.length,
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    console.error('Error pulling mutasi siswa from MongoDB:', error);
    res.status(500).json({ error: 'Failed to pull mutasi siswa from MongoDB' });
  }
});

// Sync kontak from localStorage to MongoDB
app.post('/api/sync/kontak/push', async (req, res) => {
  try {
    const { kontakItems } = req.body;

    if (!Array.isArray(kontakItems)) {
      return res.status(400).json({ error: 'kontakItems must be an array' });
    }

    const operations = kontakItems.map(kontak => ({
      updateOne: {
        filter: { name: kontak.name, timestamp: kontak.timestamp },
        update: {
          $set: {
            ...kontak,
            syncedAt: new Date(),
            lastModified: new Date()
          }
        },
        upsert: true
      }
    }));

    const result = await kontakCollection.bulkWrite(operations);

    res.json({
      success: true,
      message: 'Kontak synced to MongoDB',
      insertedCount: result.insertedCount,
      modifiedCount: result.modifiedCount,
      upsertedCount: result.upsertedCount
    });
  } catch (error) {
    console.error('Error syncing kontak to MongoDB:', error);
    res.status(500).json({ error: 'Failed to sync kontak to MongoDB' });
  }
});

// Sync kontak from MongoDB to client
app.get('/api/sync/kontak/pull', async (req, res) => {
  try {
    const { since } = req.query;
    let query = {};

    if (since) {
      query.lastModified = { $gt: new Date(since) };
    }

    const kontak = await kontakCollection.find(query).sort({ timestamp: -1 }).toArray();

    res.json({
      success: true,
      kontak,
      count: kontak.length,
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    console.error('Error pulling kontak from MongoDB:', error);
    res.status(500).json({ error: 'Failed to pull kontak from MongoDB' });
  }
});

// Start server
async function startServer() {
  await connectToMongoDB();

  app.listen(port, () => {
    console.log(`MongoDB CMS API server running on port ${port}`);
    console.log(`Health check: http://localhost:${port}/api/health`);
  });
}

startServer().catch(console.error);

// Graceful shutdown
process.on('SIGINT', async () => {
  console.log('Shutting down server...');
  await client.close();
  process.exit(0);
});
