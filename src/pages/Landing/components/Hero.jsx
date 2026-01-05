import { motion } from 'framer-motion';
import { ArrowRight, MapPin, Users, HeartPulse } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

// Hero Component
export default function Hero() {
    const navigate = useNavigate();
    return (
        <section className="relative overflow-hidden pt-16 pb-32">
            <div className="absolute top-0 right-0 w-1/2 h-full bg-primary/5 -skew-x-12 transform origin-top-right translate-x-32" />
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
                <div className="lg:w-2/3">
                    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
                        <span className="inline-block py-1 px-3 rounded-full bg-accent-warning/10 text-accent-warning font-semibold text-sm mb-6 border border-accent-warning/20">
                            Prototype Ready for Deployment
                        </span>
                        <h1 className="text-5xl md:text-6xl font-extrabold text-gray-900 tracking-tight leading-tight mb-6">
                            Connecting NGOs, Workers & <span className="text-primary">Communities.</span>
                        </h1>
                        <p className="text-xl text-gray-500 mb-8 max-w-2xl leading-relaxed">
                            Plan camps, track vaccinations, reduce zero-dose cases, and communicate with beneficiaries efficiently — all in one platform.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4">
                            <button onClick={() => navigate('/login')} className="px-8 py-4 bg-primary text-white font-bold rounded-xl shadow-lg hover:bg-primary-dark transition-all flex items-center justify-center gap-2 text-lg">
                                View NGO Dashboard <ArrowRight className="h-5 w-5" />
                            </button>
                            <button className="px-8 py-4 bg-white text-gray-700 font-bold rounded-xl border border-gray-200 hover:bg-gray-50 transition-all text-lg shadow-sm">
                                See How It Works
                            </button>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
