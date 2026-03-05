import React from 'react';
import { Head, Link, usePage } from '@inertiajs/react';
import Navbar from '../../Components/Navbar'; // Asegúrate de que la ruta sea correcta según tus carpetas
import '../../../css/tienda.css';

export default function AdminDashboard() {
    const { auth } = usePage().props;

    return (
        <div style={{ minHeight: '100vh', background: 'var(--bg-slate)' }}>
            <Head title="ArtistSoul - Command Center" />

            <Navbar customStyle={{ position: 'relative', background: 'rgba(0,0,0,0.1)', padding: '20px 60px' }} />

            <div className="dashboard-container">
                <div className="dashboard-card" style={{ borderTop: '4px solid #ff6600' }}>
                    <p style={{ color: '#ff6600', fontSize: '0.9rem', letterSpacing: '2px', margin: '0 0 10px 0' }}>// ACCESO RESTRINGIDO: NIVEL ADMIN</p>
                    <h1 className="dashboard-header">COMMAND CENTER</h1>
                    <p className="dashboard-text">Gestión de inventario, ventas y configuración general.</p>

                    <div className="dashboard-grid">
                        {/* Enlace directo sin usar la función route() para evitar errores */}
                        <Link href="/admin/productos" className="btn-panel primary">
                            <span>GESTIONAR PRODUCTOS</span>
                            <span>📦</span>
                        </Link>
                        
                        <div className="btn-panel">
                            <span>VER VENTAS / PEDIDOS</span>
                            <span>📊</span>
                        </div>

                        <div className="btn-panel">
                            <span>GESTIÓN DE USUARIOS</span>
                            <span>👥</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}