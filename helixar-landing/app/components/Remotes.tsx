'use client'

import { motion } from 'framer-motion'

export default function Remotes() {
    return (
        <section 
            id="remotes"
            style={{ 
                background: 'var(--bg-dark)', 
                position: 'relative', 
                padding: '160px 24px',
                borderTop: '2px solid var(--border)',
                borderBottom: '2px solid var(--border)',
                overflow: 'hidden'
            }}
        >
            {/* Massive BG Typography */}
            <div style={{
                position: 'absolute',
                top: '50%',
                left: '50%',
                transform: 'translate(-50%, -50%)',
                fontFamily: 'var(--font-display)',
                fontSize: '40vw',
                lineHeight: 0.8,
                color: 'transparent',
                WebkitTextStroke: '2px rgba(255,255,255,0.02)',
                pointerEvents: 'none',
                userSelect: 'none',
                whiteSpace: 'nowrap',
                zIndex: 0,
            }}>
                DISTRIBUTED
            </div>

            <div style={{
                position: 'relative', zIndex: 1,
                maxWidth: 'var(--max-width)', margin: '0 auto',
            }}>
                
                <div style={{ display: 'grid', gridTemplateColumns: 'minmax(300px, 1fr) 2fr', gap: 80, alignItems: 'end' }} className="mobile-stack">
                    <div>
                         <h2 style={{
                            fontFamily: 'var(--font-display)',
                            fontSize: 'clamp(56px, 10vw, 120px)',
                            lineHeight: 0.85,
                            letterSpacing: '-0.02em',
                            color: '#fff',
                            textTransform: 'uppercase',
                        }}>
                            AGENTS LIVING <br/>
                            IN <span style={{ color: 'var(--orange)' }}>YOUR APPS</span>
                        </h2>
                    </div>
                    
                    <div style={{ borderLeft: '4px solid var(--orange)', paddingLeft: 24, marginBottom: 16 }}>
                        <p style={{
                            fontFamily: 'var(--font-mono)',
                            fontSize: 16,
                            color: 'rgba(255,255,255,0.6)',
                            maxWidth: 480,
                            lineHeight: 1.6,
                        }}>
                            [ DEPLOY TARGETS IDENTIFIED ]<br/>
                            No isolated dashboards. Our agents run directly in Slack, WhatsApp, and SMS, injecting data where you already work.
                        </p>
                    </div>
                </div>

                {/* Expose Server Network */}
                <div style={{
                    marginTop: 120,
                    minHeight: 500,
                    border: '1px solid var(--border-dark-strong)',
                    position: 'relative',
                    background: 'rgba(0,0,0,0.5)',
                    padding: 80
                }}>
                    <div className="vent-pattern" style={{ position: 'absolute', inset: 0, opacity: 0.05, zIndex: 0 }} />

                    {/* Network SVG */}
                    <svg style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', zIndex: 1, pointerEvents: 'none' }}>
                        <path d="M 200 400 L 400 200 L 800 300" fill="none" stroke="var(--border-dark-strong)" strokeWidth="2" strokeDasharray="4 4" />
                        <path d="M 400 200 L 500 500" fill="none" stroke="var(--border-dark-strong)" strokeWidth="2" strokeDasharray="4 4" />
                    </svg>

                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 40, position: 'relative', zIndex: 2 }}>
                        
                        <NetworkNode name="SLACK_WORKSPACE" status="CONNECTED" data="[12,482] PACKETS/HR" color="#E5A822" />
                        <NetworkNode name="WHATSAPP_API" status="CONNECTED" data="[4,119] PACKETS/HR" color="#22C55E" />
                        <NetworkNode name="SMS_TWILIO" status="STANDBY" data="[0] PACKETS/HR" color="#6B6B72" />
                        
                    </div>

                    <div style={{ position: 'absolute', bottom: 20, right: 20, fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--orange)' }}>
                        FIG. 3 — SENSOR DISTRIBUTION NETWORK
                    </div>
                </div>
            </div>
        </section>
    )
}

function NetworkNode({ name, status, data, color }: { name: string, status: string, data: string, color: string }) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            whileHover={{ scale: 1.02 }}
            style={{
                background: '#1A1D21',
                border: '1px solid var(--border-dark-strong)',
                padding: 24,
                boxShadow: '8px 8px 0 #000'
            }}
        >
            <div className="corner-bracket-tl" style={{ borderColor: 'rgba(255,255,255,0.2)' }} />
            
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 24 }}>
                <div style={{ width: 12, height: 12, background: color, borderRadius: '50%', boxShadow: `0 0 10px ${color}` }} className={status === 'CONNECTED' ? 'flicker' : ''} />
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color }}>{status}</div>
            </div>

            <div style={{ fontFamily: 'var(--font-display)', fontSize: 32, color: '#fff', marginBottom: 12, lineHeight: 1 }}>
                {name}
            </div>
            
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: 'rgba(255,255,255,0.4)', background: 'rgba(0,0,0,0.5)', padding: '8px 12px', border: '1px solid rgba(255,255,255,0.05)' }}>
                RX/TX: {data}
            </div>
        </motion.div>
    )
}
