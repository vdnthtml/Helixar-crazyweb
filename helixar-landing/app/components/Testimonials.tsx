'use client'

import { motion } from 'framer-motion'

export default function Testimonials() {
    const reports = [
        {
            stat: "300+",
            metric: "HOURS SAVED",
            quote: "We hooked Helixar into our Slack. It now handles 80% of our L1 support without dropping context. It remembers specific customer quirks that prompt wrappers always forgot.",
            operator: "OP_01 // SARAH J.",
            role: "LEAD ENGINEER"
        },
        {
            stat: "0ms",
            metric: "CONTEXT LOSS",
            quote: "Finally, an agent that doesn't need a 10-page prompt every morning. I correct it once in WhatsApp, and the whole factory learns the rule permanently.",
            operator: "OP_02 // MARCUS T.",
            role: "TECH FOUNDER"
        }
    ]

    return (
        <section 
            id="testimonials"
            style={{ 
                background: 'var(--bg-base)', 
                position: 'relative', 
                padding: '160px 24px',
                borderBottom: '2px solid var(--border)'
            }}
        >
            <div style={{
                maxWidth: 'var(--max-width)', margin: '0 auto',
            }}>
                
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 80, borderBottom: '2px solid var(--border)', paddingBottom: 24 }} className="mobile-stack">
                    <div>
                        <div className="ticket-label brutalist-border" style={{ marginBottom: 24, background: '#fff' }}>
                            [SYS.05] OPERATOR VALIDATIONS
                        </div>
                        <h2 style={{
                            fontFamily: 'var(--font-display)',
                            fontSize: 'clamp(48px, 8vw, 96px)',
                            lineHeight: 0.85,
                            letterSpacing: '-0.02em',
                            color: 'var(--text-primary)',
                            textTransform: 'uppercase',
                        }}>
                            FIELD <span className="text-stroke-transparent">REPORTS</span>
                        </h2>
                    </div>

                    <div style={{ fontFamily: 'var(--font-mono)', fontSize: 14, color: 'var(--text-muted)', textAlign: 'right' }}>
                        DATA GATHERED: ACTIVE FACTORY DEPLOYMENTS<br/>
                        STATUS: UNFILTERED
                    </div>
                </div>

                <div style={{ 
                    display: 'grid', 
                    gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', 
                    gap: 40 
                }}>
                    {reports.map((r, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: i * 0.1 }}
                            style={{
                                background: 'var(--bg-alt)',
                                border: '2px solid var(--border)',
                                padding: 40,
                                position: 'relative',
                                boxShadow: '8px 8px 0 var(--border)'
                            }}
                        >
                            <div className="corner-bracket-tl" />
                            <div className="corner-bracket-br" />

                            <div style={{ display: 'flex', gap: 24, marginBottom: 40, alignItems: 'flex-end' }}>
                                <div style={{ fontFamily: 'var(--font-display)', fontSize: 80, lineHeight: 0.8, color: 'var(--orange)' }}>
                                    {r.stat}
                                </div>
                                <div style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--text-muted)', letterSpacing: '0.1em', marginBottom: 8 }}>
                                    {r.metric}
                                </div>
                            </div>

                            <p style={{
                                fontFamily: 'var(--font-mono)',
                                fontSize: 16,
                                color: 'var(--text-primary)',
                                lineHeight: 1.6,
                                marginBottom: 40
                            }}>
                                "{r.quote}"
                            </p>

                            <div style={{ display: 'flex', justifyContent: 'space-between', borderTop: '2px solid var(--border)', paddingTop: 24 }}>
                                <div style={{ fontFamily: 'var(--font-mono)', fontSize: 12, fontWeight: 700, color: 'var(--text-primary)' }}>
                                    {r.operator}
                                </div>
                                <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--text-muted)' }}>
                                    {r.role}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>

            </div>
        </section>
    )
}
