import React, { useState } from 'react';
import { Clock, Plus, Trash2, Calendar } from 'lucide-react';
import { PageWrapper } from '../components/PageWrapper';
import { CardWrapper } from '../components/CardWrapper';
import { Button } from '../../shared/Button';

interface DayHours {
    day: string;
    isOpen: boolean;
    openTime: string;
    closeTime: string;
}

interface SpecialHours {
    id: string;
    date: string;
    reason: string;
    isClosed: boolean;
}

export const Hours: React.FC = () => {
    const [regularHours, setRegularHours] = useState<DayHours[]>([
        { day: 'Monday', isOpen: true, openTime: '09:00', closeTime: '17:00' },
        { day: 'Tuesday', isOpen: true, openTime: '09:00', closeTime: '17:00' },
        { day: 'Wednesday', isOpen: true, openTime: '09:00', closeTime: '17:00' },
        { day: 'Thursday', isOpen: true, openTime: '09:00', closeTime: '17:00' },
        { day: 'Friday', isOpen: true, openTime: '09:00', closeTime: '17:00' },
        { day: 'Saturday', isOpen: true, openTime: '10:00', closeTime: '16:00' },
        { day: 'Sunday', isOpen: false, openTime: '10:00', closeTime: '16:00' },
    ]);

    const [specialHours, setSpecialHours] = useState<SpecialHours[]>([
        { id: '1', date: '2025-12-25', reason: 'Christmas Day', isClosed: true },
    ]);

    const handleToggleDay = (index: number) => {
        const updated = [...regularHours];
        updated[index].isOpen = !updated[index].isOpen;
        setRegularHours(updated);
    };

    const handleTimeChange = (index: number, field: 'openTime' | 'closeTime', value: string) => {
        const updated = [...regularHours];
        updated[index][field] = value;
        setRegularHours(updated);
    };

    const handleSave = () => {
        alert('Hours saved successfully!');
    };

    const handleAddSpecialHours = () => {
        const newSpecial: SpecialHours = {
            id: Date.now().toString(),
            date: '',
            reason: '',
            isClosed: true,
        };
        setSpecialHours([...specialHours, newSpecial]);
    };

    const handleRemoveSpecialHours = (id: string) => {
        setSpecialHours(specialHours.filter(h => h.id !== id));
    };

    return (
        <PageWrapper
            title="Business Hours"
            subtitle="Manage your operating schedule and special hours"
            action={
                <Button onClick={handleSave} className="bg-slate-900 text-white hover:bg-slate-800">
                    <Clock size={18} className="mr-2" />
                    Save Changes
                </Button>
            }
        >
            {/* Regular Hours */}
            <CardWrapper className="mb-6">
                <div className="flex items-center gap-3 mb-6">
                    <div className="p-2 bg-blue-50 rounded-lg">
                        <Clock className="w-5 h-5 text-blue-600" />
                    </div>
                    <div>
                        <h2 className="text-lg font-semibold text-slate-900">Regular Hours</h2>
                        <p className="text-sm text-slate-500">Set your weekly operating hours</p>
                    </div>
                </div>

                <div className="space-y-3">
                    {regularHours.map((dayHours, index) => (
                        <div
                            key={dayHours.day}
                            className="flex items-center gap-4 p-4 bg-slate-50 rounded-lg hover:bg-slate-100 transition-colors"
                        >
                            <div className="w-32 flex-shrink-0">
                                <span className="font-medium text-slate-900">{dayHours.day}</span>
                            </div>

                            <label className="flex items-center gap-2 cursor-pointer">
                                <input
                                    type="checkbox"
                                    checked={dayHours.isOpen}
                                    onChange={() => handleToggleDay(index)}
                                    className="w-4 h-4 text-blue-600 rounded focus:ring-2 focus:ring-blue-500"
                                />
                                <span className="text-sm text-slate-600">Open</span>
                            </label>

                            {dayHours.isOpen ? (
                                <div className="flex items-center gap-3 flex-1">
                                    <input
                                        type="time"
                                        value={dayHours.openTime}
                                        onChange={(e) => handleTimeChange(index, 'openTime', e.target.value)}
                                        className="px-3 py-2 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none"
                                    />
                                    <span className="text-slate-400">to</span>
                                    <input
                                        type="time"
                                        value={dayHours.closeTime}
                                        onChange={(e) => handleTimeChange(index, 'closeTime', e.target.value)}
                                        className="px-3 py-2 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none"
                                    />
                                </div>
                            ) : (
                                <span className="text-sm text-slate-400 flex-1">Closed</span>
                            )}
                        </div>
                    ))}
                </div>
            </CardWrapper>

            {/* Special Hours */}
            <CardWrapper>
                <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center gap-3">
                        <div className="p-2 bg-purple-50 rounded-lg">
                            <Calendar className="w-5 h-5 text-purple-600" />
                        </div>
                        <div>
                            <h2 className="text-lg font-semibold text-slate-900">Special Hours</h2>
                            <p className="text-sm text-slate-500">Holidays and special events</p>
                        </div>
                    </div>
                    <Button onClick={handleAddSpecialHours} variant="outline" size="sm" className="gap-2">
                        <Plus size={16} />
                        Add Special Hours
                    </Button>
                </div>

                {specialHours.length === 0 ? (
                    <div className="text-center py-8 text-slate-400">
                        <Calendar className="w-12 h-12 mx-auto mb-3 opacity-50" />
                        <p>No special hours configured</p>
                    </div>
                ) : (
                    <div className="space-y-3">
                        {specialHours.map((special) => (
                            <div key={special.id} className="flex items-center gap-4 p-4 bg-slate-50 rounded-lg">
                                <input
                                    type="date"
                                    value={special.date}
                                    onChange={(e) => {
                                        const updated = specialHours.map(h =>
                                            h.id === special.id ? { ...h, date: e.target.value } : h
                                        );
                                        setSpecialHours(updated);
                                    }}
                                    className="px-3 py-2 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none"
                                />
                                <input
                                    type="text"
                                    placeholder="Reason (e.g., Christmas)"
                                    value={special.reason}
                                    onChange={(e) => {
                                        const updated = specialHours.map(h =>
                                            h.id === special.id ? { ...h, reason: e.target.value } : h
                                        );
                                        setSpecialHours(updated);
                                    }}
                                    className="flex-1 px-3 py-2 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none"
                                />
                                <label className="flex items-center gap-2">
                                    <input
                                        type="checkbox"
                                        checked={special.isClosed}
                                        onChange={(e) => {
                                            const updated = specialHours.map(h =>
                                                h.id === special.id ? { ...h, isClosed: e.target.checked } : h
                                            );
                                            setSpecialHours(updated);
                                        }}
                                        className="w-4 h-4 text-red-600 rounded focus:ring-2 focus:ring-red-500"
                                    />
                                    <span className="text-sm text-slate-600">Closed</span>
                                </label>
                                <button
                                    onClick={() => handleRemoveSpecialHours(special.id)}
                                    className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                                >
                                    <Trash2 size={16} />
                                </button>
                            </div>
                        ))}
                    </div>
                )}
            </CardWrapper>
        </PageWrapper>
    );
};
