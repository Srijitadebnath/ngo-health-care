import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button, Input } from './ui';
import { X, Tent, MapPin, Calendar, Users } from 'lucide-react';
import { useData } from '../context/DataContext';

export default function CreateCampModal({ isOpen, onClose }) {
    const { addCamp } = useData();
    const [formData, setFormData] = useState({ name: '', location: '', date: '', staff: '' });

    const handleSubmit = (e) => {
        e.preventDefault();
        addCamp(formData);
        setFormData({ name: '', location: '', date: '', staff: '' });
        onClose();
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 bg-black/50 z-50 backdrop-blur-sm"
                        onClick={onClose}
                    />

                    {/* Modal */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95, y: 20 }}
                        className="fixed inset-0 m-auto w-full max-w-lg h-fit bg-white rounded-2xl shadow-2xl z-50 overflow-hidden"
                    >
                        <div className="bg-primary px-6 py-4 flex items-center justify-between text-white">
                            <div className="flex items-center gap-2">
                                <Tent className="h-5 w-5" />
                                <h2 className="font-bold text-lg">Schedule New Health Camp</h2>
                            </div>
                            <button onClick={onClose} className="hover:bg-white/20 p-1 rounded-full transition-colors">
                                <X className="h-5 w-5" />
                            </button>
                        </div>

                        <form onSubmit={handleSubmit} className="p-6 space-y-5">
                            <div className="space-y-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Camp Name</label>
                                    <Input
                                        placeholder="e.g. Mega Health Drive - Sector 12"
                                        required
                                        value={formData.name}
                                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                    />
                                </div>

                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="flex items-center gap-1.5 text-sm font-medium text-gray-700 mb-1">
                                            <Calendar className="h-3.5 w-3.5 text-gray-400" /> Date
                                        </label>
                                        <Input
                                            type="date"
                                            required
                                            value={formData.date}
                                            onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                                        />
                                    </div>
                                    <div>
                                        <label className="flex items-center gap-1.5 text-sm font-medium text-gray-700 mb-1">
                                            <MapPin className="h-3.5 w-3.5 text-gray-400" /> Location
                                        </label>
                                        <Input
                                            placeholder="City/Zone"
                                            required
                                            value={formData.location}
                                            onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label className="flex items-center gap-1.5 text-sm font-medium text-gray-700 mb-1">
                                        <Users className="h-3.5 w-3.5 text-gray-400" /> Assigned Staff
                                    </label>
                                    <Input
                                        placeholder="Dr. Smith, Nurse Joy (comma separated)"
                                        value={formData.staff}
                                        onChange={(e) => setFormData({ ...formData, staff: e.target.value })}
                                    />
                                    <p className="text-xs text-gray-400 mt-1">Leave empty to assign later.</p>
                                </div>
                            </div>

                            <div className="pt-2 flex justify-end gap-3">
                                <Button type="button" variant="outline" onClick={onClose}>Cancel</Button>
                                <Button type="submit">Schedule Camp</Button>
                            </div>
                        </form>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
}
