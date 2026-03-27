'use client'

import { motion, useScroll, useTransform, useInView } from 'framer-motion'
import { useRef, useState, useEffect } from 'react'

const ease: [number, number, number, number] = [0.16, 1, 0.3, 1]

export default function Hero() {
    const sectionRef = useRef<HTMLElement>(null)
    const { scrollYProgress } = useScroll({
        target: sectionRef,
        offset: ['start start', 'end start'],
    })
    // Parallax — background text moves slower
    const bgY = useTransform(scrollYProgress, [0, 1], ['0px', '120px'])

    return (
        <section
            ref={sectionRef}
            id="hero"
            style={{
                background: '#F5F2EE',
                minHeight: '100vh',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                position: 'relative',
                overflow: 'hidden',
                paddingBottom: 80,
            }}
        >
            {/* ── GIANT BACKGROUND "HELIXAR" ── */}
            <motion.div
                style={{
                    y: bgY,
                    position: 'fixed',
                    top: '50%',
                    left: '50%',
                    transform: 'translate(-50%, -50%)',
                    fontFamily: 'var(--font-display)',
                    fontSize: '30vw',
                    lineHeight: 1,
                    color: '#1A1916',
                    opacity: 0.03,
                    pointerEvents: 'none',
                    userSelect: 'none',
                    whiteSpace: 'nowrap',
                    zIndex: 0,
                    letterSpacing: '-0.02em',
                }}
            >
                <motion.span
                    animate={{ x: [0, 10, 0, -10, 0], y: [0, -5, 0, 5, 0] }}
                    transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut' }}
                    style={{ display: 'inline-block' }}
                >
                    HELIXAR
                </motion.span>
            </motion.div>

            {/* ── CONTENT STACK ── */}
            <div
                style={{
                    position: 'relative',
                    zIndex: 1,
                    maxWidth: 900,
                    width: '100%',
                    margin: '0 auto',
                    padding: 'clamp(120px, 18vw, 200px) 24px 0',
                    textAlign: 'center',
                }}
            >
                {/* 1. Ticket */}
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, ease, delay: 0 }}
                    style={{ marginBottom: 24, display: 'flex', justifyContent: 'center' }}
                >
                    <div className="ticket-label">AGENT FACTORY</div>
                </motion.div>

                {/* 2. Headline */}
                <div
                    style={{
                        fontFamily: 'var(--font-display)',
                        fontSize: 'clamp(64px, 10vw, 140px)',
                        lineHeight: 0.9,
                        letterSpacing: '-0.02em',
                        color: 'var(--text-primary)',
                        textTransform: 'uppercase',
                    }}
                >
                    <motion.div
                        initial={{ opacity: 0, y: 40 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, ease, delay: 0.08 }}
                    >
                        YOUR AGENTS
                    </motion.div>
                    <motion.div
                        initial={{ opacity: 0, y: 40 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, ease, delay: 0.16 }}
                    >
                        FORGET EVERYTHING.
                    </motion.div>
                    <motion.div
                        initial={{ opacity: 0, y: 40 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, ease, delay: 0.24 }}
                    >
                        OURS{' '}
                        <span
                            className="stamp"
                            style={{
                                padding: '0 16px',
                                transform: 'rotate(-2deg)',
                                display: 'inline-block',
                            }}
                        >
                            NEVER DO.
                        </span>
                    </motion.div>
                </div>

                {/* 3. Subhead */}
                <motion.p
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, ease, delay: 0.34 }}
                    style={{
                        marginTop: 28,
                        fontFamily: 'var(--font-ui)',
                        fontSize: 20,
                        fontWeight: 400,
                        color: '#6B6B72',
                        maxWidth: 600,
                        margin: '28px auto 0',
                        lineHeight: 1.6,
                    }}
                >
                    Build AI agents from Claude, Slack, or WhatsApp. They live on our
                    servers — not inside any chatbot. Remember everything. Get smarter
                    every time you correct them.
                </motion.p>

                {/* 4. CTA row */}
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, ease, delay: 0.42 }}
                    style={{
                        marginTop: 48,
                        display: 'flex',
                        justifyContent: 'center',
                        gap: 24,
                        alignItems: 'center',
                        flexWrap: 'wrap',
                    }}
                >
                    <a href="/signup" style={{ textDecoration: 'none' }}>
                        <button className="btn-primary">Sign in with Google →</button>
                    </a>
                    <a
                        href="#problem"
                        className="btn-ghost"
                        style={{ textDecoration: 'none' }}
                    >
                        See the problem ↓
                    </a>
                </motion.div>

                {/* 5. Access points */}
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, ease, delay: 0.50 }}
                    style={{ marginTop: 40, textAlign: 'center' }}
                >
                    <div
                        style={{
                            fontFamily: 'var(--font-mono)',
                            fontSize: 12,
                            color: '#999690',
                            textTransform: 'uppercase',
                            letterSpacing: '0.1em',
                            marginBottom: 12,
                        }}
                    >
                        CREATE AGENTS FROM
                    </div>
                    <div
                        style={{
                            display: 'flex',
                            justifyContent: 'center',
                            gap: 12,
                            flexWrap: 'wrap',
                        }}
                    >
                        {['Claude', 'Slack', 'WhatsApp', 'Dashboard'].map((label) => (
                            <span
                                key={label}
                                style={{
                                    background: '#1A1916',
                                    color: '#fff',
                                    fontFamily: 'var(--font-ui)',
                                    fontWeight: 500,
                                    fontSize: 14,
                                    height: 32,
                                    padding: '0 14px',
                                    borderRadius: 6,
                                    display: 'inline-flex',
                                    alignItems: 'center',
                                }}
                            >
                                {label}
                            </span>
                        ))}
                    </div>
                </motion.div>

                {/* ── HERO VISUAL: DARK PANEL ── */}
                <motion.div
                    initial={{ opacity: 0, y: 60 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease, delay: 0.6 }}
                    style={{
                        marginTop: 64,
                        maxWidth: 1000,
                        width: '100%',
                        marginLeft: 'auto',
                        marginRight: 'auto',
                    }}
                >
                    <AgentPanel />
                </motion.div>
            </div>
        </section>
    )
}

