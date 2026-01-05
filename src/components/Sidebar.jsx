import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Users, Tent, FileBarChart, MessageSquare, Settings } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function Sidebar() {
    const { user } = useAuth();

    // Dashboard path based on role - ensure these point to /app/...
    const dashboardPath = user?.role === 'Volunteer' ? '/app/dashboard/volunteer' :
        user?.role === 'Health Worker' ? '/app/dashboard/worker' :
            '/app/dashboard/admin';

    const links = [
        { name: 'Dashboard', icon: LayoutDashboard, path: dashboardPath },
        { name: 'Beneficiaries', icon: Users, path: '/app/beneficiaries' },
        { name: 'Camps', icon: Tent, path: '/app/camps' },
        { name: 'Reports', icon: FileBarChart, path: '/app/reports' },
        { name: 'Messages', icon: MessageSquare, path: '/app/messages' },
        { name: 'Settings', icon: Settings, path: '/app/settings' }, // Will 404 for now but safe
    ];

    return (
        <div className="w-64 bg-white border-r border-gray-200 min-h-screen flex flex-col hidden md:flex">
            <div className="p-6">
                <div className="flex items-center gap-2 text-primary font-bold text-2xl">
                    <span>HealthCamp</span>
                </div>
                <p className="text-xs text-gray-400 mt-1 uppercase tracking-wider">NGO Platform</p>
            </div>

            <nav className="flex-1 px-4 space-y-1">
                {links.map((link) => (
                    <NavLink
                        key={link.name}
                        to={link.path}
                        className={({ isActive }) => `
              flex items-center gap-3 px-4 py-3 rounded-lg transition-colors font-medium
              ${isActive ? 'bg-primary/10 text-primary' : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'}
            `}
                    >
                        <link.icon className="h-5 w-5" />
                        {link.name}
                    </NavLink>
                ))}
            </nav>

            <div className="p-4 border-t border-gray-100">
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-700 font-bold">
                        {user?.name?.[0] || 'U'}
                    </div>
                    <div>
                        <p className="text-sm font-medium text-gray-900">{user?.name}</p>
                        <p className="text-xs text-gray-500">{user?.role}</p>
                    </div>
                </div>
            </div>
        </div>
    );
}
