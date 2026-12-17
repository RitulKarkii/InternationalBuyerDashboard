<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\BuyerController;

// Route::get('/user', function (Request $request) {
//     return $request->user();
// })->middleware('auth:sanctum');

Route::post('buyer',[BuyerController::class,'buyer']);
Route::get('getBuyer',[BuyerController::class,'getBuyer']);
Route::put('updateBuyer/{id}',[BuyerController::class,'updateBuyer']);
Route::delete('delete/{id}',[BuyerController::class,'delete']);

Route::get('varifiedBuyer',[BuyerController::class,'varifiedBuyer']);
Route::get('/buyer-stats', [BuyerController::class, 'buyerStats']);
