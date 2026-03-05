import React from 'react';
import { Head, Link, router, usePage } from '@inertiajs/react';
import { motion, AnimatePresence } from 'framer-motion';
import '../../../css/tienda.css'; 
import Navbar from '../../Components/Navbar';

export default function Carrito(props) {
    const { auth } = usePage().props;

    const datosCarrito = props.carrito || props.productos || props.items || props.cart || [];
    const totalCarrito = props.total || 0;
    const listaCarrito = Array.isArray(datosCarrito) ? datosCarrito : Object.values(datosCarrito);

    const modificarCantidad = (id_producto, nuevaCantidad, accion) => {
        // Si la acción era 'restar', cámbiala a 'decrementar' para que coincida con tu PHP
        const accionReal = accion === 'restar' ? 'decrementar' : accion;

        router.post(route('carrito.add'), {
            id_producto: id_producto,
            cantidad: nuevaCantidad,
            accion: accionReal 
        }, { preserveScroll: true });
    };

    // Función que se ejecuta al darle a "FINALIZAR COMPRA"
    const procesarCompra = () => {
        // Asegurarnos de que el total tiene 2 decimales en el mensaje
        if(confirm(`¿Confirmas el pago de $${Number(totalCarrito).toFixed(2)}?`)) {
            // Mandamos la orden a Laravel de vaciar el carrito
            router.post(route('carrito.vaciar'), {}, {
                preserveScroll: true,
                onSuccess: () => {
                    alert('🛍️ ¡Compra realizada con éxito! Tu carrito está vacío.');
                },
                onError: () => {
                    alert('Hubo un problema al vaciar el carrito. Revisa la consola.');
                }
            });
        }
    };

    return (
        <div style={{ minHeight: '100vh', background: 'var(--bg-slate)' }}>
            <Head title="ArtistSoul - Mi Carrito" />

            {/* NAV */}
            <Navbar customStyle={{ position: 'relative', background: 'rgba(0,0,0,0.1)', padding: '20px 60px' }} />

            <div className="cart-layout">
                {/* COLUMNA ÚNICA CENTRADA */}
                <div style={{ background: 'var(--bg-card)', padding: '40px', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.05)' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                        <h1 className="cart-header-title">MI CARRITO</h1>
                        <Link href="/" style={{ color: 'var(--text-white)', textDecoration: 'none', fontSize: '0.9rem', letterSpacing: '1px' }}>
                            SEGUIR COMPRANDO &gt;
                        </Link>
                    </div>

                    <table className="cart-table">
                        <thead>
                            <tr>
                                <th>ESTAS CAMISETAS CASI SON TUYAS</th>
                                <th>PRECIO</th>
                                <th>CANTIDAD</th>
                                <th>SUBTOTAL</th>
                            </tr>
                        </thead>
                        <tbody>
                            {listaCarrito.length === 0 ? (
                                <tr>
                                    <td colSpan="4" style={{ textAlign: 'center', padding: '50px 0', color: 'var(--text-muted)' }}>
                                        Tu carrito está vacío. ¡Explora la colección!
                                    </td>
                                </tr>
                            ) : (
                                listaCarrito.map((item, index) => (
                                    <tr key={index} initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: index * 0.1 }}>
                                        <td>
                                            <div className="cart-item-info">
                                                <img src={`/storage/productos/${item.producto.imagen}`} alt={item.producto.nombre} className="cart-item-img" />
                                                <div>
                                                    <h3 style={{ margin: '0 0 5px 0', fontFamily: 'var(--font-display)', fontSize: '1.2rem', letterSpacing: '1px' }}>{item.producto.nombre}</h3>
                                                    <p style={{ margin: '0', color: 'var(--text-muted)', fontSize: '0.8rem', textTransform: 'uppercase' }}>En Stock</p>
                                                    <button onClick={() => modificarCantidad(item.producto.id, 0, 'eliminar')} className="cart-action-link">
                                                        ELIMINAR &gt;
                                                    </button>
                                                </div>
                                            </div>
                                        </td>
                                        <td style={{ fontFamily: 'var(--font-display)', fontSize: '1.2rem' }}>
                                            ${item.producto.precio}
                                        </td>
                                        <td>
                                            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                                                <button 
                                                    onClick={() => {
                                                        if (item.cantidad <= 1) {
                                                            modificarCantidad(item.producto.id, 0, 'eliminar');
                                                        } else {
                                                            modificarCantidad(item.producto.id, -1, 'restar');
                                                        }
                                                    }}
                                                    style={{ background: 'transparent', border: '1px solid var(--text-muted)', color: 'white', width: '32px', height: '32px', cursor: 'pointer', fontFamily: 'var(--font-display)', fontSize: '1.2rem', display: 'flex', justifyContent: 'center', alignItems: 'center' }}
                                                >
                                                    -
                                                </button>
                                                
                                                <span style={{ fontFamily: 'var(--font-display)', fontSize: '1.2rem', width: '30px', textAlign: 'center' }}>
                                                    {item.cantidad < 10 ? `0${item.cantidad}` : item.cantidad}
                                                </span>
                                                
                                                <button 
                                                    onClick={() => modificarCantidad(item.producto.id, 1, 'sumar')}
                                                    style={{ background: 'transparent', border: '1px solid var(--text-muted)', color: 'white', width: '32px', height: '32px', cursor: 'pointer', fontFamily: 'var(--font-display)', fontSize: '1.2rem', display: 'flex', justifyContent: 'center', alignItems: 'center' }}
                                                >
                                                    +
                                                </button>
                                            </div>
                                        </td>
                                        <td style={{ fontFamily: 'var(--font-display)', fontSize: '1.2rem' }}>
                                            ${(item.producto.precio * item.cantidad).toFixed(2)}
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>

                    {/* ZONA INFERIOR: Total y Botón de Pago */}
                    {listaCarrito.length > 0 && (
                        <>
                            <div style={{ display: 'flex', justifyContent: 'space-between', padding: '30px 0', borderBottom: '1px solid rgba(255,255,255,0.1)', fontWeight: 'bold', fontFamily: 'var(--font-display)', fontSize: '1.2rem' }}>
                                <span>TOTAL DEL PEDIDO</span>
                                {/* Aquí está la magia del toFixed(2) envuelto en Number() por seguridad */}
                                <span style={{ color: '#ff6600', fontSize: '1.5rem' }}>${Number(totalCarrito).toFixed(2)}</span>
                            </div>
                            
                            {/* BOTÓN FINALIZAR COMPRA YA FUNCIONAL */}
                            <motion.button
                                onClick={procesarCompra}
                                className="btn-checkout"
                                style={{ width: '100%' }}
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                            >
                                FINALIZAR COMPRA &gt;
                            </motion.button>
                        </>
                    )}
                </div>
            </div>
        </div>
    );
}