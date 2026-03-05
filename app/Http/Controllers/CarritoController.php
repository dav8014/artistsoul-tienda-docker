<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Producto;
use App\Models\Pedido;
use App\Models\DetallePedido;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;

class CarritoController extends Controller
{
    // Muestra la pantalla del carrito
    public function index()
    {
        $total = 0;
        $items = [];

        // 1. Si el usuario ha iniciado sesión (Base de datos)
        if (Auth::check()) {
            $pedido = Pedido::where('user_id', Auth::id())->where('estado', 'carrito')->first();
            
            if ($pedido) {
                $pedido->recalcularTotal(); // Aseguramos el precio
                foreach ($pedido->detalles as $detalle) {
                    $items[] = [
                        'id_producto' => $detalle->producto_id,
                        'producto' => $detalle->producto,
                        'cantidad' => $detalle->cantidad,
                        'precio' => $detalle->precio_unitario
                    ];
                }
                $total = $pedido->total;
            }
        } 
        // 2. Si es un invitado (Variables de Sesión)
        else {
            $carrito = session()->get('carrito', []);
            foreach ($carrito as $id => $cantidad) {
                $producto = Producto::find($id);
                if ($producto) {
                    $items[] = [
                        'id_producto' => $id,
                        'producto' => $producto,
                        'cantidad' => $cantidad,
                        'precio' => $producto->precio
                    ];
                    $total += $cantidad * $producto->precio;
                }
            }
        }

        // Enviamos los datos a React
        return Inertia::render('Carrito/Index', [
            'items' => $items,
            'total' => $total
        ]);
    }

    // Añadir, restar o eliminar productos
    public function add(Request $request)
    {
        $productoId = (int) $request->input('id_producto');
        $cantidad = (int) $request->input('cantidad', 1);
        $accion = $request->input('accion', 'sumar'); // Puede ser: sumar, decrementar, eliminar

        if (Auth::check()) {
            $pedido = Pedido::firstOrCreate(
                ['user_id' => Auth::id(), 'estado' => 'carrito'],
                ['fecha' => now(), 'total' => 0]
            );

            $producto = Producto::findOrFail($productoId);
            $detalle = DetallePedido::where('pedido_id', $pedido->id)->where('producto_id', $productoId)->first();

            if ($detalle) {
                if ($accion === 'decrementar') {
                    $detalle->cantidad--;
                    if ($detalle->cantidad <= 0) $detalle->delete(); else $detalle->save();
                } elseif ($accion === 'eliminar') {
                    $detalle->delete();
                } else {
                    $detalle->cantidad += $cantidad;
                    $detalle->save();
                }
            } else {
                if ($accion !== 'decrementar' && $accion !== 'eliminar') {
                    DetallePedido::create([
                        'pedido_id' => $pedido->id, 'producto_id' => $productoId,
                        'cantidad' => $cantidad, 'precio_unitario' => $producto->precio
                    ]);
                }
            }
            $pedido->refresh();
            $pedido->recalcularTotal();
        } else {
            $carrito = session()->get('carrito', []);

            if ($accion === 'decrementar') {
                if (isset($carrito[$productoId])) {
                    $carrito[$productoId]--;
                    if ($carrito[$productoId] <= 0) unset($carrito[$productoId]);
                }
            } elseif ($accion === 'eliminar') {
                unset($carrito[$productoId]);
            } else {
                if (!isset($carrito[$productoId])) $carrito[$productoId] = 0;
                $carrito[$productoId] += $cantidad;
            }
            session()->put('carrito', $carrito);
        }

        // Magia de Inertia: Regresa a la página anterior sin recargar el navegador
        return redirect()->back();
    }

public function vaciar()
    {
        if (\Illuminate\Support\Facades\Auth::check()) {
            
            // Buscamos el carrito actual del usuario
            $pedido = \App\Models\Pedido::where('user_id', \Illuminate\Support\Facades\Auth::id())
                            ->where('estado', 'carrito')
                            ->first();

            if ($pedido) {
                // ¡LA MAGIA ESTÁ AQUÍ! 
                // En lugar de borrarlo (delete), lo marcamos como pagado/completado.
                // Así se guarda en la base de datos como una venta real.
                $pedido->estado = 'completado'; 
                $pedido->fecha = now(); // Actualizamos la fecha a la de la compra
                $pedido->save();
            }
        } else {
            // Si es un invitado (sin login), limpiamos la sesión
            session()->forget('carrito');
        }

        return redirect()->back();
    }
}