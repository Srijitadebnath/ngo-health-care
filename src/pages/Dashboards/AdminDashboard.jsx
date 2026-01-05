import { useState } from 'react';
import { useData } from '../../context/DataContext';
import { Card, Button } from '../../components/ui';
import KPICard from '../../components/KPICard';
import InteractiveMap from '../../components/InteractiveMap';
import CreateCampModal from '../../components/CreateCampModal';
import { motion } from 'framer-motion';
import { Users, Tent, Syringe, Clock, Download, Plus, Megaphone, Map as MapIcon } from 'lucide-react';

export default function AdminDashboard() {
    const { getAnalytics, camps, activities } = useData();
    const stats = getAnalytics();
    const [isCampModalOpen, setIsCampModalOpen] = useState(false);

    return (
        <div className="space-y-8">
            {/* Top Action Bar */}
            <div className="flex md:items-center justify-between flex-col md:flex-row gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">Dashboard Overview</h1>
                    <p className="text-gray-500">Welcome back, Admin. Here is today's impact.</p>
                </div>
                <div className="flex gap-3">
                    <Button variant="secondary" className="flex items-center gap-2">
                        <Download className="h-4 w-4" /> Export
                    </Button>
                    <Button onClick={() => setIsCampModalOpen(true)} className="flex items-center gap-2">
                        <Plus className="h-4 w-4" /> Create Camp
                    </Button>
                </div>
            </div>

            {/* KPI Row */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                <KPICard
                    title="Camps Conducted"
                    value={stats.totalCamps}
                    icon={Tent}
                    color="blue"
                    subtext={`${stats.upcomingCamps} Upcoming`}
                />
                <KPICard
                    title="Total Beneficiaries"
                    value={stats.totalBeneficiaries}
                    icon={Users}
                    color="green"
                    subtext="+12 this week"
                />
                <KPICard
                    title="Vaccination Coverage"
                    value={`${stats.coverage}%`}
                    icon={Syringe}
                    color="orange"
                    subtext="Target: 80%"
                />
                <KPICard
                    title="Pending Follow-ups"
                    value={stats.pendingFollowUps}
                    icon={Clock}
                    color="red"
                    subtext="Urgent actions needed"
                />
            </div>

            {/* Analytics & Map Split */}
            <div className="grid lg:grid-cols-3 gap-8">
                {/* Main Chart Area */}
                <div className="lg:col-span-2 space-y-8">
                    <Card>
                        <div className="flex items-center justify-between mb-6">
                            <h3 className="font-bold text-gray-800">Camp Coverage Map</h3>
                            <div className="flex items-center gap-2 text-sm text-gray-500">
                                <MapIcon className="h-4 w-4" /> Live View
                            </div>
                        </div>
                        {/* Interactive Map Component */}
                        <InteractiveMap />
                    </Card>

                    <Card>
                        <div className="flex items-center justify-between mb-6">
                            <h3 className="font-bold text-gray-800">Vaccination Trends</h3>
                        </div>
                        {/* Visual Placeholder for Trend Chart */}
                        <div className="h-48 flex items-end justify-between gap-4 px-4 pb-4 border-b border-gray-100">
                            {[30, 45, 55, 60, 50, 75, 80, 70, 85, 90, 88, 92].map((h, i) => (
                                <motion.div
                                    key={i}
                                    initial={{ height: 0 }}
                                    animate={{ height: `${h}%` }}
                                    transition={{ delay: i * 0.05 }}
                                    className="w-full bg-primary/20 hover:bg-primary rounded-t-sm relative group"
                                >
                                    <div className="absolute -top-6 left-1/2 -translate-x-1/2 text-xs text-gray-500 opacity-0 group-hover:opacity-100">{h}%</div>
                                </motion.div>
                            ))}
                        </div>
                        <div className="flex justify-between text-xs text-gray-400 mt-2 px-2">
                            <span>Jan</span><span>Dec</span>
                        </div>
                    </Card>
                </div>

                {/* Sidebar / Recent Actions */}
                <div className="space-y-6">
                    <Card className="bg-gradient-to-br from-primary to-primary-dark text-white border-none shadow-xl">
                        <h3 className="font-bold text-lg mb-4">Quick Actions</h3>
                        <div className="space-y-3">
                            <button className="w-full bg-white/10 hover:bg-white/20 text-left px-4 py-3 rounded-lg flex items-center gap-3 transition-colors text-sm font-medium">
                                <Megaphone className="h-5 w-5" /> Send Bulk Alerts
                            </button>
                            <button onClick={() => setIsCampModalOpen(true)} className="w-full bg-white/10 hover:bg-white/20 text-left px-4 py-3 rounded-lg flex items-center gap-3 transition-colors text-sm font-medium">
                                <Plus className="h-5 w-5" /> Schedule New Camp
                            </button>
                            <button className="w-full bg-white/10 hover:bg-white/20 text-left px-4 py-3 rounded-lg flex items-center gap-3 transition-colors text-sm font-medium">
                                <Download className="h-5 w-5" /> Download Report
                            </button>
                        </div>
                    </Card>

                    <Card>
                        <div className="flex items-center justify-between mb-4">
                            <h3 className="font-bold text-gray-800">Upcoming Camps</h3>
                            <a href="#" className="text-xs text-primary font-medium hover:underline">View All</a>
                        </div>
                        <div className="space-y-0 divide-y divide-gray-100">
                            {camps.map((camp) => (
                                <div key={camp.id} className="py-3 flex items-start gap-3">
                                    <div className="bg-gray-100 p-2 rounded text-center min-w-[50px]">
                                        <span className="block text-xs font-bold text-gray-500 uppercase">{new Date(camp.date).toLocaleString('default', { month: 'short' })}</span>
                                        <span className="block text-lg font-bold text-gray-900">{new Date(camp.date).getDate()}</span>
                                    </div>
                                    <div>
                                        <h4 className="font-medium text-gray-900 text-sm">{camp.name}</h4>
                                        <p className="text-xs text-gray-500">{camp.location}</p>
                                        <span className="inline-block mt-1 px-2 py-0.5 bg-blue-50 text-blue-600 rounded-full text-[10px] font-medium">{camp.status}</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </Card>
                </div>
            </div>

            {/* Create Camp Modal */}
            <CreateCampModal isOpen={isCampModalOpen} onClose={() => setIsCampModalOpen(false)} />
        </div>
    );
}
