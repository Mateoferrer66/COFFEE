import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

const Home = () => {
  return (
    <div className="section container" style={{ 
      minHeight: '100vh', 
      display: 'flex', 
      flexDirection: 'column', 
      justifyContent: 'center',
      alignItems: 'center',
      textAlign: 'center'
    }}>
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
      >
        <h1 style={{ fontSize: '6rem', marginBottom: '20px', letterSpacing: '-2px' }}>
          EL FUTURO DEL <br />
          <span className="text-gradient">BUEN CAFÉ</span>
        </h1>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: "easeOut", delay: 0.5 }}
      >
        <p style={{ fontSize: '1.2rem', color: 'var(--text-secondary)', maxWidth: '600px', margin: '0 auto 40px' }}>
          Experimenta el sabor premium de nuestros granos seleccionados con la tecnología de compra más avanzada. Capuchino, Latte, Espresso y más, a un clic de distancia.
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, ease: "easeOut", delay: 0.8 }}
        style={{ display: 'flex', gap: '20px' }}
      >
        <Link to="/catalog" className="btn-primary interactive">
          Explorar Catálogo <ArrowRight size={20} />
        </Link>
        <a href="#about" className="btn-secondary interactive">
          Nuestra Historia
        </a>
      </motion.div>
    </div>
  );
};

export default Home;
