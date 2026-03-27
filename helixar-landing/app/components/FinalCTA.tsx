'use client'

import FadeUp from './FadeUp'

export default function FinalCTA() {
    return (
        <section
            id="cta"
            style={{
                background: 'var(--bg-dark)',
                textAlign: 'center',
                position: 'relative',
                overflow: 'hidden',
            }}
        >
            <div className="bg-word bg-word-dark">HELIXAR</div>

            <div style={{
                position: 'relative', zIndex: 1,
                maxWidth: 680, margin: '0 auto',
                padding: 'clamp(80px, 12vw, 120px) clamp(20px, 5vw, 48px)',
            }}>
                <FadeUp delay={0}>
                    <div className="section-headline section-headline-dark">
                        <div>STOP BUILDING.</div>
                        <div><span className="stamp">START RUNNING.</span></div>
                    </div>
                </FadeUp>

                <FadeUp delay={0.08}>
                    <p style={{
                        marginTop: 24, fontFamily: 'var(--font-ui)',
                        fontSize: 18, color: 'var(--text-inverse-body)', lineHeight: 1.65,
                    }}>
                        Your first agent is live in 60 seconds. It starts working immediately. It never forgets what you teach it.
                    </p>
                </FadeUp>

                <FadeUp delay={0.16}>
                    <div style={{
                        marginTop: 40, display: 'flex', justifyContent: 'center',
                    }}>
                        <a href="/signup" style={{ textDecoration: 'none' }}>
                            <button className="btn-primary">Sign in with Google →</button>
                        </a>
                    </div>
                </FadeUp>
            </div>
        </section>
    )
}
