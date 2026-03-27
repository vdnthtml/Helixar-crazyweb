'use client'

import { motion } from 'framer-motion'
import FadeUp from './FadeUp'

const quotes = [
    {
        text: 'AI agents fail for one reason more than any other. Not the model. Not the prompt. It\u2019s bad memory architecture. Memory is the first 50%.',
        attribution: '@aneeshs90, Mar 2026',
    },
    {
        text: 'Your AI has been quietly forgetting everything you told it. This is called context rot. 60% of facts permanently lost after single compression pass.',
        attribution: '@rryssf_, Mar 2026',
    },
    {
        text: 'Most AI agents have amnesia. Every session starts from zero.',
        attribution: '@clwdbot, Mar 2026',
    },
]

export default function Problem() {
    return (
        <section
            id="problem"
            style={{
                background: '#EDEBE8',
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
                    <div className="ticket-label">THE PROBLEM</div>
                </FadeUp>

                {/* Headline */}
                <FadeUp delay={0.08}>
                    <div
                        className="section-headline"
                        style={{ marginTop: 16 }}
                    >
                        <div>
                            AGENTS THAT{' '}
                            <span className="stamp">FORGET</span>
                        </div>
                        <div>ARE NOT AGENTS.</div>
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
                            maxWidth: 640,
                            lineHeight: 1.65,
                        }}
                    >
                        Every tool on the market starts each run from zero. No
                        memory of what worked. No memory of failed attempts.
                        They&rsquo;re expensive scripts pretending to be workers
                        — and you&rsquo;re the one pretending to believe it.
                    </p>
                </FadeUp>

                {/* Quote cards */}
                <div
                    style={{
                        marginTop: 64,
                        display: 'grid',
                        gridTemplateColumns:
                            'repeat(auto-fit, minmax(280px, 1fr))',
                        gap: 24,
                    }}
                >
                    {quotes.map((q, i) => (
                        <FadeUp key={q.attribution} delay={i * 0.1}>
                            <motion.div
                                initial={{ opacity: 0 }}
                                whileInView={{ opacity: 1 }}
                                viewport={{ once: true }}
                                transition={{
                                    duration: 0.5,
                                    delay: 0.3 + i * 0.1,
                                    ease: [0.16, 1, 0.3, 1],
                                }}
                                style={{
                                    background: '#FAFAF8',
                                    border: '1px solid #E8E4DF',
                                    borderRadius: 8,
                                    padding: 40,
                                    height: '100%',
                                    display: 'flex',
                                    flexDirection: 'column',
                                }}
                            >
                                <p
                                    style={{
                                        fontFamily: 'var(--font-ui)',
                                        fontWeight: 400,
                                        fontStyle: 'italic',
                                        fontSize: 18,
                                        color: '#6B6B72',
                                        lineHeight: 1.65,
                                        flex: 1,
                                    }}
                                >
                                    &ldquo;{q.text}&rdquo;
                                </p>
                                <div
                                    style={{
                                        marginTop: 24,
                                        fontFamily: 'var(--font-mono)',
                                        fontSize: 12,
                                        color: 'var(--orange)',
                                        letterSpacing: '0.04em',
                                    }}
                                >
                                    — {q.attribution}
                                </div>
                            </motion.div>
                        </FadeUp>
                    ))}
                </div>

                {/* Closing statement */}
                <FadeUp delay={0.3}>
                    <p
                        style={{
                            marginTop: 64,
                            fontFamily: 'var(--font-ui)',
                            fontSize: 32,
                            fontWeight: 700,
                            color: '#1A1916',
                            textAlign: 'center',
                            lineHeight: 1.3,
                        }}
                    >
                        You&rsquo;re not running agents. You&rsquo;re running
                        Groundhog Day.
                    </p>
                </FadeUp>
            </div>
        </section>
    )
}
