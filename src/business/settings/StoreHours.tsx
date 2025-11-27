import React, { useState, useEffect } from 'react';
import { Save, Copy, Plus, Trash2 } from 'lucide-react';
import { Button } from '../../shared/Button';
import { ToggleSwitch } from './components/ToggleSwitch';

interface TimeSlot {
    open: string;
    close: string;
}

interface DaySchedule {
    enabled: boolean;
    slots: TimeSlot[];
}

type WeekSchedule = {
    [key in 'monday' | 'tuesday' | 'wednesday' | 'thursday' | 'friday' | 'saturday' | 'sunday']: DaySchedule;
};

const DAYS: Array<keyof WeekSchedule> = ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'];

const INITIAL_SCHEDULE: WeekSchedule = {
    monday: { enabled: true, slots: [{ open: '09:00', close: '22:00' }] },
    tuesday: { enabled: true, slots: [{ open: '09:00', close: '22:00' }] },
    wednesday: { enabled: true, slots: [{ open: '09:00', close: '22:00' }] },
    thursday: { enabled: true, slots: [{ open: '09:00', close: '22:00' }] },
    friday: { enabled: true, slots: [{ open: '09:00', close: '23:00' }] },
    saturday: { enabled: true, slots: [{ open: '10:00', close: '23:00' }] },
    sunday: { enabled: true, slots: [{ open: '10:00', close: '21:00' }] },
};

export const StoreHours: React.FC = () => {
    const [schedule, setSchedule] = useState<WeekSchedule>(INITIAL_SCHEDULE);
    const [copiedDay, setCopiedDay] = useState<keyof WeekSchedule | null>(null);
    const [saving, setSaving] = useState(false);

    useEffect(() => {
        const saved = localStorage.getItem('settings_hours');
        if (saved) {
            try {
                setSchedule(JSON.parse(saved));
            } catch (e) {
                console.error('Failed to load hours');
            }
        }
    }, []);

    const handleSave = async () => {
        setSaving(true);
        try {
            await new Promise((resolve, reject) => {
                setTimeout(() => {
                    if (Math.random() < 0.03) reject(new Error('Failed'));
                    else resolve(true);
                }, 800);
            });
            localStorage.setItem('settings_hours', JSON.stringify(schedule));
            alert('Hours saved successfully!');
        } catch (error) {
            alert('Failed to save hours. Please try again.');
        } finally {
            setSaving(false);
        }
    };

    const updateDay = (day: keyof WeekSchedule, updates: Partial<DaySchedule>) => {
        setSchedule({ ...schedule, [day]: { ...schedule[day], ...updates } });
    };

    const addSlot = (day: keyof WeekSchedule) => {
        const slots = [...schedule[day].slots, { open: '09:00', close: '17:00' }];
        updateDay(day, { slots });
    };

    const removeSlot = (day: keyof WeekSchedule, index: number) => {
        const slots = schedule[day].slots.filter((_, i) => i !== index);
        updateDay(day, { slots });
    };

    const updateSlot = (day: keyof WeekSchedule, index: number, field: 'open' | 'close', value: string) => {
        const slots = [...schedule[day].slots];
        slots[index] = { ...slots[index], [field]: value };
        updateDay(day, { slots });
    };

    const copyDay = (day: keyof WeekSchedule) => {
        setCopiedDay(day);
    };

    const pasteDay = (day: keyof WeekSchedule) => {
        if (copiedDay) {
            updateDay(day, { ...schedule[copiedDay] });
        }
    };

    const applyToAll = (day: keyof WeekSchedule) => {
        if (confirm('Apply this schedule to all days?')) {
            const newSchedule = { ...schedule };
            DAYS.forEach(d => {
                newSchedule[d] = { ...schedule[day] };
            });
            setSchedule(newSchedule);
        }
    };

    return (
        <div className="space-y-6">
            <div>
                <h2 className="text-lg font-semibold text-slate-900 mb-4">Weekly Schedule</h2>
                <div className="space-y-4">
                    {DAYS.map(day => (
                        <div key={day} className="border border-slate-200 rounded-lg p-4">
                            <div className="flex items-center justify-between mb-3">
                                <div className="flex items-center gap-4">
                                    <ToggleSwitch
                                        enabled={schedule[day].enabled}
                                        onChange={(enabled) => updateDay(day, { enabled })}
                                    />
                                    <span className="text-sm font-medium text-slate-900 capitalize w-24">{day}</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <Button size="sm" variant="outline" onClick={() => copyDay(day)}>
                                        <Copy size={14} className="mr-1" />
                                        Copy
                                    </Button>
                                    {copiedDay && (
                                        <Button size="sm" variant="outline" onClick={() => pasteDay(day)}>
                                            Paste
                                        </Button>
                                    )}
                                    <Button size="sm" variant="outline" onClick={() => applyToAll(day)}>
                                        Apply to All
                                    </Button>
                                </div>
                            </div>

                            {schedule[day].enabled && (
                                <div className="space-y-2">
                                    {schedule[day].slots.map((slot, index) => (
                                        <div key={index} className="flex items-center gap-3">
                                            <input
                                                type="time"
                                                value={slot.open}
                                                onChange={(e) => updateSlot(day, index, 'open', e.target.value)}
                                                className="px-3 py-2 border border-slate-200 rounded-lg text-sm"
                                            />
                                            <span className="text-slate-500">to</span>
                                            <input
                                                type="time"
                                                value={slot.close}
                                                onChange={(e) => updateSlot(day, index, 'close', e.target.value)}
                                                className="px-3 py-2 border border-slate-200 rounded-lg text-sm"
                                            />
                                            {schedule[day].slots.length > 1 && (
                                                <button
                                                    onClick={() => removeSlot(day, index)}
                                                    className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                                                >
                                                    <Trash2 size={16} />
                                                </button>
                                            )}
                                        </div>
                                    ))}
                                    <Button size="sm" variant="outline" onClick={() => addSlot(day)}>
                                        <Plus size={14} className="mr-1" />
                                        Add Time Slot
                                    </Button>
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            </div>

            <div className="flex items-center gap-3 pt-6 border-t border-slate-200">
                <Button onClick={handleSave} disabled={saving} className="bg-blue-600 hover:bg-blue-700 text-white">
                    {saving ? (
                        <>
                            <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
                            Saving...
                        </>
                    ) : (
                        <>
                            <Save size={18} className="mr-2" />
                            Save Hours
                        </>
                    )}
                </Button>
            </div>
        </div>
    );
};
