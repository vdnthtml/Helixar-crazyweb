'use client'

import { motion } from 'framer-motion'

export default function Footer() {
    return (
        <footer style={{ background: 'var(--bg-base)', borderTop: '4px solid #1A1916', color: 'var(--text-primary)', position: 'relative', overflow: 'hidden' }}>
            <div style={{
                maxWidth: 'var(--max-width)', margin: '0 auto', padding: '120px 24px',
            }}>
                <div style={{ display: 'grid', gridTemplateColumns: 'minmax(300px, 1fr) 1fr', gap: 80, paddingBottom: 80, borderBottom: '2px solid var(--border)' }} className="mobile-stack">
                    
                    {/* Left Brand */}
                    <div>
                        <div style={{ fontFamily: 'var(--font-display)', fontSize: 80, lineHeight: 0.8, letterSpacing: '-0.02em', marginBottom: 24 }}>
                            HELIXAR <br/><span className="text-stroke-transparent">OS</span>
                        </div>
                        <p style={{ fontFamily: 'var(--font-mono)', fontSize: 14, color: 'var(--text-body)', maxWidth: 300, lineHeight: 1.6 }}>
                            INDUSTRIAL AGENT WAREHOUSE.<br/>
                            BUILT FOR PERSISTENCE.
                        </p>

                        <div style={{ marginTop: 40, display: 'flex', gap: 16 }}>
                            <div style={{ width: 12, height: 12, background: 'var(--orange)', border: '2px solid #000' }} className="flicker" />
                            <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10, letterSpacing: '0.2em' }}>SF_CORE_01 // ONLINE</div>
                        </div>
                    </div>

                    {/* Right Nav Links */}
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 40 }}>
                        <div>
                            <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10, fontWeight: 700, letterSpacing: '0.2em', marginBottom: 32, color: 'var(--text-muted)' }}>
                                [ INFRASTRUCTURE ]
                            </div>
                            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 24 }}>
                                <li><a href="#how-it-works" className="btn-ghost" style={{ fontFamily: 'var(--font-mono)', fontSize: 16, textTransform: 'uppercase' }}>Assembly Line</a></li>
                                <li><a href="#remotes" className="btn-ghost" style={{ fontFamily: 'var(--font-mono)', fontSize: 16, textTransform: 'uppercase' }}>Sensors</a></li>
                                <li><a href="#pricing" className="btn-ghost" style={{ fontFamily: 'var(--font-mono)', fontSize: 16, textTransform: 'uppercase' }}>Tiers</a></li>
                            </ul>
                        </div>
                        <div>
                            <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10, fontWeight: 700, letterSpacing: '0.2em', marginBottom: 32, color: 'var(--text-muted)' }}>
                                [ COMPANY ]
                            </div>
                            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 24 }}>
                                <li><a href="#" className="btn-ghost" style={{ fontFamily: 'var(--font-mono)', fontSize: 16, textTransform: 'uppercase' }}>Manifesto</a></li>
                                <li><a href="#" className="btn-ghost" style={{ fontFamily: 'var(--font-mono)', fontSize: 16, textTransform: 'uppercase' }}>X (Twitter)</a></li>
                                <li><a href="#" className="btn-ghost" style={{ fontFamily: 'var(--font-mono)', fontSize: 16, textTransform: 'uppercase' }}>GitHub</a></li>
                            </ul>
                        </div>
                    </div>
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: 40, flexWrap: 'wrap', gap: 24 }}>
                    <div style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--text-muted)' }}>
                        © 2026 HELIXAR_OS. ALL RIGHTS RESERVED.
                    </div>
                    <div style={{ display: 'flex', gap: 24, fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--text-muted)' }}>
                        <a href="#" className="btn-ghost">PRIVACY</a>
                        <a href="#" className="btn-ghost">TERMS</a>
                    </div>
                </div>
            </div>
        </footer>
    )
}
