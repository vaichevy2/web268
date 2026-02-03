<?php
// Gallery Sync to MongoDB using PHP and MongoDB Atlas Data API
// This script handles synchronization of gallery photos to MongoDB via REST API

header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST, GET, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');

// Handle preflight OPTIONS request
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    exit(0);
}

// MongoDB Atlas Data API Configuration
// You'll need to set up MongoDB Atlas Data API and get these values
$mongodbConfig = [
    'dataSource' => 'web268', // Your cluster name
    'database' => 'sdn268_cms',
    'apiKey' => '', // Your MongoDB Atlas Data API key
    'baseUrl' => 'https://data.mongodb-api.com/app/data-abcde/endpoint/data/v1' // Replace with your actual endpoint
];

// Function to make MongoDB Atlas Data API requests
function callMongoDBAtlasAPI($action, $collection, $data = null, $filter = null) {
    global $mongodbConfig;

    $url = $mongodbConfig['baseUrl'] . "/action/{$action}";
    $headers = [
        'Content-Type: application/json',
        'Access-Control-Request-Headers: *',
        'apiKey: ' . $mongodbConfig['apiKey']
    ];

    $payload = [
        'dataSource' => $mongodbConfig['dataSource'],
        'database' => $mongodbConfig['database'],
        'collection' => $collection
    ];

    if ($data) {
        $payload['document'] = $data;
    }

    if ($filter) {
        $payload['filter'] = $filter;
    }

    $ch = curl_init();
    curl_setopt($ch, CURLOPT_URL, $url);
    curl_setopt($ch, CURLOPT_POST, true);
    curl_setopt($ch, CURLOPT_POSTFIELDS, json_encode($payload));
    curl_setopt($ch, CURLOPT_HTTPHEADER, $headers);
    curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
    curl_setopt($ch, CURLOPT_SSL_VERIFYPEER, false); // For development only

    $response = curl_exec($ch);
    $httpCode = curl_getinfo($ch, CURLINFO_HTTP_CODE);
    curl_close($ch);

    if ($httpCode >= 200 && $httpCode < 300) {
        return json_decode($response, true);
    } else {
        throw new Exception("MongoDB API Error: " . $response);
    }
}

// Function to sync gallery photos to MongoDB using Atlas Data API
function syncGalleryToMongoDB($photos) {
    $insertedCount = 0;
    $updatedCount = 0;
    $errors = [];

    foreach ($photos as $photo) {
        try {
            // Prepare document for MongoDB
            $document = [
                'id' => $photo['id'] ?? uniqid('gallery_', true),
                'title' => $photo['title'] ?? '',
                'description' => $photo['description'] ?? '',
                'category' => $photo['category'] ?? 'Lainnya',
                'uploadedAt' => $photo['uploadedAt'] ?? date('c'),
                'uploadedBy' => $photo['uploadedBy'] ?? 'Administrator',
                'fileSize' => $photo['fileSize'] ?? 0,
                'fileType' => $photo['fileType'] ?? '',
                'source' => $photo['source'] ?? 'cms_db',
                'localData' => $photo['localData'] ?? null, // Base64 image data
                'driveViewLink' => $photo['driveViewLink'] ?? null,
                'driveDownloadLink' => $photo['driveDownloadLink'] ?? null,
                'thumbnailLink' => $photo['thumbnailLink'] ?? null,
                'syncedAt' => date('c'),
                'lastModified' => date('c')
            ];

            // Check if photo already exists
            $existing = callMongoDBAtlasAPI('findOne', 'galeri', null, ['id' => $document['id']]);

            if ($existing && isset($existing['document'])) {
                // Update existing photo
                $updateResult = callMongoDBAtlasAPI('updateOne', 'galeri', $document, ['id' => $document['id']]);
                if ($updateResult && isset($updateResult['modifiedCount']) && $updateResult['modifiedCount'] > 0) {
                    $updatedCount++;
                }
            } else {
                // Insert new photo
                $insertResult = callMongoDBAtlasAPI('insertOne', 'galeri', $document);
                if ($insertResult && isset($insertResult['insertedId'])) {
                    $insertedCount++;
                }
            }

        } catch (Exception $e) {
            $errors[] = [
                'photo_id' => $photo['id'] ?? 'unknown',
                'error' => $e->getMessage()
            ];
        }
    }

    return [
        'success' => true,
        'message' => 'Gallery sync completed',
        'insertedCount' => $insertedCount,
        'updatedCount' => $updatedCount,
        'totalProcessed' => count($photos),
        'errors' => $errors,
        'timestamp' => date('c')
    ];
}

