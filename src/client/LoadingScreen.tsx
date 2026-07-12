import { motion } from 'framer-motion';

/**
 * LOADING/WELCOME SCREEN — "The Baseline Rule"
 * ─────────────────────────────────────────────────────────────
 * Motion concept:
 *  1. A thin horizontal rule draws across the full viewport — left → right.
 *  2. Letters of "Muncheez" rise one-by-one through that rule (clipped reveal).
 *  3. Blue dot springs in as punctuation.
 *  4. Two secondary rule-lines extend outward from center, framing the wordmark.
 *  5. "The 254 Selection" tagline slides up from below.
 *
 * Design rules:
 *  – Pure flat #000000. No gradients. No glows. No breathing.
 *  – Single accent: brand blue #0277BD on the dot.
 *  – All animation driven by geometry and timing, not effects.
 */

const LETTERS = 'Muncheez'.split('');
const EASE_OUT  = [0.16, 1, 0.3, 1] as const;
const SPRING    = [0.34, 1.56, 0.64, 1] as const;

// ── Timing constants (seconds) ──────────────────────────────────
const RULE_DRAW      = 0.55;   // how long the baseline rule takes to draw
const LETTER_START   = 0.42;   // when letters start rising
const LETTER_STAGGER = 0.058;  // gap between each letter
const DOT_OFFSET     = 0.08;   // extra pause after last letter before dot appears
const FRAME_DELAY    = 0.18;   // framing rules appear after wordmark settles
const TAGLINE_OFFSET = 0.22;   // tagline after framing rules start

const dotDelay     = LETTER_START + LETTERS.length * LETTER_STAGGER + DOT_OFFSET;
const frameDelay   = dotDelay + FRAME_DELAY;
const taglineDelay = frameDelay + TAGLINE_OFFSET;

export const LoadingScreen: React.FC = () => {
    return (
        <motion.div
            style={{
                position: 'fixed',
                inset: 0,
                zIndex: 100,
                background: '#000000',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                overflow: 'hidden',
                userSelect: 'none',
            }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{
                opacity: 0,
                transition: { duration: 0.65, ease: 'easeIn' },
            }}
            transition={{ duration: 0.2 }}
        >
            {/* BASELINE RULE */}
            <motion.div
                style={{
                    position: 'absolute',
                    left: 0,
                    right: 0,
                    height: 1,
                    background: 'rgba(255,255,255,0.18)',
                    transformOrigin: 'left center',
                }}
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: RULE_DRAW, ease: EASE_OUT }}
            />

            {/* WORDMARK ZONE */}
            <div style={{ position: 'relative', zIndex: 10, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 20 }}>
                {/* Letters + dot */}
                <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.01em' }}>
                    {LETTERS.map((letter, i) => (
                        <span key={i} style={{ display: 'inline-block', overflow: 'hidden', lineHeight: 1.05 }}>
                            <motion.span
                                initial={{ y: '105%' }}
                                animate={{ y: '0%' }}
                                transition={{ duration: 0.72, ease: EASE_OUT, delay: LETTER_START + i * LETTER_STAGGER }}
                                style={{
                                    display: 'inline-block',
                                    fontFamily: 'Outfit, sans-serif',
                                    fontWeight: 800,
                                    fontSize: 'clamp(48px, 9.5vw, 92px)',
                                    letterSpacing: '-0.04em',
                                    color: '#ffffff',
                                    lineHeight: 1.05,
                                }}
                            >
                                {letter}
                            </motion.span>
                        </span>
                    ))}

                    {/* Blue dot */}
                    <span style={{ display: 'inline-block', overflow: 'hidden', lineHeight: 1.05 }}>
                        <motion.span
                            initial={{ scale: 0, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            transition={{ duration: 0.5, ease: SPRING, delay: dotDelay }}
                            style={{
                                display: 'inline-block',
                                fontFamily: 'Outfit, sans-serif',
                                fontWeight: 800,
                                fontSize: 'clamp(48px, 9.5vw, 92px)',
                                letterSpacing: '-0.04em',
                                color: '#0277BD',
                                lineHeight: 1.05,
                            }}
                        >
                            .
                        </motion.span>
                    </span>
                </div>

                {/* FRAMING RULES */}
                <div style={{ position: 'relative', width: '100%', height: 1, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <motion.div
                        style={{
                            position: 'absolute',
                            right: '50%',
                            top: 0,
                            height: 1,
                            width: '100%',
                            background: 'rgba(255,255,255,0.10)',
                            transformOrigin: 'right center',
                        }}
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: 1 }}
                        transition={{ duration: 0.55, ease: EASE_OUT, delay: frameDelay }}
                    />
                    <motion.div
                        style={{
                            position: 'absolute',
                            left: '50%',
                            top: 0,
                            height: 1,
                            width: '100%',
                            background: 'rgba(255,255,255,0.10)',
                            transformOrigin: 'left center',
                        }}
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: 1 }}
                        transition={{ duration: 0.55, ease: EASE_OUT, delay: frameDelay }}
                    />
                </div>

                {/* TAGLINE */}
                <div style={{ overflow: 'hidden' }}>
                    <motion.p
                        initial={{ y: '100%', opacity: 0 }}
                        animate={{ y: '0%', opacity: 1 }}
                        transition={{ duration: 0.85, ease: EASE_OUT, delay: taglineDelay }}
                        style={{
                            fontFamily: 'Plus Jakarta Sans, sans-serif',
                            fontWeight: 600,
                            fontSize: 10,
                            textTransform: 'uppercase',
                            letterSpacing: '0.52em',
                            color: 'rgba(255,255,255,0.32)',
                            paddingRight: '0.52em',
                            margin: 0,
                        }}
                    >
                        The 254 Selection
                    </motion.p>
                </div>
            </div>

            {/* PROGRESS RING */}
            <div style={{ position: 'absolute', bottom: 36, right: 36, zIndex: 10 }}>
                <svg
                    width="26"
                    height="26"
                    viewBox="0 0 26 26"
                    fill="none"
                    style={{ transform: 'rotate(-90deg)', display: 'block' }}
                >
                    <circle
                        cx="13" cy="13" r="11"
                        stroke="rgba(255,255,255,0.07)"
                        strokeWidth="1.5"
                    />
                    <motion.circle
                        cx="13" cy="13" r="11"
                        stroke="#0277BD"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeDasharray={69.115}
                        initial={{ strokeDashoffset: 69.115 }}
                        animate={{ strokeDashoffset: 0 }}
                        transition={{ duration: 3.8, ease: 'linear' }}
                    />
                </svg>
            </div>

            {/* FILM GRAIN */}
            <svg
                style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', pointerEvents: 'none', zIndex: 1, opacity: 0.032 }}
                xmlns="http://www.w3.org/2000/svg"
            >
                <filter id="fg">
                    <feTurbulence type="fractalNoise" baseFrequency="0.88" numOctaves="4" stitchTiles="stitch" />
                </filter>
                <rect width="100%" height="100%" filter="url(#fg)" />
            </svg>
        </motion.div>
    );
};
