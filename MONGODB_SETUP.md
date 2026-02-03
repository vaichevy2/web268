# MongoDB Integration Setup Guide

This guide explains how to set up and use the MongoDB integration for the SDN 268 Panyileukan website CMS.

## Overview

The system now integrates IndexedDB (client-side storage) with MongoDB (server-side database) to provide:

- **Persistent cloud storage** for CMS content and gallery photos
- **Automatic synchronization** between local and remote data
- **Backup and restore** capabilities
- **Real-time sync** across multiple devices

## Architecture

```
Client Side (Browser)          Server Side (Node.js)
├── IndexedDB                 ├── MongoDB Atlas
│   ├── Content storage       │   ├── sdn268_cms.content
│   ├── Gallery photos        │   ├── sdn268_cms.gallery
│   └── Backups               │   └── sdn268_cms.backups
├── localStorage (fallback)   │
└── MongoDB Sync Module       └── Express API Server
    ├── Auto-sync on changes      ├── RESTful endpoints
    ├── Manual sync triggers      ├── CORS enabled
    └── Online/offline handling   └── Error handling
```

## Prerequisites

1. **Node.js** (v14 or higher)
2. **MongoDB Atlas** account (free tier available)
3. **npm** or **yarn** package manager

## Installation

### 1. Install Dependencies

```bash
npm install
```

This will install:
- `mongodb` - MongoDB driver
- `express` - Web framework
- `cors` - Cross-origin resource sharing
- `nodemon` - Development server (dev dependency)

### 2. MongoDB Atlas Setup

1. Go to [MongoDB Atlas](https://www.mongodb.com/atlas)
2. Create a free account
3. Create a new cluster (free tier)
4. Create a database user
5. Get your connection string

### 3. Environment Configuration

Update the MongoDB connection string in `server.js`:

```javascript
const uri = "mongodb+srv://your-username:your-password@your-cluster.mongodb.net/?appName=your-app";
```

Replace:
- `your-username` - Your MongoDB username
- `your-password` - Your MongoDB password
- `your-cluster` - Your cluster URL
- `your-app` - Your app name

## Running the Server

### Development Mode
```bash
npm run dev
```
Starts the server with auto-reload on file changes.

### Production Mode
```bash
npm start
```
Starts the server in production mode.

The server runs on `http://localhost:3001` by default.

## API Endpoints

### Health Check
```
GET /api/health
```
Returns server status and timestamp.

### Content Management
```
GET    /api/content              # Get all content
GET    /api/content/:page        # Get content for specific page
POST   /api/content              # Save/update content
DELETE /api/content/:page/:section # Delete content section
POST   /api/content/bulk         # Bulk save content
```

### Gallery Management
```
GET    /api/gallery              # Get all gallery photos
GET    /api/gallery/category/:cat # Get photos by category
POST   /api/gallery              # Save gallery photo
DELETE /api/gallery/:id          # Delete gallery photo
POST   /api/gallery/bulk         # Bulk save gallery photos
```

### Synchronization
```
POST /api/sync/content/push     # Push content to MongoDB
POST /api/sync/gallery/push     # Push gallery to MongoDB
GET  /api/sync/content/pull     # Pull content from MongoDB
GET  /api/sync/gallery/pull     # Pull gallery from MongoDB
```

## Client-Side Integration

### Automatic Features

1. **Auto-Sync**: Changes are automatically synced to MongoDB when:
   - Content is saved in the CMS editor
   - Gallery photos are uploaded
   - Data is modified in IndexedDB

2. **Online/Offline Handling**:
   - Works offline using IndexedDB
   - Automatically syncs when connection is restored
   - Manual sync option available

3. **Conflict Resolution**:
   - Server data takes precedence
   - Local changes are merged intelligently

### Manual Sync

Users can trigger manual sync from the dashboard:
- Settings → "Sinkronisasi Manual" button
- Automatic sync every 5 minutes when online
- Status indicators show sync state

## Database Schema

### Content Collection
```javascript
{
  _id: ObjectId,
  page: "index",           // Page identifier
  section: "heroTitle",    // Section identifier
  content: "Welcome...",   // Content text
  timestamp: ISODate,      // Last modified
  version: 1,              // Version number
  syncedAt: ISODate        // Last sync timestamp
}
```

### Gallery Collection
```javascript
{
  _id: ObjectId,
  id: "photo_123",         // Unique photo ID
  title: "School Event",   // Photo title
  description: "...",      // Photo description
  category: "Events",      // Photo category
  uploadedAt: ISODate,     // Upload timestamp
  uploadedBy: "Admin",     // Uploader name
  driveFileId: "...",      // Google Drive file ID
  driveViewLink: "...",    // Google Drive view link
  thumbnailLink: "...",    // Thumbnail URL
  syncedAt: ISODate        // Last sync timestamp
}
```

## Troubleshooting

### Common Issues

1. **Server won't start**
   - Check MongoDB connection string
   - Verify network connectivity
   - Check MongoDB Atlas IP whitelist

2. **Sync not working**
   - Check browser console for errors
   - Verify server is running on port 3001
   - Check CORS settings

3. **Data not persisting**
   - Check IndexedDB in browser dev tools
   - Verify MongoDB collections exist
   - Check server logs

### Debug Mode

Enable debug logging by opening browser console and checking:
- Network tab for API calls
- Application tab for IndexedDB storage
- Console for sync status messages

## Security Considerations

1. **Connection String**: Never commit MongoDB credentials to version control
2. **CORS**: Only allow trusted domains in production
3. **Rate Limiting**: Consider implementing rate limiting for API endpoints
4. **Authentication**: Add authentication for admin operations

## Performance Optimization

1. **Indexing**: Database indexes are automatically created for optimal queries
2. **Caching**: Client-side caching reduces API calls
3. **Batch Operations**: Bulk operations for efficient data transfer
4. **Compression**: Consider enabling response compression

## Backup and Recovery

### Automatic Backups
- Content is automatically backed up to MongoDB
- Local IndexedDB serves as additional backup
- Manual export/import options available

### Recovery Process
1. Start with fresh IndexedDB (clear browser data)
2. Server will automatically sync latest data from MongoDB
3. Manual sync can be triggered if needed

## Monitoring

### Server Health
- Health check endpoint: `GET /api/health`
- Server logs show connection status
- MongoDB Atlas dashboard for database metrics

### Client Status
- Dashboard shows sync status
- Browser console shows detailed logs
- Network tab shows API call status

## Future Enhancements

1. **Real-time Sync**: WebSocket integration for instant updates
2. **User Authentication**: Multi-user support with permissions
3. **Version Control**: Content versioning and rollback
4. **Analytics**: Usage statistics and performance metrics
5. **Mobile App**: React Native app with same backend

## Support

For issues or questions:
1. Check this documentation first
2. Review server and browser console logs
3. Test API endpoints directly
4. Check MongoDB Atlas dashboard
5. Verify network connectivity

## Changelog

### v1.0.0
- Initial MongoDB integration
- Basic CRUD operations
- Automatic synchronization
- Gallery photo management
- Backup and restore functionality
