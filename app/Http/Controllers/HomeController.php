<?php

namespace App\Http\Controllers;

use App\Models\Producto;
use Inertia\Inertia;

class HomeController extends Controller
{
    public function index()
    {
        $productos = Producto::all();
        
        // Enviamos la variable 'productos' al componente de React
        return Inertia::render('Home/Index', [
            'productos' => $productos
        ]);
    }
}