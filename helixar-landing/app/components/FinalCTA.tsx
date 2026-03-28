'use client'

import { motion } from 'framer-motion'
import { GrainOverlay } from '@/components/ui/GrainOverlay'

const ease: [number, number, number, number] = [0.16, 1, 0.3, 1]

export default function FinalCTA() {
    return (
        <section 
            id="cta"
            style={{ 
                background: 'var(--orange)', 
                position: 'relative', 
                overflow: 'hidden',
                padding: '200px 24px',
                borderBottom: '4px solid #000'
            }}
        >
            <GrainOverlay opacity={0.1} />

            <div style={{
                position: 'relative', zIndex: 1,
                maxWidth: 'var(--max-width)', margin: '0 auto',
            }}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 80, alignItems: 'center' }} className="mobile-stack">
                    
                    <div style={{ position: 'relative' }}>
                        {/* Vertical Text */}
                        <div style={{
                            position: 'absolute',
                            left: -40,
                            top: '50%',
                            transform: 'translateY(-50%) rotate(-90deg)',
                            fontFamily: 'var(--font-mono)',
                            fontSize: 14,
                            fontWeight: 700,
                            letterSpacing: '0.2em',
                            color: '#000',
                            whiteSpace: 'nowrap'
                        }}>
                            INITIATE_WAREHOUSE_PROTOCOL
                        </div>

                        <h2 style={{
                            fontFamily: 'var(--font-display)',
                            fontSize: 'clamp(80px, 12vw, 160px)',
                            lineHeight: 0.85,
                            letterSpacing: '-0.02em',
                            color: '#000',
                            textTransform: 'uppercase',
                        }}>
                            <motion.div
                                initial={{ opacity: 0, x: -40 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.6, ease, delay: 0.1 }}
                            >
                                FACTORY
                            </motion.div>
                            <motion.div
                                initial={{ opacity: 0, x: -40 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.6, ease, delay: 0.2 }}
                                style={{ color: 'transparent', WebkitTextStroke: '2px #000' }}
                            >
                                DOORS
                            </motion.div>
                            <motion.div
                                initial={{ opacity: 0, x: -40 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.6, ease, delay: 0.3 }}
                            >
                                OPEN.
                            </motion.div>
                        </h2>
                    </div>

                    <div style={{ position: 'relative' }}>
                        <motion.div
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, ease, delay: 0.4 }}
                            style={{
                                background: '#000',
                                padding: 64,
                                border: '2px solid #000',
                                boxShadow: '16px 16px 0 rgba(0,0,0,0.2)',
                                color: '#fff'
                            }}
                        >
                            <div className="corner-bracket-tl" style={{ borderColor: 'var(--orange)' }} />
                            <div className="corner-bracket-br" style={{ borderColor: 'var(--orange)' }} />

                            <p style={{
                                fontFamily: 'var(--font-mono)',
                                fontSize: 18,
                                lineHeight: 1.6,
                                marginBottom: 40,
                            }}>
                                Stop managing prompt wrappers. Deploy an agent that remembers everything and runs invisibly in your operations.
                            </p>

                            <button 
                                className="btn-primary" 
                                style={{ 
                                    width: '100%', 
                                    justifyContent: 'center', 
                                    background: '#fff', 
                                    color: '#000',
                                    border: 'none',
                                    boxShadow: 'none'
                                }}
                            >
                                MOUNT DRIVE [FREE]
                            </button>

                            <div style={{ marginTop: 24, textAlign: 'center', fontFamily: 'var(--font-mono)', fontSize: 12, color: 'rgba(255,255,255,0.4)' }}>
                                NO CREDIT CARD REQ.
                            </div>
                        </motion.div>
                    </div>

                </div>
            </div>
        </section>
    )
}
