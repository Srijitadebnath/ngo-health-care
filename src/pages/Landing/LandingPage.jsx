import Hero from './components/Hero';
import StatsStrip from './components/StatsStrip';
import RoleFlow from './components/RoleFlow';
import WorkflowStep from './components/WorkflowStep';
import ImpactSection from './components/ImpactSection';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Activity, Globe, Heart } from 'lucide-react';
import { Button } from '../../components/ui';

export default function LandingPage() {
    const navigate = useNavigate();

    return (
        <div className="bg-white min-h-screen font-sans">
            {/* Navbar (Public) */}
            <nav className="fixed w-full z-50 bg-white/90 backdrop-blur-md border-b border-gray-100">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <div className="bg-primary/10 p-2.5 rounded-xl">
                            <Heart className="h-6 w-6 text-primary" fill="currentColor" />
                        </div>
                        <span className="text-2xl font-bold bg-gradient-to-r from-primary-dark to-primary bg-clip-text text-transparent">HealthConnect</span>
                    </div>
                    <div className="flex gap-4">
                        <Button variant="outline" onClick={() => navigate('/login')}>Login</Button>
                        <Button onClick={() => navigate('/login')}>View Live Demo</Button>
                    </div>
                </div>
            </nav>

            <main className="pt-20">
                <Hero />
                <StatsStrip />
                <RoleFlow />

                {/* Workflow Section */}
                <section className="py-24 bg-gray-50">
                    <div className="max-w-7xl mx-auto px-4 text-center mb-16">
                        <h2 className="text-3xl font-bold text-gray-900 mb-4">How It Works</h2>
                        <p className="text-gray-500 max-w-2xl mx-auto">A seamless digital workflow replacing fragmented manual records.</p>
                    </div>
                    <div className="space-y-24 max-w-5xl mx-auto px-4">
                        <WorkflowStep
                            step={1}
                            title="NGO Admin Plans Camp"
                            desc="Create camps, assign staff, and map locations using the dashboard."
                            imagePlaceholder="Admin Dashboard: Map View"
                        />
                        <WorkflowStep
                            step={2}
                            title="Volunteers Register"
                            desc="Field volunteers use mobile forms to register beneficiaries instantly."
                            imagePlaceholder="Mobile Form: Registration"
                            isReversed
                        />
                        <WorkflowStep
                            step={3}
                            title="Workers Vaccinate"
                            desc="Health workers update records and inventory in real-time."
                            imagePlaceholder="Tablet View: Patient Record"
                        />
                        <WorkflowStep
                            step={4}
                            title="Automated Reminders"
                            desc="System sends SMS/WhatsApp alerts for follow-ups automatically."
                            imagePlaceholder="Phone Notification: 'Vaccine Due Tomorrow'"
                            isReversed
                        />
                    </div>
                </section>

                <ImpactSection />

                {/* Final CTA */}
                <section className="py-24 bg-primary text-white text-center">
                    <h2 className="text-4xl font-bold mb-6">Ready to Transform Community Health?</h2>
                    <p className="text-primary-100 text-lg mb-8 max-w-2xl mx-auto">Experience the platform that bridges the gap between healthcare providers and remote communities.</p>
                    <div className="flex justify-center gap-4">
                        <button onClick={() => navigate('/login')} className="px-8 py-4 bg-white text-primary font-bold rounded-xl shadow-xl hover:bg-gray-50 transition-all text-lg flex items-center gap-2">
                            Explore Dashboard <ArrowRight className="h-5 w-5" />
                        </button>
                    </div>
                </section>
            </main>

            <footer className="bg-gray-900 text-gray-400 py-12 text-center">
                <p>© 2026 HealthConnect NGO Platform. All rights reserved.</p>
            </footer>
        </div>
    );
}
