'use client'

import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import FadeUp from './FadeUp'

export default function Remotes() {
    const sectionRef = useRef<HTMLElement>(null)
    const { scrollYProgress } = useScroll({
        target: sectionRef,
        offset: ['start end', 'end end'],
    })
    // SVG line draw
    const pathLength = useTransform(scrollYProgress, [0.3, 0.7], [0, 1])

    return (
        <section
            ref={sectionRef}
            id="remotes"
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
                    <div className="ticket-label">
                        ONE FACTORY. ANY REMOTE.
                    </div>
                </FadeUp>

                {/* Headline */}
                <FadeUp delay={0.08}>
                    <div
                        className="section-headline"
                        style={{ marginTop: 16 }}
                    >
                        <div>CREATE FROM</div>
                        <div>ANYWHERE.</div>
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
                            maxWidth: 560,
                            lineHeight: 1.65,
                        }}
                    >
                        Claude, Slack, WhatsApp, or our dashboard. The agent
                        lives on Helixar regardless. The chatbot is just a door.
                    </p>
                </FadeUp>

                {/* Two-column layout */}
                <div
                    style={{
                        marginTop: 64,
                        display: 'grid',
                        gridTemplateColumns: '1fr 1fr',
                        gap: 48,
                        alignItems: 'start',
                    }}
                    className="mobile-stack"
                >
                    {/* LEFT — 4 dark panels */}
                    <div
                        style={{
                            display: 'flex',
                            flexDirection: 'column',
                            gap: 16,
                        }}
                    >
                        <FadeUp delay={0}>
                            <ChatPanel
                                label="CLAUDE.AI"
                                userMsg="Create agent: monitor Jasper's pricing daily, alert me on changes"
                                response='Agent "Jasper Watch" created. First run: 60 seconds.'
                            />
                        </FadeUp>
                        <FadeUp delay={0.1}>
                            <ChatPanel
                                label="SLACK"
                                userMsg="@helixar new agent: summarize top 5 HN AI posts every Friday"
                                response='Agent "HN Weekly" live. First summary arriving Friday.'
                            />
                        </FadeUp>
                        <FadeUp delay={0.2}>
                            <ChatPanel
                                label="WHATSAPP"
                                userMsg="Agent that tracks fintech regulation changes in India"
                                response="Created. Monitoring 14 sources. Updates push here."
                            />
                        </FadeUp>
                        <FadeUp delay={0.3}>
                            <DashboardPanel />
                        </FadeUp>
                    </div>

                    {/* RIGHT — Sticky statement */}
                    <div
                        style={{
                            position: 'sticky',
                            top: 120,
                            alignSelf: 'start',
                        }}
                    >
                        <h3
                            style={{
                                fontFamily: 'var(--font-ui)',
                                fontSize: 40,
                                fontWeight: 700,
                                color: '#1A1916',
                                lineHeight: 1.15,
                            }}
                        >
                            If Claude disappears tomorrow, your agents still
                            run.
                        </h3>
                        <p
                            style={{
                                marginTop: 24,
                                fontFamily: 'var(--font-ui)',
                                fontSize: 18,
                                fontWeight: 400,
                                color: '#6B6B72',
                                lineHeight: 1.65,
                            }}
                        >
                            Helixar is the factory. Every chatbot is just a
                            remote control. Your agents are independent,
                            persistent, and survive any single point of failure.
                        </p>

                        {/* Connection diagram */}
                        <div style={{ marginTop: 48 }}>
                            <svg
                                width="320"
                                height="180"
                                viewBox="0 0 320 180"
                                fill="none"
                                style={{ maxWidth: '100%' }}
                            >
                                {/* Thick HELIXAR block */}
                                <rect
                                    x="120"
                                    y="60"
                                    width="180"
                                    height="60"
                                    rx="6"
                                    fill="#1A1D21"
                                />
                                <text
                                    x="210"
                                    y="96"
                                    textAnchor="middle"
                                    fontFamily="var(--font-mono)"
                                    fontSize="12"
                                    fill="#fff"
                                    letterSpacing="0.1em"
                                >
                                    HELIXAR
                                </text>

                                {/* Client labels */}
                                {[
                                    { label: 'Claude', y: 30 },
                                    { label: 'Slack', y: 90 },
                                    { label: 'WhatsApp', y: 150 },
                                ].map((c) => (
                                    <g key={c.label}>
                                        <text
                                            x="10"
                                            y={c.y + 4}
                                            fontFamily="var(--font-mono)"
                                            fontSize="11"
                                            fill="#999690"
                                        >
                                            {c.label}
                                        </text>
                                        <motion.line
                                            x1="80"
                                            y1={c.y}
                                            x2="120"
                                            y2="90"
                                            stroke="#FF5E2C"
                                            strokeWidth="1.5"
                                            style={{ pathLength }}
                                            initial={{ pathLength: 0 }}
                                        />
                                    </g>
                                ))}

                                {/* Label below */}
                                <text
                                    x="160"
                                    y="160"
                                    fontFamily="var(--font-mono)"
                                    fontSize="9"
                                    fill="#999690"
                                    letterSpacing="0.06em"
                                >
                                    Chatbots are clients. Helixar is the server.
                                </text>
                            </svg>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

