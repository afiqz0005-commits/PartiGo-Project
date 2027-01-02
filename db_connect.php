<?php

require_once __DIR__ . '/config.php';

mysqli_report(MYSQLI_REPORT_OFF);

$conn = new mysqli($host, $user, $pass, $db);
if ($conn->connect_error) {
    die('Cannot connect. Start MySQL in XAMPP.');
}
$conn->set_charset('utf8mb4');