/* ──────────────────────────────────────────────────────── */
/* AGENT PANEL — split terminal + agent card               */
/* ──────────────────────────────────────────────────────── */

function AgentPanel() {
    return (
        <div
            className="dark-panel"
            style={{
                minHeight: 400,
                display: 'flex',
                flexDirection: 'column',
            }}
        >
            {/* Window chrome */}
            <div
                style={{
                    height: 40,
                    background: '#141618',
                    borderBottom: '1px solid rgba(255,255,255,0.06)',
                    padding: '0 16px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 8,
                    flexShrink: 0,
                }}
            >
                <div style={{ display: 'flex', gap: 6 }}>
                    {['#FF5F57', '#FEBC2E', '#28C840'].map((c) => (
                        <div
                            key={c}
                            style={{
                                width: 12,
                                height: 12,
                                borderRadius: '50%',
                                background: c,
                            }}
                        />
                    ))}
                </div>
                <span
                    style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: 12,
                        color: 'rgba(250,249,247,0.4)',
                        textTransform: 'uppercase',
                        letterSpacing: '0.1em',
                        marginLeft: 8,
                    }}
                >
                    helixar agent factory
                </span>
            </div>

            {/* Split view */}
            <div
                style={{
                    display: 'grid',
                    gridTemplateColumns: '1fr 1fr',
                    flex: 1,
                    minHeight: 0,
                }}
                className="mobile-stack"
            >
                {/* LEFT — Terminal */}
                <div
                    style={{
                        borderRight: '1px solid rgba(255,255,255,0.06)',
                        padding: 24,
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'center',
                    }}
                >
                    <div
                        style={{
                            fontFamily: 'var(--font-mono)',
                            fontSize: 10,
                            color: '#A09D9A',
                            textTransform: 'uppercase',
                            letterSpacing: '0.1em',
                            marginBottom: 16,
                        }}
                    >
                        NEW AGENT
                    </div>
                    <TypewriterInput />
                </div>

                {/* RIGHT — Agent card */}
                <div
                    style={{
                        padding: 24,
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'center',
                    }}
                >
                    <AgentCard />
                </div>
            </div>

            {/* BOTTOM — Shared memory pipeline */}
            <div
                style={{
                    borderTop: '1px solid rgba(255,255,255,0.06)',
                    padding: '20px 24px',
                }}
            >
                <SharedMemoryRow />
            </div>
        </div>
    )
}

/* ── Typewriter Input ── */

