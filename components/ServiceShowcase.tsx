'use client';

import { motion } from 'framer-motion';
import ServiceCard from './ServiceCard';
import { legalServices } from '@/data/products';

export default function ServiceShowcase() {
    return (
        <section className="relative py-32 bg-court-gradient overflow-hidden">
            {/* Decorative corner elements */}
            <div className="absolute top-8 left-8 w-16 h-16 border-t-2 border-l-2 border-court-gold/20" />
            <div className="absolute top-8 right-8 w-16 h-16 border-t-2 border-r-2 border-court-gold/20" />
            <div className="absolute bottom-8 left-8 w-16 h-16 border-b-2 border-l-2 border-court-gold/20" />
            <div className="absolute bottom-8 right-8 w-16 h-16 border-b-2 border-r-2 border-court-gold/20" />

            {/* Floating gavel silhouettes */}
            {[...Array(3)].map((_, i) => (
                <div
                    key={i}
                    className="absolute text-court-gold/5 font-fell text-8xl select-none pointer-events-none animate-float-slow"
                    style={{
                        left: `${15 + i * 30}%`,
                        top: `${20 + (i % 2) * 40}%`,
                        animationDelay: `${i * 2.5}s`,
                    }}
                >
                    ⚖
                </div>
            ))}

            <div className="relative max-w-7xl mx-auto px-6">
                {/* Section Header */}
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="text-center mb-16"
                >
                    <p className="font-cinzel text-[10px] tracking-[0.45em] uppercase text-court-gold mb-4">
                        — Areas of Practice —
                    </p>
                    <h2 className="font-fell text-5xl md:text-7xl text-court-parchment mb-6">
                        Our Legal Arsenal
                    </h2>
                    <div className="gold-rule max-w-sm mx-auto mb-6" />
                    <p className="font-crimson text-xl text-court-muted max-w-lg mx-auto italic">
                        Three decades of courtroom dominance. Choose your battlefield.
                    </p>
                </motion.div>

                {/* Service Cards Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {legalServices.map((service, index) => (
                        <ServiceCard key={service.id} service={service} index={index} />
                    ))}
                </div>
            </div>
        </section>
    );
}
