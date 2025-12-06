<?php
header('Content-Type: application/json');
require_once '../config.php';

$sql = "SELECT r.id, m.nama, r.gram, r.kalori_hasil, r.protein_hasil, r.karbohidrat_hasil, r.gula_hasil, r.created_at 
        FROM riwayat r 
        JOIN makanan m ON r.makanan_id = m.id 
        ORDER BY r.created_at DESC";

$result = $conn->query($sql);

$riwayat = [];
if ($result->num_rows > 0) {
  while($row = $result->fetch_assoc()) {
    $riwayat[] = $row;
  }
}

echo json_encode($riwayat);
$conn->close();
?>