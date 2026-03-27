'use client'

import FadeUp from './FadeUp'

export default function Testimonials() {
    const quotes = [
        {
            quote: 'Our research agent feeds our content agent. We went from 2 days of manual work to 15 minutes of review.',
            name: 'Sarah Chen',
            role: 'VP of Engineering, Arch Software',
        },
        {
            quote: 'I correct it once on tone, it never forgets. That\'s not automation — that\'s a employee.',
            name: 'Marcus Webb',
            role: 'Founder, Webb Ventures',
        },
        {
            quote: 'Created from Slack, runs without me. I just get the briefs.',
            name: 'Riya Nair',
            role: 'Head of Operations, Voltara Labs',
        },
    ]

    return (
        <section style={{ background: 'var(--bg-alt)' }}>
            <div style={{
                maxWidth: 'var(--max-width)', margin: '0 auto',
                paddingTop: 'clamp(64px, 8vw, 96px)', paddingBottom: 'clamp(64px, 8vw, 96px)',
                paddingLeft: 'clamp(20px, 5vw, 48px)', paddingRight: 'clamp(20px, 5vw, 48px)',
            }}>
                <FadeUp delay={0}>
                    <div className="ticket-label">RESULTS</div>
                </FadeUp>

                <FadeUp delay={0.08}>
                    <div className="section-headline" style={{ marginTop: 16 }}>
                        REAL RESULTS. <span className="stamp">NOT REAL QUOTES YET.</span>
                    </div>
                </FadeUp>

                <div style={{
                    marginTop: 64, display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 40,
                }}>
                    {quotes.map((q, index) => (
                        <FadeUp key={q.name} delay={index * 0.1}>
                            <div style={{ borderLeft: '2px solid var(--orange)', paddingLeft: 20 }}>
                                <p style={{
                                    fontFamily: 'var(--font-ui)', fontSize: 16,
                                    fontStyle: 'italic', color: 'var(--text-body)', lineHeight: 1.7,
                                }}>&ldquo;{q.quote}&rdquo;</p>
                                <div style={{ marginTop: 16, display: 'flex', alignItems: 'center', gap: 10 }}>
                                    <div style={{
                                        width: 6, height: 6, borderRadius: '50%',
                                        background: 'var(--orange)',
                                    }} />
                                    <div>
                                        <div style={{ fontFamily: 'var(--font-ui)', fontSize: 14, fontWeight: 600, color: 'var(--text-primary)' }}>{q.name}</div>
                                        <div style={{ fontFamily: 'var(--font-ui)', fontSize: 13, color: 'var(--text-muted)', marginTop: 2 }}>{q.role}</div>
                                    </div>
                                </div>
                            </div>
                        </FadeUp>
                    ))}
                </div>
            </div>
        </section>
    )
}
