import { useState } from 'react';
import { useData } from '../../context/DataContext';
import { Button, Input, Card } from '../../components/ui';
import KPICard from '../../components/KPICard';
import { motion } from 'framer-motion';
import { UserPlus, Users, MessageCircle, MapPin, ClipboardList, CheckCircle } from 'lucide-react';

export default function VolunteerDashboard() {
    const { addBeneficiary, volunteerStats } = useData();
    const [formData, setFormData] = useState({ name: '', age: '', gender: 'Male', mobile: '', location: '' });
    const [showSuccess, setShowSuccess] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        addBeneficiary(formData);
        setShowSuccess(true);
        setFormData({ name: '', age: '', gender: 'Male', mobile: '', location: '' });
        setTimeout(() => setShowSuccess(false), 3000);
    };

    return (
        <div className="space-y-6">
            {/* KPI Row */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                <KPICard title="People Assisted" value={volunteerStats.assisted} icon={Users} color="blue" />
                <KPICard title="New Registrations" value={volunteerStats.newRegistrations} icon={UserPlus} color="green" subtext="Today" />
                <KPICard title="Awareness Sessions" value={volunteerStats.awarenessSessions} icon={MessageCircle} color="orange" />
            </div>

            <div className="grid lg:grid-cols-3 gap-8">
                {/* Registration Form (Left 2/3) */}
                <div className="lg:col-span-2">
                    <Card className="border-t-4 border-t-primary">
                        <div className="flex items-center justify-between mb-6">
                            <h2 className="text-xl font-bold text-gray-900">Quick Registration</h2>
                            <span className="text-xs bg-blue-50 text-blue-700 px-2 py-1 rounded-full font-medium">Digital Form</span>
                        </div>

                        {showSuccess ? (
                            <motion.div
                                initial={{ opacity: 0, scale: 0.95 }}
                                animate={{ opacity: 1, scale: 1 }}
                                className="bg-green-50 rounded-xl p-10 flex flex-col items-center text-center justify-center min-h-[300px]"
                            >
                                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-4 text-green-600">
                                    <CheckCircle className="h-8 w-8" />
                                </div>
                                <h3 className="text-2xl font-bold text-green-800">Registration Complete!</h3>
                                <p className="text-green-700 mt-2 mb-6">The beneficiary has been added to the central database.</p>
                                <Button onClick={() => setShowSuccess(false)} variant="secondary">Register Another Person</Button>
                            </motion.div>
                        ) : (
                            <form onSubmit={handleSubmit} className="space-y-5">
                                <Input
                                    label="Full Name"
                                    placeholder="Enter beneficiary name"
                                    value={formData.name}
                                    onChange={e => setFormData({ ...formData, name: e.target.value })}
                                    required
                                />

                                <div className="grid grid-cols-2 gap-5">
                                    <Input
                                        label="Age"
                                        type="number"
                                        placeholder="Age"
                                        value={formData.age}
                                        onChange={e => setFormData({ ...formData, age: e.target.value })}
                                        required
                                    />
                                    <div className="flex flex-col gap-1.5 w-full">
                                        <label className="text-sm font-semibold text-gray-700">Gender</label>
                                        <select
                                            className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50 bg-white"
                                            value={formData.gender}
                                            onChange={e => setFormData({ ...formData, gender: e.target.value })}
                                        >
                                            <option>Male</option>
                                            <option>Female</option>
                                            <option>Other</option>
                                        </select>
                                    </div>
                                </div>

                                <div className="grid grid-cols-2 gap-5">
                                    <Input
                                        label="Mobile Number"
                                        placeholder="98765..."
                                        value={formData.mobile}
                                        onChange={e => setFormData({ ...formData, mobile: e.target.value })}
                                    />
                                    <Input
                                        label="Location / Area"
                                        placeholder="e.g. Ward 4"
                                        value={formData.location}
                                        onChange={e => setFormData({ ...formData, location: e.target.value })}
                                    />
                                </div>

                                <div className="pt-4">
                                    <Button type="submit" className="w-full py-3 text-lg shadow-lg shadow-blue-200">Submit Registration</Button>
                                </div>
                            </form>
                        )}
                    </Card>
                </div>

                {/* Outreach Tasks (Right 1/3) */}
                <div className="space-y-6">
                    <Card className="bg-gradient-to-br from-indigo-50 to-blue-50 border-none">
                        <div className="flex items-center gap-2 mb-4 text-indigo-800 font-bold">
                            <ClipboardList className="h-5 w-5" />
                            <h3>Outreach Tasks</h3>
                        </div>
                        <div className="space-y-3">
                            <div className="bg-white p-3 rounded-lg shadow-sm">
                                <p className="text-sm font-medium text-gray-800">Upcoming Camp</p>
                                <div className="flex items-center gap-1 text-xs text-gray-500 mt-1">
                                    <MapPin className="h-3 w-3" />
                                    <span>Village Hall (2km away)</span>
                                </div>
                            </div>
                            <div className="bg-white p-3 rounded-lg shadow-sm">
                                <p className="text-sm font-medium text-gray-800">Distribute Flyers</p>
                                <p className="text-xs text-gray-500 mt-1">Target: Area B, 50 households</p>
                            </div>
                            <a href="#" className="block text-center text-xs font-medium text-primary hover:underline">View Awareness Materials</a>
                        </div>
                    </Card>

                    <Card className="border-l-4 border-l-green-500">
                        <h3 className="font-bold text-gray-800 mb-2">Impact Tip</h3>
                        <p className="text-sm text-gray-600 leading-relaxed">
                            Always verify the mobile number. SMS reminders increase follow-up rates by 40%.
                        </p>
                    </Card>
                </div>
            </div>
        </div>
    );
}
