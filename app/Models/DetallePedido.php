<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class DetallePedido extends Model
{
    protected $fillable = ['pedido_id', 'producto_id', 'cantidad', 'precio_unitario'];

    // A qué pedido pertenece esta línea
    public function pedido()
    {
        return $this->belongsTo(Pedido::class);
    }

    // Qué producto es el que se está comprando
    public function producto()
    {
        return $this->belongsTo(Producto::class);
    }
}