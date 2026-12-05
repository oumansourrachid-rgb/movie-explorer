<?php
// Read a .env file and return its variables as an array.
function loadEnv($path)
{
    $vars = [];

    if (!file_exists($path)) {
        return $vars;
    }

    $lines = file($path, FILE_IGNORE_NEW_LINES | FILE_SKIP_EMPTY_LINES);

    foreach ($lines as $line) {
        $parts = explode('=', $line, 2);

        if (count($parts) === 2) {
            $vars[trim($parts[0])] = trim($parts[1]);
        }
    }

    return $vars;
}
