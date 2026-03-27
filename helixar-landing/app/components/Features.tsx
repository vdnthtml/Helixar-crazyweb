'use client'

import { motion } from 'framer-motion'
import FadeUp from './FadeUp'

const features = [
    {
        label: 'DEFINE',
        title: 'Agent Builder',
        body: 'Describe what your agent should do in plain language. Set its goals, constraints, and data sources. No code required — just intent.',
        mockup: 'builder' as const,
    },
    {
        label: 'DEPLOY',
        title: 'Autonomous Deployment',
        body: 'One click to deploy. Your agent goes live with built-in monitoring, error recovery, and automatic scaling. It just works.',
        mockup: 'deploy' as const,
    },
    {
        label: 'IMPROVE',
        title: 'Self-Improving Memory',
        body: 'Every interaction makes your agent smarter. It learns from corrections, adapts to patterns, and compounds knowledge over time.',
        mockup: 'memory' as const,
    },
]

export default function Features() {
    return (
        <section id="features" style={{ background: 'var(--bg-alt)', position: 'relative', overflow: 'hidden' }}>
            <div className="bg-word">AGENTS</div>

            <div style={{
                position: 'relative', zIndex: 1,
                maxWidth: 'var(--max-width)', margin: '0 auto',
                padding: 'clamp(64px, 8vw, 96px) clamp(20px, 5vw, 48px)',
            }}>
                <FadeUp delay={0}>
                    <div className="ticket-label">CAPABILITIES</div>
                </FadeUp>

                <FadeUp delay={0.08}>
                    <div className="section-headline" style={{ marginTop: 16 }}>
                        <div>EVERYTHING YOUR</div>
                        <div>AGENTS <span className="stamp">NEED.</span></div>
                    </div>
                </FadeUp>

                <FadeUp delay={0.16}>
                    <p style={{
                        marginTop: 20, fontFamily: 'var(--font-ui)',
                        fontSize: 18, color: 'var(--text-body)', maxWidth: 540,
                    }}>
                        From first idea to production deployment in minutes, not months.
                    </p>
                </FadeUp>

                {/* Feature cards */}
                <div style={{
                    marginTop: 64, display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 24,
                }}>
                    {features.map((feature, index) => (
                        <FadeUp key={feature.title} delay={index * 0.1}>
                            <div style={{
                                background: 'var(--bg-card)',
                                border: '1px solid var(--border)',
                                borderRadius: 12, overflow: 'hidden',
                                display: 'flex', flexDirection: 'column', height: '100%',
                            }}>
                                {/* Dark panel mockup */}
                                <FeatureMockup type={feature.mockup} />

                                {/* Text content */}
                                <div style={{ padding: '24px 28px 28px' }}>
                                    <div className="ticket-label" style={{ marginBottom: 12 }}>
                                        {feature.label}
                                    </div>
                                    <h3 style={{
                                        fontFamily: 'var(--font-ui)', fontSize: 24, fontWeight: 700,
                                        color: 'var(--text-primary)', marginBottom: 8,
                                    }}>{feature.title}</h3>
                                    <p style={{
                                        fontFamily: 'var(--font-ui)', fontSize: 16,
                                        color: 'var(--text-body)', lineHeight: 1.6,
                                    }}>{feature.body}</p>
                                </div>
                            </div>
                        </FadeUp>
                    ))}
                </div>
            </div>
        </section>
    )
}

/* ── Feature Mockups ── */

function FeatureMockup({ type }: { type: 'builder' | 'deploy' | 'memory' }) {
    return (
        <div style={{
            background: 'var(--bg-dark)', padding: 20, minHeight: 200,
            borderBottom: '1px solid rgba(255,255,255,0.06)',
        }}>
            {type === 'builder' && <BuilderMockup />}
            {type === 'deploy' && <DeployMockup />}
            {type === 'memory' && <MemoryMockup />}
        </div>
    )
}

