import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useUser } from '../user/UserContext';
import { Input } from '../../shared/Input';
import { Button } from '../../shared/Button';
import { Card } from '../../shared/Card';

export const ProfilePage: React.FC = () => {
    const { profile, updateProfile } = useUser();
    const [formData, setFormData] = useState(profile);
    const [isSaving, setIsSaving] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setIsSaving(true);
        setTimeout(() => {
            updateProfile(formData);
            setIsSaving(false);
            alert('Profile updated successfully!');
        }, 500);
    };

    const fadeInUp = {
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0 }
    };

    return (
        <div>
            <motion.div
                initial="hidden"
                animate="visible"
                variants={fadeInUp}
                className="mb-8"
            >
                <h1 className="text-3xl font-bold text-slate-900 mb-2">Profile</h1>
                <p className="text-slate-600">Manage your personal information</p>
            </motion.div>

            <motion.div
                initial="hidden"
                animate="visible"
                variants={fadeInUp}
            >
                <Card className="p-6 max-w-2xl">
                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-2">
                                Full Name
                            </label>
                            <Input
                                type="text"
                                value={formData.fullName}
                                onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                                required
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-2">
                                Email
                            </label>
                            <Input
                                type="email"
                                value={formData.email}
                                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                required
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-2">
                                Phone
                            </label>
                            <Input
                                type="tel"
                                value={formData.phone}
                                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                                required
                            />
                        </div>

                        <Button
                            type="submit"
                            disabled={isSaving}
                            className="w-full sm:w-auto"
                        >
                            {isSaving ? 'Saving...' : 'Save Changes'}
                        </Button>
                    </form>
                </Card>
            </motion.div>
        </div>
    );
};
