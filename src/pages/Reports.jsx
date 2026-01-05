import { useData } from '../context/DataContext';
import { Card, Button } from '../components/ui';
import { BarChart as BarIcon, PieChart as PieIcon, LineChart as LineIcon, Download } from 'lucide-react';
import KPICard from '../components/KPICard';
import { BarChart, PieChart, LineChart } from '../components/Charts';

export default function ReportsPage() {
    const { getAnalytics, beneficiaries, camps } = useData();
    const stats = getAnalytics();

    // Mock Data Generators based on real mock-context
    const statusDistribution = [
        { label: 'Fully Vax', value: beneficiaries.filter(b => b.status === "Fully Vaccinated").length },
        { label: 'Partial', value: beneficiaries.filter(b => b.status === "Partially Vaccinated").length },
        { label: 'Unvax', value: beneficiaries.filter(b => b.status === "Not Vaccinated").length },
    ];

    const campPerformance = camps.map(c => ({
        label: c.name.split(' ')[2] || c.location.slice(0, 6), // Short label
        value: Math.floor(Math.random() * 50) + 20 // Mock value since we don't track per-camp count explicitly in simple mock
    }));

    const trendData = [
        { label: 'Jan', value: 30 }, { label: 'Feb', value: 45 }, { label: 'Mar', value: 55 },
        { label: 'Apr', value: 60 }, { label: 'May', value: 50 }, { label: 'Jun', value: 75 },
        { label: 'Jul', value: 80 }, { label: 'Aug', value: 70 }, { label: 'Sep', value: 85 },
        { label: 'Oct', value: 90 }, { label: 'Nov', value: 88 }, { label: 'Dec', value: 92 }
    ];

    return (
        <div className="space-y-8">
            <header className="flex justify-between items-center flex-col md:flex-row gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">Analytics & Reports</h1>
                    <p className="text-gray-500">Real-time insights into health camp performance.</p>
                </div>
                <Button variant="outline" className="flex items-center gap-2">
                    <Download className="h-4 w-4" /> Download PDF Report
                </Button>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <KPICard title="Coverage Rate" value={`${stats.coverage}%`} icon={PieIcon} color="blue" />
                <KPICard title="Total Impact" value={stats.totalBeneficiaries} icon={BarIcon} color="green" />
                <KPICard title="Zero-Dose Cases" value={stats.pendingFollowUps} icon={LineIcon} color="red" />
            </div>

            <div className="grid md:grid-cols-2 gap-8">
                <Card className="min-h-[350px]">
                    <h3 className="font-bold text-gray-800 mb-6 flex items-center gap-2">
                        <BarIcon className="h-5 w-5 text-primary" /> Camp Performance (Beneficiaries)
                    </h3>
                    <div className="pt-4">
                        <BarChart data={campPerformance} height={200} color="#0F766E" />
                    </div>
                </Card>

                <Card className="min-h-[350px]">
                    <h3 className="font-bold text-gray-800 mb-6 flex items-center gap-2">
                        <PieIcon className="h-5 w-5 text-orange-500" /> Vaccination Status
                    </h3>
                    <div className="pt-4 flex justify-center">
                        <PieChart data={statusDistribution} colors={['#16A34A', '#F59E0B', '#EF4444']} />
                    </div>
                </Card>

                <Card className="md:col-span-2 min-h-[350px]">
                    <h3 className="font-bold text-gray-800 mb-6 flex items-center gap-2">
                        <LineIcon className="h-5 w-5 text-blue-500" /> Annual Coverage Trend
                    </h3>
                    <div className="pt-4 px-4">
                        <LineChart data={trendData} height={250} color="#2563EB" />
                    </div>
                </Card>
            </div>
        </div>
    );
}
