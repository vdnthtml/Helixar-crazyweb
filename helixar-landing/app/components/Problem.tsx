'use client'

import { motion } from 'framer-motion'
import { GrainOverlay } from '@/components/ui/GrainOverlay'

const ease: [number, number, number, number] = [0.16, 1, 0.3, 1]

export default function Problem() {
    const errorLogs = [
        "FATAL: CONTEXT_WINDOW_EXCEEDED. FORGETTING_USER_IDENTITY...",
        "WARNING: DAILY_PROMPT_INJECTION_REQUIRED. MANUAL_LABOR_DETECTED.",
        "ERROR: AGENT_MANAGEMENT_OVERHEAD > TASK_COMPLETION_RATE."
    ]

    return (
        <section 
            style={{ 
                background: 'var(--bg-dark)', 
                position: 'relative', 
                overflow: 'hidden',
                padding: '160px 24px',
                borderTop: '2px solid var(--border)',
                borderBottom: '2px solid var(--border)'
            }}
        >
            <GrainOverlay opacity={0.05} />
            
            {/* Warning Tape Top */}
            <div style={{
                position: 'absolute', top: 0, left: 0, right: 0, height: 8,
                background: 'repeating-linear-gradient(45deg, var(--orange), var(--orange) 10px, #000 10px, #000 20px)'
            }} />

            <div style={{
                position: 'relative', zIndex: 1,
                maxWidth: '1000px', margin: '0 auto',
            }}>
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, ease }}
                    style={{ marginBottom: 24, display: 'inline-flex' }}
                >
                    <div style={{
                        background: 'var(--orange)', color: '#000', fontFamily: 'var(--font-mono)',
                        padding: '4px 12px', fontSize: 12, fontWeight: 700, letterSpacing: '0.1em'
                    }}>
                        [SYS_ERR] MEMORY_LEAK_DETECTED
                    </div>
                </motion.div>

                <h2 style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: 'clamp(32px, 6vw, 64px)',
                    lineHeight: 0.9,
                    letterSpacing: '-0.02em',
                    color: '#fff',
                    marginBottom: 80,
                    textTransform: 'uppercase'
                }}>
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, ease, delay: 0.1 }}
                    >
                        THE CHATBOT ILLUSION IS <br/>
                        <span style={{ color: 'var(--orange)' }}>BREAKING DOWN.</span>
                    </motion.div>
                </h2>

                <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                    {errorLogs.map((log, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            whileHover={{ scale: 1.01, x: 10 }}
                            style={{
                                display: 'flex',
                                fontFamily: 'var(--font-mono)',
                                color: 'var(--orange)',
                                fontSize: 'clamp(14px, 2vw, 18px)',
                                backgroundColor: 'rgba(255, 94, 44, 0.05)',
                                border: '1px solid rgba(255, 94, 44, 0.2)',
                                borderLeft: '4px solid var(--orange)',
                                padding: '24px',
                                boxShadow: 'inset 0 0 20px rgba(0,0,0,0.5)'
                            }}
                        >
                            {/* Line Number */}
                            <div style={{ width: 40, color: 'rgba(255, 94, 44, 0.4)', userSelect: 'none' }}>
                                {(index + 104).toString()}
                            </div>
                            
                            {/* Glitch Text */}
                            <div style={{ flex: 1 }} className="glitch-text" data-text={log}>
                                {log}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    )
}
