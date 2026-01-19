<!DOCTYPE html>
<html lang="en" data-theme="dark">
<head>
    <meta charset="UTF-8">
    <title>Realtime Log Dashboard - laravel.log</title>
    <meta http-equiv="refresh" content="60">
    <style>
   /*     body { margin: 0; background: #1a1a1a; }
        iframe { width: 100vw; height: 100vh; border: none; }
*/
                html, body {
            height: 100%;
            margin: 0;
            padding: 0;
            background: #1a1a1a;
            overflow: hidden; /* Prevents scrollbars on wrapper */
        }
        iframe {
            width: 100%;
            height: 100%;
            border: none;
            display: block; /* Removes any inline gaps */
        }
    </style>
</head>
<body>
    <iframe src="https://siteapi.codekali.co.ke/log-viewer?file=c9a95d09-laravel.log"></iframe> <!-- Or the full path from step 4 -->
</body>
</html>