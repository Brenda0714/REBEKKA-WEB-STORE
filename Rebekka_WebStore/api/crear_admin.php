<?php
require_once 'config/db.php';

$nombre    = 'Rebekka';
$apellidos = 'Rouge';
$email     = 'rebekkarouge2@gmail.com';
$password  = 'Admin1+'; // Cámbiala por una contraseña fuerte
$rol       = 'admin';

$hash = password_hash($password, PASSWORD_DEFAULT);

$stmt = $pdo->prepare("
    INSERT INTO usuarios (nombre, apellidos, email, password_hash, rol)
    VALUES (:nombre, :apellidos, :email, :password_hash, :rol)
");

$stmt->execute([
    ':nombre'        => $nombre,
    ':apellidos'     => $apellidos,
    ':email'         => $email,
    ':password_hash' => $hash,
    ':rol'           => $rol
]);

echo json_encode(['ok' => true, 'mensaje' => 'Usuario admin creado con éxito']);
