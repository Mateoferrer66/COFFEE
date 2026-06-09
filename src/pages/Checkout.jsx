import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle } from 'lucide-react';

const Checkout = () => {
  return (
    <div className="section container" style={{ minHeight: '100vh', paddingTop: '150px', display: 'flex', justifyContent: 'center' }}>
      <motion.div 
        className="glass"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        style={{ width: '100%', maxWidth: '600px', padding: '40px', borderRadius: '20px' }}
      >
        <h2 className="text-gradient" style={{ fontSize: '2rem', marginBottom: '30px', textAlign: 'center' }}>Pago y Envío</h2>
        
        <form onSubmit={(e) => e.preventDefault()}>
          <div style={{ marginBottom: '20px' }}>
            <label style={{ display: 'block', marginBottom: '10px', color: 'var(--text-secondary)' }}>Nombre Completo</label>
            <input type="text" className="interactive" style={{ width: '100%', padding: '15px', borderRadius: '10px', background: 'rgba(0,0,0,0.3)', border: '1px solid var(--glass-border)', color: 'var(--text-primary)', outline: 'none' }} placeholder="Ej. Mateo..." />
          </div>

          <div style={{ marginBottom: '20px' }}>
            <label style={{ display: 'block', marginBottom: '10px', color: 'var(--text-secondary)' }}>Dirección de Domicilio</label>
            <input type="text" className="interactive" style={{ width: '100%', padding: '15px', borderRadius: '10px', background: 'rgba(0,0,0,0.3)', border: '1px solid var(--glass-border)', color: 'var(--text-primary)', outline: 'none' }} placeholder="Calle 123..." />
          </div>

          <div style={{ marginBottom: '30px' }}>
            <label style={{ display: 'block', marginBottom: '10px', color: 'var(--text-secondary)' }}>Datos de la Tarjeta (Demo)</label>
            <input type="text" className="interactive" style={{ width: '100%', padding: '15px', borderRadius: '10px', background: 'rgba(0,0,0,0.3)', border: '1px solid var(--glass-border)', color: 'var(--text-primary)', outline: 'none' }} placeholder="0000 0000 0000 0000" />
          </div>

          <button className="btn-primary interactive" style={{ width: '100%' }}>
            Confirmar Pedido <CheckCircle size={20} />
          </button>
        </form>
      </motion.div>
    </div>
  );
};

export default Checkout;
