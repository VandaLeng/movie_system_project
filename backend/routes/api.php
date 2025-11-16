<?php
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\UserController;
use App\Http\Controllers\Api\AdminController;

// Public routes
Route::post('/login', [UserController::class, 'login']);
Route::post('/register', [UserController::class, 'register']);

// Protected routes for user
Route::middleware('auth:sanctum')->group(function () {
    Route::get('/user', [UserController::class, 'profile']);
    Route::post('/logout', [UserController::class, 'logout']);

});

// Admin routes
Route::middleware(['auth:sanctum', 'admin'])->group(function() {
    Route::get('/admin/users', [AdminController::class, 'allUsers']);
    Route::get('/admin/bookings', [AdminController::class, 'allBookings']);
    Route::get('/admin/reviews', [AdminController::class, 'allReviews']);
    Route::get('/admin/movies', [AdminController::class, 'allMovies']);
});