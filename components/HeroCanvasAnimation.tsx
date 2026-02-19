'use client';

import { useRef, useEffect, useState } from 'react';
import { motion, useScroll, useTransform, useSpring, useVelocity } from 'framer-motion';

const TOTAL_FRAMES = 40;
const FRAME_PATH = '/frames'; // /public/frames/frame_0.jpg → frame_39.jpg

// ─── COURTROOM DUST PARTICLES ─────────────────────────────────────────────
function CourtroomParticles() {
    return (
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
            {[...Array(18)].map((_, i) => (
                <div
                    key={i}
                    className="absolute w-0.5 h-0.5 rounded-full bg-court-gold/60 animate-dust-drift"
                    style={{
                        left: `${Math.random() * 100}%`,
                        animationDelay: `${Math.random() * 12}s`,
                        animationDuration: `${10 + Math.random() * 8}s`,
                    }}
                />
            ))}
            {/* Larger parchment fragments */}
            {[...Array(5)].map((_, i) => (
                <div
                    key={`doc-${i}`}
                    className="absolute w-1 h-1.5 bg-court-gold/20 animate-dust-drift"
                    style={{
                        left: `${15 + Math.random() * 70}%`,
                        animationDelay: `${Math.random() * 15}s`,
                        animationDuration: `${14 + Math.random() * 6}s`,
                        transform: 'rotate(45deg)',
                    }}
                />
            ))}
        </div>
    );
}

