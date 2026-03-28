'use client'

import { motion } from 'framer-motion'
import { useState } from 'react'

export default function TheFix() {
    const [hovered, setHovered] = useState<number | null>(null)

    return (
        <section 
            style={{ 
                background: 'var(--bg-base)', 
                position: 'relative', 
                overflow: 'hidden',
                padding: '160px 24px',
            }}
        >
            <div style={{
                position: 'relative', zIndex: 1,
                maxWidth: 'var(--max-width)', margin: '0 auto',
            }}>
                <div style={{ display: 'grid', gridTemplateColumns: 'minmax(400px, 1fr) 2fr', gap: 80, alignItems: 'center' }} className="mobile-stack">
                    
                    {/* Left: Aggressive Text */}
                    <div>
                        <div className="ticket-label brutalist-border" style={{ marginBottom: 40, background: '#fff' }}>
                            [SYS.06] MEMORY MOUNT
                        </div>
                        <h2 style={{
                            fontFamily: 'var(--font-display)',
                            fontSize: 'clamp(80px, 12vw, 160px)',
                            lineHeight: 0.85,
                            letterSpacing: '-0.04em',
                            color: 'var(--text-primary)',
                            textTransform: 'uppercase',
                        }}>
                            NEVER <span className="text-stroke-transparent">AGAIN</span>
                        </h2>

                        <p style={{
                            marginTop: 40,
                            fontFamily: 'var(--font-mono)',
                            fontSize: 16,
                            color: 'var(--text-body)',
                            maxWidth: 480,
                            lineHeight: 1.6,
                            borderLeft: '4px solid var(--orange)',
                            paddingLeft: 24,
                            background: 'rgba(255, 94, 44, 0.05)',
                            padding: '24px'
                        }}>
                            We removed the context window limit. You deploy a persistent memory cluster that saves state after every run.
                        </p>
                    </div>

                    {/* Right: Brutalist Core Visual */}
                    <div style={{ 
                        position: 'relative', 
                        height: 500, 
                        border: '2px solid var(--border)',
                        background: 'var(--bg-alt)',
                        boxShadow: '16px 16px 0 var(--border)',
                        overflow: 'hidden',
                        padding: 40
                    }}>
                        {/* Screws */}
                        <div className="corner-screw tl" />
                        <div className="corner-screw tr" />
                        <div className="corner-screw bl" />
                        <div className="corner-screw br" />

                        {/* Top Label */}
                        <div style={{ position: 'absolute', top: 20, right: 20, fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--text-muted)' }}>
                            [ CORE_VISUALIZATION ]
                        </div>

                        {/* Central Core Nodes */}
                        <div style={{ display: 'flex', flexDirection: 'column', gap: 24, height: '100%', justifyContent: 'center', position: 'relative' }}>
                            
                            {/* Pipes */}
                            <div style={{ position: 'absolute', left: 40, top: 0, bottom: 0, width: 2, background: 'var(--border)' }} />
                            
                            {[1, 2, 3].map((node, i) => (
                                <motion.div 
                                    key={i}
                                    onHoverStart={() => setHovered(i)}
                                    onHoverEnd={() => setHovered(null)}
                                    style={{
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: 24,
                                        position: 'relative',
                                        zIndex: 2,
                                        cursor: 'crosshair'
                                    }}
                                >
                                    <div style={{
                                        width: 80, height: 80, background: hovered === i ? 'var(--orange)' : 'var(--bg-base)',
                                        border: '2px solid var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'center',
                                        fontFamily: 'var(--font-mono)', fontSize: 24, color: hovered === i ? '#fff' : 'var(--text-primary)',
                                        transition: 'background 0.2s',
                                        boxShadow: hovered === i ? '4px 4px 0 var(--border)' : 'none'
                                    }}>
                                        {node}
                                    </div>

                                    {/* Data Output */}
                                    <motion.div
                                        initial={{ opacity: 0.5, x: 0 }}
                                        animate={{ opacity: hovered === i ? 1 : 0.5, x: hovered === i ? 20 : 0 }}
                                        style={{
                                            padding: '16px 24px',
                                            background: '#fff',
                                            border: '1px solid var(--border)',
                                            fontFamily: 'var(--font-mono)',
                                            fontSize: 12,
                                            flex: 1
                                        }}
                                    >
                                        <div style={{ color: 'var(--text-muted)', marginBottom: 8 }}>{`[ NODE_${node} ACTIVITY ]`}</div>
                                        <div style={{ color: hovered === i ? 'var(--orange)' : 'var(--text-primary)', fontWeight: 700 }}>
                                            {hovered === i ? 'WRITE_COMMIT_SUCCESS' : 'READ_STANDBY'}
                                        </div>
                                    </motion.div>
                                </motion.div>
                            ))}
                        </div>
                    </div>

                </div>
            </div>
        </section>
    )
}
