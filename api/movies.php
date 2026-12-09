<?php
require __DIR__ . '/env.php';

header('Content-Type: application/json; charset=utf-8');

$env = loadEnv(__DIR__ . '/../.env');
$apiKey = $env['TMDB_API_KEY'] ?? '';

if ($apiKey === '' || $apiKey === 'your_api_key_here') {
    http_response_code(500);
    echo json_encode(['error' => 'API key is missing']);
    exit;
}

$type = ($_GET['type'] ?? 'movie') === 'tv' ? 'tv' : 'movie';
$query = trim($_GET['q'] ?? '');

if ($query !== '') {
    $url = 'https://api.themoviedb.org/3/search/' . $type . '?api_key='
        . urlencode($apiKey)
        . '&query='
        . urlencode($query);
} else {
    $url = 'https://api.themoviedb.org/3/trending/' . $type . '/week?api_key='
        . urlencode($apiKey);
}

$curl = curl_init($url);
curl_setopt($curl, CURLOPT_RETURNTRANSFER, true);
curl_setopt($curl, CURLOPT_TIMEOUT, 10);
$response = curl_exec($curl);

if ($response === false) {
    http_response_code(502);
    echo json_encode(['error' => 'Could not reach TMDB']);
    exit;
}

echo $response;