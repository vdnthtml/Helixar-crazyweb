'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Footer from '../components/Footer'

/* ═══════════════════════════════════════════
   DATA
   ═══════════════════════════════════════════ */

const plans = [
    {
        key: 'starter',
        label: 'STARTER',
        monthly: 39,
        yearly: 29,
        desc: 'For power users building their first reliable agents.',
        features: [
            '100 agent runs/month',
            '3 active agents',
            'Persistent memory',
            'Slack & Claude connectors',
            'Email support',
        ],
        cta: 'Sign in with Google →',
        href: '/signup',
        primary: false,
        featured: false,
    },
    {
        key: 'pro',
        label: 'PRO',
        monthly: 129,
        yearly: 99,
        desc: 'For teams running agents that drive revenue.',
        features: [
            '500 agent runs/month',
            '10 active agents',
            'Shared memory graph',
            'Trust scores & guardrails',
            'Priority support',
            'WhatsApp connector (early)',
        ],
        cta: 'Sign in with Google →',
        href: '/signup',
        primary: true,
        featured: true,
    },
    {
        key: 'enterprise',
        label: 'ENTERPRISE',
        monthly: null,
        yearly: null,
        desc: 'For organizations deploying agents at scale.',
        features: [
            'Unlimited runs',
            'Unlimited agents',
            'Dedicated infrastructure',
            'SOC 2 compliance',
            'Custom LLM support',
            'SLA guarantee',
        ],
        cta: 'Contact sales →',
        href: 'mailto:hello@helixar.com',
        primary: false,
        featured: false,
    },
]

const faqs = [
    {
        q: "What's an agent run?",
        a: "Every time your agent executes its task — scraping, analyzing, reporting — that's a run. You see exactly what it did and why in the reasoning trace.",
    },
    {
        q: 'Can I create agents from Slack or Claude?',
        a: "Yes. Any connected surface can create agents. The agent lives on Helixar regardless of where you built it. Claude could disappear tomorrow and your agents keep running.",
    },
    {
        q: 'What happens if I cancel?',
        a: "Your agents pause. Your memory stays intact for 30 days. Reactivate and they resume exactly where they left off — no retraining, no lost context.",
    },
    {
        q: 'Is my data safe?',
        a: "Agents process and store memory on Helixar's servers. We never sell data. Enterprise plans include dedicated infrastructure and full SOC 2 compliance.",
    },
    {
        q: 'How is this different from Zapier or Make?',
        a: "Those tools run the same script every time. Helixar agents learn from every run, incorporate your corrections, and earn trust over time. They're workers, not workflows.",
    },
]

const trustBadges = [
    'NO CREDIT CARD REQUIRED',
    'CANCEL ANYTIME',
    'GDPR COMPLIANT',
    'SOC 2 IN PROGRESS',
]

/* ═══════════════════════════════════════════
   PAGE
   ═══════════════════════════════════════════ */

