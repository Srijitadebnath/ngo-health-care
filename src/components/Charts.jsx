import { motion } from 'framer-motion';

// --- Simple Pie Chart ---
export function PieChart({ data, colors = ['#0F766E', '#14B8A6', '#F59E0B', '#EF4444'] }) {
    // Calculate total
    const total = data.reduce((acc, curr) => acc + curr.value, 0);

    let currentAngle = 0;

    return (
        <div className="relative w-48 h-48 mx-auto">
            <svg viewBox="0 0 100 100" className="transform -rotate-90 w-full h-full">
                {data.map((slice, i) => {
                    const percentage = slice.value / total;
                    const angle = percentage * 360;
                    const x1 = 50 + 50 * Math.cos((Math.PI * currentAngle) / 180);
                    const y1 = 50 + 50 * Math.sin((Math.PI * currentAngle) / 180);
                    const x2 = 50 + 50 * Math.cos((Math.PI * (currentAngle + angle)) / 180);
                    const y2 = 50 + 50 * Math.sin((Math.PI * (currentAngle + angle)) / 180);

                    const d = `M 50 50 L ${x1} ${y1} A 50 50 0 ${angle > 180 ? 1 : 0} 1 ${x2} ${y2} Z`;

                    const sliceComponent = (
                        <motion.path
                            key={i}
                            d={d}
                            fill={colors[i % colors.length]}
                            initial={{ opacity: 0, scale: 0 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.5, delay: i * 0.1 }}
                            className="hover:opacity-80 transition-opacity cursor-pointer"
                        />
                    );

                    currentAngle += angle;
                    return sliceComponent;
                })}
            </svg>
            {/* Legend */}
            <div className="absolute top-0 right-[-140px] h-full flex flex-col justify-center space-y-2">
                {data.map((slice, i) => (
                    <div key={i} className="flex items-center gap-2 text-xs">
                        <span className="w-3 h-3 rounded-full" style={{ backgroundColor: colors[i % colors.length] }} />
                        <span className="text-gray-600 font-medium">{slice.label}: {Math.round((slice.value / total) * 100)}%</span>
                    </div>
                ))}
            </div>
        </div>
    );
}

// --- Simple Bar Chart ---
export function BarChart({ data, height = 200, color = "#0F766E" }) {
    const maxValue = Math.max(...data.map(d => d.value));

    return (
        <div className="flex items-end justify-between gap-2" style={{ height }}>
            {data.map((item, i) => (
                <div key={i} className="flex-1 flex flex-col items-center gap-2 group">
                    <motion.div
                        initial={{ height: 0 }}
                        animate={{ height: `${(item.value / maxValue) * 100}%` }}
                        transition={{ duration: 0.8, delay: i * 0.1 }}
                        className="w-full bg-opacity-20 rounded-t-lg relative hover:bg-opacity-100 transition-all"
                        style={{ backgroundColor: color }}
                    >
                        <div className="absolute -top-6 left-1/2 -translate-x-1/2 bg-gray-800 text-white text-[10px] px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-10">
                            {item.value}
                        </div>
                    </motion.div>
                    <span className="text-xs text-gray-500 font-medium truncate w-full text-center">{item.label}</span>
                </div>
            ))}
        </div>
    );
}

// --- Simple Line Chart ---
export function LineChart({ data, height = 200, color = "#2563EB" }) {
    const maxValue = Math.max(...data.map(d => d.value));
    const points = data.map((d, i) => {
        const x = (i / (data.length - 1)) * 100;
        const y = 100 - (d.value / maxValue) * 100;
        return `${x},${y}`;
    }).join(' ');

    return (
        <div className="relative w-full" style={{ height }}>
            <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="w-full h-full overflow-visible">
                {/* Grid Lines */}
                <line x1="0" y1="0" x2="100" y2="0" stroke="#E5E7EB" strokeWidth="0.5" />
                <line x1="0" y1="50" x2="100" y2="50" stroke="#E5E7EB" strokeWidth="0.5" />
                <line x1="0" y1="100" x2="100" y2="100" stroke="#E5E7EB" strokeWidth="0.5" />

                {/* The Line */}
                <motion.polyline
                    fill="none"
                    stroke={color}
                    strokeWidth="2"
                    points={points}
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 1.5, ease: "easeInOut" }}
                />

                {/* Dots */}
                {data.map((d, i) => {
                    const x = (i / (data.length - 1)) * 100;
                    const y = 100 - (d.value / maxValue) * 100;
                    return (
                        <g key={i} className="group">
                            <circle cx={x} cy={y} r="1.5" fill="white" stroke={color} strokeWidth="1" className="cursor-pointer hover:r-3 transition-all" />
                            <text x={x} y={y - 5} textAnchor="middle" fontSize="4" fill="#6B7280" className="opacity-0 group-hover:opacity-100 transition-opacity">
                                {d.value}
                            </text>
                        </g>
                    );
                })}
            </svg>
            <div className="flex justify-between mt-2">
                {data.filter((_, i) => i % 2 === 0).map((d, i) => (
                    <span key={i} className="text-xs text-gray-400">{d.label}</span>
                ))}
            </div>
        </div>
    );
}
