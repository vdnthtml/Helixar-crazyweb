'use client'

import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion'
import { useRef, useState, useEffect } from 'react'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { GrainOverlay } from '@/components/ui/GrainOverlay'

const ease: [number, number, number, number] = [0.16, 1, 0.3, 1]

export default function Hero() {
    const [booting, setBooting] = useState(true)
    const sectionRef = useRef<HTMLElement>(null)
    const { scrollYProgress } = useScroll({
        target: sectionRef,
        offset: ['start start', 'end start'],
    })

    const bgY = useTransform(scrollYProgress, [0, 1], ['0px', '200px'])

    useEffect(() => {
        const timer = setTimeout(() => setBooting(false), 2400)
        return () => clearTimeout(timer)
    }, [])

    return (
        <section
            ref={sectionRef}
            id="hero"
            style={{
                background: 'var(--bg-base)',
                minHeight: '100vh',
                position: 'relative',
                overflow: 'hidden',
                paddingTop: '200px', // Asymmetric void
                paddingBottom: '160px',
            }}
        >
            <AnimatePresence>
                {booting && <BootSequence />}
            </AnimatePresence>

            <GrainOverlay opacity={0.05} />

            {/* GIANT BACKGROUND "HELIXAR" */}
            <motion.div
                style={{
                    y: bgY,
                    position: 'absolute',
                    top: '20%',
                    left: '-5%',
                    fontFamily: 'var(--font-display)',
                    fontSize: '35vw',
                    lineHeight: 0.8,
                    color: 'transparent',
                    WebkitTextStroke: '2px rgba(26,25,22,0.08)',
                    pointerEvents: 'none',
                    userSelect: 'none',
                    whiteSpace: 'nowrap',
                    zIndex: 0,
                    letterSpacing: '-0.05em',
                    rotate: -5
                }}
            >
                HELIXAR
            </motion.div>

            {/* CONTENT GRID */}
            <div style={{
                position: 'relative',
                zIndex: 1,
                maxWidth: 'var(--max-width)',
                width: '100%',
                margin: '0 auto',
                display: 'grid',
                gridTemplateColumns: '1.2fr 1fr',
                gap: '80px',
                padding: '0 24px',
                alignItems: 'start'
            }} className="mobile-stack">
                
                {/* LEFT COL: Bleeding Headline */}
                <div style={{ position: 'relative', left: '-5vw' }}>
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: booting ? 0 : 1 }}
                        transition={{ duration: 0.8, delay: 0.4 }}
                    >
                        <div className="ticket-label brutalist-border" style={{ marginBottom: 40, background: 'var(--bg-base)' }}>
                            [SYS.01] FACTORY STATUS: ONLINE
                        </div>

                        <div style={{
                            fontFamily: 'var(--font-display)',
                            fontSize: '15vw', // Massive, breaks container
                            lineHeight: 0.85,
                            letterSpacing: '-0.04em',
                            color: 'var(--text-primary)',
                            textTransform: 'uppercase',
                            whiteSpace: 'nowrap',
                            textShadow: '8px 8px 0 rgba(26,25,22,0.1)'
                        }}>
                            <motion.div initial={{ x: -100, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ duration: 0.6, delay: 0.5, ease }}>
                                YOUR
                            </motion.div>
                            <motion.div initial={{ x: -100, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ duration: 0.6, delay: 0.6, ease }}>
                                AGENTS
                            </motion.div>
                            <motion.div initial={{ x: -100, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ duration: 0.6, delay: 0.7, ease }} className="text-stroke-transparent">
                                FORGET
                            </motion.div>
                            <motion.div initial={{ x: -100, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ duration: 0.6, delay: 0.8, ease }}>
                                EVERYTHING
                            </motion.div>
                            <motion.div initial={{ x: -100, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ duration: 0.6, delay: 0.9, ease }} style={{ marginTop: '2vw' }}>
                                OURS <span style={{ background: 'var(--orange)', color: '#fff', padding: '0 20px', display: 'inline-block' }}>NEVER DO</span>
                            </motion.div>
                        </div>

                        <p style={{
                            marginTop: 64,
                            fontFamily: 'var(--font-mono)',
                            fontSize: 16,
                            color: 'var(--text-body)',
                            maxWidth: 480,
                            lineHeight: 1.6,
                            borderLeft: '2px solid var(--text-primary)',
                            paddingLeft: 24,
                            marginLeft: '5vw'
                        }}>
                            BUILD AI AGENTS THAT LIVE ON OUR WAREHOUSE FLOOR. THEY REMEMBER EVERY RUN, SHARE KNOWLEDGE, AND HARDEN THEIR LOGIC WITH EVERY CORRECTION.
                        </p>

                        <div style={{ marginTop: 64, marginLeft: '5vw', display: 'flex', gap: 24, alignItems: 'center' }}>
                            <a href="/signup" style={{ textDecoration: 'none' }}>
                                <button className="btn-primary">
                                    DEPLOY PROTOCOL →
                                </button>
                            </a>
                            <div style={{ fontFamily: 'var(--font-mono)', fontSize: 12, opacity: 0.5 }}>
                                [ FIG.1 : INITIATION ]
                            </div>
                        </div>
                    </motion.div>
                </div>

                {/* RIGHT COL: Exploded View Specs */}
                <motion.div
                    initial={{ opacity: 0, y: 100 }}
                    animate={{ opacity: booting ? 0 : 1, y: booting ? 100 : 0 }}
                    transition={{ duration: 0.8, delay: 1.1, ease }}
                    style={{ paddingTop: '80px', position: 'relative' }}
                >
                    <svg width="100%" height="40" style={{ position: 'absolute', top: 20, left: 0, overflow: 'visible' }}>
                        <line x1="0" y1="20" x2="100%" y2="20" stroke="var(--text-muted)" strokeWidth="1" strokeDasharray="4 4" />
                        <line x1="0" y1="15" x2="0" y2="25" stroke="var(--text-muted)" strokeWidth="1" />
                        <line x1="100%" y1="15" x2="100%" y2="25" stroke="var(--text-muted)" strokeWidth="1" />
                        <text x="50%" y="10" fontFamily="var(--font-mono)" fontSize="10" fill="var(--text-muted)" textAnchor="middle">1024px — STRUCTURE ARCHITECTURE</text>
                    </svg>

                    <ExplodedAgentView />
                </motion.div>
            </div>
            
            {/* Warning Banner absolute bottom */}
            <div style={{
                position: 'absolute',
                bottom: 0,
                left: 0,
                width: '100%',
                background: 'var(--text-primary)',
                color: 'var(--orange)',
                fontFamily: 'var(--font-mono)',
                fontSize: 12,
                letterSpacing: '0.2em',
                padding: '12px 24px',
                display: 'flex',
                justifyContent: 'space-between',
                zIndex: 10
            }}>
                <span>WARNING: PERSISTENT STORAGE ACTIVE</span>
                <span className="mobile-hide">ALL CORE MODULES VERIFIED</span>
                <span>[ 54.3490° N, 1.2340° W ]</span>
            </div>
        </section>
    )
}