export default function PricingPage() {
    const [yearly, setYearly] = useState(true)
    const [openFaq, setOpenFaq] = useState<number | null>(null)
    const [scrolled, setScrolled] = useState(false)

    useEffect(() => {
        const h = () => setScrolled(window.scrollY > 40)
        window.addEventListener('scroll', h, { passive: true })
        return () => window.removeEventListener('scroll', h)
    }, [])

    return (
        <>
            {/* ── NAV ── */}
            <PricingNav scrolled={scrolled} />

            {/* ── PRICING SECTION ── */}
            <section style={{ background: '#F5F2EE', paddingTop: 80, paddingBottom: 120 }}>
                <div
                    style={{
                        maxWidth: 'var(--max-width)',
                        margin: '0 auto',
                        padding: '0 clamp(20px, 5vw, 48px)',
                    }}
                >
                    {/* Ticket */}
                    <div className="ticket-label">PRICING</div>

                    {/* Headline */}
                    <div className="section-headline" style={{ marginTop: 16 }}>
                        SIMPLE. <span className="stamp">PRICING.</span>
                    </div>

                    {/* Subhead */}
                    <p
                        style={{
                            marginTop: 20,
                            fontFamily: 'var(--font-ui)',
                            fontSize: 18,
                            fontWeight: 400,
                            color: '#6B6B72',
                            lineHeight: 1.65,
                            maxWidth: 560,
                        }}
                    >
                        One workspace. Unlimited agents. Pay for runs, not seats.
                    </p>

                    {/* Toggle */}
                    <div
                        style={{
                            marginTop: 32,
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: 12,
                            border: '1px solid #E8E4DF',
                            borderRadius: 6,
                            overflow: 'hidden',
                        }}
                    >
                        <button
                            onClick={() => setYearly(false)}
                            style={{
                                padding: '10px 22px',
                                fontSize: 14,
                                fontWeight: 500,
                                fontFamily: 'var(--font-ui)',
                                border: 'none',
                                background: !yearly ? '#FF5E2C' : 'transparent',
                                color: !yearly ? '#fff' : '#6B6B72',
                                cursor: 'pointer',
                                transition: 'all 150ms ease',
                            }}
                        >
                            Monthly
                        </button>
                        <button
                            onClick={() => setYearly(true)}
                            style={{
                                padding: '10px 22px',
                                fontSize: 14,
                                fontWeight: 500,
                                fontFamily: 'var(--font-ui)',
                                border: 'none',
                                background: yearly ? '#FF5E2C' : 'transparent',
                                color: yearly ? '#fff' : '#6B6B72',
                                cursor: 'pointer',
                                transition: 'all 150ms ease',
                                display: 'flex',
                                alignItems: 'center',
                                gap: 8,
                            }}
                        >
                            Yearly
                            {yearly && (
                                <span
                                    style={{
                                        fontFamily: 'var(--font-mono)',
                                        fontSize: 10,
                                        color: '#fff',
                                        background: 'rgba(255,255,255,0.2)',
                                        padding: '2px 6px',
                                        borderRadius: 3,
                                        letterSpacing: '0.05em',
                                    }}
                                >
                                    SAVE 31%
                                </span>
                            )}
                        </button>
                    </div>

                    {/* Cards */}
                    <div
                        style={{
                            marginTop: 48,
                            display: 'grid',
                            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                            gap: 24,
                        }}
                    >
                        {plans.map((plan) => (
                            <div
                                key={plan.key}
                                style={{
                                    background: '#FAFAF8',
                                    border: plan.featured
                                        ? '2px solid #FF5E2C'
                                        : '1px solid #E8E4DF',
                                    borderRadius: 8,
                                    padding: 40,
                                    display: 'flex',
                                    flexDirection: 'column',
                                    position: 'relative',
                                }}
                            >
                                {/* Most Popular badge */}
                                {plan.featured && (
                                    <div
                                        style={{
                                            position: 'absolute',
                                            top: 16,
                                            right: 16,
                                            fontFamily: 'var(--font-mono)',
                                            fontSize: 10,
                                            color: '#FF5E2C',
                                            textTransform: 'uppercase',
                                            letterSpacing: '0.1em',
                                            display: 'flex',
                                            alignItems: 'center',
                                            gap: 6,
                                        }}
                                    >
                                        <div
                                            style={{
                                                width: 4,
                                                height: 4,
                                                borderRadius: '50%',
                                                background: '#FF5E2C',
                                            }}
                                        />
                                        MOST POPULAR
                                    </div>
                                )}

                                {/* Label */}
                                <div
                                    style={{
                                        fontFamily: 'var(--font-mono)',
                                        fontSize: 12,
                                        color: '#999690',
                                        textTransform: 'uppercase',
                                        letterSpacing: '0.1em',
                                    }}
                                >
                                    {plan.label}
                                </div>

                                {/* Price */}
                                <div
                                    style={{
                                        marginTop: 16,
                                        display: 'flex',
                                        alignItems: 'baseline',
                                        gap: 4,
                                        minHeight: 58,
                                    }}
                                >
                                    {plan.yearly !== null ? (
                                        <>
                                            <AnimatePresence mode="wait">
                                                <motion.span
                                                    key={yearly ? 'y' : 'm'}
                                                    initial={{ opacity: 0, y: -10 }}
                                                    animate={{ opacity: 1, y: 0 }}
                                                    exit={{ opacity: 0, y: 10 }}
                                                    transition={{
                                                        duration: 0.2,
                                                        ease: [0.16, 1, 0.3, 1],
                                                    }}
                                                    style={{
                                                        fontFamily: 'var(--font-mono)',
                                                        fontSize: 48,
                                                        fontWeight: 700,
                                                        color: '#1A1916',
                                                    }}
                                                >
                                                    ${yearly ? plan.yearly : plan.monthly}
                                                </motion.span>
                                            </AnimatePresence>
                                            <span
                                                style={{
                                                    fontFamily: 'var(--font-ui)',
                                                    fontSize: 16,
                                                    color: '#6B6B72',
                                                }}
                                            >
                                                /mo
                                            </span>
                                        </>
                                    ) : (
                                        <span
                                            style={{
                                                fontFamily: 'var(--font-ui)',
                                                fontSize: 40,
                                                fontWeight: 700,
                                                color: '#1A1916',
                                            }}
                                        >
                                            Custom
                                        </span>
                                    )}
                                </div>

                                {plan.yearly !== null && (
                                    <div
                                        style={{
                                            fontFamily: 'var(--font-ui)',
                                            fontSize: 13,
                                            color: '#999690',
                                            marginTop: 4,
                                        }}
                                    >
                                        {yearly ? 'billed annually' : 'billed monthly'}
                                    </div>
                                )}

                                {/* Desc */}
                                <p
                                    style={{
                                        marginTop: 20,
                                        fontFamily: 'var(--font-ui)',
                                        fontSize: 16,
                                        fontWeight: 400,
                                        color: '#6B6B72',
                                        lineHeight: 1.5,
                                    }}
                                >
                                    {plan.desc}
                                </p>

                                {/* Features */}
                                <div
                                    style={{
                                        marginTop: 24,
                                        display: 'flex',
                                        flexDirection: 'column',
                                        gap: 12,
                                    }}
                                >
                                    {plan.features.map((f) => (
                                        <div
                                            key={f}
                                            style={{
                                                display: 'flex',
                                                alignItems: 'center',
                                                gap: 10,
                                            }}
                                        >
                                            <div
                                                style={{
                                                    width: 6,
                                                    height: 6,
                                                    borderRadius: '50%',
                                                    background: '#FF5E2C',
                                                    flexShrink: 0,
                                                }}
                                            />
                                            <span
                                                style={{
                                                    fontFamily: 'var(--font-ui)',
                                                    fontSize: 15,
                                                    fontWeight: 400,
                                                    color: '#6B6B72',
                                                    lineHeight: 1.4,
                                                }}
                                            >
                                                {f}
                                            </span>
                                        </div>
                                    ))}
                                </div>

                                {/* CTA */}
                                <div style={{ marginTop: 'auto', paddingTop: 32 }}>
                                    <a href={plan.href} style={{ textDecoration: 'none' }}>
                                        <button
                                            className={plan.primary ? 'btn-primary' : 'btn-secondary'}
                                            style={{
                                                width: '100%',
                                                justifyContent: 'center',
                                            }}
                                        >
                                            {plan.cta}
                                        </button>
                                    </a>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Trust row */}
                    <div
                        style={{
                            marginTop: 40,
                            display: 'flex',
                            justifyContent: 'center',
                            gap: 24,
                            flexWrap: 'wrap',
                        }}
                    >
                        {trustBadges.map((t) => (
                            <span
                                key={t}
                                style={{
                                    fontFamily: 'var(--font-mono)',
                                    fontSize: 10,
                                    textTransform: 'uppercase',
                                    letterSpacing: '0.1em',
                                    color: '#999690',
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: 6,
                                }}
                            >
                                <div
                                    style={{
                                        width: 6,
                                        height: 6,
                                        borderRadius: '50%',
                                        background: '#FF5E2C',
                                    }}
                                />
                                {t}
                            </span>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── FAQ SECTION ── */}
            <section style={{ background: '#EDEBE8', padding: '80px 0' }}>
                <div
                    style={{
                        maxWidth: 800,
                        margin: '0 auto',
                        padding: '0 clamp(20px, 5vw, 48px)',
                    }}
                >
                    <div className="ticket-label">FAQ</div>
                    <div className="section-headline" style={{ marginTop: 16 }}>
                        COMMON. <span className="stamp">QUESTIONS.</span>
                    </div>

                    <div style={{ marginTop: 48, display: 'flex', flexDirection: 'column' }}>
                        {faqs.map((faq, i) => {
                            const isOpen = openFaq === i
                            return (
                                <div
                                    key={i}
                                    style={{
                                        borderBottom: '1px solid #E8E4DF',
                                    }}
                                >
                                    <button
                                        onClick={() => setOpenFaq(isOpen ? null : i)}
                                        style={{
                                            width: '100%',
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'space-between',
                                            gap: 16,
                                            padding: '24px 0',
                                            background: 'none',
                                            border: 'none',
                                            cursor: 'pointer',
                                            textAlign: 'left',
                                        }}
                                    >
                                        <span
                                            style={{
                                                fontFamily: 'var(--font-ui)',
                                                fontSize: 18,
                                                fontWeight: 700,
                                                color: '#1A1916',
                                                lineHeight: 1.4,
                                            }}
                                        >
                                            {faq.q}
                                        </span>
                                        <span
                                            style={{
                                                fontFamily: 'var(--font-mono)',
                                                fontSize: 18,
                                                color: '#FF5E2C',
                                                flexShrink: 0,
                                                transition: 'transform 200ms ease',
                                                transform: isOpen
                                                    ? 'rotate(45deg)'
                                                    : 'rotate(0deg)',
                                            }}
                                        >
                                            +
                                        </span>
                                    </button>
                                    <AnimatePresence initial={false}>
                                        {isOpen && (
                                            <motion.div
                                                initial={{ height: 0, opacity: 0 }}
                                                animate={{ height: 'auto', opacity: 1 }}
                                                exit={{ height: 0, opacity: 0 }}
                                                transition={{
                                                    duration: 0.25,
                                                    ease: [0.16, 1, 0.3, 1],
                                                }}
                                                style={{ overflow: 'hidden' }}
                                            >
                                                <p
                                                    style={{
                                                        fontFamily: 'var(--font-ui)',
                                                        fontSize: 16,
                                                        fontWeight: 400,
                                                        color: '#6B6B72',
                                                        lineHeight: 1.7,
                                                        paddingBottom: 24,
                                                    }}
                                                >
                                                    {faq.a}
                                                </p>
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </div>
                            )
                        })}
                    </div>
                </div>
            </section>

            {/* ── FOOTER ── */}
            <Footer />
        </>
    )
}

/* ═══════════════════════════════════════════
   PRICING NAV
   ═══════════════════════════════════════════ */

function PricingNav({ scrolled }: { scrolled: boolean }) {
    return (
        <nav
            style={{
                position: 'sticky',
                top: 0,
                zIndex: 100,
                height: 'var(--nav-height)',
                width: '100%',
                background: scrolled ? 'rgba(245,242,238,0.92)' : 'transparent',
                backdropFilter: scrolled ? 'blur(12px)' : 'none',
                WebkitBackdropFilter: scrolled ? 'blur(12px)' : 'none',
                borderBottom: scrolled
                    ? '1px solid var(--border)'
                    : '1px solid transparent',
                transition: 'background 200ms ease, border-color 200ms ease',
            }}
        >
            <div
                style={{
                    maxWidth: 'var(--max-width)',
                    margin: '0 auto',
                    padding: '0 20px',
                    height: '100%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    width: '100%',
                }}
            >
                {/* Left: back link + logo */}
                <div style={{ display: 'flex', alignItems: 'center', gap: 24 }}>
                    <a
                        href="/"
                        style={{
                            fontFamily: 'var(--font-ui)',
                            fontSize: 14,
                            fontWeight: 500,
                            color: '#6B6B72',
                            textDecoration: 'none',
                            transition: 'color 120ms ease',
                        }}
                        onMouseEnter={(e) => (e.currentTarget.style.color = '#1A1916')}
                        onMouseLeave={(e) => (e.currentTarget.style.color = '#6B6B72')}
                    >
                        ← Back to helixar.pro
                    </a>
                    <div
                        style={{
                            width: 1,
                            height: 20,
                            background: '#E8E4DF',
                        }}
                    />
                    <a
                        href="/"
                        style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: 4,
                            fontFamily: 'var(--font-ui)',
                            fontSize: 16,
                            fontWeight: 700,
                            color: '#1A1916',
                            textDecoration: 'none',
                        }}
                    >
                        <span style={{ color: '#FF5E2C' }}>■</span> HELIXAR
                    </a>
                </div>

                {/* Right CTA */}
                <a href="/signup" style={{ textDecoration: 'none' }}>
                    <button
                        className="btn-primary"
                        style={{ height: 40, padding: '0 20px', fontSize: 14 }}
                    >
                        Sign in with Google →
                    </button>
                </a>
            </div>
        </nav>
    )
}
