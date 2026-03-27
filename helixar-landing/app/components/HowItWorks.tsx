'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import FadeUp from './FadeUp'

const steps = [
    {
        step: '01',
        label: 'DEFINE',
        headline: 'Tell it what to do.',
        body: 'Describe your agent\'s purpose in plain language. Set goals, constraints, and data sources. The builder translates intent into architecture.',
        color: 'var(--orange)',
    },
    {
        step: '02',
        label: 'DEPLOY',
        headline: 'Ship it in one click.',
        body: 'Your agent goes live instantly with built-in monitoring, error recovery, and auto-scaling. No DevOps, no infra, no waiting.',
        color: '#28C840',
    },
    {
        step: '03',
        label: 'IMPROVE',
        headline: 'It gets smarter every day.',
        body: 'Every interaction compounds. Your agent learns from corrections, adapts to new patterns, and surfaces insights you didn\'t ask for.',
        color: '#69C9D0',
    },
]

export default function HowItWorks() {
    const [activeStep, setActiveStep] = useState(0)

    // Continuous cycling animation
    useEffect(() => {
        const interval = setInterval(() => {
            setActiveStep(prev => (prev + 1) % steps.length)
        }, 4000)
        return () => clearInterval(interval)
    }, [])

    return (
        <section id="how-it-works" style={{ background: 'var(--bg-dark)', position: 'relative', overflow: 'hidden' }}>
            <div className="bg-word bg-word-dark">LOOP</div>

            <div style={{
                position: 'relative', zIndex: 1,
                maxWidth: 'var(--max-width)', margin: '0 auto',
                padding: 'clamp(64px, 8vw, 96px) clamp(20px, 5vw, 48px)',
            }}>
                <FadeUp delay={0}>
                    <div className="ticket-label-dark">THE LOOP</div>
                </FadeUp>

                <FadeUp delay={0.08}>
                    <div className="section-headline section-headline-dark" style={{ marginTop: 16 }}>
                        <div>DEFINE. DEPLOY.</div>
                        <div><span className="stamp">IMPROVE.</span> REPEAT.</div>
                    </div>
                </FadeUp>

                <FadeUp delay={0.16}>
                    <p style={{
                        marginTop: 20, fontFamily: 'var(--font-ui)',
                        fontSize: 18, color: 'var(--text-inverse-body)', maxWidth: 520,
                    }}>
                        A continuous improvement loop that makes your agents compound in capability.
                    </p>
                </FadeUp>

                {/* Step selector + content */}
                <div style={{
                    marginTop: 64, display: 'grid',
                    gridTemplateColumns: '1fr 1fr',
                    gap: 'clamp(32px, 5vw, 64px)', alignItems: 'start',
                }} className="mobile-stack">

                    {/* Left: Step tabs */}
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
                        {steps.map((step, i) => (
                            <motion.div
                                key={step.step}
                                onClick={() => setActiveStep(i)}
                                style={{
                                    padding: '24px 20px',
                                    borderLeft: `3px solid ${activeStep === i ? step.color : 'rgba(255,255,255,0.06)'}`,
                                    cursor: 'pointer',
                                    transition: 'border-color 300ms ease',
                                }}
                            >
                                <div style={{
                                    fontFamily: 'var(--font-mono)', fontSize: 12,
                                    textTransform: 'uppercase', letterSpacing: '0.1em',
                                    color: activeStep === i ? step.color : '#A09D9A',
                                    marginBottom: 8, transition: 'color 300ms ease',
                                    display: 'flex', alignItems: 'center', gap: 8,
                                }}>
                                    <div style={{
                                        width: 6, height: 6, borderRadius: '50%',
                                        background: activeStep === i ? step.color : '#A09D9A',
                                        transition: 'background 300ms ease',
                                    }} />
                                    {step.label}
                                </div>
                                <h3 style={{
                                    fontFamily: 'var(--font-ui)', fontSize: 22, fontWeight: 700,
                                    color: activeStep === i ? '#FAF9F7' : '#6B6B72',
                                    transition: 'color 300ms ease',
                                }}>{step.headline}</h3>
                                <AnimatePresence>
                                    {activeStep === i && (
                                        <motion.p
                                            initial={{ opacity: 0, height: 0 }}
                                            animate={{ opacity: 1, height: 'auto' }}
                                            exit={{ opacity: 0, height: 0 }}
                                            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                                            style={{
                                                fontFamily: 'var(--font-ui)', fontSize: 15,
                                                color: '#6B6B72', lineHeight: 1.65, marginTop: 8,
                                                overflow: 'hidden',
                                            }}
                                        >{step.body}</motion.p>
                                    )}
                                </AnimatePresence>

                                {/* Progress bar */}
                                {activeStep === i && (
                                    <motion.div
                                        style={{
                                            height: 2, background: 'rgba(255,255,255,0.06)',
                                            borderRadius: 1, marginTop: 12, overflow: 'hidden',
                                        }}
                                    >
                                        <motion.div
                                            key={`progress-${i}-${activeStep}`}
                                            initial={{ width: '0%' }}
                                            animate={{ width: '100%' }}
                                            transition={{ duration: 4, ease: 'linear' }}
                                            style={{ height: '100%', background: step.color, borderRadius: 1 }}
                                        />
                                    </motion.div>
                                )}
                            </motion.div>
                        ))}
                    </div>

                    {/* Right: Animated dark panel */}
                    <FadeUp delay={0.2}>
                        <div className="dark-panel" style={{ padding: 24, minHeight: 340 }}>
                            <AnimatePresence mode="wait">
                                <motion.div
                                    key={activeStep}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -20 }}
                                    transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                                >
                                    {activeStep === 0 && <DefineMockup />}
                                    {activeStep === 1 && <DeployMockup />}
                                    {activeStep === 2 && <ImproveMockup />}
                                </motion.div>
                            </AnimatePresence>
                        </div>
                    </FadeUp>
                </div>
            </div>
        </section>
    )
}

