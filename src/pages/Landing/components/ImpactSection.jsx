import { Card } from '../../../components/ui';

export default function ImpactSection() {
    return (
        <section className="py-24 bg-white">
            <div className="max-w-7xl mx-auto px-4">
                <h2 className="text-3xl font-bold text-gray-900 text-center mb-16">Real World Impact</h2>

                <div className="grid md:grid-cols-2 gap-8">
                    <Card className="bg-red-50/50 border-red-100 p-8">
                        <h3 className="text-xl font-bold text-red-800 mb-6">Before: Manual & Fragmented</h3>
                        <ul className="space-y-4">
                            {[
                                'Paper records lost or damaged',
                                'No way to track zero-dose children',
                                'Beneficiaries forget follow-up dates',
                                'NGOs lack real-time data'
                            ].map((item, i) => (
                                <li key={i} className="flex items-center gap-3 text-gray-700">
                                    <span className="w-2 h-2 rounded-full bg-red-400" />
                                    {item}
                                </li>
                            ))}
                        </ul>
                    </Card>

                    <Card className="bg-primary/5 border-primary/20 p-8">
                        <h3 className="text-xl font-bold text-primary mb-6">After: Digital & Unified</h3>
                        <ul className="space-y-4">
                            {[
                                'Secure, cloud-based health records',
                                'Automated alerts for high-risk cases',
                                'SMS reminders reduce dropouts',
                                'Instant analytics for better planning'
                            ].map((item, i) => (
                                <li key={i} className="flex items-center gap-3 text-gray-700">
                                    <span className="w-2 h-2 rounded-full bg-primary" />
                                    {item}
                                </li>
                            ))}
                        </ul>
                    </Card>
                </div>

                <div className="mt-16 text-center">
                    <blockquote className="text-2xl font-medium text-gray-900 italic max-w-4xl mx-auto leading-loose">
                        "From fragmented records to <span className="text-primary not-italic bg-primary/10 px-2 py-1 rounded">real-time community health impact</span>. This platform changes how we deliver care."
                    </blockquote>
                </div>
            </div>
        </section>
    );
}
