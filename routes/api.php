<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\MediaController;
use App\Http\Controllers\PenggunaController;
use App\Http\Controllers\AuthController;


Route::post('/auth/register', [AuthController::class, 'register']);
Route::post('/auth/login', [AuthController::class, 'login']);

Route::middleware('auth:api')->group(function () {
    Route::post('/auth/logout', [AuthController::class, 'logout']);
    Route::get('/auth/me', [AuthController::class, 'me']);
});


Route::get('/media', [MediaController::class, 'index']);
Route::get('/media/{media}', [MediaController::class, 'show']);

Route::middleware(['auth:api', 'role:creator'])->group(function () {
    Route::post('/media', [MediaController::class, 'store']);
    Route::match(['put', 'patch'], '/media/{media}', [MediaController::class, 'update']);
    Route::delete('/media/{media}', [MediaController::class, 'destroy']);
});
    

Route::get('/pengguna/{pengguna}/koleksi', [PenggunaController::class, 'koleksi']);

Route::post('/pengguna/{pengguna}/koleksi/{media}', [PenggunaController::class, 'tambahKoleksi']);

Route::delete('/pengguna/{pengguna}/koleksi/{media}', [PenggunaController::class, 'hapusKoleksi']);