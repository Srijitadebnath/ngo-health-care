import { Outlet, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useData } from '../context/DataContext';
import { LogOut, Bell, Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import Sidebar from './Sidebar';

export default function Layout() {
    const { user, logout } = useAuth();
    const { notifications } = useData();
    const navigate = useNavigate();
    const location = useLocation();
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <div className="min-h-screen bg-background flex">
            {/* Sidebar (Desktop) */}
            <Sidebar />

            {/* Main Content Area */}
            <div className="flex-1 flex flex-col min-h-screen">
                {/* Top Navbar */}
                <header className="bg-white border-b border-gray-200 h-16 flex items-center justify-between px-6 sticky top-0 z-40">
                    <div className="flex items-center gap-4">
                        <button className="md:hidden p-2 text-gray-500" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
                            <Menu className="h-6 w-6" />
                        </button>
                        {/* Breadcrumb-ish / Page Title */}
                        <h2 className="text-lg font-semibold text-gray-800 hidden sm:block">
                            {location.pathname.includes('admin') ? 'NGO Admin Dashboard' :
                                location.pathname.includes('worker') ? 'Health Worker Portal' :
                                    location.pathname.includes('volunteer') ? 'Outreach Dashboard' : 'Dashboard'}
                        </h2>
                    </div>

                    <div className="flex items-center gap-6">
                        <div className="hidden sm:block text-right">
                            <p className="text-xs font-bold text-gray-500 uppercase tracking-wide">Current Camp</p>
                            <p className="text-sm font-medium text-primary">Sector 14 Community Center</p>
                        </div>

                        <div className="h-8 w-px bg-gray-200 hidden sm:block"></div>

                        <div className="relative">
                            <div className="p-2 bg-gray-100 rounded-full hover:bg-gray-200 cursor-pointer transition-colors">
                                <Bell className="h-5 w-5 text-gray-600" />
                            </div>
                            {notifications.length > 0 && (
                                <span className="absolute top-0 right-0 h-3 w-3 bg-accent rounded-full border-2 border-white" />
                            )}
                        </div>

                        <button
                            onClick={handleLogout}
                            className="p-2 text-gray-400 hover:text-red-500 transition-colors"
                        >
                            <LogOut className="h-5 w-5" />
                        </button>
                    </div>
                </header>

                {/* Dynamic Content */}
                <main className="flex-1 p-6 md:p-8 overflow-y-auto w-full max-w-[1600px] mx-auto">
                    <Outlet />
                </main>
            </div>

            {/* Mobile Menu Overlay */}
            {mobileMenuOpen && (
                <div className="fixed inset-0 bg-black/50 z-50 md:hidden" onClick={() => setMobileMenuOpen(false)}>
                    <div className="w-64 h-full bg-white shadow-xl p-4" onClick={e => e.stopPropagation()}>
                        <div className="flex justify-between items-center mb-6">
                            <span className="font-bold text-xl text-primary">Menu</span>
                            <button onClick={() => setMobileMenuOpen(false)}><X className="h-6 w-6" /></button>
                        </div>
                        {/* Reuse Sidebar logic or simple list here */}
                        <div className="space-y-4">
                            <p className="text-gray-500 text-sm">Navigation items...</p>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
