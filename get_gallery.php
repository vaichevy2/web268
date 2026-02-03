<?php
// Gallery Photos Retrieval using PHP and MongoDB
// This script retrieves gallery photos from MongoDB that were synced from the dashboard

header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');

require_once 'vendor/autoload.php'; // If using Composer

use MongoDB\Client;
use MongoDB\BSON\ObjectId;

// MongoDB connection configuration
$uri = "mongodb+srv://cepikunaefi32_db_user:AhmadGiandraAl-Fatih2015-@web268.p0j3qaz.mongodb.net/?appName=web268";
$client = new Client($uri);

// Select database and collection for gallery photos
$database = $client->selectDatabase('sdn268_cms');
$galleryCollection = $database->selectCollection('gallery_photos');

// Function to get all gallery photos
function getGalleryPhotos($category = null, $limit = null, $offset = 0) {
    global $galleryCollection;

    try {
        $filter = [];
        if ($category && $category !== 'all') {
            $filter['category'] = $category;
        }

        $options = [
            'sort' => ['uploadedAt' => -1] // Sort by upload date, newest first
        ];

        if ($limit) {
            $options['limit'] = (int)$limit;
            $options['skip'] = (int)$offset;
        }

        $cursor = $galleryCollection->find($filter, $options);

        $photos = [];
        foreach ($cursor as $document) {
            $photo = [
                'id' => (string)$document['_id'],
                'title' => $document['title'] ?? '',
                'description' => $document['description'] ?? '',
                'category' => $document['category'] ?? 'Galeri Sekolah',
                'driveViewLink' => $document['driveViewLink'] ?? '',
                'driveDownloadLink' => $document['driveDownloadLink'] ?? '',
                'localData' => $document['localData'] ?? '',
                'uploadedAt' => $document['uploadedAt'] ?? '',
                'fileSize' => $document['fileSize'] ?? 0,
                'mimeType' => $document['mimeType'] ?? '',
                'width' => $document['width'] ?? 0,
                'height' => $document['height'] ?? 0,
                'uploadedBy' => $document['uploadedBy'] ?? 'Administrator',
                'timestamp' => $document['timestamp'] ?? $document['uploadedAt'] ?? ''
            ];
            $photos[] = $photo;
        }

        return [
            'success' => true,
            'data' => $photos,
            'count' => count($photos),
            'message' => 'Gallery photos retrieved successfully'
        ];

    } catch (Exception $e) {
        return [
            'success' => false,
            'message' => 'Error retrieving gallery photos: ' . $e->getMessage(),
            'data' => [],
            'count' => 0
        ];
    }
}

// Function to get gallery photo by ID
function getGalleryPhotoById($photoId) {
    global $galleryCollection;

    try {
        $filter = ['_id' => new ObjectId($photoId)];
        $document = $galleryCollection->findOne($filter);

        if ($document) {
            $photo = [
                'id' => (string)$document['_id'],
                'title' => $document['title'] ?? '',
                'description' => $document['description'] ?? '',
                'category' => $document['category'] ?? 'Galeri Sekolah',
                'driveViewLink' => $document['driveViewLink'] ?? '',
                'driveDownloadLink' => $document['driveDownloadLink'] ?? '',
                'localData' => $document['localData'] ?? '',
                'uploadedAt' => $document['uploadedAt'] ?? '',
                'fileSize' => $document['fileSize'] ?? 0,
                'mimeType' => $document['mimeType'] ?? '',
                'width' => $document['width'] ?? 0,
                'height' => $document['height'] ?? 0,
                'uploadedBy' => $document['uploadedBy'] ?? 'Administrator',
                'timestamp' => $document['timestamp'] ?? $document['uploadedAt'] ?? ''
            ];

            return [
                'success' => true,
                'data' => $photo,
                'message' => 'Gallery photo retrieved successfully'
            ];
        } else {
            return [
                'success' => false,
                'message' => 'Gallery photo not found',
                'data' => null
            ];
        }

    } catch (Exception $e) {
        return [
            'success' => false,
            'message' => 'Error retrieving gallery photo: ' . $e->getMessage(),
            'data' => null
        ];
    }
}

// Function to get gallery categories
function getGalleryCategories() {
    global $galleryCollection;

    try {
        $pipeline = [
            [
                '$group' => [
                    '_id' => '$category',
                    'count' => ['$sum' => 1]
                ]
            ],
            [
                '$sort' => ['count' => -1]
            ]
        ];

        $cursor = $galleryCollection->aggregate($pipeline);

        $categories = [];
        foreach ($cursor as $document) {
            $categories[] = [
                'category' => $document['_id'] ?? 'Uncategorized',
                'count' => $document['count']
            ];
        }

        return [
            'success' => true,
            'data' => $categories,
            'count' => count($categories),
            'message' => 'Gallery categories retrieved successfully'
        ];

    } catch (Exception $e) {
        return [
            'success' => false,
            'message' => 'Error retrieving gallery categories: ' . $e->getMessage(),
            'data' => [],
            'count' => 0
        ];
    }
}

// Handle API requests
if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    $action = $_GET['action'] ?? 'get_photos';

    switch ($action) {
        case 'get_photos':
            $category = $_GET['category'] ?? null;
            $limit = $_GET['limit'] ?? null;
            $offset = $_GET['offset'] ?? 0;
            $result = getGalleryPhotos($category, $limit, $offset);
            echo json_encode($result);
            break;

        case 'get_photo':
            $photoId = $_GET['id'] ?? '';
            if (empty($photoId)) {
                echo json_encode([
                    'success' => false,
                    'message' => 'Photo ID is required',
                    'data' => null
                ]);
            } else {
                $result = getGalleryPhotoById($photoId);
                echo json_encode($result);
            }
            break;

        case 'get_categories':
            $result = getGalleryCategories();
            echo json_encode($result);
            break;

        default:
            echo json_encode([
                'success' => false,
                'message' => 'Invalid action. Use: get_photos, get_photo, or get_categories'
            ]);
    }

} elseif ($_SERVER['REQUEST_METHOD'] === 'POST') {
    // Handle POST requests if needed for future extensions
    echo json_encode([
        'success' => false,
        'message' => 'POST method not implemented for this endpoint'
    ]);

} else {
    echo json_encode([
        'success' => false,
        'message' => 'Method not allowed. Use GET.'
    ]);
}
?>
