<?php
header('Content-Type: application/json');
require_once '../config.php';

$data = json_decode(file_get_contents("php://input"), true);

if (!$data || !$data['id']) {
  echo json_encode(['success' => false, 'message' => 'ID riwayat tidak valid']);
  exit;
}

$id = intval($data['id']);

$sql = "DELETE FROM riwayat WHERE id = ?";
$stmt = $conn->prepare($sql);
$stmt->bind_param("i", $id);

if ($stmt->execute()) {
  echo json_encode(['success' => true, 'message' => 'Riwayat dihapus']);
} else {
  echo json_encode(['success' => false, 'message' => 'Error: ' . $stmt->error]);
}

$stmt->close();
$conn->close();
?>