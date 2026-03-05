# Usamos una imagen oficial de PHP con Apache incluido
FROM php:8.2-apache

# 1. Instalamos dependencias del sistema, Node.js (para React/Vite) y zip
RUN apt-get update && apt-get install -y \
    git \
    curl \
    libpng-dev \
    libonig-dev \
    libxml2-dev \
    zip \
    unzip \
    nodejs \
    npm

# Limpiamos caché para que el contenedor pese menos
RUN apt-get clean && rm -rf /var/lib/apt/lists/*

# 2. Instalamos las extensiones de PHP que Laravel necesita para funcionar
RUN docker-php-ext-install pdo_mysql mbstring exif pcntl bcmath gd

# 3. Habilitamos mod_rewrite de Apache (Vital para que funcionen las rutas de Laravel)
RUN a2enmod rewrite

# 4. Cambiamos la carpeta raíz de Apache a la carpeta "public" de Laravel
ENV APACHE_DOCUMENT_ROOT /var/www/html/public
RUN sed -ri -e 's!/var/www/html!${APACHE_DOCUMENT_ROOT}!g' /etc/apache2/sites-available/*.conf
RUN sed -ri -e 's!/var/www/!${APACHE_DOCUMENT_ROOT}!g' /etc/apache2/apache2.conf /etc/apache2/conf-available/*.conf

# 5. Descargamos Composer para manejar los paquetes de PHP
COPY --from=composer:latest /usr/bin/composer /usr/bin/composer

# Nos situamos en la carpeta de trabajo
WORKDIR /var/www/html