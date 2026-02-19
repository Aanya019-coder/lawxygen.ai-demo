'use client';

import { motion } from 'framer-motion';
import { pillars } from '@/data/products';

export default function PillarSection() {
    const left = pillars.filter(p => p.position === 'left');
    const right = pillars.filter(p => p.position === 'right');

    return (
        <section className="relative py-32 bg-court-primary overflow-hidden">
            {/* Wood grain texture */}
            <div className="absolute inset-0 bg-wood-grain opacity-60 pointer-events-none" />

            {/* Atmospheric glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full bg-court-gold/5 blur-3xl pointer-events-none" />

            <div className="relative max-w-7xl mx-auto px-6">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-20"
                >
                    <p className="font-cinzel text-[10px] tracking-[0.45em] uppercase text-court-gold mb-4">
                        The Four Pillars
                    </p>
                    <h2 className="font-fell text-5xl md:text-6xl text-court-parchment mb-4">
                        Our Covenant of Justice
                    </h2>
                    <div className="gold-rule max-w-xs mx-auto" />
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-12 items-center">
                    {/* Left pillars */}
                    <div className="space-y-12">
                        {left.map((p, i) => (
                            <motion.div
                                key={p.title}
                                initial={{ opacity: 0, x: -40 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.2, duration: 0.7 }}
                                className="text-right"
                            >
                                <div className="w-8 h-px bg-court-gold/50 ml-auto mb-3" />
                                <h3 className="font-fell text-xl text-court-parchment mb-2">{p.title}</h3>
                                <p className="font-crimson text-court-muted text-sm leading-relaxed">{p.description}</p>
                                {p.quote && (
                                    <p className="font-crimson italic text-court-gold/60 text-xs mt-3">{p.quote}</p>
                                )}
                            </motion.div>
                        ))}
                    </div>

                    {/* Center: Scales of Justice */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                        className="flex flex-col items-center"
                    >
                        {/* Scales SVG ornament */}
                        <div className="relative w-48 h-48 flex items-center justify-center">
                            <div className="absolute inset-0 rounded-full border border-court-gold/20 animate-glow-pulse" />
                            <div className="absolute inset-4 rounded-full border border-court-gold/10" />
                            <svg viewBox="0 0 120 120" className="w-32 h-32 text-court-gold" fill="currentColor">
                                <line x1="60" y1="10" x2="60" y2="70" stroke="currentColor" strokeWidth="2" />
                                <line x1="20" y1="30" x2="100" y2="30" stroke="currentColor" strokeWidth="2" />
                                {/* Left scale pan */}
                                <path d="M20 30 L5 55 Q20 65 35 55 Z" fill="none" stroke="currentColor" strokeWidth="1.5" opacity="0.7" />
                                {/* Right scale pan */}
                                <path d="M100 30 L85 55 Q100 65 115 55 Z" fill="none" stroke="currentColor" strokeWidth="1.5" opacity="0.7" />
                                {/* Base */}
                                <line x1="45" y1="70" x2="75" y2="70" stroke="currentColor" strokeWidth="2" />
                                <line x1="60" y1="70" x2="60" y2="80" stroke="currentColor" strokeWidth="2" />
                                <circle cx="60" cy="82" r="4" fill="currentColor" opacity="0.6" />
                            </svg>
                        </div>
                        <div className="mt-6 text-center">
                            <p className="font-cinzel text-[9px] tracking-[0.4em] uppercase text-court-gold/60 mb-1">Est.</p>
                            <p className="font-fell text-3xl text-court-gold animate-glow-pulse">MCMXLVII</p>
                        </div>
                    </motion.div>

                    {/* Right pillars */}
                    <div className="space-y-12">
                        {right.map((p, i) => (
                            <motion.div
                                key={p.title}
                                initial={{ opacity: 0, x: 40 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.2, duration: 0.7 }}
                            >
                                <div className="w-8 h-px bg-court-gold/50 mb-3" />
                                <h3 className="font-fell text-xl text-court-parchment mb-2">{p.title}</h3>
                                <p className="font-crimson text-court-muted text-sm leading-relaxed">{p.description}</p>
                                {p.quote && (
                                    <p className="font-crimson italic text-court-gold/60 text-xs mt-3">{p.quote}</p>
                                )}
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
