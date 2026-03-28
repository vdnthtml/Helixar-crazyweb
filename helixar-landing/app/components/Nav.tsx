'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { useState, useEffect } from 'react'

export default function Nav() {
    const [scrolled, setScrolled] = useState(false)
    const [mobileOpen, setMobileOpen] = useState(false)

    useEffect(() => {
        const h = () => setScrolled(window.scrollY > 20)
        window.addEventListener('scroll', h)
        return () => window.removeEventListener('scroll', h)
    }, [])

    return (
        <nav
            style={{
                position: 'fixed',
                top: 0, left: 0, right: 0,
                height: 'var(--nav-height)',
                display: 'flex',
                alignItems: 'center',
                padding: '0 24px',
                zIndex: 9999,
                background: scrolled ? 'var(--bg-base)' : 'transparent',
                borderBottom: scrolled ? '2px solid var(--border)' : 'none',
                transition: 'background 0.1s, border-color 0.1s',
            }}
        >
            <div style={{ maxWidth: 'var(--max-width)', margin: '0 auto', width: '100%', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                
                {/* Logo Brutalist */}
                <a href="/" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 12 }}>
                    <div style={{ width: 20, height: 20, background: 'var(--text-primary)' }} />
                    <span style={{ fontFamily: 'var(--font-display)', fontSize: 28, color: 'var(--text-primary)', lineHeight: 1, letterSpacing: '-0.02em', textTransform: 'uppercase' }}>
                        HELIXAR_OS
                    </span>
                </a>

                {/* Desktop Links */}
                <div style={{ display: 'flex', gap: 40, alignItems: 'center' }} className="mobile-hide">
                    <NavLink href="#problem" text="SYS.ERR" />
                    <NavLink href="#how-it-works" text="FACTORY" />
                    <NavLink href="#pricing" text="MODULES" />
                    <a href="/login" style={{ textDecoration: 'none' }}>
                        <button className="btn-primary" style={{ height: 48, padding: '0 24px', fontSize: 14 }}>
                            MOUNT
                        </button>
                    </a>
                </div>

                {/* Mobile Hamburger Brutalist */}
                <button 
                    className="mobile-flex"
                    onClick={() => setMobileOpen(!mobileOpen)}
                    style={{ 
                        width: 48, height: 48, background: 'var(--text-primary)', border: 'none',
                        display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 6,
                        cursor: 'pointer', zIndex: 10000,
                        position: 'relative'
                    }}
                >
                    <motion.div animate={{ rotate: mobileOpen ? 45 : 0, y: mobileOpen ? 10 : 0 }} style={{ width: 24, height: 4, background: '#fff' }} />
                    <motion.div animate={{ opacity: mobileOpen ? 0 : 1 }} style={{ width: 24, height: 4, background: '#fff' }} />
                    <motion.div animate={{ rotate: mobileOpen ? -45 : 0, y: mobileOpen ? -10 : 0 }} style={{ width: 24, height: 4, background: '#fff' }} />
                </button>
            </div>

            {/* Mobile Snap Fullscreen */}
            <AnimatePresence>
                {mobileOpen && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0 }} // Snap transition
                        style={{
                            position: 'fixed', inset: 0, background: '#000', zIndex: 9998,
                            padding: '120px 24px 40px', display: 'flex', flexDirection: 'column',
                            overflowY: 'auto'
                        }}
                    >
                        <div style={{ position: 'absolute', top: 20, left: 24, fontFamily: 'var(--font-mono)', color: 'var(--orange)' }}>
                            [ MNU_ACTIVE ]
                        </div>
                        
                        <div style={{ display: 'flex', flexDirection: 'column', gap: 0, marginTop: 'auto', marginBottom: 'auto' }}>
                            <MobileNavLink href="#problem" text="SYS.ERR" onClick={() => setMobileOpen(false)} />
                            <MobileNavLink href="#how-it-works" text="FACTORY" onClick={() => setMobileOpen(false)} />
                            <MobileNavLink href="#remotes" text="SENSORS" onClick={() => setMobileOpen(false)} />
                            <MobileNavLink href="#pricing" text="TIERS" onClick={() => setMobileOpen(false)} />
                            
                            <a href="/login" onClick={() => setMobileOpen(false)} style={{ textDecoration: 'none', marginTop: 40 }}>
                                <div style={{ 
                                    background: 'var(--orange)', color: '#000', padding: '24px', 
                                    fontFamily: 'var(--font-display)', fontSize: '20vh', lineHeight: 0.8,
                                    textTransform: 'uppercase'
                                }}>
                                    MOUNT
                                </div>
                            </a>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    )
}

function NavLink({ href, text }: { href: string, text: string }) {
    return (
        <a href={href} style={{ textDecoration: 'none', position: 'relative', display: 'inline-block' }} className="nav-link-brutal">
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: 14, fontWeight: 700, color: 'var(--text-primary)', letterSpacing: '0.1em' }}>
                [{text}]
            </span>
        </a>
    )
}

function MobileNavLink({ href, text, onClick }: { href: string, text: string, onClick: () => void }) {
    return (
        <a href={href} onClick={onClick} style={{ textDecoration: 'none', borderBottom: '2px solid rgba(255,255,255,0.1)' }}>
            <div style={{ 
                fontFamily: 'var(--font-display)', fontSize: '20vh', lineHeight: 0.85, 
                color: '#fff', textTransform: 'uppercase', padding: '2vh 0',
                letterSpacing: '-0.02em'
            }}>
                {text}
            </div>
        </a>
    )
}
