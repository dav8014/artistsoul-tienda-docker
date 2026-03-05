import React from 'react';
import { Head, Link, useForm, usePage } from '@inertiajs/react';
import '../../../../css/tienda.css';

export default function EditProducto({ producto }) {
    const { auth } = usePage().props;

    // Preparamos el formulario con los datos actuales de la camiseta
    const { data, setData, post, processing, errors } = useForm({
        nombre: producto.nombre || '',
        descripcion: producto.descripcion || '',
        precio: producto.precio || '',
        imagen: null, // Solo se llena si suben una foto nueva
        _method: 'PUT' // Magia de Laravel para actualizar datos con archivos
    });

    const submit = (e) => {
        e.preventDefault();
        // Al enviar por post con el _method: 'PUT' en data, Laravel usará la ruta Route::put
        post(`/admin/productos/${producto.id}`);
    };

    return (
        <div className="admin-layout">
            <Head title={`Editando: ${producto.nombre}`} />

            {/* SIDEBAR LIMPIO (Igual que en la tabla de productos) */}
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
                        <h1 className="admin-title">EDITAR CAMISETA</h1>
                        <p style={{ color: 'var(--text-muted)', margin: '5px 0 0 0' }}>Estás modificando: <span style={{ color: '#ff6600' }}>{producto.nombre}</span></p>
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
    {errors.stock && <div className="text-red-500 text-sm mt-1">{errors.stock}</div>}
</div>

                        {/* SECCIÓN DE IMAGEN */}
                        <div className="admin-form-group" style={{ display: 'flex', gap: '30px', alignItems: 'flex-start', marginTop: '40px', paddingTop: '30px', borderTop: '1px solid rgba(255,255,255,0.05)' }}>
                            
                            <div>
                                <label className="admin-form-label">Foto Actual</label>
                                {producto.imagen ? (
                                    <img src={`/storage/productos/${producto.imagen}`} alt={producto.nombre} className="current-image-preview" />
                                ) : (
                                    <div className="current-image-preview" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-muted)' }}>Sin foto</div>
                                )}
                            </div>

                            <div style={{ flex: 1 }}>
                                <label className="admin-form-label">Sustituir foto (Opcional)</label>
                                <div className="admin-file-upload">
                                    <input 
                                        type="file" 
                                        accept="image/*" 
                                        onChange={e => setData('imagen', e.target.files[0])} 
                                        style={{ width: '100%' }}
                                    />
                                    <p style={{ margin: '10px 0 0 0', fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                                        Si no subes nada, se mantendrá la foto original con fondo transparente.
                                    </p>
                                </div>
                                {errors.imagen && <span style={{ color: '#ff4444', fontSize: '0.8rem' }}>{errors.imagen}</span>}
                            </div>
                        </div>

                        <div style={{ marginTop: '40px', display: 'flex', gap: '15px' }}>
                            <button type="submit" className="btn-admin-primary" disabled={processing} style={{ width: '100%' }}>
                                {processing ? 'GUARDANDO...' : 'GUARDAR CAMBIOS'}
                            </button>
                        </div>

                    </form>
                </div>
            </main>
        </div>
    );
}