/* ── Chat Panel (Claude/Slack/WhatsApp) ── */

function ChatPanel({
    label,
    userMsg,
    response,
}: {
    label: string
    userMsg: string
    response: string
}) {
    return (
        <div
            style={{
                background: '#1A1D21',
                borderRadius: 8,
                padding: 24,
            }}
        >
            {/* Header */}
            <div
                style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: 10,
                    color: '#999690',
                    textTransform: 'uppercase',
                    letterSpacing: '0.1em',
                    marginBottom: 16,
                }}
            >
                {label}
            </div>

            {/* User message */}
            <div
                style={{
                    background: 'rgba(255,255,255,0.06)',
                    border: '1px solid rgba(255,255,255,0.08)',
                    borderRadius: 8,
                    padding: '12px 16px',
                    marginBottom: 12,
                }}
            >
                <div
                    style={{
                        fontFamily: 'var(--font-ui)',
                        fontSize: 13,
                        color: '#FAF9F7',
                        lineHeight: 1.5,
                    }}
                >
                    {userMsg}
                </div>
            </div>

            {/* Response */}
            <div
                style={{
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: 8,
                }}
            >
                <div
                    style={{
                        width: 6,
                        height: 6,
                        borderRadius: '50%',
                        background: '#FF5E2C',
                        marginTop: 6,
                        flexShrink: 0,
                    }}
                />
                <div
                    style={{
                        fontFamily: 'var(--font-ui)',
                        fontSize: 13,
                        color: '#A09D9A',
                        lineHeight: 1.5,
                    }}
                >
                    {response}
                </div>
            </div>
        </div>
    )
}

/* ── Dashboard Panel ── */

function DashboardPanel() {
    return (
        <div
            style={{
                background: '#1A1D21',
                borderRadius: 8,
                padding: 24,
            }}
        >
            <div
                style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: 10,
                    color: '#999690',
                    textTransform: 'uppercase',
                    letterSpacing: '0.1em',
                    marginBottom: 16,
                }}
            >
                HELIXAR DASHBOARD
            </div>

            {/* Form fields */}
            <div
                style={{
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 10,
                }}
            >
                <FormField label="Agent Name" value="Competitor Tracker" />
                <FormField
                    label="Task Description"
                    value="Track pricing changes across Linear, Notion, Asana"
                />
                <FormField label="Schedule" value="Daily at 08:00 UTC" />
                <div
                    style={{
                        background: 'var(--orange)',
                        color: '#fff',
                        fontFamily: 'var(--font-ui)',
                        fontSize: 13,
                        fontWeight: 600,
                        padding: '10px 20px',
                        borderRadius: 6,
                        textAlign: 'center',
                        marginTop: 4,
                    }}
                >
                    Create Agent →
                </div>
            </div>
        </div>
    )
}

function FormField({ label, value }: { label: string; value: string }) {
    return (
        <div>
            <div
                style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: 9,
                    color: '#999690',
                    textTransform: 'uppercase',
                    letterSpacing: '0.08em',
                    marginBottom: 4,
                }}
            >
                {label}
            </div>
            <div
                style={{
                    background: 'rgba(255,255,255,0.04)',
                    border: '1px solid rgba(255,255,255,0.08)',
                    borderRadius: 6,
                    padding: '10px 14px',
                    fontFamily: 'var(--font-ui)',
                    fontSize: 13,
                    color: '#FAF9F7',
                }}
            >
                {value}
            </div>
        </div>
    )
}
