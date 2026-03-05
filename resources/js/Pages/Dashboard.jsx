import React from 'react';
import { Head, Link, usePage } from '@inertiajs/react';
import Navbar from '../Components/Navbar';
import '../../css/tienda.css';

export default function Dashboard() {
    const { auth } = usePage().props;

    return (
        <div style={{ minHeight: '100vh', background: 'var(--bg-slate)' }}>
            <Head title="ArtistSoul - Panel de Cliente" />

            <Navbar customStyle={{ position: 'relative', background: 'rgba(0,0,0,0.1)', padding: '20px 60px' }} />

            <div className="dashboard-container">
                <div className="dashboard-card">
                    <p style={{ color: '#ff6600', fontSize: '0.9rem', letterSpacing: '2px', margin: '0 0 10px 0' }}>// IDENTIFICACIÓN CONFIRMADA</p>
                    <h1 className="dashboard-header">HOLA, {auth.user.name}</h1>
                    <p className="dashboard-text">Bienvenido a tu base de operaciones. ¿Qué quieres hacer hoy?</p>

                    <div className="dashboard-grid">
                        <Link href="/" className="btn-panel primary">
                            <span>VER CATÁLOGO</span>
                            <span>&gt;</span>
                        </Link>
                        
                        <Link href={route('carrito')} className="btn-panel">
                            <span>VER MI CARRITO</span>
                            <span>🛒</span>
                        </Link>

                        {/* Este botón SOLO aparecerá si el usuario es Administrador */}
                        {auth.user?.is_admin === 1 && (
                            <Link href={route('admin.dashboard')} className="btn-panel" style={{ borderColor: '#ff6600', color: '#ff6600' }}>
                                <span>PANEL DE ADMIN</span>
                                <span>⚙️</span>
                            </Link>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}