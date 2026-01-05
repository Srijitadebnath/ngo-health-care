import { motion } from 'framer-motion';
import { clsx } from 'clsx';
import { Shield, Smartphone } from 'lucide-react';

export default function WorkflowStep({ step, title, desc, imagePlaceholder, isReversed }) {
    return (
        <div className={clsx("flex flex-col md:flex-row items-center gap-12", isReversed && "md:flex-row-reverse")}>
            <div className="flex-1 space-y-4">
                <span className="inline-block w-12 h-12 rounded-full bg-primary text-white font-bold text-xl flex items-center justify-center shadow-lg">
                    {step}
                </span>
                <h3 className="text-3xl font-bold text-gray-900">{title}</h3>
                <p className="text-lg text-gray-600 leading-relaxed">{desc}</p>
            </div>
            <motion.div
                className="flex-1"
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
            >
                <div className="aspect-video bg-gray-100 rounded-2xl border-4 border-white shadow-2xl flex items-center justify-center relative overflow-hidden group">
                    {/* Mock UI Representation */}
                    <div className="absolute inset-0 bg-gradient-to-tr from-gray-100 to-white opacity-50" />
                    <div className="z-10 text-center p-8">
                        <div className="mb-4 inline-block p-4 bg-white rounded-full shadow-sm">
                            {title.includes('Register') ? <Smartphone className="h-8 w-8 text-primary" /> : <Shield className="h-8 w-8 text-primary" />}
                        </div>
                        <p className="font-mono text-xs text-gray-400 uppercase tracking-widest">Prototype UI Preview</p>
                        <p className="font-bold text-gray-700 mt-2">{imagePlaceholder}</p>
                    </div>
                </div>
            </motion.div>
        </div>
    );
}
