import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, Info } from 'lucide-react';

const MAP_LOCATIONS = [
    { id: 1, x: 25, y: 35, name: 'Sector 4 Camp', coverage: 85, status: 'Active', color: 'text-green-600' },
    { id: 2, x: 55, y: 45, name: 'Central District', coverage: 92, status: 'Completed', color: 'text-blue-600' },
    { id: 3, x: 70, y: 25, name: 'North Zone', coverage: 42, status: 'Low Vax', color: 'text-orange-600' },
    { id: 4, x: 40, y: 70, name: 'Rural Outpost', coverage: 60, status: 'Upcoming', color: 'text-gray-600' },
];

export default function InteractiveMap() {
    const [activePin, setActivePin] = useState(null);

    return (
        <div className="relative w-full h-[400px] bg-slate-100 rounded-xl overflow-hidden border border-slate-200">
            {/* Map Background Pattern (Abstract) */}
            <div className="absolute inset-0 opacity-10"
                style={{ backgroundImage: 'radial-gradient(#444 1px, transparent 1px)', backgroundSize: '20px 20px' }}
            />

            {/* SVG Map Shape (Simplified Outline for visual effect) */}
            <svg viewBox="0 0 100 100" className="absolute inset-0 w-full h-full text-slate-300 fill-current pointer-events-none">
                <path d="M10,30 Q30,10 50,30 T90,30 T90,70 T50,80 T10,70 Z" />
            </svg>

            <div className="absolute top-4 left-4 bg-white/90 backdrop-blur p-2 rounded-lg shadow-sm text-xs">
                <div className="flex items-center gap-2 mb-1"><span className="w-2 h-2 rounded-full bg-green-500"></span> High Coverage ({'>'}80%)</div>
                <div className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-orange-500"></span> Action Needed ({'<'}50%)</div>
            </div>

            {MAP_LOCATIONS.map((loc) => (
                <div key={loc.id} className="absolute" style={{ top: `${loc.y}%`, left: `${loc.x}%` }}>
                    <motion.div
                        whileHover={{ scale: 1.2 }}
                        onClick={() => setActivePin(activePin === loc.id ? null : loc.id)}
                        className="cursor-pointer -translate-x-1/2 -translate-y-1/2 relative group"
                    >
                        {/* Pulse Effect for Low Coverage */}
                        {loc.coverage < 50 && (
                            <span className="absolute inset-0 rounded-full animate-ping bg-orange-500/50"></span>
                        )}

                        <MapPin
                            className={`h-8 w-8 drop-shadow-lg ${loc.coverage < 50 ? 'text-orange-500' : 'text-primary'}`}
                            fill="currentColor"
                        />
                    </motion.div>

                    {/* Tooltip */}
                    <AnimatePresence>
                        {activePin === loc.id && (
                            <motion.div
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: 10 }}
                                className="absolute bottom-full mb-3 left-1/2 -translate-x-1/2 w-48 bg-white rounded-xl shadow-xl z-20 overflow-hidden"
                            >
                                <div className={`h-1.5 w-full ${loc.coverage < 50 ? 'bg-orange-500' : 'bg-green-500'}`} />
                                <div className="p-3">
                                    <h4 className="font-bold text-gray-800 text-sm mb-1">{loc.name}</h4>
                                    <div className="flex justify-between items-center text-xs text-gray-500 mb-2">
                                        <span>Status: <span className="font-medium text-gray-700">{loc.status}</span></span>
                                    </div>
                                    <div className="w-full bg-gray-100 rounded-full h-1.5 mb-1">
                                        <div
                                            className={`h-1.5 rounded-full ${loc.coverage < 50 ? 'bg-orange-500' : 'bg-green-500'}`}
                                            style={{ width: `${loc.coverage}%` }}
                                        />
                                    </div>
                                    <div className="text-[10px] text-right text-gray-400">{loc.coverage}% Vaccinated</div>
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            ))}
        </div>
    );
}
