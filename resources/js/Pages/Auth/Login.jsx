import React from 'react';
import { Head, Link, useForm } from '@inertiajs/react';
import '../../../css/tienda.css'; 

export default function Login() {
    const { data, setData, post, processing, errors } = useForm({
        email: '',
        password: '',
        remember: false,
    });

    const submit = (e) => {
        e.preventDefault();
        post(route('login'));
    };

    return (
        <div className="auth-layout">
            <Head title="ArtistSoul - Login" />

            {/* MITAD IZQUIERDA (Imagen urbana) */}
            <div className="auth-image">
                <div className="auth-image-overlay">
                    <Link href="/" style={{ color: 'white', textDecoration: 'none', fontFamily: 'var(--font-display)', fontSize: '2.5rem' }}>ARTISTSOUL</Link>
                    <div style={{ color: 'white', maxWidth: '400px' }}>
                        <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '3rem', margin: 0 }}>NEW DROPS</h2>
                        <p style={{ color: '#ccc', fontSize: '1.2rem' }}>Inicia sesión y accede a contenido exclusivo antes que nadie.</p>
                    </div>
                </div>
            </div>

            {/* MITAD DERECHA (Formulario de tu foto de referencia) */}
            <div className="auth-content">
                <div className="auth-form-box">
                    <h1 className="auth-title">HOLA DE NUEVO</h1>
                    <p className="auth-subtitle">Bienvenido a ARTISTSOUL</p>

                    <form onSubmit={submit}>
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

                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px', fontSize: '0.9rem' }}>
                            <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', margin: 0 }}>
                                <input type="checkbox" name="remember" checked={data.remember} onChange={(e) => setData('remember', e.target.checked)} style={{ width: 'auto' }} />
                                <span>Recordarme</span>
                            </label>
                            <span style={{ color: '#ff6600', cursor: 'pointer' }}>¿Olvidaste la contraseña?</span>
                        </div>

                        <button type="submit" className="btn-auth" disabled={processing}>
                            {processing ? 'ENTRANDO...' : 'LOGIN'}
                        </button>
                    </form>

                    <div className="auth-divider">
                        <span>o</span>
                    </div>

                    <button className="btn-google">
                        {/* Logo SVG de Google */}
                        <svg width="18" height="18" viewBox="0 0 24 24"><path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/><path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/><path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/><path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/></svg>
                        Continuar con Google
                    </button>

                    <p style={{ textAlign: 'center', marginTop: '40px', color: 'var(--text-muted)' }}>
                        ¿No tienes una cuenta? <Link href={route('register')} style={{ color: '#ff6600', textDecoration: 'none', fontWeight: 'bold' }}>Regístrate</Link>
                    </p>
                </div>
            </div>
        </div>
    );
}