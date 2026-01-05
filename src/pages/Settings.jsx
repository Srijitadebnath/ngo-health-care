import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { Card, Button, Input } from '../components/ui';
import { User, Bell, Lock, Shield, CheckCircle } from 'lucide-react';

export default function Settings() {
    const { user } = useAuth();
    const [activeTab, setActiveTab] = useState('profile');
    const [success, setSuccess] = useState('');

    const handleSave = (e) => {
        e.preventDefault();
        setSuccess('Settings saved successfully!');
        setTimeout(() => setSuccess(''), 3000);
    };

    const tabs = [
        { id: 'profile', label: 'Profile', icon: User },
        { id: 'notifications', label: 'Notifications', icon: Bell },
        { id: 'security', label: 'Security', icon: Lock },
    ];

    return (
        <div className="max-w-4xl mx-auto space-y-6">
            <header>
                <h1 className="text-2xl font-bold text-gray-900">Account Settings</h1>
                <p className="text-gray-500">Manage your profile and preferences.</p>
            </header>

            <div className="grid md:grid-cols-4 gap-6">
                {/* Sidebar Tabs */}
                <Card className="col-span-1 p-0 overflow-hidden h-fit">
                    <div className="flex flex-col">
                        {tabs.map(tab => (
                            <button
                                key={tab.id}
                                onClick={() => setActiveTab(tab.id)}
                                className={`flex items-center gap-3 px-6 py-4 text-sm font-medium transition-colors text-left border-l-4 ${activeTab === tab.id
                                        ? 'bg-primary/5 text-primary border-l-primary'
                                        : 'text-gray-600 hover:bg-gray-50 border-l-transparent'
                                    }`}
                            >
                                <tab.icon className="h-4 w-4" /> {tab.label}
                            </button>
                        ))}
                    </div>
                </Card>

                {/* Content Area */}
                <Card className="col-span-3 min-h-[400px]">
                    <h2 className="text-xl font-bold text-gray-800 mb-6 capitalize">{activeTab} Settings</h2>

                    {success && (
                        <div className="mb-6 p-3 bg-green-50 text-green-700 text-sm rounded-lg flex items-center gap-2">
                            <CheckCircle className="h-4 w-4" /> {success}
                        </div>
                    )}

                    <form onSubmit={handleSave}>
                        {activeTab === 'profile' && (
                            <div className="space-y-4">
                                <div className="flex items-center gap-4 mb-6">
                                    <div className="w-16 h-16 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-700 font-bold text-2xl">
                                        {user?.name?.[0] || 'U'}
                                    </div>
                                    <div>
                                        <Button variant="outline" size="sm">Change Photo</Button>
                                    </div>
                                </div>
                                <Input label="Full Name" defaultValue={user?.name || "Admin User"} />
                                <Input label="Email Address" type="email" defaultValue={user?.email || "admin@ngo.org"} />
                                <Input label="Role" defaultValue={user?.role || "NGO Admin"} disabled className="bg-gray-50 text-gray-500" />
                            </div>
                        )}

                        {activeTab === 'notifications' && (
                            <div className="space-y-6">
                                <div className="flex items-center justify-between py-2 border-b border-gray-100">
                                    <div>
                                        <p className="font-medium text-gray-900">Email Alerts</p>
                                        <p className="text-xs text-gray-500">Receive daily summaries and high-priority alerts.</p>
                                    </div>
                                    <input type="checkbox" className="toggle" defaultChecked />
                                </div>
                                <div className="flex items-center justify-between py-2 border-b border-gray-100">
                                    <div>
                                        <p className="font-medium text-gray-900">SMS Notifications</p>
                                        <p className="text-xs text-gray-500">Get text messages for urgent camp updates.</p>
                                    </div>
                                    <input type="checkbox" className="toggle" defaultChecked />
                                </div>
                                <div className="flex items-center justify-between py-2 border-b border-gray-100">
                                    <div>
                                        <p className="font-medium text-gray-900">Marketing Updates</p>
                                        <p className="text-xs text-gray-500">Receive news about new features.</p>
                                    </div>
                                    <input type="checkbox" className="toggle" />
                                </div>
                            </div>
                        )}

                        {activeTab === 'security' && (
                            <div className="space-y-4">
                                <Input label="Current Password" type="password" placeholder="••••••••" />
                                <Input label="New Password" type="password" placeholder="••••••••" />
                                <Input label="Confirm New Password" type="password" placeholder="••••••••" />

                                <div className="mt-6 p-4 bg-orange-50 rounded-lg border border-orange-100">
                                    <div className="flex gap-2">
                                        <Shield className="h-5 w-5 text-orange-600" />
                                        <div>
                                            <h4 className="font-bold text-orange-800 text-sm">Two-Factor Authentication</h4>
                                            <p className="text-xs text-orange-700 mt-1">Add an extra layer of security to your account.</p>
                                            <button type="button" className="text-xs font-bold text-orange-800 underline mt-2">Enable 2FA</button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}

                        <div className="mt-8 pt-6 border-t border-gray-100 flex justify-end">
                            <Button type="submit">Save Changes</Button>
                        </div>
                    </form>
                </Card>
            </div>
        </div>
    );
}