export default function HeroCanvasAnimation() {
    const containerRef = useRef<HTMLDivElement>(null);
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [images, setImages] = useState<HTMLImageElement[]>([]);
    const [imagesLoaded, setImagesLoaded] = useState(false);
    const [loadProgress, setLoadProgress] = useState(0);

    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ['start start', 'end start'],
    });

    const smoothProgress = useSpring(scrollYProgress, {
        stiffness: 80,
        damping: 25,
        restDelta: 0.001,
    });

    const scrollVelocity = useVelocity(scrollYProgress);

    // Anti-gravity: floats upward as user scrolls down
    const yOffset = useTransform(scrollVelocity, [-1, 0, 1], [20, 0, -20]);

    const frameIndex = useTransform(smoothProgress, [0, 1], [0, TOTAL_FRAMES - 1]);

    // Vignette intensity increases as you scroll into the scene
    const vignetteOpacity = useTransform(smoothProgress, [0, 0.3], [0.4, 0.8]);

    // Preload all frames
    useEffect(() => {
        const loadImages = async () => {
            const promises = Array.from({ length: TOTAL_FRAMES }, (_, i) =>
                new Promise<HTMLImageElement>((resolve, reject) => {
                    const img = new Image();
                    img.src = `${FRAME_PATH}/frame_${i}.jpg`;
                    img.onload = () => {
                        setLoadProgress((p) => p + 100 / TOTAL_FRAMES);
                        resolve(img);
                    };
                    img.onerror = () => {
                        console.error(`Failed to load image: ${img.src}`);
                        // Resolve anyway to keep progress moving despite errors, or handle better
                        resolve(img);
                    };
                })
            );
            const loaded = await Promise.all(promises);
            setImages(loaded);
            setImagesLoaded(true);
        };
        loadImages();
    }, []);

    // Canvas draw loop
    useEffect(() => {
        if (!imagesLoaded || !canvasRef.current) return;
        const canvas = canvasRef.current;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        const draw = () => {
            const idx = Math.round(frameIndex.get());
            const img = images[Math.max(0, Math.min(idx, TOTAL_FRAMES - 1))];
            if (!img || !img.complete || img.naturalWidth === 0) return;

            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;

            // Subtle warm courtroom tint overlay
            ctx.fillStyle = 'rgba(10, 7, 4, 0.15)';

            const scale = Math.max(canvas.width / img.width, canvas.height / img.height);
            const x = (canvas.width - img.width * scale) / 2;
            const y = (canvas.height - img.height * scale) / 2;

            ctx.clearRect(0, 0, canvas.width, canvas.height);
            ctx.drawImage(img, x, y, img.width * scale, img.height * scale);

            // Subtle warm tone overlay to push into courtroom palette
            ctx.fillStyle = 'rgba(15, 10, 5, 0.12)';
            ctx.fillRect(0, 0, canvas.width, canvas.height);
        };

        const unsub = frameIndex.on('change', draw);
        draw();

        const onResize = () => draw();
        window.addEventListener('resize', onResize);
        return () => { unsub(); window.removeEventListener('resize', onResize); };
    }, [imagesLoaded, images, frameIndex]);

    // Text overlay scroll cues
    const t1 = useTransform(smoothProgress, [0.00, 0.08, 0.18, 0.24], [0, 1, 1, 0]);
    const t2 = useTransform(smoothProgress, [0.28, 0.35, 0.50, 0.56], [0, 1, 1, 0]);
    const t3 = useTransform(smoothProgress, [0.60, 0.65, 0.78, 0.84], [0, 1, 1, 0]);
    const t4 = useTransform(smoothProgress, [0.88, 0.92, 0.97, 1.00], [0, 1, 1, 0]);
    const scrollIndicator = useTransform(smoothProgress, [0, 0.08], [1, 0]);

    // Slide transforms for dramatic reveal
    const y1 = useTransform(smoothProgress, [0.00, 0.08], [40, 0]);
    const y2 = useTransform(smoothProgress, [0.28, 0.35], [40, 0]);
    const y3 = useTransform(smoothProgress, [0.60, 0.65], [40, 0]);
    const y4 = useTransform(smoothProgress, [0.88, 0.92], [40, 0]);

    return (
        <div ref={containerRef} className="relative h-[600vh]">
            {/* Loader Overlay */}
            {!imagesLoaded && (
                <div className="fixed inset-0 bg-court-void flex flex-col items-center justify-center z-[100]">
                    {/* Court Seal Loader */}
                    <div className="relative w-32 h-32 mb-8">
                        <svg viewBox="0 0 128 128" className="w-full h-full animate-spin" style={{ animationDuration: '8s' }}>
                            <circle cx="64" cy="64" r="60" fill="none" stroke="#B8973A20" strokeWidth="2" />
                            <circle cx="64" cy="64" r="60" fill="none" stroke="#B8973A" strokeWidth="1.5"
                                strokeDasharray="376.99"
                                strokeDashoffset={376.99 - (376.99 * loadProgress) / 100}
                                strokeLinecap="round"
                                style={{ transition: 'stroke-dashoffset 0.3s ease', transformOrigin: '64px 64px', transform: 'rotate(-90deg)' }}
                            />
                        </svg>
                        <div className="absolute inset-0 flex items-center justify-center">
                            <span className="text-court-gold font-cinzel text-2xl">⚖</span>
                        </div>
                    </div>

                    <p className="font-cinzel text-[10px] tracking-[0.4em] uppercase text-court-gold mb-3">
                        Convening the Court
                    </p>
                    <p className="font-crimson text-court-muted text-sm italic">
                        {Math.round(loadProgress)}% prepared
                    </p>
                    <div className="mt-6 w-48 h-px bg-court-border relative overflow-hidden">
                        <div
                            className="absolute inset-y-0 left-0 bg-gradient-to-r from-court-gold/60 to-court-gold"
                            style={{ width: `${loadProgress}%`, transition: 'width 0.2s ease' }}
                        />
                    </div>
                </div>
            )}

            {/* Sticky Canvas Wrapper with Anti-Gravity */}
            <motion.div
                className="sticky top-0 h-screen w-full overflow-hidden bg-court-void"
                style={{ y: yOffset }}
            >
                {/* Canvas */}
                <canvas
                    ref={canvasRef}
                    className="absolute inset-0 w-full h-full"
                />

                {/* Courtroom dust particles */}
                <CourtroomParticles />

                {/* Vignette overlay */}
                <motion.div
                    className="absolute inset-0 pointer-events-none"
                    style={{
                        background: 'radial-gradient(ellipse at center, transparent 40%, rgba(0,0,0,0.85) 100%)',
                        opacity: vignetteOpacity,
                    }}
                />

                {/* Horizontal gold rules — permanent */}
                <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-court-gold/40 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-court-gold/40 to-transparent" />

                {/* ── TEXT OVERLAY 1: Opening Statement ─────────────────── */}
                <motion.div
                    className="absolute inset-0 flex flex-col items-center justify-center text-center px-6"
                    style={{ opacity: t1, y: y1 }}
                >
                    <div className="verdict-badge mb-6">Established MCMXLVII</div>
                    <h1 className="font-fell text-7xl md:text-9xl text-court-parchment leading-none mb-4 text-gold-glow">
                        The Court
                    </h1>
                    <div className="gold-rule max-w-sm mb-4" />
                    <p className="font-cinzel text-xs tracking-[0.35em] uppercase text-court-gold">
                        Where Justice Is Absolute
                    </p>
                </motion.div>

                {/* ── TEXT OVERLAY 2: The Weight of Truth ───────────────── */}
                <motion.div
                    className="absolute inset-0 flex flex-col items-end justify-center pr-12 md:pr-24 text-right"
                    style={{ opacity: t2, y: y2 }}
                >
                    <p className="font-cinzel text-[10px] tracking-[0.4em] uppercase text-court-gold mb-4">
                        — I. The Evidence
                    </p>
                    <h2 className="font-fell text-5xl md:text-7xl text-court-parchment leading-tight mb-4 max-w-lg">
                        Truth Has<br />
                        <em>No Equal</em>
                    </h2>
                    <p className="font-crimson text-lg text-court-muted max-w-xs leading-relaxed">
                        Every argument forged in the fires of precedent. Every motion a calculated strike.
                    </p>
                </motion.div>

                {/* ── TEXT OVERLAY 3: The Defense Rises ────────────────── */}
                <motion.div
                    className="absolute inset-0 flex flex-col items-start justify-center pl-12 md:pl-24"
                    style={{ opacity: t3, y: y3 }}
                >
                    <p className="font-cinzel text-[10px] tracking-[0.4em] uppercase text-court-gold mb-4">
                        — II. The Defense
                    </p>
                    <h2 className="font-fell text-5xl md:text-7xl text-court-parchment leading-tight mb-4 max-w-lg">
                        Silence<br />
                        <em>Is Never</em><br />
                        An Option
                    </h2>
                    <p className="font-crimson text-lg text-court-muted max-w-xs leading-relaxed italic">
                        "We shall fight in the courts, we shall fight in the chambers, we shall never surrender."
                    </p>
                </motion.div>

                {/* ── TEXT OVERLAY 4: Call to the Stand ────────────────── */}
                <motion.div
                    className="absolute inset-0 flex flex-col items-center justify-end pb-24 text-center"
                    style={{ opacity: t4, y: y4 }}
                >
                    <div className="gold-rule max-w-xs mb-8" />
                    <h2 className="font-fell text-4xl md:text-6xl text-court-parchment mb-2 text-gold-glow">
                        — III. The Verdict —
                    </h2>
                    <p className="font-crimson text-xl text-court-muted mb-8 italic">
                        Your defense begins with a single decision.
                    </p>
                    <button className="btn-gold">
                        Retain Counsel
                    </button>
                </motion.div>

                {/* ── SCROLL INDICATOR ──────────────────────────────────── */}
                <motion.div
                    className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
                    style={{ opacity: scrollIndicator }}
                >
                    <p className="font-cinzel text-[9px] tracking-[0.4em] uppercase text-court-gold/70">
                        Scroll to Proceed
                    </p>
                    <div className="w-px h-12 bg-gradient-to-b from-court-gold/60 to-transparent" />
                </motion.div>
            </motion.div>
        </div>

    );
}
