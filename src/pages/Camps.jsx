import { useData } from '../context/DataContext';
import { Card, Button } from '../components/ui';
import { Tent, MapPin, Calendar, Plus } from 'lucide-react';

export default function CampsPage() {
    const { camps } = useData();

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h1 className="text-2xl font-bold text-gray-900">Health Camps</h1>
                <Button className="flex items-center gap-2">
                    <Plus className="h-4 w-4" /> Schedule Camp
                </Button>
            </div>

            <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
                {camps.map(camp => (
                    <Card key={camp.id} className="hover:shadow-lg transition-shadow border-l-4 border-l-primary cursor-pointer group">
                        <div className="flex justify-between items-start mb-4">
                            <div className="bg-blue-50 p-2 rounded-lg">
                                <Tent className="h-6 w-6 text-primary" />
                            </div>
                            <span className={`px-2 py-1 text-xs font-bold rounded uppercase ${camp.status === 'Upcoming' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'}`}>
                                {camp.status}
                            </span>
                        </div>
                        <h3 className="font-bold text-lg text-gray-900 mb-2 group-hover:text-primary transition-colors">{camp.name}</h3>
                        <div className="space-y-2 text-sm text-gray-500">
                            <div className="flex items-center gap-2">
                                <MapPin className="h-4 w-4" /> {camp.location}
                            </div>
                            <div className="flex items-center gap-2">
                                <Calendar className="h-4 w-4" /> {new Date(camp.date).toLocaleDateString()}
                            </div>
                        </div>
                        <div className="mt-4 pt-4 border-t border-gray-100 flex items-center justify-between">
                            <div className="text-xs text-gray-400">Staff: {camp.staff.length}</div>
                            <div className="text-xs font-medium text-primary">View Details &rarr;</div>
                        </div>
                    </Card>
                ))}
            </div>
        </div>
    );
}
