<?php

use App\Http\Controllers\AdminController;
use App\Http\Middleware\AdminMiddleware;
use App\Http\Controllers\ProfileController;
use App\Http\Controllers\HomeController; // Añade esta línea
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;
use App\Http\Controllers\CarritoController;
use App\Http\Controllers\PedidoController;

// Sustituimos la ruta de bienvenida por defecto por nuestro catálogo
Route::get('/', [HomeController::class, 'index'])->name('home');

// --- (El resto de rutas de dashboard, profile y auth déjalas intactas) ---
Route::get('/dashboard', function () {
    return Inertia::render('Dashboard');
})->middleware(['auth', 'verified'])->name('dashboard');

Route::get('/carrito', [CarritoController::class, 'index'])->name('carrito');
Route::post('/carrito/add', [CarritoController::class, 'add'])->name('carrito.add');
Route::post('/tramitar-pedido', [PedidoController::class, 'tramitar'])->name('pedido.tramitar');
Route::post('/carrito/vaciar', [App\Http\Controllers\CarritoController::class, 'vaciar'])->name('carrito.vaciar');

Route::middleware('auth')->group(function () {
    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');
});

// --- RUTAS DEL ADMINISTRADOR ---
Route::middleware(['auth', AdminMiddleware::class])->prefix('admin')->group(function () {
    Route::get('/dashboard', [AdminController::class, 'index'])->name('admin.dashboard');

    // Rutas para gestionar el catálogo
    Route::get('/productos', [AdminController::class, 'productos'])->name('admin.productos');
    Route::get('/productos/crear', [AdminController::class, 'createProducto'])->name('admin.productos.create');
    Route::post('/productos', [AdminController::class, 'storeProducto'])->name('admin.productos.store');

    // Para borrar
    Route::delete('/productos/{id}', [AdminController::class, 'destroyProducto'])->name('admin.productos.destroy');

    // Para editar y actualizar (LA SOLUCIÓN ESTÁ AQUÍ)
    Route::get('/productos/{id}/editar', [AdminController::class, 'editProducto'])->name('admin.productos.edit');
    Route::put('/productos/{id}', [AdminController::class, 'updateProducto'])->name('admin.productos.update');
});

require __DIR__.'/auth.php';