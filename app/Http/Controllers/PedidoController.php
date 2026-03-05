<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Pedido;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;

class PedidoController extends Controller
{
    public function tramitar()
    {
        // 1. Barrera de seguridad: ¿Está logueado?
        if (!Auth::check()) {
            // Si es invitado, lo mandamos a la pantalla de login de Breeze
            return redirect()->route('login');
        }

        // 2. Buscamos su carrito activo en la base de datos
        $pedido = Pedido::where('user_id', Auth::id())
                        ->where('estado', 'carrito')
                        ->first();

        // 3. Si tiene un carrito y no está vacío, cobramos
        if ($pedido && $pedido->detalles()->count() > 0) {
            
            // Congelamos el carrito pasándolo a pedido en firme
            $pedido->estado = 'completado';
            $pedido->fecha = now();
            $pedido->save();

            // Le mostramos la pantalla de éxito en React
            return Inertia::render('Pedido/Confirmado', [
                'numero_pedido' => $pedido->id
            ]);
        }

        // 4. Si intentan tramitar un carrito vacío, los devolvemos a la tienda
        return redirect()->route('home');
    }
}