<?php
$conn = new mysqli("localhost", "root", "", "librae");

if ($conn->connect_error) {
    die("koneksi gagal: " . $conn->connect_error);
}

$result = $conn->query("select * from quotes");

$data = [];

while ($row = $result->fetch_assoc()) {
    $data[] = $row;
}

echo json_encode($data);
?>