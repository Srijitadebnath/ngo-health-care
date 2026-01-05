import { motion } from 'framer-motion';

const stats = [
    { label: 'Zero-Dose Children (India)', value: '1.44M+' },
    { label: 'NGOs using manual records', value: '40%' },
    { label: 'Missed due to no follow-up', value: '30%' },
];

export default function StatsStrip() {
    return (
        <div className="bg-primary text-white py-12">
            <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8 text-center divide-y md:divide-y-0 md:divide-x divide-primary-light/30">
                {stats.map((stat, i) => (
                    <div key={i} className="pt-4 md:pt-0">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.5 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.2, type: 'spring' }}
                            className="text-4xl md:text-5xl font-bold mb-2"
                        >
                            {stat.value}
                        </motion.div>
                        <div className="text-primary-light font-medium uppercase tracking-wide text-sm">{stat.label}</div>
                    </div>
                ))}
            </div>
        </div>
    );
}
