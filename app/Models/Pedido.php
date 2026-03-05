<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Pedido extends Model
{
    protected $fillable = ['user_id', 'estado', 'total', 'fecha'];

    // Un pedido tiene muchas líneas de detalle
    public function detalles()
    {
        return $this->hasMany(DetallePedido::class);
    }

    // Función inteligente para recalcular el precio total
    public function recalcularTotal()
    {
        $total = 0;
        foreach ($this->detalles as $detalle) {
            $total += $detalle->cantidad * $detalle->precio_unitario;
        }
        $this->total = $total;
        $this->save();
    }

    
}