function BootSequence() {
    const lines = [
        'EXEC SYS_BOOT_CFG',
        'MOUNTING PERSISTENT_VOLUMES [ /dev/sda1 ]',
        'VALIDATING NEURAL_SYNC ... OK',
        'CRUSHING STANDARD_UI ... OK',
        'INITIATING WAREHOUSE_PROTOCOL',
    ]
    const [index, setIndex] = useState(0)

    useEffect(() => {
        if (index < lines.length - 1) {
            const timer = setTimeout(() => setIndex(index + 1), 300)
            return () => clearTimeout(timer)
        }
    }, [index])

    return (
        <motion.div
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            style={{
                position: 'fixed',
                inset: 0,
                background: 'var(--bg-base)',
                zIndex: 10000,
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'flex-end',
                padding: '80px 40px',
                fontFamily: 'var(--font-mono)',
                color: 'var(--text-primary)',
            }}
        >
            <div style={{ maxWidth: 800, width: '100%' }}>
                <div style={{ fontSize: 64, fontWeight: 700, marginBottom: 40, letterSpacing: '-0.05em' }}>
                    HELIXAR_OS
                </div>
                {lines.slice(0, index + 1).map((line, i) => (
                    <div key={i} style={{ marginBottom: 16, fontSize: 16, borderLeft: '2px solid var(--text-primary)', paddingLeft: 16 }} className="flicker">
                        {line}
                    </div>
                ))}
                <motion.div
                    initial={{ width: '0%' }}
                    animate={{ width: '100%' }}
                    transition={{ duration: 1.8, ease: 'linear' }}
                    style={{
                        height: 4,
                        background: 'var(--text-primary)',
                        marginTop: 40,
                    }}
                />
            </div>
        </motion.div>
    )
}

