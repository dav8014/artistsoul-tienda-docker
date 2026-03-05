import React, { useState } from 'react';
import { Head, Link, router, usePage } from '@inertiajs/react';
import { motion, AnimatePresence } from 'framer-motion';
import '../../../css/tienda.css';
import Navbar from '../../Components/Navbar';
import Footer from '@/Components/Footer';

export default function Index({ productos }) {
    const { auth } = usePage().props;

    const [artistaSeleccionado, setArtistaSeleccionado] = useState('ANUEL AA');

    const agregarAlCarrito = (productoId) => {
        router.post(route('carrito.add'), {
            id_producto: productoId,
            cantidad: 1,
            accion: 'sumar'
        }, { preserveScroll: true });
    };

    const [mostrarFiltros, setMostrarFiltros] = useState(false);
    const [busqueda, setBusqueda] = useState('');
    const [orden, setOrden] = useState('recientes');

    let todosLosProductos = [...productos];

    if (busqueda) {
        todosLosProductos = todosLosProductos.filter(p => 
            p.nombre.toLowerCase().includes(busqueda.toLowerCase()) || 
            (p.descripcion && p.descripcion.toLowerCase().includes(busqueda.toLowerCase()))
        );
    }

    if (orden === 'baratos') {
        todosLosProductos.sort((a, b) => a.precio - b.precio);
    } else if (orden === 'caros') {
        todosLosProductos.sort((a, b) => b.precio - a.precio);
    } else if (orden === 'nombre') {
        todosLosProductos.sort((a, b) => a.nombre.localeCompare(b.nombre));
    }

    const featuredProduct = todosLosProductos.length > 0 ? todosLosProductos[0] : null;
    const productosFiltrados = todosLosProductos.length > 1 ? todosLosProductos.slice(1) : [];

    return (
        <div>
            <Head title="ArtistSoul - Colección Urbana" />

            <section className="hero-section">
<motion.div
                        className="background-graffiti"
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 1 }}
                    >ARTIST</motion.div>
                <Navbar />
                <motion.div
                    className="main-content-grid"
                    initial="hidden"
                    animate="visible"
                    variants={{
                        hidden: { opacity: 0, y: 40 },
                        visible: { opacity: 1, y: 0, transition: { staggerChildren: 0.15 } }
                    }}
                >
                    <motion.div className="left-text-column" variants={{ hidden: {}, visible: {} }}>
                        <p className="subtitle">// ARTIST SOUL NO. 1 // SERIES //</p>
                        <h1>COLLECTION<br/>URBAN 01™</h1>
                        <div className="selector-group">
                            <span className="label">ARTISTAS</span>
                            {['ANUEL AA', 'BAD BUNNY', 'ELADIO', 'MYKE TOWERS'].map(artista => (
                                <span key={artista} 
                                      className={`option ${artistaSeleccionado === artista ? 'active' : ''}`}
                                      onClick={() => setArtistaSeleccionado(artista)}>
                                    {artista}
                                </span>
                            ))}
                        </div>
                        <motion.div className="add-to-cart-box" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.5 }} whileHover={{ scale: 1.02 }}>
                            <div style={{ border: '1px solid white', borderRadius: '50%', width: '40px', height: '40px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                ↓
                            </div>
                            <div>
                                <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>EXPLORA LA COLECCIÓN</div>
                                <div style={{ fontSize: '1.5rem', fontFamily: 'var(--font-display)', letterSpacing: '1px' }}>VER CAMISETAS</div>
                            </div>
                        </motion.div>
                    </motion.div>

                    <motion.div className="center-model-column" variants={{ hidden: {}, visible: {} }}
                        whileHover={{ scale: 1.02 }}
                    >
                        <img src="/images/modelo.jpg" alt="Modelo Urbano" />
                    </motion.div>

                    <motion.div className="right-visual-column" variants={{ hidden: {}, visible: {} }}
                        animate={{ rotate: [0, 2, -1, 0] }}
                        transition={{ repeat: Infinity, duration: 5, ease: "linear" }}
                    >
                        <div style={{ display: 'flex', gap: '20px' }}>
                            <div>
                                <div className="thumbnail-biseled"></div>
                                <p style={{ textAlign: 'center', fontSize: '0.8rem', color: 'gray' }}>01</p>
                            </div>
                            <div>
                                <div className="thumbnail-biseled"></div>
                                <p style={{ textAlign: 'center', fontSize: '0.8rem', color: 'gray' }}>02</p>
                            </div>
                        </div>
                    </motion.div>
                    
                    <motion.div className="bottom-new-collection-text" animate={{ x: [0, 30, -30, 0] }} transition={{ repeat: Infinity, duration: 8 }}>
                        NEW COLLECT
                    </motion.div>
                </motion.div>
            </section>

            {/* =========================================
    CATÁLOGO CON FILTROS FUNCIONALES
    ========================================= */}
<section className="catalog-section" id="catalogo">
    
    <div className="catalog-header">
        <h2>NEW COLLECTION</h2>
        <button 
            className="btn-filters"
            onClick={() => setMostrarFiltros(!mostrarFiltros)}
            style={{
                background: mostrarFiltros ? 'var(--text-white)' : 'transparent', 
                color: mostrarFiltros ? 'var(--bg-slate)' : 'white'
            }}>
            {mostrarFiltros ? 'OCULTAR FILTROS' : 'FILTROS ⚙️'}
        </button>
    </div>

    {/* Panel de Filtros */}
    <AnimatePresence>
    {mostrarFiltros && (
        <motion.div
            className="panel-filtros"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4 }}
        >
            <div style={{ flex: 1 }}>
                <label style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '5px' }}>BUSCAR CAMISETA</label>
                <input 
                    type="text" 
                    placeholder="Ej. Bad Bunny, Anuel..." 
                    value={busqueda}
                    onChange={(e) => setBusqueda(e.target.value)}
                    style={{ width: '100%', boxSizing: 'border-box' }}
                />
            </div>
            <div>
                <label style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '5px' }}>ORDENAR POR</label>
                <select value={orden} onChange={(e) => setOrden(e.target.value)}>
                    <option value="recientes">Más recientes</option>
                    <option value="baratos">Precio: Menor a Mayor</option>
                    <option value="caros">Precio: Mayor a Menor</option>
                    <option value="nombre">Orden Alfabético</option>
                </select>
            </div>
        </motion.div>
    )}
    </AnimatePresence>

    {/* LA CUADRÍCULA CSS */}
    <div className="product-grid">
        
        {/* 1. Producto Destacado */}
        {featuredProduct && (
            <motion.div
                className="product-card featured"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6 }}
                whileHover={{ scale: 1.03 }}
            >
                <img src={`/storage/productos/${featuredProduct.imagen}`} alt={featuredProduct.nombre} />
                <div className="product-info">
                    <h3>{featuredProduct.nombre}</h3>
                    <p className="desc">{featuredProduct.descripcion}</p>
                    
                    <div className="product-bottom">
                        <p className="price">${featuredProduct.precio}</p>
                        <button className="btn-add-cart" onClick={() => agregarAlCarrito(featuredProduct.id)}>
                            [+] Añadir
                        </button>
                    </div>
                </div>
            </motion.div>
        )}
        {/* 2. Resto de Productos */}
        {productosFiltrados.map((producto, idx) => (
            <motion.div
                key={producto.id}
                className="product-card"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 * idx }}
                whileHover={{ scale: 1.02 }}
            >
                <img src={`/storage/productos/${producto.imagen}`} alt={producto.nombre} />
                
                <div className="product-info">
                    <h3>{producto.nombre}</h3>
                    <p className="desc">{producto.descripcion}</p>
                    
                    <div className="product-bottom">
                        <p className="price">${producto.precio}</p>
                        <button className="btn-add-cart" onClick={() => agregarAlCarrito(producto.id)}>
                            [+] Añadir
                        </button>
                    </div>
                </div>
            </motion.div>
        ))}

        {/* 3. Mensaje si no hay resultados */}
        {productosFiltrados.length === 0 && !featuredProduct && (
            <div style={{ gridColumn: 'span 4', textAlign: 'center', padding: '50px', color: 'var(--text-muted)' }}>
                <h3>No se encontraron camisetas con esos filtros.</h3>
            </div>
        )}

    </div>
</section>

            <Footer />
        </div>
    );
}