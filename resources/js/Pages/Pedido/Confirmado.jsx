import React from 'react';
import { Head, Link } from '@inertiajs/react';
import '../../../css/tienda.css';

export default function Confirmado({ numero_pedido }) {
    return (
        <div className="contenedor-tienda" style={{ textAlign: 'center', marginTop: '50px' }}>
            <Head title="Compra Completada" />

            <div style={{ background: '#d4edda', color: '#155724', padding: '40px', borderRadius: '10px', display: 'inline-block' }}>
                <h1 style={{ fontSize: '3rem', margin: '0 0 10px 0' }}>✅ ¡Pago Completado!</h1>
                <h2>Gracias por tu compra en ArtistSoul</h2>
                <p style={{ fontSize: '1.2rem', marginTop: '20px' }}>
                    Tu número de pedido es el: <strong>#{numero_pedido}</strong>
                </p>
                
                <Link href={route('home')} style={{ display: 'inline-block', marginTop: '30px', padding: '15px 30px', background: '#155724', color: 'white', textDecoration: 'none', borderRadius: '5px', fontWeight: 'bold' }}>
                    Volver a la tienda
                </Link>
            </div>
        </div>
    );
}