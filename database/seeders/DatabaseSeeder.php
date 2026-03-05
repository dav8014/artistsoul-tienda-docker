<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        // Le decimos a Laravel que ejecute nuestro seeder de productos
        $this->call([
            ProductoSeeder::class,
        ]);
    }
}