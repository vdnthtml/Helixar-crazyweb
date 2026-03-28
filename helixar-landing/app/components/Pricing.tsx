'use client'

import { motion } from 'framer-motion'
import { useState } from 'react'

export default function Pricing() {
    const [annual, setAnnual] = useState(false)

    return (
        <section 
            id="pricing"
            style={{ 
                background: 'var(--bg-alt)', 
                position: 'relative', 
                padding: '160px 24px',
            }}
        >
            <div style={{
                position: 'relative', zIndex: 1,
                maxWidth: 'var(--max-width)', margin: '0 auto',
            }}>
                <div style={{ textAlign: 'center', marginBottom: 80 }}>
                    <div className="ticket-label brutalist-border" style={{ marginBottom: 24, background: '#fff' }}>
                        [SYS.04] LICENSING & DEPLOYMENT
                    </div>
                    
                    <h2 style={{
                        fontFamily: 'var(--font-display)',
                        fontSize: 'clamp(64px, 10vw, 120px)',
                        lineHeight: 0.85,
                        letterSpacing: '-0.02em',
                        color: 'var(--text-primary)',
                        textTransform: 'uppercase',
                    }}>
                        FACTORY <span className="text-stroke-transparent">ACCESS</span> TIERS
                    </h2>
                    
                    {/* Industrial Toggle Switch */}
                    <div style={{ display: 'flex', justifyContent: 'center', marginTop: 64 }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 24, padding: 16, border: '2px solid var(--border)', background: 'var(--bg-base)', boxShadow: '8px 8px 0 var(--border)' }}>
                            <span style={{ fontFamily: 'var(--font-mono)', fontSize: 14, color: !annual ? 'var(--orange)' : 'var(--text-muted)' }}>MONTHLY_BILLING</span>
                            <div 
                                onClick={() => setAnnual(!annual)}
                                style={{
                                    width: 80, height: 40, border: '2px solid var(--border)',
                                    background: 'var(--border)', position: 'relative',
                                    cursor: 'pointer', display: 'flex', alignItems: 'center', padding: 4
                                }}
                            >
                                <motion.div
                                    animate={{ x: annual ? 40 : 0 }}
                                    transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                                    style={{ width: 28, height: 28, background: 'var(--orange)', border: '2px solid #000' }}
                                />
                            </div>
                            <span style={{ fontFamily: 'var(--font-mono)', fontSize: 14, color: annual ? 'var(--orange)' : 'var(--text-muted)' }}>ANNUAL_BILLING</span>
                        </div>
                    </div>
                </div>

                <div style={{ 
                    display: 'grid', 
                    gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', 
                    gap: 32,
                    marginTop: 80,
                    alignItems: 'end'
                }}>
                    
                    {/* HOBBY TIER */}
                    <motion.div
                        whileHover={{ y: -8 }}
                        style={{
                            background: 'var(--bg-base)',
                            border: '2px solid var(--border)',
                            padding: 40,
                            boxShadow: '12px 12px 0 var(--border)',
                            position: 'relative'
                        }}
                    >
                        <div className="corner-bracket-tl" />
                        <div className="corner-bracket-tr" />
                        
                        <div style={{ fontFamily: 'var(--font-mono)', fontSize: 14, color: 'var(--text-muted)', marginBottom: 8 }}>TIER_01</div>
                        <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 48, lineHeight: 1, marginBottom: 24 }}>PROTOTYPE</h3>
                        
                        <div style={{ fontFamily: 'var(--font-mono)', fontSize: 48, fontWeight: 700, marginBottom: 40, borderBottom: '2px solid var(--border)', paddingBottom: 24 }}>
                            {annual ? '$0' : '$0'}<span style={{ fontSize: 14, color: 'var(--text-muted)' }}>/mo</span>
                        </div>

                        <ul style={{ listStyle: 'none', margin: 0, padding: 0, fontFamily: 'var(--font-mono)', fontSize: 14, color: 'var(--text-body)', display: 'flex', flexDirection: 'column', gap: 16 }}>
                            <li style={{ display: 'flex', gap: 12 }}><span style={{ color: 'var(--orange)' }}>{'>'}</span> 1 Persistent Agent</li>
                            <li style={{ display: 'flex', gap: 12 }}><span style={{ color: 'var(--orange)' }}>{'>'}</span> Daily Execution Crons</li>
                            <li style={{ display: 'flex', gap: 12 }}><span style={{ color: 'var(--orange)' }}>{'>'}</span> Bring Your Own LLM Key</li>
                            <li style={{ display: 'flex', gap: 12, opacity: 0.5 }}><span style={{ color: 'var(--text-muted)' }}>{'>'}</span> No Team Access</li>
                        </ul>

                        <button className="btn-primary" style={{ width: '100%', marginTop: 64, justifyContent: 'center' }}>
                            BOOT PROTOTYPE
                        </button>
                    </motion.div>

                    {/* PRO TIER */}
                    <motion.div
                        whileHover={{ y: -8 }}
                        style={{
                            background: 'var(--bg-dark)',
                            border: '2px solid var(--border-dark-strong)',
                            padding: '64px 40px 40px',
                            boxShadow: '12px 12px 0 #000',
                            position: 'relative',
                            color: '#fff',
                            marginTop: -40
                        }}
                    >
                        <div className="vent-pattern" style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 40, opacity: 0.1 }} />
                        
                        {/* Orange Warning Tape Left */}
                        <div style={{ position: 'absolute', top: 0, left: -2, bottom: 0, width: 4, background: 'var(--orange)' }} />

                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
                            <div style={{ fontFamily: 'var(--font-mono)', fontSize: 14, color: 'var(--orange)' }}>TIER_02</div>
                            <div className="flicker" style={{ width: 12, height: 12, background: 'var(--orange)', borderRadius: '50%' }} />
                        </div>
                        <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 64, lineHeight: 1, marginBottom: 24, letterSpacing: '0.05em' }}>PRODUCTION</h3>
                        
                        <div style={{ fontFamily: 'var(--font-mono)', fontSize: 64, fontWeight: 700, marginBottom: 40, borderBottom: '2px solid var(--border-dark-strong)', paddingBottom: 24 }}>
                            {annual ? '$39' : '$49'}<span style={{ fontSize: 14, color: 'rgba(255,255,255,0.4)' }}>/mo</span>
                        </div>

                        <ul style={{ listStyle: 'none', margin: 0, padding: 0, fontFamily: 'var(--font-mono)', fontSize: 15, color: 'rgba(255,255,255,0.8)', display: 'flex', flexDirection: 'column', gap: 16 }}>
                            <li style={{ display: 'flex', gap: 12 }}><span style={{ color: 'var(--orange)' }}>[✓]</span> Unlimited Agents</li>
                            <li style={{ display: 'flex', gap: 12 }}><span style={{ color: 'var(--orange)' }}>[✓]</span> Sub-second Sync Ledger</li>
                            <li style={{ display: 'flex', gap: 12 }}><span style={{ color: 'var(--orange)' }}>[✓]</span> Hosted Claude/GPT-4o Ops</li>
                            <li style={{ display: 'flex', gap: 12 }}><span style={{ color: 'var(--orange)' }}>[✓]</span> Slack/WhatsApp Injectors</li>
                        </ul>

                        <button className="btn-primary" style={{ width: '100%', marginTop: 64, justifyContent: 'center', background: 'var(--orange)', color: '#000', border: 'none', boxShadow: 'none' }}>
                            UPGRADE FACTORY
                        </button>
                    </motion.div>

                </div>
            </div>
        </section>
    )
}
