import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate, Link } from 'react-router-dom';
import { Navbar } from './Navbar';
import { LoadingScreen } from './LoadingScreen';
import { Button } from '../shared/Button';
import { Card } from '../shared/Card';
import { SmoothScroll } from '../shared/SmoothScroll';
import { CustomCursor } from '../shared/CustomCursor';
import { Magnetic } from '../shared/Magnetic';

import heroBanner from '../assets/hero-banner-v2.png';
import restaurantCard from '../assets/restaurant-card.png';
import supermarketCard from '../assets/supermarket-card.png';
import pharmacyCard from '../assets/pharmacy-card.png';
import user1 from '../assets/avatar-1.png';
import user2 from '../assets/avatar-2.png';
import backgroundPattern from '../assets/background-pattern.png';
import browseLocalImg from '../assets/browse-local-businesses.png';
import easyOrderingImg from '../assets/easy-ordering-payment.png';
import deliveryToDoorImg from '../assets/delivery-to-door.png';
import ecosystemRiderImg from '../assets/ecosystem-rider.png';
import ecosystemPartnerImg from '../assets/ecosystem-partner.png';
import ecosystemTeamImg from '../assets/ecosystem-team.png';
import collectionHealthyImg from '../assets/collection-healthy.png';
import collectionComfortImg from '../assets/collection-comfort.png';
import collectionSweetImg from '../assets/collection-sweet.png';
import collectionGlobalImg from '../assets/collection-global.png';

