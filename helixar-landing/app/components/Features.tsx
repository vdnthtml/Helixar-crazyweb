'use client'

import { motion } from 'framer-motion'

export default function Features() {
    const features = [
        {
            title: "EXTERNAL MEMORY DRIVE",
            spec: "CAP_01",
            desc: "Agents mount a persistent external drive. They read/write state continuously. No more 'Who are you again?'",
            val: "99.9%"
        },
        {
            title: "COLLABORATIVE SWARM",
            spec: "CAP_02",
            desc: "When one agent learns a rule, the entire factory updates its heuristic ledger. Collective intelligence.",
            val: "SYNC_0ms"
        },
        {
            title: "AUTONOMOUS EXECUTION",
            spec: "CAP_03",
            desc: "No chat interfaces required. Agents run strictly on chron jobs or webhooks, executing in the dark.",
            val: "HEADLESS"
        },
        {
            title: "OPEN ARCHITECTURE",
            spec: "CAP_04",
            desc: "Plug your custom models or fine-tunes directly into the system. Unrestricted API access.",
            val: "BYO_LLM"
        }
    ]

    return (
        <section 
            style={{ 
                background: 'var(--bg-base)', 
                position: 'relative', 
                overflow: 'hidden',
                padding: '160px 24px',
            }}
        >
            <div style={{ maxWidth: 'var(--max-width)', margin: '0 auto' }}>
                
                <div style={{ display: 'grid', gridTemplateColumns: 'minmax(400px, 1fr) 2fr', gap: 80, alignItems: 'start' }} className="mobile-stack">
                    
                    {/* Left: Titles */}
                    <div style={{ position: 'sticky', top: 120 }}>
                        <div className="ticket-label brutalist-border" style={{ marginBottom: 40, background: '#fff' }}>
                            [SYS.03] FACTORY CAPABILITIES
                        </div>
                        <h2 style={{
                            fontFamily: 'var(--font-display)',
                            fontSize: 'clamp(80px, 12vw, 160px)',
                            lineHeight: 0.85,
                            letterSpacing: '-0.04em',
                            color: 'var(--text-primary)',
                            textTransform: 'uppercase',
                            marginLeft: '-4vw'
                        }}>
                            BUILT <br/>
                            <span className="text-stroke-transparent">HARDER</span>
                        </h2>
                        
                        <div style={{ marginTop: 80, borderLeft: '2px solid var(--text-primary)', paddingLeft: 24, paddingBottom: 24 }}>
                            <div style={{ fontFamily: 'var(--font-mono)', fontSize: 14, color: 'var(--text-body)', marginBottom: 12 }}>
                                WARNING: INDUSTRIAL USE ONLY.
                            </div>
                            <div style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--orange)', textTransform: 'uppercase' }}>
                                NOT DESIGNED FOR CASUAL CHAT.
                            </div>
                        </div>

                        {/* Huge Blueprint Arrow */}
                        <svg width="40" height="200" style={{ marginTop: 40, overflow: 'visible' }}>
                            <line x1="20" y1="0" x2="20" y2="180" stroke="var(--text-primary)" strokeWidth="2" />
                            <polygon points="10,170 30,170 20,190" fill="var(--text-primary)" />
                        </svg>
                    </div>

                    {/* Right: Grid of Brutal Cards */}
                    <div style={{ 
                        display: 'grid', 
                        gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', 
                        gap: 32,
                        marginTop: 40
                    }}>
                        {features.map((f, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 40 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, margin: "-100px" }}
                                transition={{ duration: 0.5, delay: i * 0.1 }}
                                className="brutalist-border"
                                style={{
                                    background: 'var(--bg-alt)',
                                    padding: '40px 32px',
                                    position: 'relative',
                                    display: 'flex',
                                    flexDirection: 'column'
                                }}
                            >
                                <div className="corner-screw tl" />
                                <div className="corner-screw tr" />
                                <div className="corner-screw bl" />
                                <div className="corner-screw br" />

                                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 64, alignItems: 'flex-start' }}>
                                    <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--text-muted)' }}>
                                        {f.spec}
                                    </div>
                                    <div style={{ 
                                        fontFamily: 'var(--font-mono)', 
                                        background: 'var(--text-primary)', 
                                        color: 'var(--orange)',
                                        padding: '4px 8px',
                                        fontSize: 10,
                                        letterSpacing: '0.1em'
                                    }}>
                                        {f.val}
                                    </div>
                                </div>

                                <h3 style={{
                                    fontFamily: 'var(--font-display)',
                                    fontSize: 48,
                                    lineHeight: 0.9,
                                    color: 'var(--text-primary)',
                                    marginBottom: 24
                                }}>
                                    {f.title}
                                </h3>

                                <p style={{
                                    fontFamily: 'var(--font-mono)',
                                    fontSize: 14,
                                    color: 'var(--text-body)',
                                    lineHeight: 1.6,
                                    marginTop: 'auto'
                                }}>
                                    {f.desc}
                                </p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    )
}
