'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export const PersistentMemoryIndicator = () => {
  const [agents, setAgents] = useState(14);
  const [memories, setMemories] = useState(2842);

  useEffect(() => {
    const interval = setInterval(() => {
      setMemories(prev => prev + Math.floor(Math.random() * 3));
      if (Math.random() > 0.95) setAgents(prev => prev + 1);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div
      style={{
        position: 'fixed',
        bottom: 24,
        right: 24,
        zIndex: 1000,
        pointerEvents: 'none',
      }}
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        style={{
          background: 'rgba(26, 29, 33, 0.9)',
          backdropFilter: 'blur(12px)',
          border: '1px solid rgba(255, 94, 44, 0.2)',
          padding: '10px 16px',
          borderRadius: 100,
          display: 'flex',
          alignItems: 'center',
          gap: 12,
          pointerEvents: 'auto',
          boxShadow: '0 8px 32px rgba(0, 0, 0, 0.4)',
        }}
      >
        <div style={{ display: 'flex', gap: 4 }}>
          {[0, 1, 2].map((i) => (
            <motion.div
              key={i}
              animate={{ 
                scale: [1, 1.2, 1],
                opacity: [0.4, 1, 0.4]
              }}
              transition={{ 
                duration: 2, 
                repeat: Infinity, 
                delay: i * 0.4 
              }}
              style={{
                width: 6,
                height: 6,
                borderRadius: '50%',
                background: 'var(--orange)',
              }}
            />
          ))}
        </div>
        
        <div style={{
          fontFamily: 'var(--font-mono)',
          fontSize: 10,
          color: '#fff',
          textTransform: 'uppercase',
          letterSpacing: '0.1em',
          display: 'flex',
          gap: 12,
        }}>
          <span>{agents} AGENTS</span>
          <span style={{ color: 'rgba(255,255,255,0.4)' }}>|</span>
          <span style={{ width: 140 }}>{memories.toLocaleString()} MEMORIES</span>
        </div>
      </motion.div>
    </div>
  );
};
