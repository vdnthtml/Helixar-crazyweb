'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export default function FAQ() {
    const faqs = [
        {
            q: "How does Helixar differ from building my own LangChain setup?",
            a: "LangChain is a framework; we are the factory floor. You don't build memory databases, retry queues, or monitoring here. You declare intent, and we instantly provision a rugged, persistent agent infrastructure that runs headless."
        },
        {
            q: "What does 'persistent memory' actually mean?",
            a: "Most agents start blank on every API call. Helixar agents maintain a continuous state ledger. If you correct an agent's output in Slack, it permanently writes that correction to its core. It will never make the same mistake twice."
        },
        {
            q: "Can I bring my own fine-tuned models?",
            a: "Yes. The factory is model-agnostic. Route your own OpenAI, Anthropic, or custom HuggingFace endpoints through our memory pipeline. We handle the state, you bring the logic."
        },
        {
            q: "How secure is the memory bank?",
            a: "[ CONFIDENTIAL_INFRASTRUCTURE ] Agents operate inside tenant-isolated execution environments. Memory banks are encrypted strictly to your API keys. We do not use your proprietary data to train base models."
        }
    ]

    return (
        <section 
            id="faq"
            style={{ 
                background: 'var(--bg-base)', 
                padding: '160px 24px',
                position: 'relative'
            }}
        >
            <div style={{
                maxWidth: 800, margin: '0 auto',
            }}>
                <div style={{ marginBottom: 80 }}>
                    <h2 style={{
                        fontFamily: 'var(--font-display)',
                        fontSize: 'clamp(48px, 10vw, 120px)',
                        lineHeight: 0.85,
                        color: 'var(--text-primary)',
                        textTransform: 'uppercase',
                        marginLeft: '-2vw'
                    }}>
                        TECHNICAL <br/><span className="text-stroke-transparent">INQUIRIES</span>
                    </h2>
                </div>

                <div style={{ borderTop: '2px solid var(--border)' }}>
                    {faqs.map((faq, i) => (
                        <FAQItem key={i} q={faq.q} a={faq.a} num={`0${i + 1}`} />
                    ))}
                </div>
            </div>
        </section>
    )
}

function FAQItem({ q, a, num }: { q: string, a: string, num: string }) {
    const [open, setOpen] = useState(false)

    return (
        <div style={{ borderBottom: '2px solid var(--border)' }}>
            <button 
                onClick={() => setOpen(!open)}
                style={{
                    width: '100%',
                    background: open ? 'var(--orange)' : 'transparent',
                    border: 'none',
                    padding: '32px 0',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    cursor: 'pointer',
                    textAlign: 'left',
                    color: open ? '#000' : 'var(--text-primary)',
                    transition: 'background 0.2s ease'
                }}
            >
                <div style={{ display: 'flex', alignItems: 'center', gap: 24, paddingLeft: 24 }}>
                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: 14, fontWeight: 700 }}>[{num}]</span>
                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: 16, fontWeight: 700 }}>{q}</span>
                </div>
                
                <div style={{ 
                    fontFamily: 'var(--font-mono)', fontSize: 24, width: 48, textAlign: 'center'
                }}>
                    {open ? '-' : '+'}
                </div>
            </button>
            <AnimatePresence>
                {open && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        style={{ overflow: 'hidden' }}
                    >
                        <p style={{
                            padding: '0 24px 32px 56px',
                            fontFamily: 'var(--font-mono)',
                            fontSize: 14,
                            lineHeight: 1.6,
                            color: 'var(--text-body)',
                            margin: 0
                        }}>
                            {a}
                        </p>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    )
}
