import { Card } from './ui';
import { clsx } from 'clsx';

export default function KPICard({ title, value, subtext, icon: Icon, color }) {
    // Color map for different themes
    const colorStyles = {
        blue: 'bg-blue-50 text-blue-600',
        green: 'bg-green-50 text-green-600',
        orange: 'bg-orange-50 text-orange-600',
        red: 'bg-red-50 text-red-600',
    };

    const selectedStyle = colorStyles[color] || colorStyles.blue;

    return (
        <Card className="flex items-start justify-between p-5 hover:shadow-md transition-shadow">
            <div>
                <p className="text-sm font-medium text-gray-500">{title}</p>
                <h3 className="text-2xl font-bold text-gray-900 mt-1">{value}</h3>
                {subtext && <p className="text-xs text-gray-400 mt-1">{subtext}</p>}
            </div>
            <div className={clsx("p-3 rounded-lg", selectedStyle)}>
                <Icon className="h-6 w-6" />
            </div>
        </Card>
    );
}
