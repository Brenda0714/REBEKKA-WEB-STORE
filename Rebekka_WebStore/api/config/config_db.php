<?php
header('Content-Type: application/json; charset=utf-8');

$host = 'localhost';
$db   = 'angelc12_rebekka_webstore';
$user = 'angelc12_rebekka_web'; // Cambia por el usuario que creaste en cPanel
$pass = 'Rebkar2+';  // Cambia por tu contraseña
$charset = 'utf8mb4';

$dsn = "mysql:host=$host;dbname=$db;charset=$charset";

$options = [
    PDO::ATTR_ERRMODE            => PDO::ERRMODE_EXCEPTION,
    PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
    PDO::ATTR_EMULATE_PREPARES   => false,
];

try {
    $pdo = new PDO($dsn, $user, $pass, $options);
} catch (\PDOException $e) {
    http_response_code(500);
    echo json_encode([
        'ok' => false,
        'error' => 'Error de conexión a la base de datos'
    ]);
    exit;
}
