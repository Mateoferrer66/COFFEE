import React from 'react';
import { motion } from 'framer-motion';
import { ShoppingBag } from 'lucide-react';
import { Link } from 'react-router-dom';

const products = [
  {
    id: 1,
    name: 'Espresso Nexus',
    description: 'Intensidad pura. Un shot de energía oscura con notas doradas.',
    price: '$4.50',
    image: '/espresso.png'
  },
  {
    id: 2,
    name: 'Cyber Latte',
    description: 'Suave, cremoso y visualmente impactante. Perfecto para largas jornadas.',
    price: '$5.50',
    image: '/latte.png'
  },
  {
    id: 3,
    name: 'Holo Cappuccino',
    description: 'Espuma perfecta, arte latte futurista y sabor inigualable.',
    price: '$6.00',
    image: '/cappuccino.png'
  }
];

const Catalog = () => {
  return (
    <div className="section container" style={{ minHeight: '100vh', paddingTop: '150px' }}>
      <motion.h2 
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        className="text-gradient"
        style={{ fontSize: '3rem', marginBottom: '50px', textAlign: 'center' }}
      >
        NUESTRO CATÁLOGO
      </motion.h2>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
        gap: '40px'
      }}>
        {products.map((prod, index) => (
          <motion.div
            key={prod.id}
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.2 }}
            className="glass"
            style={{
              padding: '30px',
              borderRadius: '20px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              textAlign: 'center',
              position: 'relative',
              overflow: 'hidden'
            }}
          >
            {/* Hover effect background */}
            <motion.div 
              whileHover={{ opacity: 1 }}
              initial={{ opacity: 0 }}
              style={{
                position: 'absolute',
                top: 0, left: 0, right: 0, bottom: 0,
                background: 'linear-gradient(45deg, transparent, rgba(212, 175, 55, 0.1), transparent)',
                zIndex: -1,
                pointerEvents: 'none'
              }}
            />

            <motion.img 
              whileHover={{ scale: 1.1, rotate: 5 }}
              src={prod.image} 
              alt={prod.name} 
              style={{ width: '200px', height: '200px', objectFit: 'cover', borderRadius: '50%', marginBottom: '20px', boxShadow: '0 10px 30px rgba(0,0,0,0.5)' }} 
            />
            <h3 style={{ fontSize: '1.8rem', marginBottom: '10px' }}>{prod.name}</h3>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '20px' }}>{prod.description}</p>
            <div style={{ display: 'flex', justifyContent: 'space-between', width: '100%', alignItems: 'center', marginTop: 'auto' }}>
              <span style={{ fontSize: '1.5rem', fontWeight: 'bold', color: 'var(--accent-gold)' }}>{prod.price}</span>
              <button className="btn-primary interactive" style={{ padding: '10px 20px', fontSize: '0.9rem' }}>
                <ShoppingBag size={18} /> Agregar
              </button>
            </div>
          </motion.div>
        ))}
      </div>
      
      <div style={{ textAlign: 'center', marginTop: '60px' }}>
        <Link to="/cart" className="btn-secondary interactive">Ver Carrito</Link>
      </div>
    </div>
  );
};

export default Catalog;
