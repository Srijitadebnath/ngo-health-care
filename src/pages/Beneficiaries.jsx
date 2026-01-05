import { useState } from 'react';
import { useData } from '../context/DataContext';
import { Card, Button, Input } from '../components/ui';
import { Search, Filter, Download } from 'lucide-react';

export default function BeneficiariesPage() {
    const { beneficiaries } = useData();
    const [searchTerm, setSearchTerm] = useState('');

    const filtered = beneficiaries.filter(b =>
        b.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        b.mobile.includes(searchTerm)
    );

    return (
        <div className="space-y-6">
            <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">Beneficiary Management</h1>
                    <p className="text-gray-500">View and manage all registered beneficiaries.</p>
                </div>
                <div className="flex gap-3">
                    <Button variant="secondary" className="flex items-center gap-2">
                        <Filter className="h-4 w-4" /> Filter
                    </Button>
                    <Button variant="outline" className="flex items-center gap-2">
                        <Download className="h-4 w-4" /> Export CSV
                    </Button>
                </div>
            </header>

            <Card>
                <div className="mb-6 relative max-w-md">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                    <Input
                        placeholder="Search by name, ID, or mobile..."
                        className="pl-10"
                        value={searchTerm}
                        onChange={e => setSearchTerm(e.target.value)}
                    />
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left">
                        <thead className="bg-gray-50 text-gray-500 font-medium">
                            <tr>
                                <th className="px-4 py-3">ID</th>
                                <th className="px-4 py-3">Name</th>
                                <th className="px-4 py-3">Age/Gender</th>
                                <th className="px-4 py-3">Mobile</th>
                                <th className="px-4 py-3">Location</th>
                                <th className="px-4 py-3">Status</th>
                                <th className="px-4 py-3">Due Date</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {filtered.map(b => (
                                <tr key={b.id} className="hover:bg-gray-50/50">
                                    <td className="px-4 py-3 font-mono text-xs text-gray-400">#{b.id}</td>
                                    <td className="px-4 py-3 font-medium text-gray-900">{b.name}</td>
                                    <td className="px-4 py-3 text-gray-500">{b.age} / {b.gender}</td>
                                    <td className="px-4 py-3 text-gray-500">{b.mobile}</td>
                                    <td className="px-4 py-3 text-gray-500">{b.location || 'N/A'}</td>
                                    <td className="px-4 py-3">
                                        <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${b.status === 'Fully Vaccinated' ? 'bg-green-100 text-green-700' :
                                                b.status === 'Partially Vaccinated' ? 'bg-yellow-100 text-yellow-700' : 'bg-gray-100 text-gray-600'
                                            }`}>
                                            {b.status}
                                        </span>
                                    </td>
                                    <td className="px-4 py-3 text-gray-500">{b.due || '-'}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                    {filtered.length === 0 && <p className="text-center py-8 text-gray-400">No records found.</p>}
                </div>
            </Card>
        </div>
    );
}
