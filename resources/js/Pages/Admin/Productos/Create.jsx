import React from 'react';
import { Head, Link, useForm, usePage } from '@inertiajs/react';
import '../../../../css/tienda.css'; // Asegúrate de que la ruta al CSS es la correcta

export default function CreateProducto() {
    // 1. Inicializamos el formulario completamente vacío
    const { data, setData, post, processing, errors } = useForm({
        nombre: '',
        descripcion: '',
        precio: '',
        imagen: null, 
    });

    const submit = (e) => {
        e.preventDefault();
        // 2. Enviamos los datos directamente a la ruta de guardado que tienes en web.php
        post('/admin/productos');
    };

    return (
        <div className="admin-layout">
            <Head title="Añadir Nueva Camiseta" />

            {/* SIDEBAR LIMPIO */}
            <aside className="admin-sidebar">
                <Link href="/" className="admin-logo">ARTISTSOUL</Link>
                
                <nav className="admin-nav">
                    <Link href="/admin/productos" className="admin-nav-link active">
                        <span>👕</span> Productos
                    </Link>
                </nav>

                <div style={{ marginTop: 'auto' }}>
                    <Link href="/" className="admin-nav-link" style={{ color: '#ff6600' }}>
                        <span>←</span> Volver a la Tienda
                    </Link>
                </div>
            </aside>

            {/* CONTENIDO PRINCIPAL */}
            <main className="admin-main">
                {/* CABECERA CON BOTÓN DE VOLVER */}
                <div className="admin-header">
                    <div>
                        <h1 className="admin-title">NUEVA CAMISETA</h1>
                        <p style={{ color: 'var(--text-muted)', margin: '5px 0 0 0' }}>Sube un nuevo diseño exclusivo a tu catálogo.</p>
                    </div>
                    
                    {/* EL BOTÓN DE VOLVER ATRÁS */}
                    <Link href="/admin/productos" className="btn-admin-action" style={{ textDecoration: 'none' }}>
                        ← VOLVER AL CATÁLOGO
                    </Link>
                </div>

                {/* FORMULARIO OSCURO Y PREMIUM */}
                <div className="admin-form-container">
                    <form onSubmit={submit} encType="multipart/form-data">
                        
                        <div className="admin-form-group">
                            <label className="admin-form-label">Nombre de la Camiseta</label>
                            <input 
                                type="text" 
                                className="admin-form-input" 
                                value={data.nombre} 
                                onChange={e => setData('nombre', e.target.value)} 
                                placeholder="Ej: Camiseta Myke Towers Edición Limitada"
                                required 
                            />
                            {errors.nombre && <span style={{ color: '#ff4444', fontSize: '0.8rem' }}>{errors.nombre}</span>}
                        </div>

                        <div className="admin-form-group">
                            <label className="admin-form-label">Descripción</label>
                            <textarea 
                                className="admin-form-textarea" 
                                rows="4" 
                                value={data.descripcion} 
                                onChange={e => setData('descripcion', e.target.value)} 
                                placeholder="Detalles sobre el corte, el material y la inspiración del diseño..."
                                required 
                            />
                            {errors.descripcion && <span style={{ color: '#ff4444', fontSize: '0.8rem' }}>{errors.descripcion}</span>}
                        </div>

                        <div className="admin-form-group">
                            <label className="admin-form-label">Precio ($)</label>
                            <input 
                                type="number" 
                                step="0.01" 
                                className="admin-form-input" 
                                value={data.precio} 
                                onChange={e => setData('precio', e.target.value)} 
                                style={{ maxWidth: '200px' }}
                                placeholder="Ej: 35.00"
                                required 
                            />
                            {errors.precio && <span style={{ color: '#ff4444', fontSize: '0.8rem' }}>{errors.precio}</span>}
                        </div>

                        {/* CASILLA DE STOCK */}
<div className="mb-4">
    <label className="block text-gray-300 text-sm font-bold mb-2">
        STOCK (UNIDADES)
    </label>
    <input
        type="number"
        className="w-full bg-slate-700 text-white rounded border border-slate-600 p-2"
        value={data.stock}
        onChange={e => setData('stock', e.target.value)}
        placeholder="Ej: 50"
    />
    {/* Aquí mostraremos el error si Laravel se queja */}
    {errors.stock && <div className="text-red-500 text-sm mt-1">{errors.stock}</div>}
</div>

                        {/* SECCIÓN DE IMAGEN */}
                        <div className="admin-form-group" style={{ marginTop: '40px', paddingTop: '30px', borderTop: '1px solid rgba(255,255,255,0.05)' }}>
                            <label className="admin-form-label">Subir Foto Principal</label>
                            <div className="admin-file-upload">
                                <input 
                                    type="file" 
                                    accept="image/*" 
                                    onChange={e => setData('imagen', e.target.files[0])} 
                                    style={{ width: '100%' }}
                                    required
                                />
                                <p style={{ margin: '10px 0 0 0', fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                                    Usa imágenes en formato PNG sin fondo para que se integren bien con la tienda.
                                </p>
                            </div>
                            {errors.imagen && <span style={{ color: '#ff4444', fontSize: '0.8rem' }}>{errors.imagen}</span>}
                        </div>

                        <div style={{ marginTop: '40px', display: 'flex', gap: '15px' }}>
                            <button type="submit" className="btn-admin-primary" disabled={processing} style={{ width: '100%' }}>
                                {processing ? 'CREANDO...' : 'GUARDAR PRODUCTO'}
                            </button>
                        </div>

                    </form>
                </div>
            </main>
        </div>
    );
}