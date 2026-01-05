import { useState } from 'react';
import { useData } from '../../context/DataContext';
import { Button, Card, Input } from '../../components/ui';
import KPICard from '../../components/KPICard';
import { motion } from 'framer-motion';
import { Search, Syringe, UserCheck, AlertTriangle, Clock } from 'lucide-react';
import { clsx } from 'clsx';

export default function HealthWorkerDashboard() {
    const { beneficiaries, updateVaccinationStatus } = useData();
    const [searchTerm, setSearchTerm] = useState('');

    // Derived Stats
    const todayCount = beneficiaries.filter(b => b.lastDose === new Date().toISOString().split('T')[0]).length;
    const pendingCount = beneficiaries.filter(b => b.status !== 'Fully Vaccinated').length;

    const filteredList = beneficiaries.filter(b =>
        b.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        b.mobile.includes(searchTerm)
    );

    return (
        <div className="space-y-6">
            {/* Stats Row */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <KPICard title="Today's Camp" value="Sector 14" icon={TentIcon} color="blue" subtext="Active Now" />
                <KPICard title="Vaccinated Today" value={todayCount} icon={Syringe} color="green" />
                <KPICard title="Pending" value={pendingCount} icon={Clock} color="orange" />
                <KPICard title="Missed Follow-ups" value="3" icon={AlertTriangle} color="red" />
            </div>

            <div className="grid lg:grid-cols-3 gap-8">
                {/* Main Beneficiary Table */}
                <div className="lg:col-span-2 space-y-4">
                    <div className="flex items-center justify-between">
                        <h2 className="text-xl font-bold text-gray-900">Beneficiary Register</h2>
                        <div className="relative w-64">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                            <input
                                className="w-full pl-9 pr-4 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50"
                                placeholder="Search by name or mobile..."
                                value={searchTerm}
                                onChange={e => setSearchTerm(e.target.value)}
                            />
                        </div>
                    </div>

                    <Card className="overflow-hidden p-0 border border-gray-200">
                        <table className="w-full text-sm text-left">
                            <thead className="bg-gray-50 text-gray-700 font-medium border-b border-gray-200">
                                <tr>
                                    <th className="px-5 py-3">Name</th>
                                    <th className="px-5 py-3">Age</th>
                                    <th className="px-5 py-3">Due Date</th>
                                    <th className="px-5 py-3">Status</th>
                                    <th className="px-5 py-3 text-right">Action</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100">
                                {filteredList.map((b) => (
                                    <tr key={b.id} className="hover:bg-gray-50/50 group transition-colors">
                                        <td className="px-5 py-3 font-medium text-gray-900">
                                            {b.name}
                                            <div className="text-xs text-gray-400 font-normal">{b.mobile}</div>
                                        </td>
                                        <td className="px-5 py-3 text-gray-500">{b.age}</td>
                                        <td className="px-5 py-3">
                                            <span className={clsx(
                                                "text-xs font-medium px-2 py-0.5 rounded",
                                                b.due === 'Immediate' ? 'bg-red-100 text-red-700' : 'bg-gray-100 text-gray-600'
                                            )}>
                                                {b.due}
                                            </span>
                                        </td>
                                        <td className="px-5 py-3">
                                            <div className="flex items-center gap-1.5">
                                                <div className={clsx("w-2 h-2 rounded-full",
                                                    b.status === 'Fully Vaccinated' ? 'bg-green-500' :
                                                        b.status === 'Partially Vaccinated' ? 'bg-yellow-500' : 'bg-gray-400'
                                                )} />
                                                <span className="text-gray-700">{b.status}</span>
                                            </div>
                                        </td>
                                        <td className="px-5 py-3 text-right">
                                            {b.status !== 'Fully Vaccinated' && (
                                                <Button
                                                    size="sm"
                                                    className="py-1 px-3 text-xs bg-white border border-secondary text-secondary hover:bg-secondary hover:text-white shadow-none transition-all"
                                                    onClick={() => updateVaccinationStatus(b.id, b.status === 'Unvaccinated' ? 'Partially Vaccinated' : 'Fully Vaccinated')}
                                                >
                                                    Update
                                                </Button>
                                            )}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                        {filteredList.length === 0 && <div className="p-8 text-center text-gray-400">No records found.</div>}
                    </Card>
                </div>

                {/* Right Panel: Alerts & Tasks */}
                <div className="space-y-6">
                    <Card className="border-l-4 border-l-orange-500">
                        <div className="flex items-center gap-2 text-orange-600 font-bold mb-3">
                            <AlertTriangle className="h-5 w-5" />
                            <h3>Alerts</h3>
                        </div>
                        <ul className="space-y-3">
                            <li className="text-sm text-gray-700 bg-orange-50 p-2 rounded">
                                <span className="font-bold">Urgent:</span> Verify stock for Polio drops.
                            </li>
                            <li className="text-sm text-gray-700 bg-orange-50 p-2 rounded">
                                <span className="font-bold">Follow-up:</span> 5 patients missed appointments yesterday.
                            </li>
                        </ul>
                    </Card>

                    <Card>
                        <h3 className="font-bold text-gray-800 mb-3">Task Queue</h3>
                        <div className="space-y-2">
                            {['Sterilize equipment', 'Update daily log', 'Sync offline data'].map((task, i) => (
                                <div key={i} className="flex items-center gap-3 p-2 hover:bg-gray-50 rounded cursor-pointer">
                                    <input type="checkbox" className="rounded text-primary focus:ring-primary" />
                                    <span className="text-sm text-gray-600">{task}</span>
                                </div>
                            ))}
                        </div>
                    </Card>
                </div>
            </div>
        </div>
    );
}

// Icon helper
function TentIcon(props) {
    return (
        <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3.5 21 14 3" /><path d="M20.5 21 10 3" /><path d="M15.5 21 12 15l-3.5 6" /><path d="M2 21h20" /></svg>
    )
}
