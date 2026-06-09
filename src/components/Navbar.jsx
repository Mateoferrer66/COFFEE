import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingCart, Coffee, Menu } from 'lucide-react';
import { motion } from 'framer-motion';

const Navbar = () => {
  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        padding: '20px 40px',
        zIndex: 100,
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center'
      }}
      className="glass"
    >
      <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
        <Coffee size={32} color="var(--accent-gold)" />
        <span style={{ fontSize: '24px', fontWeight: '900', letterSpacing: '2px' }} className="text-gradient">
          NEXUS COFFEE
        </span>
      </Link>

      <div style={{ display: 'flex', gap: '30px', alignItems: 'center', fontWeight: '500' }}>
        <Link to="/" className="interactive" style={{ transition: 'color 0.3s' }}>Inicio</Link>
        <Link to="/catalog" className="interactive" style={{ transition: 'color 0.3s' }}>Catálogo</Link>
        <Link to="/about" className="interactive" style={{ transition: 'color 0.3s' }}>Origen</Link>
      </div>

      <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
        <Link to="/cart" className="interactive" style={{ position: 'relative' }}>
          <ShoppingCart size={24} color="var(--text-primary)" />
          <span style={{
            position: 'absolute',
            top: '-8px',
            right: '-8px',
            background: 'var(--accent-gold)',
            color: 'var(--bg-primary)',
            borderRadius: '50%',
            width: '18px',
            height: '18px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '10px',
            fontWeight: 'bold'
          }}>
            0
          </span>
        </Link>
        <button style={{ background: 'transparent', border: 'none', color: 'var(--text-primary)' }} className="interactive">
          <Menu size={28} />
        </button>
      </div>
    </motion.nav>
  );
};

export default Navbar;
