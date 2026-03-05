import React from 'react';
import { Link, usePage } from '@inertiajs/react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Navbar({ customStyle = {} }) {
    const { auth } = usePage().props;
    const [mobileOpen, setMobileOpen] = React.useState(false);
    const [isMobile, setIsMobile] = React.useState(false);

    const toggleMenu = () => setMobileOpen(open => !open);

    React.useEffect(() => {
        const check = () => setIsMobile(window.innerWidth < 900);
        check();
        window.addEventListener('resize', check);
        return () => window.removeEventListener('resize', check);
    }, []);

    const menuVariants = {
        open: { height: 'auto', opacity: 1 },
        closed: { height: 0, opacity: 0 }
    };

    return (
        <nav className="top-nav" style={customStyle}>
            <Link href="/" className="logo">ARTISTSOUL</Link>

            {/* hamburger for mobile */}
            <button className="mobile-menu-button" onClick={toggleMenu} aria-label="Toggle menu">
                ☰
            </button>

            <motion.div
                className="menu-links"
                initial={false}
                animate={isMobile ? (mobileOpen ? 'open' : 'closed') : 'open'}
                variants={menuVariants}
                transition={{ duration: 0.3 }}
            >
                <Link href="/">CATÁLOGO</Link>
                {auth.user?.is_admin === 1 && (
                    <span style={{marginLeft: '15px'}}>
                        | <Link href={route('admin.dashboard')} style={{color: '#ff6600', fontWeight: 'bold'}}>ADMIN</Link>
                    </span>
                )}
            </motion.div>

            <motion.div
                className="menu-links"
                style={{ display: 'flex', gap: '20px', alignItems: 'center' }}
                initial={false}
                animate={isMobile ? (mobileOpen ? 'open' : 'closed') : 'open'}
                variants={menuVariants}
                transition={{ duration: 0.3 }}
            >
                <Link href={route('carrito')} style={{ borderBottom: route().current('carrito') ? '2px solid white' : 'none' }}>CARRITO</Link>

                {/* LÓGICA DE USUARIOS: Logueado vs No Logueado */}
                {auth.user ? (
                    <div style={{ display: 'flex', gap: '15px', alignItems: 'center' }}>
                        <Link href={route('dashboard')}>{auth.user.name.toUpperCase()}</Link>
                        <span style={{ color: 'var(--text-muted)' }}>|</span>
                        <Link href={route('logout')} method="post" as="button" style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', fontFamily: 'var(--font-text)', fontSize: '0.9rem', letterSpacing: '1px', textTransform: 'uppercase', padding: 0, transition: 'color 0.3s' }} onMouseEnter={(e) => e.target.style.color = '#ff6600'} onMouseLeave={(e) => e.target.style.color = 'var(--text-muted)'}>
                            LOGOUT
                        </Link>
                    </div>
                ) : (
                    <div style={{ display: 'flex', gap: '15px', alignItems: 'center' }}>
                        <Link href={route('login')}>LOGIN</Link>
                        <span style={{ color: 'var(--text-muted)' }}>|</span>
                        <Link href={route('register')} style={{ color: '#ff6600', fontWeight: 'bold' }}>REGISTRARSE</Link>
                    </div>
                )}
            </motion.div>
        </nav>
    );
}