function ExplodedAgentView() {
    return (
        <div style={{ position: 'relative', width: '100%', minHeight: 600 }}>
            {/* Connection Wires SVG */}
            <svg style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', zIndex: 0 }}>
                <path d="M 50 150 C 50 300, 200 150, 200 300" fill="none" stroke="var(--border)" strokeWidth="2" strokeDasharray="4 4" />
                <path d="M 250 100 L 250 400" fill="none" stroke="var(--orange)" strokeWidth="2" />
                <circle cx="250" cy="100" r="4" fill="var(--orange)" />
                <circle cx="250" cy="400" r="4" fill="var(--orange)" />
            </svg>

            {/* Top Component: Memory Bank */}
            <motion.div 
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
                style={{
                    position: 'absolute',
                    top: 40,
                    left: 20,
                    width: 280,
                    background: 'rgba(255, 255, 255, 0.7)',
                    backdropFilter: 'blur(8px)',
                    border: '2px solid var(--border)',
                    boxShadow: '8px 8px 0 var(--border)',
                    padding: 24,
                    zIndex: 2
                }}
            >
                <div className="corner-bracket-tl" />
                <div className="corner-bracket-tr" />
                
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10, letterSpacing: '0.1em', marginBottom: 16 }}>
                    MOD_01 / VECTOR_MEMORY
                </div>
                
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(8, 1fr)', gap: 4 }}>
                    {[...Array(32)].map((_, i) => (
                        <div key={i} style={{ 
                            aspectRatio: '1', 
                            background: i % 7 === 0 ? 'var(--orange)' : 'rgba(26,25,22,0.1)',
                            border: '1px solid var(--border)',
                            opacity: i % 3 === 0 ? 0.4 : 1
                        }} />
                    ))}
                </div>
            </motion.div>

            {/* Middle Component: Processor Node */}
            <motion.div 
                animate={{ y: [0, 15, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
                style={{
                    position: 'absolute',
                    top: 240,
                    right: 0,
                    width: 300,
                    background: 'var(--bg-dark)',
                    border: '1px solid var(--border-dark-strong)',
                    boxShadow: '12px 12px 0 #000',
                    padding: 24,
                    zIndex: 3
                }}
            >
                <div className="corner-screw tl" style={{ borderColor: 'rgba(255,255,255,0.3)' }} />
                <div className="corner-screw tr" style={{ borderColor: 'rgba(255,255,255,0.3)' }} />
                <div className="corner-screw bl" style={{ borderColor: 'rgba(255,255,255,0.3)' }} />
                <div className="corner-screw br" style={{ borderColor: 'rgba(255,255,255,0.3)' }} />

                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 24 }}>
                    <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--orange)', letterSpacing: '0.1em' }}>
                        MOD_02 / LOGIC_CORE
                    </div>
                    <div className="flicker" style={{ width: 8, height: 8, background: 'var(--orange)', borderRadius: '50%', boxShadow: '0 0 10px var(--orange)' }} />
                </div>

                <div style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: '#A09D9A', lineHeight: 1.6 }}>
                    <div>{'>'} HEURISTIC_SYNC: OK</div>
                    <div>{'>'} THREAD_POOL: 1024</div>
                    <div style={{ color: '#fff', marginTop: 8 }}>[ EXECUTING TASK_88A2 ]</div>
                </div>
                
                <Progress value={84} className="h-2 bg-white/10 mt-6 rounded-none" indicatorClassName="bg-white rounded-none" />
            </motion.div>

            {/* Spec Callout */}
            <div style={{
                position: 'absolute',
                bottom: 80,
                left: 40,
                fontFamily: 'var(--font-mono)',
                fontSize: 11,
                borderLeft: '2px solid var(--orange)',
                paddingLeft: 12,
                maxWidth: 200
            }}>
                <strong>FIG 2.</strong><br/>
                Raw execution speed. No rounded corners. No wasted cycles.
            </div>
        </div>
    )
}
