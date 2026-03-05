import React from 'react';
import { Head, Link, useForm } from '@inertiajs/react';
import '../../../css/tienda.css';

export default function Register() {
    const { data, setData, post, processing, errors } = useForm({
        name: '',
        email: '',
        password: '',
        password_confirmation: '',
    });

    const submit = (e) => {
        e.preventDefault();
        post(route('register'));
    };

    return (
        <div className="auth-layout">
            <Head title="ArtistSoul - Registro" />

            <div className="auth-image">
                <div className="auth-image-overlay">
                    <Link href="/" style={{ color: 'white', textDecoration: 'none', fontFamily: 'var(--font-display)', fontSize: '2.5rem' }}>ARTISTSOUL</Link>
                    <div style={{ color: 'white', maxWidth: '400px' }}>
                        <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '3rem', margin: 0 }}>ÚNETE AL CLUB</h2>
                        <p style={{ color: '#ccc', fontSize: '1.2rem' }}>Crea tu cuenta y empieza a armar tu estilo hoy mismo.</p>
                    </div>
                </div>
            </div>

            <div className="auth-content">
                <div className="auth-form-box">
                    <h1 className="auth-title">CREAR CUENTA</h1>
                    <p className="auth-subtitle">Ingresa tus datos para registrarte</p>

                    <form onSubmit={submit}>
                        <div className="form-group">
                            <label>Nombre completo</label>
                            <input
                                type="text"
                                name="name"
                                value={data.name}
                                onChange={(e) => setData('name', e.target.value)}
                                placeholder="Tu nombre"
                                required
                            />
                            {errors.name && <div style={{ color: '#ff6600', fontSize: '0.8rem', marginTop: '5px' }}>{errors.name}</div>}
                        </div>

                        <div className="form-group">
                            <label>Email</label>
                            <input
                                type="email"
                                name="email"
                                value={data.email}
                                onChange={(e) => setData('email', e.target.value)}
                                placeholder="tu@correo.com"
                                required
                            />
                            {errors.email && <div style={{ color: '#ff6600', fontSize: '0.8rem', marginTop: '5px' }}>{errors.email}</div>}
                        </div>

                        <div className="form-group">
                            <label>Contraseña</label>
                            <input
                                type="password"
                                name="password"
                                value={data.password}
                                onChange={(e) => setData('password', e.target.value)}
                                placeholder="••••••••"
                                required
                            />
                            {errors.password && <div style={{ color: '#ff6600', fontSize: '0.8rem', marginTop: '5px' }}>{errors.password}</div>}
                        </div>

                        <div className="form-group">
                            <label>Confirmar Contraseña</label>
                            <input
                                type="password"
                                name="password_confirmation"
                                value={data.password_confirmation}
                                onChange={(e) => setData('password_confirmation', e.target.value)}
                                placeholder="••••••••"
                                required
                            />
                        </div>

                        <button type="submit" className="btn-auth" style={{ marginTop: '20px' }} disabled={processing}>
                            {processing ? 'CREANDO...' : 'REGISTRARSE'}
                        </button>
                    </form>

                    <p style={{ textAlign: 'center', marginTop: '30px', color: 'var(--text-muted)' }}>
                        ¿Ya tienes cuenta? <Link href={route('login')} style={{ color: '#ff6600', textDecoration: 'none', fontWeight: 'bold' }}>Inicia sesión</Link>
                    </p>
                </div>
            </div>
        </div>
    );
}