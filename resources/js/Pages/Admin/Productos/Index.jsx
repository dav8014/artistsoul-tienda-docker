import React from 'react';
// Línea 2 aproximadamente: Añade 'router' a la lista
import { Head, Link, usePage, router } from '@inertiajs/react';
import '../../../../css/tienda.css'; // Ajusta la ruta de tu CSS si es necesario

export default function AdminProductos({ productos = [] }) {
    const { auth } = usePage().props;

    // --- NUEVA FUNCIÓN PARA BORRAR ---
    const eliminarProducto = (id) => {
        if (confirm('⚠️ ¿Estás seguro de que quieres eliminar esta camiseta? Esta acción no se puede deshacer.')) {
            // Enviamos la orden de destrucción a Laravel
            router.delete(route('admin.productos.destroy', id), {
                preserveScroll: true // Para que la pantalla no salte hacia arriba al borrar
            });
        }
    }

    return (
        <div className="admin-layout">
            <Head title="ArtistSoul - Admin Panel" />

            {/* BARRA LATERAL (SIDEBAR) */}
            <aside className="admin-sidebar">
                <Link href="/" className="admin-logo">ARTISTSOUL</Link>
                
                <nav className="admin-nav">
                    {/* El enlace activo se pinta de naranja */}
                    <Link href="#" className="admin-nav-link active">
                        <span>👕</span> Productos
                    </Link>
                    <Link href="#" className="admin-nav-link">
                        <span>🛒</span> Pedidos
                    </Link>
                </nav>

                {/* Botón de volver a la tienda abajo del todo */}
                <div style={{ marginTop: 'auto' }}>
                    <Link href="/" className="admin-nav-link" style={{ color: '#ff6600' }}>
                        <span>←</span> Volver a la Tienda
                    </Link>
                </div>
            </aside>

            {/* CONTENIDO PRINCIPAL (TABLA) */}
            <main className="admin-main">
                <div className="admin-header">
                    <div>
                        <h1 className="admin-title">PRODUCTOS</h1>
                        <p style={{ color: 'var(--text-muted)', margin: '5px 0 0 0' }}>Gestiona tu inventario y añade nuevas colecciones.</p>
                    </div>
                    
                    <Link href={route('admin.productos.create')} className="btn-admin-primary">
                        + NUEVO PRODUCTO
                    </Link>
                </div>

                <div className="admin-table-container">
                    <table className="admin-table">
                        <thead>
                            <tr>
                                <th>PRODUCTO</th>
                                <th>PRECIO</th>
                                <th>STOCK</th>
                                <th>ESTADO</th>
                                <th>ACCIONES</th>
                            </tr>
                        </thead>
                        <tbody>
                            {productos.map((producto) => (
                                <tr key={producto.id}>
                                    <td>
                                        <div className="admin-product-info">
                                            <img 
                                                src={`/storage/productos/${producto.imagen}`} 
                                                alt={producto.nombre} 
                                                className="admin-product-img" 
                                            />
                                            <span style={{ fontWeight: 'bold', letterSpacing: '1px' }}>
                                                {producto.nombre}
                                            </span>
                                        </div>
                                    </td>
                                    <td style={{ fontFamily: 'var(--font-display)', fontSize: '1.2rem' }}>
                                        ${producto.precio}
                                    </td>
                                    <td>
                                        {/* Puedes cambiar esto por tu variable de stock real si la tienes */}
                                        <span style={{ color: 'var(--text-muted)' }}>Disponible</span>
                                    </td>
                                    <td>
                                        {/* Etiqueta de estado como en tu referencia */}
                                        <span style={{ background: 'rgba(255,102,0,0.1)', color: '#ff6600', padding: '5px 10px', borderRadius: '4px', fontSize: '0.8rem', fontWeight: 'bold' }}>
                                            Activo
                                        </span>
                                    </td>
                                    <td>
                                        <Link 
                                            href={route('admin.productos.edit', producto.id)} 
                                            className="btn-admin-action" 
                                            style={{ textDecoration: 'none', display: 'inline-block' }}
                                        >
                                            Editar
                                        </Link>                                        
                                        
                                        <button 
                                            onClick={() => eliminarProducto(producto.id)} 
                                            className="btn-admin-action btn-admin-danger"
                                        >
                                            Borrar
                                        </button>
                                    </td>
                                </tr>
                            ))}

                            {/* Mensaje si no hay productos */}
                            {productos.length === 0 && (
                                <tr>
                                    <td colSpan="5" style={{ textAlign: 'center', padding: '40px', color: 'var(--text-muted)' }}>
                                        No hay productos registrados.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </main>
        </div>
    );
}