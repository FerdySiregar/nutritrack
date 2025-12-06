<?php
header('Content-Type: application/json');
require_once '../config.php';

$sql = "SELECT id, nama, kalori, protein, karbohidrat, gula FROM makanan ORDER BY nama ASC";
$result = $conn->query($sql);

$makanan = [];
if ($result->num_rows > 0) {
  while($row = $result->fetch_assoc()) {
    $makanan[] = $row;
  }
}

echo json_encode($makanan);
$conn->close();
?>