import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import { Input } from '../shared/Input';
import { Button } from '../shared/Button';
import logoM from '../assets/logo-m.png';

type PasswordStrength = 'weak' | 'medium' | 'strong' | '';

export const SignUpPage: React.FC = () => {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        fullName: '',
        email: '',
        phone: '',
        city: '',
        password: '',
        confirmPassword: '',
        acceptTerms: false,
        marketingOptIn: true,
    });
    const [errors, setErrors] = useState<Record<string, string>>({});
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));

        if (errors[name]) {
            setErrors((prev) => ({ ...prev, [name]: '' }));
        }
    };

    const handleCheckboxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, checked } = e.target;
        setFormData((prev) => ({ ...prev, [name]: checked }));
        if (errors[name]) {
            setErrors((prev) => ({ ...prev, [name]: '' }));
        }
    };

    const evaluatePasswordStrength = (password: string): PasswordStrength => {
        if (!password) return '';
        let score = 0;

        if (password.length >= 8) score++;
        if (password.length >= 12) score++;
        if (/[a-z]/.test(password) && /[A-Z]/.test(password)) score++;
        if (/\d/.test(password)) score++;
        if (/[^A-Za-z0-9]/.test(password)) score++;

        if (score <= 1) return 'weak';
        if (score <= 3) return 'medium';
        return 'strong';
    };

    const passwordStrength: PasswordStrength = useMemo(
        () => evaluatePasswordStrength(formData.password),
        [formData.password]
    );

    const validateForm = () => {
        const newErrors: Record<string, string> = {};

        if (!formData.fullName.trim()) {
            newErrors.fullName = 'Full name is required';
        }

        if (!formData.email.trim()) {
            newErrors.email = 'Email is required';
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
            newErrors.email = 'Please enter a valid email';
        }

        if (!formData.phone.trim()) {
            newErrors.phone = 'Phone number is required';
        } else if (!/^[0-9]{9,}$/.test(formData.phone.replace(/\s/g, ''))) {
            newErrors.phone = 'Please enter a valid phone number';
        }

        if (!formData.password) {
            newErrors.password = 'Password is required';
        } else if (formData.password.length < 8) {
            newErrors.password = 'Password must be at least 8 characters';
        }

        if (!formData.confirmPassword) {
            newErrors.confirmPassword = 'Please confirm your password';
        } else if (formData.password !== formData.confirmPassword) {
            newErrors.confirmPassword = 'Passwords do not match';
        }

        if (!formData.acceptTerms) {
            newErrors.acceptTerms = 'You must accept the terms to continue';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!validateForm()) return;

        setIsSubmitting(true);
        // TODO: integrate with API
        setTimeout(() => {
            console.log('Sign up data:', formData);
            setIsSubmitting(false);
            navigate('/dashboard');
        }, 800);
    };

    const containerVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                duration: 0.6,
                staggerChildren: 0.1,
            },
        },
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 10 },
        visible: { opacity: 1, y: 0 },
    };

    const strengthLabel = (() => {
        if (!passwordStrength) return '';
        if (passwordStrength === 'weak') return 'Weak';
        if (passwordStrength === 'medium') return 'Medium';
        return 'Strong';
    })();

    const strengthColor = (() => {
        if (passwordStrength === 'weak') return 'bg-red-500';
        if (passwordStrength === 'medium') return 'bg-amber-500';
        if (passwordStrength === 'strong') return 'bg-emerald-500';
        return 'bg-slate-200';
    })();

    const isFormDisabled = isSubmitting;

    return (
        <div className="min-h-screen bg-slate-50 flex items-center justify-center px-4 py-12">
            <motion.div
                className="w-full max-w-md"
                initial="hidden"
                animate="visible"
                variants={containerVariants}
            >
                {/* Logo / Heading */}
                <motion.div variants={itemVariants} className="text-center mb-8">
                    <Link to="/" className="inline-flex items-center justify-center">
                        <img src={logoM} alt="Munchezz" className="h-12 w-auto" />
                        <span className="ml-2 text-2xl font-bold text-primary">
                            Munchezz
                        </span>
                    </Link>
                    <h1 className="mt-6 text-3xl font-extrabold text-gray-900">
                        Create your account
                    </h1>
                    <p className="mt-2 text-sm text-gray-600">
                        Join Munchezz and get anything delivered fast
                    </p>
                </motion.div>

                {/* Social Sign Up */}
                <motion.div
                    variants={itemVariants}
                    className="bg-white rounded-2xl shadow-lg p-6 mb-4"
                >
                    <div className="flex flex-col sm:flex-row gap-3 mb-4">
                        <button
                            type="button"
                            className="flex-1 inline-flex items-center justify-center border border-slate-200 rounded-lg px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors"
                        >
                            <svg
                                className="w-5 h-5 mr-2"
                                viewBox="0 0 24 24"
                                fill="none"
                            >
                                <path
                                    d="M21.6 12.2273C21.6 11.5182 21.5364 10.8364 21.4182 10.1818H12V14.05H17.3818C17.15 15.3 16.4727 16.3545 15.4182 17.05V19.6273H18.5091C20.2909 18 21.6 15.4 21.6 12.2273Z"
                                    fill="#4285F4"
                                />
                                <path
                                    d="M11.9999 22.1C14.6999 22.1 16.9635 21.2091 18.509 19.6273L15.4181 17.05C14.5817 17.6091 13.4181 17.9455 11.9999 17.9455C9.39993 17.9455 7.21811 16.3 6.43629 13.95H3.25446V16.6091C4.79084 19.9909 8.13629 22.1 11.9999 22.1Z"
                                    fill="#34A853"
                                />
                                <path
                                    d="M6.43636 13.95C6.22727 13.3909 6.10909 12.7909 6.10909 12.1727C6.10909 11.5545 6.22727 10.9545 6.43636 10.3955V7.73633H3.25455C2.57273 9.15451 2.18182 10.7545 2.18182 12.4454C2.18182 14.1363 2.57273 15.7363 3.25455 17.1545L6.43636 13.95Z"
                                    fill="#FBBC05"
                                />
                                <path
                                    d="M11.9999 6.05455C13.5454 6.05455 14.9363 6.59091 16.0363 7.62728L18.5817 5.08182C16.9635 3.57273 14.6999 2.74545 11.9999 2.74545C8.13629 2.74545 4.79084 4.85455 3.25446 8.23637L6.43629 11.3955C7.21811 9.04546 9.39993 7.39999 11.9999 7.39999V6.05455Z"
                                    fill="#EA4335"
                                />
                            </svg>
                            Continue with Google
                        </button>
                        <button
                            type="button"
                            className="flex-1 inline-flex items-center justify-center border border-slate-200 rounded-lg px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors"
                        >
                            <svg
                                className="w-5 h-5 mr-2"
                                viewBox="0 0 24 24"
                                fill="currentColor"
                            >
                                <path d="M16.365 1.43C15.24 1.505 13.89 2.2 13.155 3.087c-.717.863-1.335 2.256-1.166 3.56 1.24.096 2.506-.63 3.244-1.523.705-.858 1.243-2.245 1.132-3.694zM18.77 8.368c-1.15-.146-2.13.328-2.826.328-.706 0-1.79-.319-2.94-.31-1.513.01-2.907.88-3.682 2.244-1.57 2.72-.403 6.76 1.11 8.975.736 1.064 1.61 2.259 2.78 2.22 1.11-.043 1.53-.72 2.882-.72 1.34 0 1.73.72 2.9.693 1.2-.02 1.96-1.07 2.69-2.143.84-1.232 1.18-2.43 1.2-2.49-.025-.01-2.31-.884-2.336-3.508-.02-2.194 1.79-3.237 1.87-3.29-1.03-1.51-2.64-1.68-3.15-1.73z" />
                            </svg>
                            Continue with Apple
                        </button>
                    </div>
                    <div className="relative text-center">
                        <span className="bg-white px-2 text-xs text-slate-400 relative z-10">
                            or sign up with email
                        </span>
                        <div className="absolute inset-x-0 top-1/2 h-px bg-slate-200 -z-0" />
                    </div>
                </motion.div>

                {/* Form Card */}
                <motion.div
                    variants={itemVariants}
                    className="bg-white rounded-2xl shadow-lg p-8"
                >
                    <form onSubmit={handleSubmit} className="space-y-6">
                        <motion.div variants={itemVariants}>
                            <Input
                                label="Full Name"
                                name="fullName"
                                type="text"
                                value={formData.fullName}
                                onChange={handleChange}
                                error={errors.fullName}
                                placeholder="John Doe"
                            />
                        </motion.div>

                        <motion.div variants={itemVariants}>
                            <Input
                                label="Email Address"
                                name="email"
                                type="email"
                                value={formData.email}
                                onChange={handleChange}
                                error={errors.email}
                                placeholder="john@example.com"
                            />
                        </motion.div>

                        <motion.div variants={itemVariants}>
                            <Input
                                label="Phone Number"
                                name="phone"
                                type="tel"
                                value={formData.phone}
                                onChange={handleChange}
                                error={errors.phone}
                                placeholder="0712345678"
                            />
                        </motion.div>

                        <motion.div variants={itemVariants}>
                            <Input
                                label="City / Area (optional)"
                                name="city"
                                type="text"
                                value={formData.city}
                                onChange={handleChange}
                                error={errors.city}
                                placeholder="Nairobi CBD / Thika Road"
                            />
                        </motion.div>

                        {/* Password field with toggle + strength */}
                        <motion.div variants={itemVariants}>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                Password
                            </label>
                            <div className="relative">
                                <input
                                    name="password"
                                    type={showPassword ? 'text' : 'password'}
                                    value={formData.password}
                                    onChange={handleChange}
                                    placeholder="••••••••"
                                    className={`block w-full rounded-lg border px-3 py-2 text-sm shadow-sm focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary/60 ${errors.password
                                            ? 'border-red-500'
                                            : 'border-slate-200'
                                        }`}
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword((v) => !v)}
                                    className="absolute inset-y-0 right-0 flex items-center pr-3 text-slate-400 hover:text-slate-600"
                                >
                                    {showPassword ? (
                                        <svg
                                            className="w-5 h-5"
                                            fill="none"
                                            viewBox="0 0 24 24"
                                            stroke="currentColor"
                                        >
                                            <path
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                strokeWidth={1.8}
                                                d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.942-9.543-7a10.06 10.06 0 012.478-4.364m2.273-1.86A9.956 9.956 0 0112 5c4.478 0 8.268 2.942 9.543 7a10.05 10.05 0 01-4.132 5.225M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                                            />
                                            <path
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                strokeWidth={1.8}
                                                d="M3 3l18 18"
                                            />
                                        </svg>
                                    ) : (
                                        <svg
                                            className="w-5 h-5"
                                            fill="none"
                                            viewBox="0 0 24 24"
                                            stroke="currentColor"
                                        >
                                            <path
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                strokeWidth={1.8}
                                                d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                                            />
                                            <path
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                strokeWidth={1.8}
                                                d="M2.458 12C3.732 7.943 7.523 5 12 5c4.477 0 8.268 2.943 9.542 7-1.274 4.057-5.065 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                                            />
                                        </svg>
                                    )}
                                </button>
                            </div>
                            {errors.password && (
                                <p className="mt-1 text-xs text-red-600">
                                    {errors.password}
                                </p>
                            )}

                            {/* Strength meter */}
                            <div className="mt-2 flex items-center justify-between text-xs">
                                <div className="flex-1 mr-2 flex gap-1">
                                    <span
                                        className={`h-1 flex-1 rounded-full ${passwordStrength === 'weak' ||
                                                passwordStrength === 'medium' ||
                                                passwordStrength === 'strong'
                                                ? strengthColor
                                                : 'bg-slate-200'
                                            }`}
                                    />
                                    <span
                                        className={`h-1 flex-1 rounded-full ${passwordStrength === 'medium' ||
                                                passwordStrength === 'strong'
                                                ? strengthColor
                                                : 'bg-slate-200'
                                            }`}
                                    />
                                    <span
                                        className={`h-1 flex-1 rounded-full ${passwordStrength === 'strong'
                                                ? strengthColor
                                                : 'bg-slate-200'
                                            }`}
                                    />
                                </div>
                                <span className="text-slate-500">
                                    {strengthLabel && (
                                        <>
                                            Strength:{' '}
                                            <span className="font-medium">
                                                {strengthLabel}
                                            </span>
                                        </>
                                    )}
                                </span>
                            </div>
                        </motion.div>

                        {/* Confirm password with toggle */}
                        <motion.div variants={itemVariants}>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                Confirm Password
                            </label>
                            <div className="relative">
                                <input
                                    name="confirmPassword"
                                    type={showConfirmPassword ? 'text' : 'password'}
                                    value={formData.confirmPassword}
                                    onChange={handleChange}
                                    placeholder="••••••••"
                                    className={`block w-full rounded-lg border px-3 py-2 text-sm shadow-sm focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary/60 ${errors.confirmPassword
                                            ? 'border-red-500'
                                            : 'border-slate-200'
                                        }`}
                                />
                                <button
                                    type="button"
                                    onClick={() =>
                                        setShowConfirmPassword((v) => !v)
                                    }
                                    className="absolute inset-y-0 right-0 flex items-center pr-3 text-slate-400 hover:text-slate-600"
                                >
                                    {showConfirmPassword ? (
                                        <svg
                                            className="w-5 h-5"
                                            fill="none"
                                            viewBox="0 0 24 24"
                                            stroke="currentColor"
                                        >
                                            <path
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                strokeWidth={1.8}
                                                d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.942-9.543-7a10.06 10.06 0 012.478-4.364m2.273-1.86A9.956 9.956 0 0112 5c4.478 0 8.268 2.942 9.543 7a10.05 10.05 0 01-4.132 5.225M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                                            />
                                            <path
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                strokeWidth={1.8}
                                                d="M3 3l18 18"
                                            />
                                        </svg>
                                    ) : (
                                        <svg
                                            className="w-5 h-5"
                                            fill="none"
                                            viewBox="0 0 24 24"
                                            stroke="currentColor"
                                        >
                                            <path
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                strokeWidth={1.8}
                                                d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                                            />
                                            <path
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                strokeWidth={1.8}
                                                d="M2.458 12C3.732 7.943 7.523 5 12 5c4.477 0 8.268 2.943 9.542 7-1.274 4.057-5.065 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                                            />
                                        </svg>
                                    )}
                                </button>
                            </div>
                            {errors.confirmPassword && (
                                <p className="mt-1 text-xs text-red-600">
                                    {errors.confirmPassword}
                                </p>
                            )}
                        </motion.div>

                        {/* Terms + marketing */}
                        <motion.div variants={itemVariants} className="space-y-3">
                            <div className="flex items-start gap-2">
                                <input
                                    id="acceptTerms"
                                    name="acceptTerms"
                                    type="checkbox"
                                    checked={formData.acceptTerms}
                                    onChange={handleCheckboxChange}
                                    className="mt-1 h-4 w-4 rounded border-slate-300 text-primary focus:ring-primary/50"
                                />
                                <label
                                    htmlFor="acceptTerms"
                                    className="text-xs text-slate-600"
                                >
                                    I agree to the{' '}
                                    <a
                                        href="#"
                                        className="text-primary hover:text-primaryLight"
                                    >
                                        Terms of Service
                                    </a>{' '}
                                    and{' '}
                                    <a
                                        href="#"
                                        className="text-primary hover:text-primaryLight"
                                    >
                                        Privacy Policy
                                    </a>
                                    .
                                </label>
                            </div>
                            {errors.acceptTerms && (
                                <p className="text-xs text-red-600">
                                    {errors.acceptTerms}
                                </p>
                            )}

                            <div className="flex items-start gap-2">
                                <input
                                    id="marketingOptIn"
                                    name="marketingOptIn"
                                    type="checkbox"
                                    checked={formData.marketingOptIn}
                                    onChange={handleCheckboxChange}
                                    className="mt-1 h-4 w-4 rounded border-slate-300 text-primary focus:ring-primary/50"
                                />
                                <label
                                    htmlFor="marketingOptIn"
                                    className="text-xs text-slate-600"
                                >
                                    Send me special offers and updates about new restaurants
                                    and stores on Munchezz.
                                </label>
                            </div>
                        </motion.div>

                        <motion.div variants={itemVariants}>
                            <Button
                                type="submit"
                                disabled={isFormDisabled}
                                className={`w-full bg-primary text-white py-3 rounded-lg font-semibold transform hover:scale-[1.02] hover:shadow-lg transition-all duration-200 ${isFormDisabled
                                        ? 'opacity-70 cursor-not-allowed'
                                        : 'hover:bg-primaryLight'
                                    }`}
                            >
                                {isSubmitting ? 'Creating account…' : 'Sign Up'}
                            </Button>
                        </motion.div>
                    </form>

                    <motion.div variants={itemVariants} className="mt-6 text-center">
                        <p className="text-sm text-gray-600">
                            Already have an account?{' '}
                            <Link
                                to="/login"
                                className="font-semibold text-primary hover:text-primaryLight transition-colors"
                            >
                                Log In
                            </Link>
                        </p>
                    </motion.div>
                </motion.div>

                <motion.p
                    variants={itemVariants}
                    className="mt-6 text-center text-xs text-gray-500"
                >
                    Secured signup — your details are encrypted and kept private.
                </motion.p>
            </motion.div>
        </div>
    );
};
