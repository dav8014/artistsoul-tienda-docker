<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Producto;

class ProductoSeeder extends Seeder
{
    public function run(): void
    {
        $productos = [
            ['nombre' => 'Camiseta Anuel AA - RHLM', 'descripcion' => 'Camiseta oficial Real Hasta La Muerte.', 'precio' => 35.00, 'stock' => 100, 'imagen' => 'anuel_rhlm.jpg'],
            ['nombre' => 'Camiseta Bad Bunny - Nadie Sabe', 'descripcion' => 'Merch oficial del álbum Nadie Sabe.', 'precio' => 40.00, 'stock' => 150, 'imagen' => 'badbunny_ns.jpg'],
            ['nombre' => 'Camiseta Eladio Carrión', 'descripcion' => 'Camiseta negra Sauce Boyz.', 'precio' => 30.00, 'stock' => 80, 'imagen' => 'eladio_sauce.jpg'],
            ['nombre' => 'Camiseta Luar La L', 'descripcion' => 'Edición limitada Los G4.', 'precio' => 32.00, 'stock' => 50, 'imagen' => 'luar_lal.jpg'],
            ['nombre' => 'Camiseta 21 Savage', 'descripcion' => 'Diseño dark con la daga.', 'precio' => 35.00, 'stock' => 60, 'imagen' => '21savage.jpg'],
            ['nombre' => 'Camiseta Drake - OVO', 'descripcion' => 'Camiseta October Very Own.', 'precio' => 45.00, 'stock' => 90, 'imagen' => 'drake_ovo.jpg'],
            ['nombre' => 'Camiseta Clarent', 'descripcion' => 'Diseño exclusivo Clarent.', 'precio' => 28.00, 'stock' => 30, 'imagen' => 'clarent.jpg'],
            ['nombre' => 'Camiseta Hades66', 'descripcion' => 'Camiseta de Drill boricua.', 'precio' => 30.00, 'stock' => 45, 'imagen' => 'hades66.jpg'],
            ['nombre' => 'Camiseta Myke Towers', 'descripcion' => 'Camiseta blanca Young Kingz.', 'precio' => 30.00, 'stock' => 70, 'imagen' => 'myke_towers.jpg'],
        ];

        foreach ($productos as $prod) {
            Producto::create($prod);
        }
    }
}