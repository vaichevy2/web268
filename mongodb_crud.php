<?php
// MongoDB CRUD Operations using PHP
// Make sure to install MongoDB PHP driver first:
// For XAMPP Windows: Download php_mongodb.dll for PHP 8.2 TS x64 from https://pecl.php.net/package/mongodb
// Place the DLL in C:\xampp\php\ext\
// Add "extension=mongodb" to php.ini
// Restart Apache

require_once 'vendor/autoload.php'; // If using Composer

use MongoDB\Client;
use MongoDB\BSON\ObjectId;

// MongoDB connection configuration
$uri = "mongodb+srv://cepikunaefi32_db_user:AhmadGiandraAl-Fatih2015-@web268.p0j3qaz.mongodb.net/?appName=web268";
$client = new Client($uri);

// Select database and collection
$database = $client->selectDatabase('sdn268_cms');
$collection = $database->selectCollection('test_collection');

// Function to insert data
function insertData($data) {
    global $collection;
    try {
        $result = $collection->insertOne($data);
        return [
            'success' => true,
            'insertedId' => (string)$result->getInsertedId(),
            'message' => 'Data inserted successfully'
        ];
    } catch (Exception $e) {
        return [
            'success' => false,
            'message' => 'Error inserting data: ' . $e->getMessage()
        ];
    }
}

// Function to retrieve data
function getData($filter = []) {
    global $collection;
    try {
        $cursor = $collection->find($filter);
        $data = [];
        foreach ($cursor as $document) {
            $data[] = [
                'id' => (string)$document['_id'],
                'data' => $document
            ];
        }
        return [
            'success' => true,
            'data' => $data,
            'count' => count($data)
        ];
    } catch (Exception $e) {
        return [
            'success' => false,
            'message' => 'Error retrieving data: ' . $e->getMessage()
        ];
    }
}

// Function to update data
function updateData($filter, $updateData) {
    global $collection;
    try {
        $result = $collection->updateOne($filter, ['$set' => $updateData]);
        return [
            'success' => true,
            'modifiedCount' => $result->getModifiedCount(),
            'matchedCount' => $result->getMatchedCount(),
            'message' => 'Data updated successfully'
        ];
    } catch (Exception $e) {
        return [
            'success' => false,
            'message' => 'Error updating data: ' . $e->getMessage()
        ];
    }
}

// Function to delete data
function deleteData($filter) {
    global $collection;
    try {
        $result = $collection->deleteOne($filter);
        return [
            'success' => true,
            'deletedCount' => $result->getDeletedCount(),
            'message' => 'Data deleted successfully'
        ];
    } catch (Exception $e) {
        return [
            'success' => false,
            'message' => 'Error deleting data: ' . $e->getMessage()
        ];
    }
}

// Example usage
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $action = $_POST['action'] ?? '';

    switch ($action) {
        case 'insert':
            $data = [
                'name' => $_POST['name'] ?? '',
                'email' => $_POST['email'] ?? '',
                'message' => $_POST['message'] ?? '',
                'created_at' => new MongoDB\BSON\UTCDateTime()
            ];
            $result = insertData($data);
            echo json_encode($result);
            break;

        case 'get':
            $filter = [];
            if (isset($_POST['id'])) {
                $filter['_id'] = new ObjectId($_POST['id']);
            }
            $result = getData($filter);
            echo json_encode($result);
            break;

        case 'update':
            if (isset($_POST['id'])) {
                $filter = ['_id' => new ObjectId($_POST['id'])];
                $updateData = [];
                if (isset($_POST['name'])) $updateData['name'] = $_POST['name'];
                if (isset($_POST['email'])) $updateData['email'] = $_POST['email'];
                if (isset($_POST['message'])) $updateData['message'] = $_POST['message'];
                $updateData['updated_at'] = new MongoDB\BSON\UTCDateTime();

                $result = updateData($filter, $updateData);
                echo json_encode($result);
            } else {
                echo json_encode(['success' => false, 'message' => 'ID is required for update']);
            }
            break;

        case 'delete':
            if (isset($_POST['id'])) {
                $filter = ['_id' => new ObjectId($_POST['id'])];
                $result = deleteData($filter);
                echo json_encode($result);
            } else {
                echo json_encode(['success' => false, 'message' => 'ID is required for delete']);
            }
            break;

        default:
            echo json_encode(['success' => false, 'message' => 'Invalid action']);
    }
} elseif ($_SERVER['REQUEST_METHOD'] === 'GET') {
    // Get all data
    $result = getData();
    echo json_encode($result);
} else {
    echo json_encode(['success' => false, 'message' => 'Method not allowed']);
}
?>
