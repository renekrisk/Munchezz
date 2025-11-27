import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Card } from '../../shared/Card';
import { Button } from '../../shared/Button';
import { Input } from '../../shared/Input';

export const SupportPage: React.FC = () => {
    const [expandedFaq, setExpandedFaq] = useState<number | null>(null);
    const [contactForm, setContactForm] = useState({
        subject: '',
        category: 'order_issue',
        message: ''
    });

    const faqs = [
        {
            question: 'How do I track my order?',
            answer: 'Go to Account > Orders and click on your active order to see real-time tracking information.'
        },
        {
            question: 'What payment methods do you accept?',
            answer: 'We accept M-Pesa, Credit/Debit Cards, and Cash on Delivery for your convenience.'
        },
        {
            question: 'How long does delivery take?',
            answer: 'Delivery times vary by store and location, typically ranging from 20-60 minutes. You can see estimated delivery time before placing your order.'
        },
        {
            question: 'Can I cancel my order?',
            answer: 'Yes, you can cancel your order before it is prepared. Go to your order details and click "Cancel Order".'
        },
        {
            question: 'How do I change my delivery address?',
            answer: 'Go to Account > Addresses to add, edit, or set a default delivery address.'
        }
    ];

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        alert('Support request submitted! Our team will get back to you soon.');
        setContactForm({ subject: '', category: 'order_issue', message: '' });
    };

    const fadeInUp = {
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0 }
    };

    return (
        <div className="min-h-screen bg-slate-50">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <motion.div
                    initial="hidden"
                    animate="visible"
                    variants={fadeInUp}
                    className="mb-8"
                >
                    <h1 className="text-3xl font-bold text-slate-900 mb-2">Help & Support</h1>
                    <p className="text-slate-600">Find answers or contact our support team</p>
                </motion.div>

                {/* FAQ Section */}
                <motion.div
                    initial="hidden"
                    animate="visible"
                    variants={fadeInUp}
                    className="mb-12"
                >
                    <h2 className="text-2xl font-bold text-slate-900 mb-6">Frequently Asked Questions</h2>
                    <div className="space-y-3">
                        {faqs.map((faq, idx) => (
                            <Card key={idx} className="overflow-hidden">
                                <button
                                    type="button"
                                    onClick={() => setExpandedFaq(expandedFaq === idx ? null : idx)}
                                    className="w-full p-6 text-left flex items-center justify-between hover:bg-slate-50 transition-colors"
                                >
                                    <span className="font-semibold text-slate-900">{faq.question}</span>
                                    <svg
                                        className={`w-5 h-5 text-slate-400 transition-transform ${expandedFaq === idx ? 'rotate-180' : ''
                                            }`}
                                        fill="none"
                                        viewBox="0 0 24 24"
                                        stroke="currentColor"
                                    >
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                    </svg>
                                </button>
                                {expandedFaq === idx && (
                                    <motion.div
                                        initial={{ opacity: 0, height: 0 }}
                                        animate={{ opacity: 1, height: 'auto' }}
                                        exit={{ opacity: 0, height: 0 }}
                                        className="px-6 pb-6 text-slate-600"
                                    >
                                        {faq.answer}
                                    </motion.div>
                                )}
                            </Card>
                        ))}
                    </div>
                </motion.div>

                {/* Contact Form */}
                <motion.div
                    initial="hidden"
                    animate="visible"
                    variants={fadeInUp}
                >
                    <h2 className="text-2xl font-bold text-slate-900 mb-6">Contact Support</h2>
                    <Card className="p-6">
                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-2">Subject</label>
                                <Input
                                    type="text"
                                    placeholder="Brief description of your issue"
                                    value={contactForm.subject}
                                    onChange={(e) => setContactForm({ ...contactForm, subject: e.target.value })}
                                    required
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-2">Category</label>
                                <select
                                    className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                                    value={contactForm.category}
                                    onChange={(e) => setContactForm({ ...contactForm, category: e.target.value })}
                                >
                                    <option value="order_issue">Order Issue</option>
                                    <option value="payment_issue">Payment Issue</option>
                                    <option value="account_issue">Account Issue</option>
                                    <option value="other">Other</option>
                                </select>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-2">Message</label>
                                <textarea
                                    className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                                    rows={6}
                                    placeholder="Describe your issue in detail..."
                                    value={contactForm.message}
                                    onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                                    required
                                />
                            </div>

                            <Button type="submit" className="w-full sm:w-auto">
                                Submit Request
                            </Button>
                        </form>
                    </Card>
                </motion.div>
            </div>
        </div>
    );
};
