<?php
$host = 'localhost';
$user = 'root';
$password = '';
$database = 'nutritrack';

$conn = new mysqli($host, $user, $password, $database);

if ($conn->connect_error) {
  die(json_encode(['error' => 'Koneksi gagal: ' . $conn->connect_error]));
}

$conn->set_charset("utf8");
?>