import React, { useState } from 'react';
import { MessageCircle, X, Send } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const WhatsAppBotCTA = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleBot = () => setIsOpen(!isOpen);

  const handleWhatsAppRedirect = (e) => {
    e.preventDefault();
    const phoneNumber = "1234567890"; // Reemplazar con el número real
    const message = "Hola, me interesa comprar café premium.";
    window.open(`https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`, '_blank');
  };

  return (
    <div style={{ position: 'fixed', bottom: '40px', right: '40px', zIndex: 100 }}>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 20 }}
            transition={{ type: "spring", stiffness: 300, damping: 25 }}
            className="glass"
            style={{
              position: 'absolute',
              bottom: '80px',
              right: '0',
              width: '300px',
              borderRadius: '20px',
              padding: '20px',
              display: 'flex',
              flexDirection: 'column',
              gap: '15px'
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h4 style={{ margin: 0 }} className="text-gradient">Asistente Nexus</h4>
              <button onClick={toggleBot} style={{ background: 'transparent', border: 'none', color: 'var(--text-secondary)' }} className="interactive">
                <X size={20} />
              </button>
            </div>
            <p style={{ fontSize: '14px', color: 'var(--text-secondary)', margin: 0 }}>
              ¡Hola! ¿En qué te podemos ayudar hoy? Estamos listos para llevarte el mejor café.
            </p>
            <button onClick={handleWhatsAppRedirect} className="btn-primary interactive" style={{ width: '100%' }}>
              <Send size={16} /> Ir a WhatsApp
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        className="interactive"
        onClick={toggleBot}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        animate={{
          boxShadow: [
            "0 0 0 0 rgba(37, 211, 102, 0.4)",
            "0 0 0 20px rgba(37, 211, 102, 0)",
          ]
        }}
        transition={{
          boxShadow: {
            duration: 1.5,
            repeat: Infinity,
          }
        }}
        style={{
          width: '60px',
          height: '60px',
          borderRadius: '50%',
          backgroundColor: '#25D366', // WhatsApp official green
          border: 'none',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          color: 'white',
          boxShadow: '0 4px 15px rgba(0,0,0,0.3)',
        }}
      >
        {isOpen ? <X size={28} /> : <MessageCircle size={28} />}
      </motion.button>
    </div>
  );
};

export default WhatsAppBotCTA;
