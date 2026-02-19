'use client';

import { motion } from 'framer-motion';
import { LegalService } from '@/data/products';

export default function ServiceCard({ service, index }: { service: LegalService; index: number }) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.15, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            whileHover={{ y: -4 }}
            className="court-card p-8 relative overflow-hidden group cursor-pointer"
        >
            {/* Top gold accent line */}
            <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-court-gold to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

            {/* Corner ornament */}
            <div className="absolute top-4 right-4 w-6 h-6 border-t border-r border-court-gold/30 group-hover:border-court-gold/70 transition-colors duration-300" />
            <div className="absolute bottom-4 left-4 w-6 h-6 border-b border-l border-court-gold/30 group-hover:border-court-gold/70 transition-colors duration-300" />

            <div className="flex items-start justify-between mb-6">
                <span className="text-3xl">{service.icon}</span>
                <span className="verdict-badge">{service.badge}</span>
            </div>

            {/* Rating */}
            <div className="flex items-center gap-2 mb-4">
                {[...Array(5)].map((_, i) => (
                    <span
                        key={i}
                        className={`text-sm ${i < Math.floor(service.rating) ? 'text-court-gold' : 'text-court-border'}`}
                    >★</span>
                ))}
                <span className="font-crimson text-sm text-court-muted ml-1">{service.rating}</span>
            </div>

            <h3 className="font-fell text-2xl text-court-parchment mb-3 group-hover:text-gold-glow transition-all duration-300">
                {service.name}
            </h3>

            <p className="font-crimson text-court-muted leading-relaxed text-base mb-6">
                {service.description}
            </p>

            <div className="gold-rule mb-6" />

            {/* Features */}
            <div className="flex flex-wrap gap-2 mb-6">
                {service.features.map((f) => (
                    <span key={f} className="text-[10px] font-cinzel tracking-widest uppercase text-court-gold/70 border border-court-border px-2 py-0.5">
                        {f}
                    </span>
                ))}
            </div>

            <div className="flex items-center justify-between">
                <span className="font-fell text-xl text-court-gold">{service.price}</span>
                <button className="btn-gold text-[10px]">Engage</button>
            </div>
        </motion.div>
    );
}
