# MongoDB PHP Setup Guide

## Installation Instructions

### For XAMPP on Windows (PHP 8.2)

1. **Download the MongoDB PHP Driver DLL:**
   - Go to: https://pecl.php.net/package/mongodb
   - Download the DLL for PHP 8.2 Thread Safe (TS) x64
   - Alternative download: https://windows.php.net/downloads/pecl/releases/mongodb/
   - Look for: `php_mongodb-1.16.2-8.2-ts-vs16-x64.zip` (or latest version)

2. **Extract and Install the DLL:**
   - Extract the downloaded ZIP file
   - Copy `php_mongodb.dll` to `C:\xampp\php\ext\`
   - If the file is named differently (e.g., `mongodb.dll`), rename it to `php_mongodb.dll`

3. **Enable the Extension in php.ini:**
   - Open `C:\xampp\php\php.ini`
   - Add the following line under the "Dynamic Extensions" section:
     ```
     extension=mongodb
     ```
   - Save the file

4. **Restart Apache:**
   - Restart XAMPP Apache server
   - Or run: `net stop apache2.4 && net start apache2.4`

5. **Verify Installation:**
   - Create a PHP file with: `<?php phpinfo(); ?>`
   - Check if "mongodb" appears in the extensions list

### Alternative: Using Composer (if available)

If Composer is installed, you can use:

```bash
composer require mongodb/mongodb
```

Then include the autoloader in your PHP files:
```php
require_once 'vendor/autoload.php';
```

## Usage

### Basic Connection

```php
<?php
require_once 'vendor/autoload.php'; // If using Composer

use MongoDB\Client;

$uri = "mongodb+srv://cepikunaefi32_db_user:AhmadGiandraAl-Fatih2015-@web268.p0j3qaz.mongodb.net/?appName=web268";
$client = new Client($uri);

// Select database and collection
$database = $client->selectDatabase('sdn268_cms');
$collection = $database->selectCollection('your_collection');
?>
```

### CRUD Operations

#### Insert Data
```php
$data = [
    'name' => 'John Doe',
    'email' => 'john@example.com',
    'message' => 'Hello World',
    'created_at' => new MongoDB\BSON\UTCDateTime()
];

$result = $collection->insertOne($data);
$insertedId = (string)$result->getInsertedId();
```

#### Retrieve Data
```php
// Get all documents
$cursor = $collection->find([]);

// Get specific document
$filter = ['_id' => new MongoDB\BSON\ObjectId('your_id')];
$document = $collection->findOne($filter);

// Convert to array
$data = [];
foreach ($cursor as $document) {
    $data[] = [
        'id' => (string)$document['_id'],
        'data' => $document
    ];
}
```

#### Update Data
```php
$filter = ['_id' => new MongoDB\BSON\ObjectId('your_id')];
$updateData = [
    'name' => 'Jane Doe',
    'updated_at' => new MongoDB\BSON\UTCDateTime()
];

$result = $collection->updateOne($filter, ['$set' => $updateData]);
```

#### Delete Data
```php
$filter = ['_id' => new MongoDB\BSON\ObjectId('your_id')];
$result = $collection->deleteOne($filter);
```

## Testing

1. Open `test_mongodb_php.html` in your browser
2. Use the forms to test CRUD operations
3. Check the results in the result area

## Files Created

- `mongodb_crud.php` - PHP functions for MongoDB CRUD operations
- `test_mongodb_php.html` - HTML interface to test the PHP functions
- `MONGODB_PHP_SETUP.md` - This setup guide

## Troubleshooting

1. **"Class 'MongoDB\Client' not found"**
   - MongoDB extension is not installed/enabled
   - Check php.ini and restart Apache

2. **Connection errors**
   - Verify MongoDB connection string
   - Check network connectivity
   - Ensure MongoDB Atlas IP whitelist includes your IP

3. **Permission errors**
   - Check MongoDB user credentials
   - Verify database and collection permissions

## Security Notes

- Never expose MongoDB credentials in client-side code
- Use environment variables for sensitive data
- Implement proper input validation and sanitization
- Use HTTPS for production deployments