function BuilderMockup() {
    const fields = [
        { label: 'AGENT NAME', value: 'Research Assistant' },
        { label: 'GOAL', value: 'Find and summarize industry reports' },
        { label: 'DATA SOURCES', value: 'Web, PDF uploads, API feeds' },
    ]
    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {fields.map((field, i) => (
                <motion.div
                    key={field.label}
                    initial={{ opacity: 0, x: -16 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
                    style={{
                        background: 'rgba(255,255,255,0.03)',
                        border: '1px solid rgba(255,255,255,0.06)',
                        borderRadius: 6, padding: '10px 12px',
                    }}
                >
                    <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: '#A09D9A', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 4 }}>
                        {field.label}
                    </div>
                    <div style={{ fontFamily: 'var(--font-ui)', fontSize: 13, color: '#FAF9F7' }}>
                        {field.value}
                    </div>
                </motion.div>
            ))}
        </div>
    )
}

function DeployMockup() {
    return (
        <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
                <span style={{ fontFamily: 'var(--font-ui)', fontSize: 13, fontWeight: 600, color: '#FAF9F7' }}>Deployment Status</span>
                <motion.div
                    animate={{ opacity: [1, 0.4, 1] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                    style={{ display: 'flex', alignItems: 'center', gap: 6 }}
                >
                    <div style={{ width: 6, height: 6, borderRadius: '50%', background: '#28C840' }} />
                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: '#28C840', textTransform: 'uppercase' }}>LIVE</span>
                </motion.div>
            </div>
            {[
                { label: 'REGION', value: 'us-east-1' },
                { label: 'UPTIME', value: '99.97%' },
                { label: 'LATENCY', value: '142ms' },
                { label: 'REQUESTS/H', value: '2,847' },
            ].map((stat, i) => (
                <motion.div
                    key={stat.label}
                    animate={{ opacity: [0.6, 1, 0.6] }}
                    transition={{ duration: 2.5, repeat: Infinity, delay: i * 0.3 }}
                    style={{ display: 'flex', justifyContent: 'space-between', padding: '6px 0', borderBottom: '1px solid rgba(255,255,255,0.04)' }}
                >
                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: '#A09D9A', textTransform: 'uppercase' }}>{stat.label}</span>
                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: '#FAF9F7' }}>{stat.value}</span>
                </motion.div>
            ))}
        </div>
    )
}

function MemoryMockup() {
    const entries = [
        { date: 'DAY 1', value: '72%', label: 'Initial accuracy' },
        { date: 'WEEK 2', value: '86%', label: 'Pattern recognition improved' },
        { date: 'MONTH 1', value: '94%', label: 'Self-correcting enabled' },
    ]
    return (
        <div>
            <div style={{ fontFamily: 'var(--font-ui)', fontSize: 13, fontWeight: 600, color: '#FAF9F7', marginBottom: 12 }}>
                Learning Timeline
            </div>
            {entries.map((entry, i) => (
                <motion.div
                    key={entry.date}
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: i * 0.15 }}
                    style={{ display: 'flex', gap: 12, marginBottom: 10, alignItems: 'center' }}
                >
                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--orange)', flexShrink: 0, width: 50, textTransform: 'uppercase' }}>{entry.date}</span>
                    <div style={{ flex: 1 }}>
                        <div style={{ height: 4, background: 'rgba(255,255,255,0.06)', borderRadius: 2, overflow: 'hidden' }}>
                            <motion.div
                                initial={{ width: '0%' }}
                                whileInView={{ width: entry.value }}
                                viewport={{ once: true }}
                                transition={{ duration: 1, delay: 0.3 + i * 0.2, ease: [0.16, 1, 0.3, 1] }}
                                style={{ height: '100%', background: 'var(--orange)', borderRadius: 2 }}
                            />
                        </div>
                        <div style={{ fontFamily: 'var(--font-ui)', fontSize: 11, color: '#6B6B72', marginTop: 4 }}>{entry.label}</div>
                    </div>
                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: 13, color: '#FAF9F7', flexShrink: 0 }}>{entry.value}</span>
                </motion.div>
            ))}
        </div>
    )
}
