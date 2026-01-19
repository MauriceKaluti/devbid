<?php
use Opcodes\LogViewer\Facades\LogViewer;

use Illuminate\Support\Facades\Route;

Route::get('/', function () {
    return view('welcome');
});

 
Route::get('/realtime-logs', function () {
    return view('log-dashboard');
});