/* ── Step Mockups ── */

function DefineMockup() {
    return (
        <div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: '#A09D9A', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 16 }}>
                AGENT CONFIGURATION
            </div>
            {[
                { field: 'Name', value: 'Market Research Agent' },
                { field: 'Objective', value: 'Monitor competitor pricing and product launches' },
                { field: 'Schedule', value: 'Every 6 hours' },
                { field: 'Output', value: 'Structured report + webhook alert' },
            ].map((item, i) => (
                <motion.div
                    key={item.field}
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, delay: i * 0.1 }}
                    style={{
                        display: 'flex', gap: 12, padding: '10px 0',
                        borderBottom: '1px solid rgba(255,255,255,0.04)',
                    }}
                >
                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--orange)', width: 70, flexShrink: 0, textTransform: 'uppercase' }}>{item.field}</span>
                    <span style={{ fontFamily: 'var(--font-ui)', fontSize: 13, color: '#FAF9F7' }}>{item.value}</span>
                </motion.div>
            ))}
            <motion.button
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                style={{
                    marginTop: 20, background: 'var(--orange)', color: '#fff',
                    border: 'none', borderRadius: 6, padding: '10px 20px',
                    fontFamily: 'var(--font-ui)', fontSize: 13, fontWeight: 600, cursor: 'pointer',
                }}
            >Deploy Agent →</motion.button>
        </div>
    )
}

function DeployMockup() {
    return (
        <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: '#A09D9A', textTransform: 'uppercase', letterSpacing: '0.1em' }}>DEPLOYMENT LOG</span>
                <motion.div
                    animate={{ opacity: [1, 0.3, 1] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                    style={{ display: 'flex', alignItems: 'center', gap: 6 }}
                >
                    <div style={{ width: 6, height: 6, borderRadius: '50%', background: '#28C840' }} />
                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: '#28C840' }}>RUNNING</span>
                </motion.div>
            </div>
            {[
                { time: '00:00', text: 'Agent initialized', status: 'done' },
                { time: '00:01', text: 'Data sources connected (3/3)', status: 'done' },
                { time: '00:02', text: 'First run completed — 12 results', status: 'done' },
                { time: '00:03', text: 'Monitoring active', status: 'active' },
            ].map((log, i) => (
                <motion.div
                    key={log.time}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.3, delay: i * 0.15 }}
                    style={{ display: 'flex', gap: 10, padding: '8px 0', borderBottom: '1px solid rgba(255,255,255,0.04)', alignItems: 'center' }}
                >
                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: '#A09D9A', width: 40, flexShrink: 0 }}>{log.time}</span>
                    <div style={{
                        width: 6, height: 6, borderRadius: '50%',
                        background: log.status === 'active' ? '#28C840' : 'rgba(255,255,255,0.2)',
                    }} />
                    <span style={{ fontFamily: 'var(--font-ui)', fontSize: 13, color: log.status === 'active' ? '#FAF9F7' : '#6B6B72' }}>{log.text}</span>
                </motion.div>
            ))}
        </div>
    )
}

function ImproveMockup() {
    const weeks = [
        { week: 'W1', accuracy: 72, tasks: 34 },
        { week: 'W2', accuracy: 81, tasks: 89 },
        { week: 'W3', accuracy: 88, tasks: 156 },
        { week: 'W4', accuracy: 94, tasks: 247 },
    ]
    return (
        <div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: '#A09D9A', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 16 }}>
                IMPROVEMENT METRICS
            </div>
            {weeks.map((w, i) => (
                <motion.div
                    key={w.week}
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, delay: i * 0.12 }}
                    style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '8px 0', borderBottom: '1px solid rgba(255,255,255,0.04)' }}
                >
                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: '#A09D9A', width: 28, flexShrink: 0 }}>{w.week}</span>
                    <div style={{ flex: 1, height: 6, background: 'rgba(255,255,255,0.06)', borderRadius: 3, overflow: 'hidden' }}>
                        <motion.div
                            initial={{ width: '0%' }}
                            animate={{ width: `${w.accuracy}%` }}
                            transition={{ duration: 0.8, delay: 0.3 + i * 0.15, ease: [0.16, 1, 0.3, 1] }}
                            style={{ height: '100%', background: `var(--orange)`, borderRadius: 3 }}
                        />
                    </div>
                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--orange)', width: 32, flexShrink: 0 }}>{w.accuracy}%</span>
                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: '#6B6B72', width: 60, flexShrink: 0 }}>{w.tasks} tasks</span>
                </motion.div>
            ))}
            <div style={{ marginTop: 16, padding: '12px', background: 'rgba(255,94,44,0.08)', border: '1px solid rgba(255,94,44,0.15)', borderRadius: 6 }}>
                <div style={{ fontFamily: 'var(--font-ui)', fontSize: 13, color: 'var(--orange)', fontWeight: 600 }}>+30% accuracy in 4 weeks</div>
                <div style={{ fontFamily: 'var(--font-ui)', fontSize: 12, color: '#6B6B72', marginTop: 2 }}>Agent learned 247 tasks without manual retraining</div>
            </div>
        </div>
    )
}
