<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Pedido;
use App\Models\Producto;
use Inertia\Inertia;
use Illuminate\Support\Facades\Storage;

class AdminController extends Controller
{
    // 1. El Dashboard principal
    public function index()
    {
        $totalPedidos = Pedido::count();
        $totalProductos = Producto::count();

        return Inertia::render('Admin/Dashboard', [
            'totalPedidos' => $totalPedidos,
            'totalProductos' => $totalProductos
        ]);
    }

    // 2. Ver la lista de productos
    public function productos()
    {
        // Traemos todos los productos ordenados por el último añadido
        $productos = Producto::orderBy('id', 'desc')->get();
        return Inertia::render('Admin/Productos/Index', ['productos' => $productos]);
    }

    // 3. Ver el formulario para crear un producto
    public function createProducto()
    {
        return Inertia::render('Admin/Productos/Create');
    }

    // 4. Guardar el producto y la foto
    public function storeProducto(\Illuminate\Http\Request $request)
    {
        // 1. Validamos que el formulario traiga todo lo necesario (la imagen aquí es obligatoria)
        $request->validate([
            'nombre' => 'required|string|max:255',
            'descripcion' => 'required|string',
            'precio' => 'required|numeric',
            'stock' => 'required|integer',
            'imagen' => 'required|image|mimes:jpeg,png,jpg,webp|max:2048'
        ]);

        // 2. Creamos una NUEVA camiseta en blanco
        $producto = new \App\Models\Producto();
        $producto->nombre = $request->nombre;
        $producto->descripcion = $request->descripcion;
        $producto->precio = $request->precio;

        // 3. Procesamos y guardamos la foto que acaba de subir
if ($request->hasFile('imagen')) {
    // A. Atrapamos el archivo en una variable
    $file = $request->file('imagen');
    
    // B. PRIMERO creamos el nombre del archivo
    $filename = time() . '_' . $file->getClientOriginalName();
    
    // C. SEGUNDO guardamos el archivo con ese nombre que acabamos de crear
    $file->storeAs('productos', $filename, 'public');
    
    // D. Guardamos el nombre en el producto para la base de datos
    $producto->imagen = $filename; 
}

        // 4. GUARDAMOS EN LA BASE DE DATOS
        $producto->save();

        // 5. Devolvemos al usuario a la lista de productos
        return redirect('/admin/productos');
    }

    // 5. Borrar el producto y su foto
    public function destroyProducto($id)
    {
        $producto = Producto::findOrFail($id);

        // Si el producto tiene imagen, la borramos físicamente del servidor
        if ($producto->imagen) {
            $rutaFoto = 'productos/' . $producto->imagen;
            if (Storage::disk('public')->exists($rutaFoto)) {
                Storage::disk('public')->delete($rutaFoto);
            }
        }

        // Borramos el registro de la base de datos
        $producto->delete();

        // Recargamos la tabla
        return redirect()->route('admin.productos');
    }

    // 6. Mostrar el formulario de edición con los datos rellenados
    public function editProducto($id)
    {
        $producto = Producto::findOrFail($id);
        
        return Inertia::render('Admin/Productos/Edit', [
            'producto' => $producto
        ]);
    }

    // 7. Guardar los cambios en la base de datos
    public function updateProducto(\Illuminate\Http\Request $request, $id)
    {
        // 1. Validamos que nos envíen lo mínimo necesario
        $request->validate([
            'nombre' => 'required|string|max:255',
            'descripcion' => 'required|string',
            'precio' => 'required|numeric',
            'stock' => 'required|integer',
            'imagen' => 'nullable|image|mimes:jpeg,png,jpg,webp|max:2048' // Opcional
        ]);

        // 2. Buscamos la camiseta en la base de datos
        $producto = \App\Models\Producto::findOrFail($id);

        // 3. Actualizamos los textos y el precio
        $producto->nombre = $request->nombre;
        $producto->descripcion = $request->descripcion;
        $producto->precio = $request->precio;

// 4. Si el usuario ha subido una foto nueva, la guardamos
if ($request->hasFile('imagen')) {
    // A. Primero atrapamos el archivo que nos llega
    $file = $request->file('imagen');
    
    // B. Creamos el nombre único con la fecha
    $filename = time() . '_' . $file->getClientOriginalName();
    
    // C. Guardamos la foto en el disco 'public' (para que no vaya a la carpeta privada)
    $file->storeAs('productos', $filename, 'public');
    
    // D. Actualizamos el nombre en la base de datos
    $producto->imagen = $filename;
}
        // 5. GUARDAMOS LOS CAMBIOS
        $producto->save();

        // 6. Volvemos a la tabla de productos de admin
        return redirect('/admin/productos');
    }
    

}