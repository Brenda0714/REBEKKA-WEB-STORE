<?php
header('Content-Type: application/json; charset=utf-8');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['ok' => false, 'error' => 'Método no permitido']);
    exit;
}

require_once __DIR__ . '/config/db.php';

$input = json_decode(file_get_contents('php://input'), true);
$email    = trim($input['email'] ?? '');
$password = $input['password'] ?? '';

if ($email === '' || $password === '') {
    http_response_code(400);
    echo json_encode(['ok' => false, 'error' => 'Correo y contraseña requeridos']);
    exit;
}

$stmt = $pdo->prepare("
    SELECT id, nombre, apellidos, email, password_hash, rol, activo
    FROM usuarios
    WHERE email = :email
    LIMIT 1
");
$stmt->execute([':email' => $email]);
$usuario = $stmt->fetch();

if (!$usuario || !$usuario['activo'] || !password_verify($password, $usuario['password_hash'])) {
    http_response_code(401);
    echo json_encode(['ok' => false, 'error' => 'Credenciales inválidas']);
    exit;
}

echo json_encode([
    'ok' => true,
    'usuario' => [
        'id'        => $usuario['id'],
        'nombre'    => $usuario['nombre'],
        'apellidos' => $usuario['apellidos'],
        'email'     => $usuario['email'],
        'rol'       => $usuario['rol']
    ]
]);