// Function to get gallery photos from MongoDB
function getGalleryFromMongoDB($since = null) {
    global $database;

    try {
        $galleryCollection = $database->selectCollection('galeri');

        $filter = [];
        if ($since) {
            $filter['lastModified'] = ['$gt' => new MongoDB\BSON\UTCDateTime(strtotime($since) * 1000)];
        }

        $cursor = $galleryCollection->find($filter, [
            'sort' => ['uploadedAt' => -1]
        ]);

        $photos = [];
        foreach ($cursor as $document) {
            $photos[] = [
                'id' => $document['id'] ?? '',
                'title' => $document['title'] ?? '',
                'description' => $document['description'] ?? '',
                'category' => $document['category'] ?? 'Lainnya',
                'uploadedAt' => isset($document['uploadedAt']) ? $document['uploadedAt']->toDateTime()->format('c') : date('c'),
                'uploadedBy' => $document['uploadedBy'] ?? 'Administrator',
                'fileSize' => $document['fileSize'] ?? 0,
                'fileType' => $document['fileType'] ?? '',
                'source' => $document['source'] ?? 'mongodb',
                'localData' => $document['localData'] ?? null,
                'driveViewLink' => $document['driveViewLink'] ?? null,
                'driveDownloadLink' => $document['driveDownloadLink'] ?? null,
                'thumbnailLink' => $document['thumbnailLink'] ?? null,
                'syncedAt' => isset($document['syncedAt']) ? $document['syncedAt']->toDateTime()->format('c') : null
            ];
        }

        return [
            'success' => true,
            'photos' => $photos,
            'count' => count($photos),
            'timestamp' => date('c')
        ];

    } catch (Exception $e) {
        return [
            'success' => false,
            'message' => 'Failed to get gallery from MongoDB: ' . $e->getMessage()
        ];
    }
}

// Handle API requests
$requestMethod = $_SERVER['REQUEST_METHOD'] ?? 'CLI';
if ($requestMethod === 'POST' || php_sapi_name() === 'cli') {
    $action = $_POST['action'] ?? $_GET['action'] ?? '';

    if ($action === 'sync_gallery') {
        // Get photos data from POST body (JSON)
        $input = file_get_contents('php://input');
        $data = json_decode($input, true);

        if (!$data || !isset($data['photos'])) {
            echo json_encode([
                'success' => false,
                'message' => 'Invalid request data. Expected JSON with "photos" array.'
            ]);
            exit;
        }

        $result = syncGalleryToMongoDB($data['photos']);
        echo json_encode($result);

    } elseif ($action === 'get_gallery') {
        $since = $_GET['since'] ?? null;
        $result = getGalleryFromMongoDB($since);
        echo json_encode($result);

    } else {
        echo json_encode([
            'success' => false,
            'message' => 'Invalid action. Use "sync_gallery" or "get_gallery".'
        ]);
    }

} elseif ($_SERVER['REQUEST_METHOD'] === 'GET') {
    $action = $_GET['action'] ?? '';

    if ($action === 'get_gallery') {
        $since = $_GET['since'] ?? null;
        $result = getGalleryFromMongoDB($since);
        echo json_encode($result);
    } else {
        // Default: return gallery stats
        try {
            // Use aggregate to count documents
            $aggregateResult = callMongoDBAtlasAPI('aggregate', 'galeri', [
                'pipeline' => [
                    ['$count' => 'totalPhotos']
                ]
            ]);

            $count = 0;
            if ($aggregateResult && isset($aggregateResult[0]['totalPhotos'])) {
                $count = $aggregateResult[0]['totalPhotos'];
            }

            echo json_encode([
                'success' => true,
                'totalPhotos' => $count,
                'message' => 'Gallery stats retrieved successfully'
            ]);
        } catch (Exception $e) {
            echo json_encode([
                'success' => false,
                'message' => 'Failed to get gallery stats: ' . $e->getMessage()
            ]);
        }
    }

} else {
    echo json_encode([
        'success' => false,
        'message' => 'Method not allowed. Use POST for sync, GET for retrieval.'
    ]);
}
?>
