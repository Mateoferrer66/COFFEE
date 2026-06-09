import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { CreditCard, Truck } from 'lucide-react';

const Cart = () => {
  return (
    <div className="section container" style={{ minHeight: '100vh', paddingTop: '150px' }}>
      <motion.h2 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-gradient"
        style={{ fontSize: '2.5rem', marginBottom: '40px' }}
      >
        Tu Carrito
      </motion.h2>

      <div style={{ display: 'flex', gap: '40px', flexWrap: 'wrap' }}>
        <motion.div 
          className="glass"
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          style={{ flex: '1 1 60%', padding: '30px', borderRadius: '20px' }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--glass-border)', paddingBottom: '20px', marginBottom: '20px' }}>
            <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
              <img src="/cappuccino.png" alt="Cappuccino" style={{ width: '80px', height: '80px', borderRadius: '15px', objectFit: 'cover' }} />
              <div>
                <h4 style={{ fontSize: '1.2rem', marginBottom: '5px' }}>Holo Cappuccino</h4>
                <p style={{ color: 'var(--text-secondary)' }}>Cantidad: 2</p>
              </div>
            </div>
            <div style={{ fontSize: '1.2rem', fontWeight: 'bold' }}>$12.00</div>
          </div>
          
          <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--glass-border)', paddingBottom: '20px', marginBottom: '20px' }}>
            <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
              <img src="/espresso.png" alt="Espresso" style={{ width: '80px', height: '80px', borderRadius: '15px', objectFit: 'cover' }} />
              <div>
                <h4 style={{ fontSize: '1.2rem', marginBottom: '5px' }}>Espresso Nexus</h4>
                <p style={{ color: 'var(--text-secondary)' }}>Cantidad: 1</p>
              </div>
            </div>
            <div style={{ fontSize: '1.2rem', fontWeight: 'bold' }}>$4.50</div>
          </div>
        </motion.div>

        <motion.div 
          className="glass"
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          style={{ flex: '1 1 30%', padding: '30px', borderRadius: '20px', height: 'fit-content' }}
        >
          <h3 style={{ marginBottom: '20px', fontSize: '1.5rem' }}>Resumen</h3>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '15px' }}>
            <span style={{ color: 'var(--text-secondary)' }}>Subtotal</span>
            <span>$16.50</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '15px' }}>
            <span style={{ color: 'var(--text-secondary)' }}>Domicilio</span>
            <span>$2.50</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '20px', paddingTop: '20px', borderTop: '1px solid var(--glass-border)', fontSize: '1.5rem', fontWeight: 'bold', color: 'var(--accent-gold)' }}>
            <span>Total</span>
            <span>$19.00</span>
          </div>

          <Link to="/checkout" className="btn-primary interactive" style={{ width: '100%', marginTop: '30px' }}>
            Proceder al Pago <CreditCard size={20} />
          </Link>
        </motion.div>
      </div>
    </div>
  );
};

export default Cart;
