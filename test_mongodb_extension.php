<?php
// Test if MongoDB extension is loaded
if (extension_loaded('mongodb')) {
    echo "MongoDB extension is loaded successfully!";
    echo "<br>Extension version: " . phpversion('mongodb');
} else {
    echo "MongoDB extension is NOT loaded.";
    echo "<br>Available extensions: " . implode(', ', get_loaded_extensions());
}
?>
