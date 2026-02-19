'use client';

import { motion } from 'framer-motion';

export default function FinalCTA() {
    return (
        <section className="relative py-40 bg-court-void overflow-hidden">
            {/* Radial spotlight */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className="w-[600px] h-[600px] rounded-full bg-court-gold/5 blur-3xl" />
            </div>

            {/* Horizontal rules */}
            <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-court-gold/50 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-court-gold/50 to-transparent" />

            <div className="relative max-w-4xl mx-auto px-6 text-center">
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                >
                    <p className="font-cinzel text-[10px] tracking-[0.5em] uppercase text-court-gold mb-8">
                        — The Court is Now in Session —
                    </p>

                    {/* Decorative scales */}
                    <div className="text-5xl mb-8 animate-glow-pulse text-court-gold">⚖</div>

                    <h2 className="font-fell text-6xl md:text-8xl text-court-parchment mb-6 leading-none">
                        Your Case<br />
                        <em>Awaits</em>
                    </h2>

                    <div className="gold-rule max-w-xs mx-auto mb-8" />

                    <p className="font-crimson text-xl text-court-muted mb-12 max-w-lg mx-auto leading-relaxed">
                        The difference between justice served and justice denied is measured in the quality of your representation. Make the right call.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                        <button className="btn-gold text-xs">
                            Schedule Consultation
                        </button>
                        <button className="font-cinzel text-[10px] tracking-[0.3em] uppercase text-court-gold/70 hover:text-court-gold transition-colors border border-court-border hover:border-court-gold/50 px-8 py-3">
                            View Case Studies
                        </button>
                    </div>

                    {/* Seal */}
                    <div className="mt-16 opacity-20">
                        <p className="font-cinzel text-[8px] tracking-[0.6em] uppercase text-court-gold">
                            Licensed · Bonded · Undefeated
                        </p>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
