<?php
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\CNDController;

Route::post('/cnd/{cidade}', [CNDController::class, 'consultar']);
Route::get('/status/{id}', [CNDController::class, 'status']);
Route::get('/logs', [CNDController::class, 'logs']);