function TypewriterInput() {
    const text = "Track Nike's TikTok daily, brief me Monday mornings"
    const [displayed, setDisplayed] = useState('')
    const [submitted, setSubmitted] = useState(false)
    const [cursorVisible, setCursorVisible] = useState(true)

    useEffect(() => {
        let i = 0
        const interval = setInterval(() => {
            if (i <= text.length) {
                setDisplayed(text.slice(0, i))
                i++
            } else {
                clearInterval(interval)
                setTimeout(() => setSubmitted(true), 600)
            }
        }, 45)
        return () => clearInterval(interval)
    }, [])

    // Cursor blink
    useEffect(() => {
        const blink = setInterval(() => setCursorVisible((v) => !v), 530)
        return () => clearInterval(blink)
    }, [])

    return (
        <div>
            <div
                style={{
                    background: 'rgba(255,255,255,0.03)',
                    border: '1px solid rgba(255,255,255,0.08)',
                    borderRadius: 8,
                    padding: '16px 18px',
                    minHeight: 56,
                    display: 'flex',
                    alignItems: 'center',
                }}
            >
                <span
                    style={{
                        fontFamily: 'var(--font-ui)',
                        fontSize: 14,
                        color: '#FAF9F7',
                        lineHeight: 1.5,
                    }}
                >
                    {displayed}
                    {!submitted && (
                        <span
                            style={{
                                display: 'inline-block',
                                width: 2,
                                height: 18,
                                background: 'var(--orange)',
                                marginLeft: 2,
                                verticalAlign: 'text-bottom',
                                opacity: cursorVisible ? 1 : 0,
                                transition: 'opacity 80ms',
                            }}
                        />
                    )}
                </span>
            </div>

            {/* Submit button */}
            <motion.div
                animate={{ opacity: submitted ? 1 : 0.3 }}
                transition={{ duration: 0.3 }}
                style={{
                    marginTop: 12,
                    display: 'flex',
                    justifyContent: 'flex-end',
                }}
            >
                <div
                    style={{
                        background: submitted ? 'var(--orange)' : 'rgba(255,255,255,0.06)',
                        color: '#fff',
                        fontFamily: 'var(--font-ui)',
                        fontSize: 13,
                        fontWeight: 600,
                        padding: '8px 16px',
                        borderRadius: 6,
                        transition: 'background 300ms ease',
                    }}
                >
                    {submitted ? '✓ Deployed' : 'Deploy Agent →'}
                </div>
            </motion.div>
        </div>
    )
}

/* ── Agent Card (materializes after submit) ── */

function AgentCard() {
    const [visible, setVisible] = useState(false)

    useEffect(() => {
        const t = setTimeout(() => setVisible(true), 3200)
        return () => clearTimeout(t)
    }, [])

    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={
                visible
                    ? { opacity: 1, scale: 1, y: 0 }
                    : { opacity: 0, scale: 0.95, y: 20 }
            }
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            style={{
                background: 'rgba(255,255,255,0.03)',
                border: '1px solid rgba(255,255,255,0.08)',
                borderRadius: 10,
                padding: 20,
            }}
        >
            {/* Header */}
            <div
                style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    marginBottom: 16,
                }}
            >
                <span
                    style={{
                        fontFamily: 'var(--font-ui)',
                        fontSize: 16,
                        fontWeight: 700,
                        color: '#FAF9F7',
                    }}
                >
                    Nike Tracker
                </span>
                <span
                    style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: 6,
                        fontFamily: 'var(--font-mono)',
                        fontSize: 10,
                        textTransform: 'uppercase',
                        letterSpacing: '0.1em',
                        color: 'var(--orange)',
                        background: 'rgba(255,94,44,0.10)',
                        border: '1px solid rgba(255,94,44,0.20)',
                        borderRadius: 4,
                        padding: '4px 10px',
                    }}
                >
                    <motion.div
                        animate={{ scale: [1, 1.5, 1], opacity: [1, 0.5, 1] }}
                        transition={{ duration: 2, repeat: Infinity }}
                        style={{
                            width: 6,
                            height: 6,
                            borderRadius: '50%',
                            background: 'var(--orange)',
                        }}
                    />
                    RUNNING
                </span>
            </div>

            {/* Memory bar */}
            <div style={{ marginBottom: 16 }}>
                <div
                    style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        marginBottom: 6,
                    }}
                >
                    <span
                        style={{
                            fontFamily: 'var(--font-mono)',
                            fontSize: 10,
                            color: '#A09D9A',
                            textTransform: 'uppercase',
                        }}
                    >
                        MEMORY
                    </span>
                    <span
                        style={{
                            fontFamily: 'var(--font-mono)',
                            fontSize: 10,
                            color: 'var(--orange)',
                        }}
                    >
                        64%
                    </span>
                </div>
                <div
                    style={{
                        height: 4,
                        background: 'rgba(255,255,255,0.06)',
                        borderRadius: 2,
                        overflow: 'hidden',
                    }}
                >
                    <MemoryBar visible={visible} />
                </div>
            </div>

            {/* Output preview */}
            <div
                style={{
                    background: 'rgba(255,255,255,0.02)',
                    border: '1px solid rgba(255,255,255,0.05)',
                    borderRadius: 6,
                    padding: '12px 14px',
                    marginBottom: 10,
                }}
            >
                <div
                    style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: 10,
                        color: '#A09D9A',
                        textTransform: 'uppercase',
                        letterSpacing: '0.1em',
                        marginBottom: 6,
                    }}
                >
                    LATEST OUTPUT
                </div>
                <div
                    style={{
                        fontFamily: 'var(--font-ui)',
                        fontSize: 13,
                        color: '#FAF9F7',
                        lineHeight: 1.5,
                    }}
                >
                    Nike: 3 Reels, +23% engagement. Top format: transformation.
                </div>
            </div>

            <div
                style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: 10,
                    color: '#A09D9A',
                }}
            >
                Last run: 2 minutes ago
            </div>
        </motion.div>
    )
}

