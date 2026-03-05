<p align="center"><a href="https://laravel.com" target="_blank"><img src="https://raw.githubusercontent.com/laravel/art/master/logo-lockup/5%20SVG/2%20CMYK/1%20Full%20Color/laravel-logolockup-cmyk-red.svg" width="400" alt="Laravel Logo"></a></p>

<p align="center">
<a href="https://github.com/laravel/framework/actions"><img src="https://github.com/laravel/framework/workflows/tests/badge.svg" alt="Build Status"></a>
<a href="https://packagist.org/packages/laravel/framework"><img src="https://img.shields.io/packagist/dt/laravel/framework" alt="Total Downloads"></a>
<a href="https://packagist.org/packages/laravel/framework"><img src="https://img.shields.io/packagist/v/laravel/framework" alt="Latest Stable Version"></a>
<a href="https://packagist.org/packages/laravel/framework"><img src="https://img.shields.io/packagist/l/laravel/framework" alt="License"></a>
</p>

# ArtistSoul Store (Laravel + React + Inertia.js)

Tienda en línea estilo "streetwear" creada con **Laravel 11**, **Inertia.js** y **React**, desplegada dentro de un entorno Docker. El frontend utiliza CSS personalizado y Tailwind en combinación con animaciones de `framer-motion` para ofrecer una experiencia inmersiva y responsiva.

Este README explica cómo preparar y ejecutar el proyecto en desarrollo, cómo estructurar código y dónde encontrar recursos importantes.

## 🧾 Características principales

- Catálogo de productos con filtros y ordenamientos dinámicos.
- Carrito de compras con manejo de cantidades y proceso de compra simulado.
- Panel de administración con CRUD de productos y pedidos.
- Sistema de autenticación (login, registro, recuperación de contraseña) en modo oscuro.
- Interfaz responsiva y animaciones modernas (Framer Motion).
- Dockerizado para facilidad de despliegue en cualquier plataforma.

## 🚀 Requerimientos

- [Docker](https://www.docker.com/get-started) & [Docker Compose](https://docs.docker.com/compose/)
- Node.js (v18+ recomendado) / npm
- Composer

> En Windows puedes usar [Laravel Sail](https://laravel.com/docs/11.x/sail) como envoltorio de Docker o ejecutar `docker-compose` directamente.

## 🛠 Instalación y puesta en marcha

1. Clona el repositorio:
   ```bash
   git clone <repo-url> tienda_laravel_docker
   cd tienda_laravel_docker
   ```
2. Instala dependencias de PHP:
   ```bash
   composer install
   ```
3. Copia el entorno y ajusta variables:
   ```bash
   cp .env.example .env
   # editar .env según tu configuración (DB, MAIL, etc.)
   ```
4. Genera la clave de la aplicación:
   ```bash
   php artisan key:generate
   ```
5. Levanta los contenedores Docker:
   ```bash
   ./vendor/bin/sail up -d       # o docker-compose up -d
   ```
6. Ejecuta migraciones y seeders:
   ```bash
   ./vendor/bin/sail artisan migrate --seed
   ```
7. Instala dependencias de Node y genera assets:
   ```bash
   npm install
   npm run dev      # modo desarrollo
   ```

> Si usas Sail, anteponer `./vendor/bin/sail` a los comandos PHP/Node.

## 🧩 Estructura del proyecto

- `app/` – controladores, modelos, providers.
- `resources/js/Pages` – componentes Inertia/React por ruta.
- `resources/js/Components` – componentes reutilizables (Navbar, Footer, etc.).
- `resources/css/tienda.css` – estilos globales personalizados.
- `routes/` – definición de rutas web, auth, consola.
- `database/migrations` y `seeders` – esquema y datos iniciales.
- `tests/` – pruebas de unidad y de características.

## 📦 Desarrollo frontend

La parte React se construye con Vite. Los comandos principales:

```bash
npm run dev      # servidor de desarrollo con HMR
npm run build    # empaqueta para producción
```

Los cambios en `.jsx` o `.css` se reflejarán automáticamente en el navegador.

## 🧪 Pruebas

Ejecuta la suite de PHPUnit mediante

```bash
./vendor/bin/sail artisan test
```

Se incluyen pruebas de perfil y autenticación como ejemplo.

## 📌 Consejos de despliegue

- Para producción optimiza assets (`npm run build`) y ejecuta `php artisan migrate --force`.
- Usa `docker-compose -f docker-compose.prod.yml` con variables ajustadas.
- Asegúrate de configurar un servidor web (Nginx/Apache) que apunte a `public/`.

## 🛡 Seguridad

- Las credenciales sensibles deben manejarse con variables de entorno.
- Revisa las migraciones y seeders antes de ejecutar en producción.

## 📚 Recursos adicionales

- [Documentación Laravel 11](https://laravel.com/docs/11.x)
- [Inertia.js docs](https://inertiajs.com)
- [Framer Motion](https://www.framer.com/motion)
- [Tailwind CSS](https://tailwindcss.com)

## 🧑‍🤝‍🧑 Contribuciones

Cualquier mejora o corrección de bugs es bienvenida. Haz un fork y PR o contáctame.

---

© 2026 ArtistSoul. Proyecto de demostración desarrollado con ❤️ sobre Laravel.

