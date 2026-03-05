<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Symfony\Component\HttpFoundation\Response;

class AdminMiddleware
{
    public function handle(Request $request, Closure $next): Response
    {
        // Si el usuario está logueado y su columna is_admin es true (1), le dejamos pasar
        if (Auth::check() && Auth::user()->is_admin) {
            return $next($request);
        }

        // Si es un cliente normal o un invitado, lo devolvemos a la tienda de una patada
        return redirect()->route('home');
    }
}