

import React from 'react';
import { Link } from '@inertiajs/react';
import { motion } from 'framer-motion';

export default function Footer() {
    const year = new Date().getFullYear();

    return (
        // Envolvemos el footer para asegurar que el color de fondo de la web (bg-slate) 
        // esté presente detrás de la máscara de transparencia.
        <div style={{ backgroundColor: 'var(--bg-slate)' }}> 
            <footer className="main-footer">
                <div className="footer-container">
                    {/* Columna 1: Marca */}
                <div className="footer-brand">
                    <span className="logo">ARTISTSOUL</span>
                    <p>
                        Streetwear exclusivo inspirado en la cultura urbana y el alma del artista. 
                        Calidad premium diseñada para los que no temen destacar.
                    </p>
                </div>

                {/* Columna 2: Enlaces Rápidos */}
                <div className="footer-links">
                    <h4>TIENDA</h4>
                    <ul>
                        <li><Link href="/">Catálogo Completo</Link></li>
                        <li><Link href="#">Camisetas</Link></li>
                        <li><Link href="#">Sudaderas</Link></li>
                        <li><Link href="#">Nuevos Drops</Link></li>
                    </ul>
                </div>

                {/* Columna 3: Ayuda */}
                <div className="footer-links">
                    <h4>SOPORTE</h4>
                    <ul>
                        <li><Link href="#">Envíos y Devoluciones</Link></li>
                        <li><Link href="#">Guía de Tallas</Link></li>
                        <li><Link href="#">Contacto</Link></li>
                        <li><Link href="#">Términos y Condiciones</Link></li>
                    </ul>
                </div>

                {/* Columna 4: Social */}
                <div className="footer-social">
                    <h4>SÍGUENOS</h4>
                    <div className="social-icons">
                        <motion.a href="#" className="social-icon" whileHover={{ scale: 1.2, rotate: 10 }} whileTap={{ scale: 0.9 }}>IG</motion.a>
                        <motion.a href="#" className="social-icon" whileHover={{ scale: 1.2, rotate: 10 }} whileTap={{ scale: 0.9 }}>TK</motion.a>
                        <motion.a href="#" className="social-icon" whileHover={{ scale: 1.2, rotate: 10 }} whileTap={{ scale: 0.9 }}>TW</motion.a>
                        <motion.a href="#" className="social-icon" whileHover={{ scale: 1.2, rotate: 10 }} whileTap={{ scale: 0.9 }}>FB</motion.a>
                    </div>
                </div>
                </div>

                <div className="footer-bottom">
                    <p>&copy; {year} ARTISTSOUL. Todos los derechos reservados.</p>
                </div>
            </footer>
        </div>
    );
}