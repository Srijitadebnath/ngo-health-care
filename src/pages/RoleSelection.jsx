import { useNavigate } from 'react-router-dom';
import { Card } from '../components/ui';
import { motion } from 'framer-motion';
import { User, ClipboardList, Stethoscope } from 'lucide-react';

const roles = [
    {
        id: 'volunteer',
        title: 'Volunteer',
        description: 'Register beneficiaries and manage field tasks.',
        icon: User,
        color: 'bg-blue-500',
        path: '/app/dashboard/volunteer'
    },
    {
        id: 'health_worker',
        title: 'Health Worker',
        description: 'Administer vaccines and update health records.',
        icon: Stethoscope,
        color: 'bg-emerald-500',
        path: '/app/dashboard/worker'
    },
    {
        id: 'admin',
        title: 'NGO Admin',
        description: 'Oversee camps, analytics, and logistics.',
        icon: ClipboardList,
        color: 'bg-indigo-500',
        path: '/app/dashboard/admin'
    }
];

export default function RoleSelection() {
    const navigate = useNavigate();

    const handleRoleSelect = (path) => {
        navigate(path);
    };

    return (
        <div className="max-w-5xl mx-auto py-12">
            <div className="text-center mb-12">
                <h1 className="text-3xl font-bold text-gray-900">Select Your Role</h1>
                <p className="text-gray-500 mt-3 text-lg">Choose a profile to access your dashboard</p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
                {roles.map((role, index) => (
                    <motion.div
                        key={role.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                        whileHover={{ y: -8 }}
                        onClick={() => handleRoleSelect(role.path)}
                        className="cursor-pointer h-full"
                    >
                        <Card className="h-full hover:shadow-xl transition-all border-none ring-1 ring-gray-100 hover:ring-primary/30 group">
                            <div className={`w-14 h-14 rounded-2xl ${role.color} flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                                <role.icon className="h-7 w-7 text-white" />
                            </div>
                            <h3 className="text-xl font-bold text-gray-900 group-hover:text-primary transition-colors">
                                {role.title}
                            </h3>
                            <p className="text-gray-500 mt-3 leading-relaxed">
                                {role.description}
                            </p>
                        </Card>
                    </motion.div>
                ))}
            </div>
        </div>
    );
}
