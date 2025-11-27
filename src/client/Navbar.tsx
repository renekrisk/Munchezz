import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import logoM from '../assets/logo-m.png';

export const Navbar: React.FC = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [hoveredId, setHoveredId] = useState<string | null>(null);
    const [activeSection, setActiveSection] = useState<string>('hero');

    useEffect(() => {
        const handleScroll = () => {
            const y = window.scrollY;

            setIsScrolled(y > 10);

            // Flow follows landing page structure:
            // hero → categories → how-it-works → about → footer
            const sections = ['hero', 'categories', 'how-it-works', 'about', 'footer'];
            const scrollPosition = y + 120; // offset for fixed navbar

            for (const sectionId of sections) {
                const el = document.getElementById(sectionId);
                if (el) {
                    const { offsetTop, offsetHeight } = el;
                    if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
                        setActiveSection(sectionId);
                        break;
                    }
                }
            }
        };

        window.addEventListener('scroll', handleScroll, { passive: true });
        handleScroll();
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const scrollToSection = (id: string) => {
        const el = document.getElementById(id);
        if (el) {
            el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
        setIsMobileMenuOpen(false);
    };

    // Order matches page flow
    const navItems = [
        { name: 'Home', id: 'hero' },
        { name: 'Categories', id: 'categories' },
        { name: 'How it Works', id: 'how-it-works' },
        { name: 'About', id: 'about' },
        { name: 'Contact', id: 'footer' }
    ];

    const currentTab = hoveredId || activeSection;

    return (
        <header
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled
                    ? 'bg-white/85 backdrop-blur-xl border-b border-slate-200/80 shadow-[0_6px_30px_rgba(15,23,42,0.06)]'
                    : 'bg-transparent backdrop-blur-none border-b border-transparent'
                }`}
        >
            <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="h-16 sm:h-20 flex items-center justify-between">
                    {/* Logo */}
                    <button
                        type="button"
                        onClick={() => scrollToSection('hero')}
                        className="flex items-center gap-2 focus:outline-none"
                    >
                        <img
                            src={logoM}
                            alt="Munchezz"
                            className="h-9 w-auto sm:h-10"
                        />
                        <span className="text-lg sm:text-xl font-semibold tracking-[0.14em] uppercase text-slate-900">
                            Munchezz
                        </span>
                    </button>

                    {/* Desktop Nav (centered) */}
                    <div className="hidden md:flex items-center justify-center flex-1">
                        <div className="relative flex items-center gap-8">
                            {navItems.map((item) => {
                                const isActive = currentTab === item.id;
                                const isSectionActive = activeSection === item.id;

                                return (
                                    <button
                                        key={item.id}
                                        type="button"
                                        onClick={() => scrollToSection(item.id)}
                                        onMouseEnter={() => setHoveredId(item.id)}
                                        onMouseLeave={() => setHoveredId(null)}
                                        className={`relative pb-1 text-[11px] sm:text-xs font-medium tracking-[0.28em] uppercase transition-colors ${isSectionActive
                                                ? 'text-slate-900'
                                                : 'text-slate-500 hover:text-slate-900'
                                            }`}
                                    >
                                        {item.name}
                                        {isActive && (
                                            <motion.div
                                                layoutId="nav-underline"
                                                className="absolute left-0 right-0 -bottom-0.5 h-[2px] rounded-full bg-blue-600"
                                                initial={false}
                                                transition={{
                                                    type: 'spring',
                                                    stiffness: 420,
                                                    damping: 32
                                                }}
                                            />
                                        )}
                                    </button>
                                );
                            })}
                        </div>
                    </div>

                    {/* Right side (CTA + Mobile button) */}
                    <div className="flex items-center gap-3">
                        {/* Desktop CTA */}
                        <button
                            type="button"
                            onClick={() => scrollToSection('download')}
                            className="hidden md:inline-flex items-center rounded-full border border-slate-900/10 bg-slate-900 text-slate-50 px-4 py-2 text-xs font-medium tracking-[0.18em] uppercase shadow-sm hover:bg-slate-800 hover:border-slate-900/40 transition-all"
                        >
                            Get the App
                        </button>

                        {/* Mobile Menu Button */}
                        <button
                            type="button"
                            onClick={() => setIsMobileMenuOpen((o) => !o)}
                            className="md:hidden inline-flex items-center justify-center rounded-full border border-slate-200/70 bg-white/90 p-2 text-slate-800 hover:border-slate-400 transition-colors focus:outline-none"
                        >
                            <span className="sr-only">Toggle navigation</span>
                            <svg
                                className="h-5 w-5"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth={2}
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            >
                                {isMobileMenuOpen ? (
                                    <path d="M18 6L6 18M6 6l12 12" />
                                ) : (
                                    <>
                                        <path d="M4 6h16" />
                                        <path d="M4 12h16" />
                                        <path d="M4 18h10" />
                                    </>
                                )}
                            </svg>
                        </button>
                    </div>
                </div>

                {/* Mobile Menu */}
                <AnimatePresence>
                    {isMobileMenuOpen && (
                        <motion.div
                            initial={{ opacity: 0, y: -8 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -8 }}
                            transition={{ duration: 0.18, ease: 'easeOut' }}
                            className="md:hidden pb-4"
                        >
                            <div className="mt-1 rounded-2xl border border-slate-200/80 bg-white/95 shadow-xl backdrop-blur-xl overflow-hidden">
                                <div className="flex flex-col divide-y divide-slate-100">
                                    {navItems.map((item) => {
                                        const isSectionActive = activeSection === item.id;
                                        return (
                                            <button
                                                key={item.id}
                                                type="button"
                                                onClick={() => scrollToSection(item.id)}
                                                className={`flex items-center justify-between px-4 py-3 text-sm tracking-[0.18em] uppercase ${isSectionActive
                                                        ? 'bg-blue-50 text-blue-700'
                                                        : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                                                    }`}
                                            >
                                                <span>{item.name}</span>
                                                {isSectionActive && (
                                                    <span className="h-1.5 w-1.5 rounded-full bg-blue-600" />
                                                )}
                                            </button>
                                        );
                                    })}
                                    <button
                                        type="button"
                                        onClick={() => scrollToSection('download')}
                                        className="px-4 py-3 text-sm tracking-[0.18em] uppercase font-medium text-center bg-slate-900 text-slate-50 hover:bg-slate-800 transition-colors"
                                    >
                                        Get the App
                                    </button>
                                </div>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </nav>
        </header>
    );
};