export const LandingPage: React.FC = () => {
    const navigate = useNavigate();
    const [isLoading, setIsLoading] = useState(true);
    const [isMobile, setIsMobile] = useState(false);

    useEffect(() => {
        const checkMobile = () => {
            setIsMobile(window.innerWidth < 768);
        };
        checkMobile();
        window.addEventListener('resize', checkMobile);
        return () => window.removeEventListener('resize', checkMobile);
    }, []);

    useEffect(() => {
        const timer = setTimeout(() => {
            setIsLoading(false);
        }, 2000);
        return () => clearTimeout(timer);
    }, []);

    // Simplified animations for mobile/reduced motion
    const fadeInUp = {
        hidden: { opacity: 0, y: isMobile ? 20 : 40 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { duration: isMobile ? 0.5 : 0.8 }
        }
    };

    const staggerContainer = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: isMobile ? 0.1 : 0.15,
                delayChildren: 0.2
            }
        }
    };

    const letterAnimation = {
        hidden: { y: isMobile ? 0 : 100, opacity: isMobile ? 0 : 0 },
        visible: {
            y: 0,
            opacity: 1,
            transition: { duration: 0.8 }
        }
    };

    const handleSignUp = () => {
        navigate('/signup');
    };



    // Wrapper to conditionally apply Magnetic effect only on desktop
    const MagneticWrapper: React.FC<{ children: React.ReactNode }> = ({ children }) => {
        if (isMobile) return <>{children}</>;
        return <Magnetic>{children}</Magnetic>;
    };

    return (
        <SmoothScroll>
            {!isMobile && <CustomCursor />}

            <AnimatePresence mode="wait">
                {isLoading && <LoadingScreen />}
            </AnimatePresence>

            <div className="min-h-screen bg-gradient-to-b from-slate-50 via-white to-slate-50 font-sans text-gray-900 relative overflow-hidden">
                {/* Subtle Background Pattern */}
                <div
                    className="absolute inset-0 z-0 opacity-[0.03] pointer-events-none mix-blend-multiply"
                    style={{
                        backgroundImage: `url(${backgroundPattern})`,
                        backgroundSize: '600px',
                        backgroundRepeat: 'repeat'
                    }}
                />

                <Navbar />

                {/* Hero Section */}
                <section
                    id="hero"
                    className="relative pt-32 pb-20 md:pt-48 md:pb-32 lg:pb-40 overflow-hidden z-10 min-h-[90vh] md:min-h-screen flex items-center"
                >
                    {/* Subtle Gradient Background */}
                    <div className="absolute top-0 right-0 w-full h-full flex items-center justify-end opacity-5 pointer-events-none">
                        <div className="absolute right-0 top-1/4 w-[600px] h-[600px] bg-gradient-to-br from-primary/30 via-accent/20 to-transparent rounded-full blur-3xl" />
                    </div>

                    <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row items-center gap-12 lg:gap-24">
                        <motion.div
                            className="w-full lg:w-1/2 text-center lg:text-left z-10"
                            initial="hidden"
                            animate="visible"
                            variants={staggerContainer}
                        >
                            <motion.div variants={fadeInUp} className="overflow-hidden mb-8 md:mb-12 flex justify-center lg:justify-start">
                                <p className="text-[10px] md:text-xs font-medium tracking-[0.4em] uppercase text-slate-400 inline-block">
                                    Quick Delivery
                                </p>
                            </motion.div>

                            <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl tracking-tight font-light text-slate-900 leading-[1.05] mb-8 md:mb-12">
                                {isMobile ? (
                                    <motion.span
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ duration: 0.5, delay: 0.2 }}
                                        className="block"
                                    >
                                        Everything You Need,<br />
                                        <span className="font-normal">Delivered</span>
                                    </motion.span>
                                ) : (
                                    <>
                                        <div className="overflow-hidden">
                                            <motion.span className="block" variants={letterAnimation}>Everything You Need,</motion.span>
                                        </div>
                                        <div className="overflow-hidden">
                                            <motion.span className="block font-normal" variants={letterAnimation}>
                                                Delivered
                                            </motion.span>
                                        </div>
                                    </>
                                )}
                            </h1>

                            {/* Mobile Hero Image - Visible only on mobile, between Title and Paragraph */}
                            <motion.div
                                className="w-full relative flex md:hidden justify-center items-center z-10 mb-8"
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ duration: 0.5 }}
                            >
                                <div className="absolute inset-0 bg-accent/20 blur-[60px] rounded-full" />
                                <div className="relative w-full max-w-sm aspect-square">
                                    <div className="absolute inset-0 bg-gradient-to-tr from-primary to-accent opacity-20 rotate-6 blur-xl" style={{ clipPath: 'polygon(30% 5%, 70% 2%, 85% 15%, 95% 35%, 98% 60%, 92% 80%, 75% 95%, 50% 98%, 25% 93%, 8% 75%, 2% 50%, 5% 25%, 15% 10%)' }} />
                                    <div className="relative w-full h-full shadow-[0_20px_50px_rgba(0,0,0,0.3)] bg-white p-[6px]" style={{ clipPath: 'polygon(30% 5%, 70% 2%, 85% 15%, 95% 35%, 98% 60%, 92% 80%, 75% 95%, 50% 98%, 25% 93%, 8% 75%, 2% 50%, 5% 25%, 15% 10%)' }}>
                                        <div className="w-full h-full relative overflow-hidden" style={{ clipPath: 'polygon(30% 5%, 70% 2%, 85% 15%, 95% 35%, 98% 60%, 92% 80%, 75% 95%, 50% 98%, 25% 93%, 8% 75%, 2% 50%, 5% 25%, 15% 10%)' }}>
                                            <img
                                                className="w-full h-full object-cover scale-105"
                                                src={heroBanner}
                                                alt="Munchezz Delivery"
                                            />
                                            <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                                        </div>
                                    </div>

                                </div>
                            </motion.div>

                            <motion.p
                                variants={fadeInUp}
                                className="text-lg sm:text-xl md:text-2xl text-slate-500 max-w-2xl mx-auto lg:mx-0 leading-relaxed mb-12 md:mb-16 font-light"
                            >
                                Premium delivery from restaurants, supermarkets, and pharmacies.
                            </motion.p>

                            <motion.div
                                variants={fadeInUp}
                                className="flex flex-col w-full sm:w-auto sm:flex-row sm:justify-center lg:justify-start gap-4"
                            >
                                <MagneticWrapper>
                                    <Button
                                        size="lg"
                                        onClick={handleSignUp}
                                        className="w-full sm:w-auto bg-slate-900 hover:bg-slate-800 text-white rounded-none px-12 py-4 text-base font-light tracking-wide transition-all duration-300 min-h-[56px]"
                                    >
                                        Get Started
                                    </Button>
                                </MagneticWrapper>
                            </motion.div>


                        </motion.div>

                        {/* Desktop Hero Image - Hidden on mobile, visible on desktop */}
                        <motion.div
                            className="w-full lg:w-1/2 relative hidden md:flex justify-center items-center z-10"
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 1, delay: 0.2 }}
                        >

                            <motion.div
                                className="relative w-full max-w-sm md:max-w-lg aspect-square"
                                whileHover={!isMobile ? { scale: 1.02, rotate: 2 } : {}}
                                transition={{ duration: 0.5 }}
                            >
                                <div className="absolute inset-0 bg-gradient-to-tr from-primary to-accent opacity-20 rotate-6 blur-xl" style={{ clipPath: 'polygon(30% 5%, 70% 2%, 85% 15%, 95% 35%, 98% 60%, 92% 80%, 75% 95%, 50% 98%, 25% 93%, 8% 75%, 2% 50%, 5% 25%, 15% 10%)' }} />
                                <div className="relative w-full h-full shadow-[0_25px_60px_rgba(0,0,0,0.4)] bg-white p-[8px]" style={{ clipPath: 'polygon(30% 5%, 70% 2%, 85% 15%, 95% 35%, 98% 60%, 92% 80%, 75% 95%, 50% 98%, 25% 93%, 8% 75%, 2% 50%, 5% 25%, 15% 10%)' }}>
                                    <div className="w-full h-full relative overflow-hidden" style={{ clipPath: 'polygon(30% 5%, 70% 2%, 85% 15%, 95% 35%, 98% 60%, 92% 80%, 75% 95%, 50% 98%, 25% 93%, 8% 75%, 2% 50%, 5% 25%, 15% 10%)' }}>
                                        <img
                                            className="w-full h-full object-cover scale-105"
                                            src={heroBanner}
                                            alt="Munchezz Delivery"
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                                    </div>
                                </div>


                            </motion.div>
                        </motion.div>
                    </div>
                </section>

                {/* Categories Section */}
                <section
                    id="categories"
                    className="py-24 md:py-40 bg-white z-10 relative"
                >
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <motion.div
                            className="text-center mb-20 md:mb-32"
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true, margin: "-50px" }}
                            variants={fadeInUp}
                        >
                            <p className="text-xs md:text-sm font-medium tracking-[0.4em] uppercase text-slate-400 mb-6">
                                Services
                            </p>
                            <h2 className="text-4xl md:text-6xl font-light text-slate-900 tracking-tight">
                                What we deliver
                            </h2>
                        </motion.div>

                        <motion.div
                            className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-16"
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true, margin: "-50px" }}
                            variants={staggerContainer}
                        >
                            {[
                                { title: 'Restaurants', img: restaurantCard, desc: 'Curated dining experiences' },
                                { title: 'Groceries', img: supermarketCard, desc: 'Fresh everyday essentials' },
                                { title: 'Pharmacy', img: pharmacyCard, desc: 'Health and wellness' }
                            ].map((item, index) => (
                                <motion.div
                                    key={index}
                                    variants={fadeInUp}
                                    whileHover={!isMobile ? { y: -8 } : {}}
                                    className="h-full"
                                >
                                    <Card
                                        className="group cursor-pointer border border-slate-100 shadow-sm hover:shadow-md transition-all duration-300 overflow-hidden rounded-none h-full bg-white"
                                        noPadding
                                    >
                                        <div className="h-80 md:h-96 w-full overflow-hidden relative">
                                            <motion.img
                                                className="w-full h-full object-cover"
                                                src={item.img}
                                                alt={item.title}
                                                whileHover={!isMobile ? { scale: 1.05 } : {}}
                                                transition={{ duration: 0.6 }}
                                            />
                                            <div className="absolute bottom-0 left-0 right-0 p-8 bg-gradient-to-t from-black/60 to-transparent text-white">
                                                <h3 className="text-2xl md:text-3xl font-light mb-2">
                                                    {item.title}
                                                </h3>
                                                <p className="text-white/80 text-sm font-light">
                                                    {item.desc}
                                                </p>
                                            </div>
                                        </div>
                                    </Card>
                                </motion.div>
                            ))}
                        </motion.div>
                    </div>
                </section>

                {/* Curated Collections Section */}
                <section className="py-24 md:py-40 bg-slate-50 z-10 relative overflow-hidden">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <motion.div
                            className="text-center mb-16 md:mb-24"
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true, margin: "-50px" }}
                            variants={fadeInUp}
                        >
                            <p className="text-xs md:text-sm font-medium tracking-[0.4em] uppercase text-slate-400 mb-6">
                                Collections
                            </p>
                            <h2 className="text-4xl md:text-6xl font-light text-slate-900 tracking-tight mb-6">
                                Curated for every mood
                            </h2>
                        </motion.div>

                        <motion.div
                            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8"
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true, margin: "-50px" }}
                            variants={staggerContainer}
                        >
                            {[
                                { title: 'Healthy & Fresh', img: collectionHealthyImg, desc: 'Nourish your body' },
                                { title: 'Comfort Classics', img: collectionComfortImg, desc: 'Warm your soul' },
                                { title: 'Sweet Treats', img: collectionSweetImg, desc: 'Indulge yourself' },
                                { title: 'Global Flavors', img: collectionGlobalImg, desc: 'Explore the world' }
                            ].map((item, index) => (
                                <motion.div
                                    key={index}
                                    variants={fadeInUp}
                                    whileHover={!isMobile ? { y: -10 } : {}}
                                    className="group relative aspect-[4/5] overflow-hidden rounded-2xl cursor-pointer"
                                >
                                    <img
                                        src={item.img}
                                        alt={item.title}
                                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-80 transition-opacity duration-300" />
                                    <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8 text-white transform transition-transform duration-300 translate-y-2 group-hover:translate-y-0">
                                        <h3 className="text-xl md:text-2xl font-light mb-2">{item.title}</h3>
                                        <p className="text-white/80 text-sm font-light opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100">
                                            {item.desc}
                                        </p>
                                    </div>
                                </motion.div>
                            ))}
                        </motion.div>
                    </div>
                </section>

                {/* How it Works Section */}
                <section
                    id="how-it-works"
                    className="py-24 md:py-40 bg-white z-10 relative"
                >
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
                        <motion.div
                            className="text-center mb-12 md:mb-16"
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true, margin: "-50px" }}
                            variants={fadeInUp}
                        >
                            <p className="text-xs md:text-sm font-medium tracking-[0.4em] uppercase text-slate-400 mb-6">
                                How It Works
                            </p>
                            <h2 className="text-4xl md:text-6xl font-light text-slate-900 tracking-tight mb-6 md:mb-8">
                                Empowering everyone
                            </h2>
                            <p className="text-lg md:text-xl text-slate-500 max-w-3xl mx-auto font-light leading-relaxed">
                                We bridge the gap between businesses of all sizes and customers. From small family restaurants to established chains, we create opportunities for everyone—reducing wait times, fostering healthy competition, and creating employment through delivery.
                            </p>
                        </motion.div>

                        <motion.div
                            className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-16 mt-20 md:mt-32"
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true, margin: "-50px" }}
                            variants={staggerContainer}
                        >
                            {[
                                {
                                    title: 'Discover Local',
                                    number: '01',
                                    desc: 'Browse businesses big and small—from family-owned shops to established brands. Everyone deserves a platform.',
                                    img: browseLocalImg
                                },
                                {
                                    title: 'Order Simply',
                                    number: '02',
                                    desc: 'Place your order with ease and pay securely. Supporting local businesses has never been simpler.',
                                    img: easyOrderingImg
                                },
                                {
                                    title: 'Delivered Fast',
                                    number: '03',
                                    desc: 'Track your order in real-time as our delivery partners bring it to your door, creating jobs along the way.',
                                    img: deliveryToDoorImg
                                }
                            ].map((step, index) => (
                                <motion.div
                                    key={index}
                                    variants={fadeInUp}
                                    className="flex flex-col items-center text-center"
                                >
                                    {/* Image Container */}
                                    <div className="w-full aspect-square max-w-xs mb-8 md:mb-10 relative overflow-hidden rounded-full bg-slate-50 shadow-lg">
                                        <img
                                            src={step.img}
                                            alt={step.title}
                                            className="w-full h-full object-cover"
                                        />
                                    </div>

                                    {/* Step Number */}
                                    <div className="text-5xl md:text-6xl font-light text-slate-200 mb-4">
                                        {step.number}
                                    </div>

                                    {/* Title */}
                                    <h3 className="text-2xl md:text-3xl font-light text-slate-900 mb-4">
                                        {step.title}
                                    </h3>

                                    {/* Description */}
                                    <p className="text-slate-500 leading-relaxed max-w-sm mx-auto font-light">
                                        {step.desc}
                                    </p>
                                </motion.div>
                            ))}
                        </motion.div>
                    </div>
                </section>

                {/* Join Ecosystem Section */}
                <section className="py-24 md:py-40 bg-white z-10 relative">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <motion.div
                            className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-8"
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true, margin: "-50px" }}
                            variants={staggerContainer}
                        >
                            {[
                                {
                                    title: 'Become a Partner',
                                    desc: 'Grow your business with our extensive network and tools.',
                                    action: 'Partner with us',
                                    img: ecosystemPartnerImg
                                },
                                {
                                    title: 'Ride with Us',
                                    desc: 'Earn competitive rates with flexible hours that suit your lifestyle.',
                                    action: 'Join as Rider',
                                    img: ecosystemRiderImg
                                },
                                {
                                    title: 'Join the Team',
                                    desc: 'Help us shape the future of delivery and local commerce.',
                                    action: 'See Careers',
                                    img: ecosystemTeamImg
                                }
                            ].map((item, index) => (
                                <motion.div
                                    key={index}
                                    variants={fadeInUp}
                                    className="flex flex-col items-center text-center group"
                                >
                                    <div className="w-48 h-48 mb-8 relative rounded-full overflow-hidden bg-slate-50">
                                        <img
                                            src={item.img}
                                            alt={item.title}
                                            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                                        />
                                    </div>
                                    <h3 className="text-2xl md:text-3xl font-light text-slate-900 mb-4">
                                        {item.title}
                                    </h3>
                                    <p className="text-slate-500 leading-relaxed mb-8 max-w-xs mx-auto font-light">
                                        {item.desc}
                                    </p>
                                    <MagneticWrapper>
                                        <button className="text-sm font-medium tracking-widest uppercase border-b border-slate-900 pb-1 hover:text-primary hover:border-primary transition-colors duration-300">
                                            {item.action}
                                        </button>
                                    </MagneticWrapper>
                                </motion.div>
                            ))}
                        </motion.div>
                    </div>
                </section>

                {/* About Section */}
                <section
                    id="about"
                    className="py-24 md:py-40 bg-white overflow-hidden z-10 relative"
                >
                    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                        <motion.div
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true, margin: "-50px" }}
                            variants={staggerContainer}
                        >
                            <motion.p variants={fadeInUp} className="text-xs md:text-sm font-medium tracking-[0.4em] uppercase text-slate-400 mb-6">
                                About
                            </motion.p>
                            <motion.h2 variants={fadeInUp} className="text-4xl md:text-6xl font-light text-slate-900 mb-8 md:mb-12 leading-tight tracking-tight">
                                Delivering more than just food
                            </motion.h2>
                            <motion.p variants={fadeInUp} className="text-lg md:text-xl text-slate-500 mb-12 md:mb-16 leading-relaxed font-light max-w-2xl mx-auto">
                                Munchezz connects you with the best your city has to offer. From quick lunches to weekly groceries and emergency medicine, we bring convenience to your doorstep.
                            </motion.p>
                            <motion.div variants={fadeInUp}>
                                <MagneticWrapper>
                                    <Button className="w-full sm:w-auto bg-slate-900 hover:bg-slate-800 text-white rounded-none px-12 py-4 text-base font-light tracking-wide transition-all min-h-[56px]">
                                        Learn More
                                    </Button>
                                </MagneticWrapper>
                            </motion.div>
                        </motion.div>
                    </div>
                </section>

                {/* Why Choose Us Section */}
                <section
                    id="why-choose-us"
                    className="py-24 md:py-40 bg-slate-50 z-10 relative overflow-hidden"
                >
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <motion.div
                            className="text-center mb-20 md:mb-32"
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true, margin: "-50px" }}
                            variants={fadeInUp}
                        >
                            <p className="text-xs md:text-sm font-medium tracking-[0.4em] uppercase text-slate-400 mb-6">
                                Why Choose Us
                            </p>
                            <h2 className="text-4xl md:text-6xl font-light text-slate-900 tracking-tight">
                                Built for excellence
                            </h2>
                        </motion.div>

                        <motion.div
                            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 md:gap-16"
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true, margin: "-50px" }}
                            variants={staggerContainer}
                        >
                            {[
                                {
                                    number: '30',
                                    unit: 'min',
                                    label: 'Average Delivery',
                                    description: 'Fast and reliable service'
                                },
                                {
                                    number: '100+',
                                    unit: '',
                                    label: 'Partner Businesses',
                                    description: 'Growing network of quality partners'
                                },
                                {
                                    number: '24/7',
                                    unit: '',
                                    label: 'Service Available',
                                    description: 'Always here when you need us'
                                },
                                {
                                    number: '95%',
                                    unit: '',
                                    label: 'Target Satisfaction',
                                    description: 'Committed to your happiness'
                                }
                            ].map((stat, index) => (
                                <motion.div
                                    key={index}
                                    variants={fadeInUp}
                                    className="text-center"
                                >
                                    <div className="mb-4 md:mb-6">
                                        <span className="text-5xl md:text-6xl lg:text-7xl font-light text-slate-900 tracking-tight">
                                            {stat.number}
                                        </span>
                                        {stat.unit && (
                                            <span className="text-2xl md:text-3xl font-light text-slate-400 ml-2">
                                                {stat.unit}
                                            </span>
                                        )}
                                    </div>
                                    <h3 className="text-lg md:text-xl font-light text-slate-900 mb-2 md:mb-3">
                                        {stat.label}
                                    </h3>
                                    <p className="text-sm md:text-base text-slate-500 font-light">
                                        {stat.description}
                                    </p>
                                </motion.div>
                            ))}
                        </motion.div>
                    </div>
                </section>

                {/* Download App Section */}
                <section
                    id="download"
                    className="py-24 md:py-40 z-10 relative overflow-hidden bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900"
                >
                    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                        <motion.div
                            className="text-center"
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true, margin: "-50px" }}
                            variants={fadeInUp}
                        >
                            <h2 className="text-4xl md:text-6xl font-light text-white mb-8 md:mb-12 tracking-tight">
                                Get the App
                            </h2>
                            <p className="text-lg md:text-xl text-white/60 mb-12 md:mb-16 max-w-2xl mx-auto font-light">
                                Download for the best experience.
                            </p>
                            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                                <MagneticWrapper>
                                    <motion.button
                                        whileHover={!isMobile ? { scale: 1.05 } : {}}
                                        whileTap={{ scale: 0.95 }}
                                        className="flex items-center bg-black text-white px-6 py-3 rounded-lg hover:bg-gray-800 transition-colors"
                                    >
                                        <svg className="w-8 h-8 mr-3" viewBox="0 0 24 24" fill="currentColor">
                                            <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
                                        </svg>
                                        <div className="text-left">
                                            <div className="text-xs">Download on the</div>
                                            <div className="text-lg font-semibold">App Store</div>
                                        </div>
                                    </motion.button>
                                </MagneticWrapper>
                                <MagneticWrapper>
                                    <motion.button
                                        whileHover={!isMobile ? { scale: 1.05 } : {}}
                                        whileTap={{ scale: 0.95 }}
                                        className="flex items-center bg-black text-white px-6 py-3 rounded-lg hover:bg-gray-800 transition-colors"
                                    >
                                        <svg className="w-8 h-8 mr-3" viewBox="0 0 24 24" fill="currentColor">
                                            <path d="M3,20.5V3.5C3,2.91 3.34,2.39 3.84,2.15L13.69,12L3.84,21.85C3.34,21.6 3,21.09 3,20.5M16.81,15.12L6.05,21.34L14.54,12.85L16.81,15.12M20.16,10.81C20.5,11.08 20.75,11.5 20.75,12C20.75,12.5 20.53,12.9 20.18,13.18L17.89,14.5L15.39,12L17.89,9.5L20.16,10.81M6.05,2.66L16.81,8.88L14.54,11.15L6.05,2.66Z" />
                                        </svg>
                                        <div className="text-left">
                                            <div className="text-xs">GET IT ON</div>
                                            <div className="text-lg font-semibold">Google Play</div>
                                        </div>
                                    </motion.button>
                                </MagneticWrapper>
                            </div>
                        </motion.div>
                    </div>
                </section>

                {/* Testimonials Section */}
                <section
                    id="testimonials"
                    className="py-24 md:py-40 bg-slate-50 z-10 relative"
                >
                    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
                        <motion.div
                            className="text-center mb-20 md:mb-32"
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true, margin: "-50px" }}
                            variants={fadeInUp}
                        >
                            <h2 className="text-4xl md:text-6xl font-light text-slate-900 tracking-tight">
                                What people say
                            </h2>
                        </motion.div>

                        <motion.div
                            className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16"
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true, margin: "-50px" }}
                            variants={staggerContainer}
                        >
                            {[
                                { name: 'Sarah M.', role: 'Regular Customer', img: user1, quote: 'Fast, reliable, and always on time. Munchezz has become essential to my daily routine.' },
                                { name: 'James K.', role: 'Business Owner', img: user2, quote: 'The platform has helped us reach more customers than ever before. Highly recommend.' }
                            ].map((user, index) => (
                                <motion.div
                                    key={index}
                                    variants={fadeInUp}
                                    whileHover={!isMobile ? { y: -5 } : {}}
                                    className="h-full"
                                >
                                    <Card className="p-8 md:p-10 hover:shadow-lg transition-all duration-300 border border-slate-100 bg-white rounded-none h-full">
                                        <div className="flex items-center mb-6 md:mb-8">
                                            <img
                                                className="h-12 w-12 md:h-14 md:w-14 rounded-full object-cover mr-4 border border-slate-200"
                                                src={user.img}
                                                alt={user.name}
                                            />
                                            <div>
                                                <h4 className="text-base md:text-lg font-light text-slate-900">
                                                    {user.name}
                                                </h4>
                                                <p className="text-xs text-slate-400 font-light">
                                                    {user.role}
                                                </p>
                                            </div>
                                        </div>
                                        <p className="text-slate-600 text-base md:text-lg leading-relaxed font-light">
                                            "{user.quote}"
                                        </p>

                                    </Card>
                                </motion.div>
                            ))}
                        </motion.div>
                    </div>
                </section>

                {/* Footer */}
                <footer
                    id="footer"
                    className="bg-slate-900 text-white py-16 md:py-24 z-10 relative"
                >
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-16">
                        <div className="col-span-1 md:col-span-1">
                            <h3 className="text-2xl md:text-3xl font-light text-white mb-6 md:mb-8 tracking-tight">
                                Munchezz
                            </h3>
                            <p className="text-slate-400 leading-relaxed mb-6 md:mb-8 text-sm md:text-base font-light">
                                Delivering happiness to your doorstep, one order at a time.
                            </p>
                        </div>
                        <div>
                            <h4 className="text-lg font-light mb-6 md:mb-8 text-white">Company</h4>
                            <ul className="space-y-3 md:space-y-4 text-slate-400 text-sm md:text-base font-light">
                                {['About Us', 'Careers', 'Blog', 'Press'].map((item) => (
                                    <li key={item}>
                                        <a href="#" className="hover:text-white transition-colors duration-300">
                                            {item}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>
                        <div>
                            <h4 className="text-lg font-light mb-6 md:mb-8 text-white">Support</h4>
                            <ul className="space-y-3 md:space-y-4 text-slate-400 text-sm md:text-base font-light">
                                {['Help Center', 'Terms of Service', 'Privacy Policy', 'Contact Us'].map((item) => (
                                    <li key={item}>
                                        <a href="#" className="hover:text-white transition-colors duration-300">
                                            {item}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>
                        <div>
                            <h4 className="text-lg font-light mb-6 md:mb-8 text-white">Follow Us</h4>
                            <div className="flex space-x-4 mb-8 md:mb-10">
                                {['F', 'T', 'I', 'L'].map((social, i) => (
                                    <motion.div
                                        key={i}
                                        whileHover={!isMobile ? { y: -5 } : {}}
                                        className="w-10 h-10 md:w-12 md:h-12 bg-slate-800 rounded-full hover:bg-primary transition-colors cursor-pointer flex items-center justify-center text-base md:text-lg font-light"
                                    >
                                        {social}
                                    </motion.div>
                                ))}
                            </div>
                            <div className="text-sm text-slate-500 space-y-2 font-light">
                                <Link to="/seller/dashboard" className="block hover:text-white transition-colors">Business Portal</Link>
                                <Link to="/admin" className="block hover:text-white transition-colors">Admin Portal</Link>
                            </div>
                        </div>
                    </div>
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 border-t border-slate-800 text-center text-slate-600 text-xs font-light">
                        &copy; {new Date().getFullYear()} Munchezz. All rights reserved.
                    </div>
                </footer>
            </div>
        </SmoothScroll>
    );
};
