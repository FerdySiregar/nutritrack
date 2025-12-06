<?php
header('Content-Type: application/json');
require_once '../config.php';

$data = json_decode(file_get_contents("php://input"), true);

if (!$data) {
  echo json_encode(['success' => false, 'message' => 'Data tidak valid']);
  exit;
}

$makanan_id = intval($data['makanan_id']);
$gram = intval($data['gram']);
$kalori_hasil = floatval($data['kalori_hasil']);
$protein_hasil = floatval($data['protein_hasil']);
$karbohidrat_hasil = floatval($data['karbohidrat_hasil']);
$gula_hasil = floatval($data['gula_hasil']);

$sql = "INSERT INTO riwayat (makanan_id, gram, kalori_hasil, protein_hasil, karbohidrat_hasil, gula_hasil) 
        VALUES (?, ?, ?, ?, ?, ?)";

$stmt = $conn->prepare($sql);
$stmt->bind_param("iidddd", $makanan_id, $gram, $kalori_hasil, $protein_hasil, $karbohidrat_hasil, $gula_hasil);

if ($stmt->execute()) {
  echo json_encode(['success' => true, 'message' => 'Riwayat tersimpan']);
} else {
  echo json_encode(['success' => false, 'message' => 'Error: ' . $stmt->error]);
}

$stmt->close();
$conn->close();
?>