/* ── Memory Bar (scroll-triggered fill) ── */

function MemoryBar({ visible }: { visible: boolean }) {
    const ref = useRef(null)
    const inView = useInView(ref, { once: true })

    return (
        <motion.div
            ref={ref}
            initial={{ width: '0%' }}
            animate={visible && inView ? { width: '64%' } : { width: '0%' }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.3 }}
            style={{
                height: '100%',
                background: 'var(--orange)',
                borderRadius: 2,
            }}
        />
    )
}

/* ── Shared Memory Row ── */

function SharedMemoryRow() {
    const nodes = [
        { label: 'Research', color: '#FF5E2C' },
        { label: 'Content', color: '#69C9D0' },
        { label: 'Strategy', color: '#FEBC2E' },
    ]

    return (
        <div>
            <div
                style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: 10,
                    color: '#A09D9A',
                    textTransform: 'uppercase',
                    letterSpacing: '0.1em',
                    marginBottom: 14,
                }}
            >
                SHARED MEMORY NETWORK
            </div>
            <div
                style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: 0,
                }}
            >
                {nodes.map((node, i) => (
                    <div
                        key={node.label}
                        style={{
                            display: 'flex',
                            alignItems: 'center',
                        }}
                    >
                        {/* Node */}
                        <motion.div
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{
                                duration: 0.5,
                                delay: 3.6 + i * 0.15,
                                ease: [0.16, 1, 0.3, 1],
                            }}
                            style={{
                                background: 'rgba(255,255,255,0.04)',
                                border: `1px solid ${node.color}33`,
                                borderRadius: 8,
                                padding: '10px 20px',
                                display: 'flex',
                                alignItems: 'center',
                                gap: 8,
                                flexShrink: 0,
                            }}
                        >
                            <div
                                style={{
                                    width: 8,
                                    height: 8,
                                    borderRadius: '50%',
                                    background: node.color,
                                }}
                            />
                            <span
                                style={{
                                    fontFamily: 'var(--font-ui)',
                                    fontSize: 13,
                                    fontWeight: 600,
                                    color: '#FAF9F7',
                                }}
                            >
                                {node.label}
                            </span>
                        </motion.div>

                        {/* Connector line with flowing particles */}
                        {i < nodes.length - 1 && (
                            <div
                                style={{
                                    width: 'clamp(40px, 8vw, 80px)',
                                    height: 2,
                                    background: 'rgba(255,255,255,0.06)',
                                    position: 'relative',
                                    overflow: 'hidden',
                                    flexShrink: 0,
                                }}
                            >
                                <motion.div
                                    animate={{ x: ['-100%', '200%'] }}
                                    transition={{
                                        duration: 2,
                                        repeat: Infinity,
                                        delay: i * 0.5,
                                        ease: 'linear',
                                    }}
                                    style={{
                                        position: 'absolute',
                                        width: '30%',
                                        height: '100%',
                                        background: `linear-gradient(90deg, transparent, ${node.color}, transparent)`,
                                        borderRadius: 1,
                                    }}
                                />
                            </div>
                        )}
                    </div>
                ))}
            </div>
        </div>
    )
}
