import { motion } from 'framer-motion';
import { User, Stethoscope, Briefcase, Heart } from 'lucide-react';

const steps = [
    { title: 'NGO Admin', icon: Briefcase, desc: 'Plans camp & tracks impact' },
    { title: 'Health Worker', icon: Stethoscope, desc: 'Administers & updates records' },
    { title: 'Volunteer', icon: User, desc: 'Mobilizes & registers people' },
    { title: 'Beneficiary', icon: Heart, desc: 'Receives care & reminders' },
];

export default function RoleFlow() {
    return (
        <section className="py-24 bg-white">
            <div className="max-w-7xl mx-auto px-4">
                <div className="text-center mb-16">
                    <h2 className="text-3xl font-bold text-gray-900">Unified Workflow</h2>
                    <p className="text-gray-500 mt-2">Connecting every stakeholder in the care loop.</p>
                </div>

                <div className="flex flex-col md:flex-row items-center justify-between relative gap-8">
                    {/* Connector Line */}
                    <div className="hidden md:block absolute top-1/2 left-0 w-full h-1 bg-gray-100 -z-10" />

                    {steps.map((step, i) => (
                        <motion.div
                            key={i}
                            className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100 w-64 text-center cursor-pointer hover:-translate-y-2 transition-transform"
                            whileHover={{ scale: 1.05 }}
                        >
                            <div className="w-16 h-16 rounded-full bg-primary/10 text-primary flex items-center justify-center mx-auto mb-4 text-2xl">
                                <step.icon className="h-8 w-8" />
                            </div>
                            <h3 className="font-bold text-lg text-gray-900">{step.title}</h3>
                            <p className="text-sm text-gray-500 mt-2">{step.desc}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
