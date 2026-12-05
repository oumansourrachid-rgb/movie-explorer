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

$url = 'https://api.themoviedb.org/3/trending/movie/week?api_key=' . urlencode($apiKey);

$curl = curl_init($url);
curl_setopt($curl, CURLOPT_RETURNTRANSFER, true);
$response = curl_exec($curl);

if ($response === false) {
    http_response_code(502);
    echo json_encode(['error' => 'Could not reach TMDB']);
    exit;
}

curl_close($curl);
echo $response;
