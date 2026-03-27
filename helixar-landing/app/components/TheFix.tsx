'use client'

import { motion } from 'framer-motion'
import FadeUp from './FadeUp'

const nodes = [
    'AGENT RUNS',
    'REPORTS BACK',
    'YOU REVIEW',
    'YOU CORRECT',
    'AGENT IMPROVES',
]

const columns = [
    {
        title: 'Persistent Memory',
        body: 'Every agent remembers everything across every run. No context rot. No starting from zero. Constraints survive restarts.',
    },
    {
        title: 'Shared Memory Graph',
        body: 'Your research agent feeds your content agent feeds your strategy agent. The whole system compounds.',
    },
    {
        title: 'Earned Trust Scores',
        body: 'Agents earn autonomy. High-trust agents act alone. Low-trust agents confirm first. Self-regulating. No micromanagement.',
    },
]

export default function TheFix() {
    return (
        <section
            id="the-fix"
            style={{
                background: '#F5F2EE',
                padding: '120px 0',
                position: 'relative',
                overflow: 'hidden',
            }}
        >
            <div
                style={{
                    maxWidth: 'var(--max-width)',
                    margin: '0 auto',
                    padding: '0 clamp(20px, 5vw, 48px)',
                }}
            >
                {/* Ticket */}
                <FadeUp delay={0}>
                    <div className="ticket-label">THE FIX</div>
                </FadeUp>

                {/* Headline */}
                <FadeUp delay={0.08}>
                    <div className="section-headline" style={{ marginTop: 16 }}>
                        <div>BUILD ONCE.</div>
                        <div>
                            <span className="stamp">RUNS FOREVER.</span>
                        </div>
                    </div>
                </FadeUp>

                {/* Subhead */}
                <FadeUp delay={0.16}>
                    <p
                        style={{
                            marginTop: 24,
                            fontFamily: 'var(--font-ui)',
                            fontSize: 18,
                            fontWeight: 400,
                            color: '#6B6B72',
                            maxWidth: 600,
                            lineHeight: 1.65,
                        }}
                    >
                        Helixar agents live on our servers — not inside Claude,
                        not inside Slack. They remember every run. They share
                        knowledge. Every correction you make becomes permanent
                        improvement.
                    </p>
                </FadeUp>

                {/* ── IMPROVEMENT LOOP ── */}
                <div
                    style={{
                        marginTop: 64,
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                    }}
                >
                    {/* Nodes row */}
                    <div
                        style={{
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            gap: 0,
                            flexWrap: 'wrap',
                            position: 'relative',
                        }}
                    >
                        {nodes.map((label, i) => (
                            <div
                                key={label}
                                style={{
                                    display: 'flex',
                                    alignItems: 'center',
                                }}
                            >
                                {/* Node */}
                                <motion.div
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{
                                        duration: 0.5,
                                        delay: i * 0.15,
                                        ease: [0.16, 1, 0.3, 1],
                                    }}
                                    style={{
                                        background: '#1A1D21',
                                        fontFamily: 'var(--font-mono)',
                                        fontSize: 12,
                                        color: '#fff',
                                        textTransform: 'uppercase',
                                        padding: '16px 24px',
                                        borderRadius: 6,
                                        whiteSpace: 'nowrap',
                                        position: 'relative',
                                        flexShrink: 0,
                                    }}
                                >
                                    {/* Subtle pulse on cycle */}
                                    <motion.div
                                        animate={{
                                            boxShadow: [
                                                '0 0 0 0 rgba(255,94,44,0)',
                                                '0 0 0 8px rgba(255,94,44,0.12)',
                                                '0 0 0 0 rgba(255,94,44,0)',
                                            ],
                                        }}
                                        transition={{
                                            duration: 5,
                                            repeat: Infinity,
                                            delay: i * 1,
                                            ease: 'easeInOut',
                                        }}
                                        style={{
                                            position: 'absolute',
                                            inset: 0,
                                            borderRadius: 6,
                                            pointerEvents: 'none',
                                        }}
                                    />
                                    {label}
                                </motion.div>

                                {/* Connector — dashed flowing line */}
                                {i < nodes.length - 1 && (
                                    <div
                                        style={{
                                            width: 'clamp(24px, 4vw, 48px)',
                                            height: 2,
                                            position: 'relative',
                                            overflow: 'hidden',
                                            flexShrink: 0,
                                        }}
                                    >
                                        <svg
                                            width="100%"
                                            height="2"
                                            style={{
                                                position: 'absolute',
                                                top: 0,
                                                left: 0,
                                            }}
                                        >
                                            <line
                                                x1="0"
                                                y1="1"
                                                x2="100%"
                                                y2="1"
                                                stroke="#FF5E2C"
                                                strokeWidth="2"
                                                strokeDasharray="6 4"
                                            >
                                                <animate
                                                    attributeName="stroke-dashoffset"
                                                    from="0"
                                                    to="-20"
                                                    dur="1s"
                                                    repeatCount="indefinite"
                                                />
                                            </line>
                                        </svg>
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>

                    {/* Loop-back arrow from node 5 → node 1 */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.8 }}
                        style={{
                            marginTop: 16,
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                        }}
                    >
                        <svg
                            width="400"
                            height="50"
                            viewBox="0 0 400 50"
                            fill="none"
                            style={{ maxWidth: '80vw' }}
                        >
                            <path
                                d="M 380 0 C 380 40, 200 48, 20 40"
                                stroke="#FF5E2C"
                                strokeWidth="2"
                                strokeDasharray="6 4"
                                fill="none"
                            >
                                <animate
                                    attributeName="stroke-dashoffset"
                                    from="0"
                                    to="-20"
                                    dur="1s"
                                    repeatCount="indefinite"
                                />
                            </path>
                            {/* Arrowhead */}
                            <polygon
                                points="20,34 8,40 20,46"
                                fill="#FF5E2C"
                            >
                                <animate
                                    attributeName="opacity"
                                    values="0.5;1;0.5"
                                    dur="1s"
                                    repeatCount="indefinite"
                                />
                            </polygon>
                        </svg>
                        <span
                            style={{
                                fontFamily: 'var(--font-mono)',
                                fontSize: 10,
                                color: '#FF5E2C',
                                textTransform: 'uppercase',
                                letterSpacing: '0.08em',
                                marginTop: 4,
                            }}
                        >
                            Every. Single. Time.
                        </span>
                    </motion.div>
                </div>

                {/* ── THREE COLUMNS ── */}
                <div
                    style={{
                        marginTop: 80,
                        display: 'grid',
                        gridTemplateColumns:
                            'repeat(auto-fit, minmax(260px, 1fr))',
                        gap: 48,
                    }}
                >
                    {columns.map((col, i) => (
                        <FadeUp key={col.title} delay={0.1 * i}>
                            <div>
                                <h3
                                    style={{
                                        fontFamily: 'var(--font-ui)',
                                        fontSize: 20,
                                        fontWeight: 700,
                                        color: '#1A1916',
                                        marginBottom: 12,
                                        lineHeight: 1.3,
                                    }}
                                >
                                    {col.title}
                                </h3>
                                <p
                                    style={{
                                        fontFamily: 'var(--font-ui)',
                                        fontSize: 16,
                                        fontWeight: 400,
                                        color: '#6B6B72',
                                        lineHeight: 1.6,
                                    }}
                                >
                                    {col.body}
                                </p>
                            </div>
                        </FadeUp>
                    ))}
                </div>
            </div>
        </section>
    )
}
