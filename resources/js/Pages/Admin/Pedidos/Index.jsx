import React from 'react';
import { Head, Link, usePage } from '@inertiajs/react';
import '../../../../css/tienda.css'; 

export default function AdminPedidos({ pedidos = [] }) {
    const { auth } = usePage().props;

    return (
        <div className="admin-layout">
            <Head title="ArtistSoul - Pedidos" />

            {/* BARRA LATERAL (SIDEBAR) */}
            <aside className="admin-sidebar">
                <Link href="/" className="admin-logo">ARTISTSOUL</Link>
                
                <nav className="admin-nav">
                    <Link href="/admin/productos" className="admin-nav-link">
                        <span>👕</span> Productos
                    </Link>
                    <Link href="/admin/pedidos" className="admin-nav-link active">
                        <span>🛒</span> Pedidos
                    </Link>
                </nav>

                <div style={{ marginTop: 'auto' }}>
                    <Link href="/" className="admin-nav-link" style={{ color: '#ff6600' }}>
                        <span>←</span> Volver a la Tienda
                    </Link>
                </div>
            </aside>

            {/* CONTENIDO PRINCIPAL (TABLA DE PEDIDOS) */}
            <main className="admin-main">
                <div className="admin-header">
                    <div>
                        <h1 className="admin-title">PEDIDOS</h1>
                        <p style={{ color: 'var(--text-muted)', margin: '5px 0 0 0' }}>Gestiona las compras realizadas por tus clientes.</p>
                    </div>
                </div>

                <div className="admin-table-container">
                    <table className="admin-table">
                        <thead>
                            <tr>
                                <th>ID PEDIDO</th>
                                <th>CLIENTE</th>
                                <th>FECHA</th>
                                <th>TOTAL</th>
                                <th>ESTADO</th>
                                <th>ACCIONES</th>
                            </tr>
                        </thead>
                        <tbody>
                            {pedidos.map((pedido) => (
                                <tr key={pedido.id}>
                                    <td style={{ fontWeight: 'bold', color: '#ff6600' }}>
                                        #{pedido.id.toString().padStart(5, '0')}
                                    </td>
                                    <td>
                                        <div style={{ display: 'flex', flexDirection: 'column' }}>
                                            <span style={{ fontWeight: 'bold' }}>{pedido.user ? pedido.user.name : 'Usuario Eliminado'}</span>
                                            <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{pedido.user ? pedido.user.email : ''}</span>
                                        </div>
                                    </td>
                                    <td style={{ color: 'var(--text-muted)' }}>
                                        {new Date(pedido.fecha).toLocaleDateString()}
                                    </td>
                                    <td style={{ fontFamily: 'var(--font-display)', fontSize: '1.2rem' }}>
                                        ${pedido.total}
                                    </td>
                                    <td>
                                        <span style={{ background: pedido.estado === 'completado' ? 'rgba(52, 168, 83, 0.1)' : 'rgba(255,102,0,0.1)', color: pedido.estado === 'completado' ? '#34A853' : '#ff6600', padding: '5px 10px', borderRadius: '4px', fontSize: '0.8rem', fontWeight: 'bold', textTransform: 'uppercase' }}>
                                            {pedido.estado}
                                        </span>
                                    </td>
                                    <td>
                                        <button className="btn-admin-action">Ver Detalles</button>
                                    </td>
                                </tr>
                            ))}

                            {pedidos.length === 0 && (
                                <tr>
                                    <td colSpan="6" style={{ textAlign: 'center', padding: '40px', color: 'var(--text-muted)' }}>
                                        Aún no hay pedidos registrados.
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