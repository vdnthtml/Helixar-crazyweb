'use client'

import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'

const ease: [number, number, number, number] = [0.16, 1, 0.3, 1]

export default function HowItWorks() {
    const sectionRef = useRef<HTMLElement>(null)
    const { scrollYProgress } = useScroll({
        target: sectionRef,
        offset: ['start end', 'end start']
    })

    const xPos = useTransform(scrollYProgress, [0, 1], ['0%', '-40%'])

    return (
        <section 
            id="how-it-works" 
            ref={sectionRef}
            style={{ 
                background: 'var(--bg-alt)', 
                position: 'relative', 
                overflow: 'hidden',
                padding: '160px 0',
                borderBottom: '2px solid var(--border)'
            }}
        >
            <div style={{ padding: '0 24px', maxWidth: 'var(--max-width)', margin: '0 auto', marginBottom: 80 }}>
                <div className="ticket-label brutalist-border" style={{ marginBottom: 24, background: '#fff' }}>
                    [SYS.02] ASSEMBLY LINE
                </div>
                
                <h2 style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: 'clamp(80px, 12vw, 160px)',
                    lineHeight: 0.85,
                    letterSpacing: '-0.04em',
                    color: 'var(--text-primary)',
                    textTransform: 'uppercase',
                    whiteSpace: 'nowrap',
                    marginLeft: '-2vw'
                }}>
                    THE FACTORY <span className="text-stroke-transparent">FLOOR</span>
                </h2>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: 14, marginTop: 16 }}>
                    // SCROLL HORIZONTALLY TO INSPECT MACHINERY //
                </div>
            </div>

            {/* Sticky Track Area */}
            <div style={{ position: 'relative', width: '100%', overflowX: 'auto', paddingBottom: 100, paddingLeft: 24 }} className="hide-scroll">
                
                {/* Huge Pipe Background */}
                <div style={{
                    position: 'absolute',
                    top: 160,
                    left: 0,
                    width: '300vw',
                    height: 24,
                    background: 'var(--border)',
                    zIndex: 0
                }}>
                    <motion.div 
                        animate={{ x: ['-10%', '100%'] }}
                        transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}
                        style={{ width: 200, height: '100%', background: 'var(--orange)' }}
                    />
                </div>

                <motion.div 
                    style={{ 
                        display: 'flex', 
                        gap: 80, 
                        width: 'max-content',
                        position: 'relative',
                        zIndex: 1,
                        paddingRight: 100
                    }}
                >
                    <MachineStation 
                        num="01" 
                        title="SPEC INJECTION" 
                        desc="Feed raw intent directly into the logic core. The compiler mounts necessary APIs, prompts, and memory buffers instantly."
                        offset={0}
                    />
                    <MachineStation 
                        num="02" 
                        title="AUTONOMOUS BURN" 
                        desc="Agents run hot in the background. Continuous task execution tracked via persistent state ledgers. No timeouts."
                        offset={0}
                    />
                    <MachineStation 
                        num="03" 
                        title="HEURISTIC HARDENING" 
                        desc="You review output. Your corrections directly modify the agent's core memory bank. The machine never makes the same error twice."
                        offset={100} // BREAK THE GRID
                    />
                </motion.div>
            </div>
            
            <style jsx>{`
                .hide-scroll::-webkit-scrollbar {
                    display: none;
                }
                .hide-scroll {
                    -ms-overflow-style: none;
                    scrollbar-width: none;
                }
            `}</style>
        </section>
    )
}

function MachineStation({ num, title, desc, offset }: { num: string, title: string, desc: string, offset: number }) {
    return (
        <div style={{
            position: 'relative',
            width: 500,
            background: 'var(--bg-base)',
            border: '2px solid var(--border)',
            boxShadow: '12px 12px 0 var(--border)',
            padding: 40,
            marginTop: offset,
            flexShrink: 0
        }}>
            {/* Screws */}
            <div className="corner-screw tl" />
            <div className="corner-screw tr" />
            <div className="corner-screw bl" />
            <div className="corner-screw br" />

            {/* Top Connector Pipe */}
            <div style={{
                position: 'absolute',
                top: -40,
                left: '50%',
                transform: 'translateX(-50%)',
                width: 40,
                height: 40,
                background: 'var(--bg-base)',
                borderLeft: '2px solid var(--border)',
                borderRight: '2px solid var(--border)',
                zIndex: -1
            }} />

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 40 }}>
                <div style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: 80,
                    lineHeight: 0.8,
                    color: 'var(--text-primary)'
                }}>
                    <span className="text-stroke-transparent">STA</span> {num}
                </div>
                <div className="brutalist-border" style={{ width: 16, height: 16, background: 'var(--orange)', borderRadius: '50%' }} />
            </div>

            <h3 style={{
                fontFamily: 'var(--font-mono)',
                fontSize: 24,
                color: 'var(--text-primary)',
                marginBottom: 24,
                fontWeight: 700,
                letterSpacing: '-0.02em',
                textTransform: 'uppercase'
            }}>
                {title}
            </h3>

            <p style={{
                fontFamily: 'var(--font-mono)',
                fontSize: 14,
                color: 'var(--text-body)',
                lineHeight: 1.6
            }}>
                {desc}
            </p>

            <div style={{
                marginTop: 40,
                paddingTop: 24,
                borderTop: '2px solid var(--border)',
                display: 'flex',
                justifyContent: 'space-between',
                fontFamily: 'var(--font-mono)',
                fontSize: 10,
                color: 'var(--text-muted)'
            }}>
                <span>STATUS: OPERATIONAL</span>
                <span>[ READ / WRITE ]</span>
            </div>
        </div>
    )
}
