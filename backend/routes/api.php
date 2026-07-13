<?php

use App\Http\Controllers\Api\ContentController;
use App\Http\Controllers\Api\ReservationController;
use Illuminate\Support\Facades\Route;

/*
|--------------------------------------------------------------------------
| API Routes — Bites restaurant
|--------------------------------------------------------------------------
*/

Route::get('/content', [ContentController::class, 'index']);
Route::get('/dishes/popular', [ContentController::class, 'popularDishes']);
Route::get('/menu', [ContentController::class, 'menu']);
Route::get('/testimonials', [ContentController::class, 'testimonials']);
Route::get('/chefs', [ContentController::class, 'chefs']);
Route::get('/features', [ContentController::class, 'features']);

Route::post('/reservations', [ReservationController::class, 'store']);

Route::get('/health', fn () => response()->json(['status' => 'ok']));
