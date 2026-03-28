'use client';

import React from 'react';
import { motion } from 'framer-motion';

export const SectionSeparator = () => (
  <div className="warning-stripe" style={{ height: 4, width: '100%', borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)', opacity: 0.4 }} />
);

export const GradientSeparator = () => (
  <div
    style={{
      height: 1,
      width: '100%',
      background: 'linear-gradient(90deg, transparent, var(--border), transparent)',
      opacity: 0.5,
    }}
  />
);
