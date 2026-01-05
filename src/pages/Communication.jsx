import { useState } from 'react';
import { Card, Button, Input } from '../components/ui';
import { MessageSquare, Send, CheckCircle } from 'lucide-react';

const TEMPLATES = [
    { id: 1, title: 'Vaccination Reminder', text: 'HealthConnect: Dear {name}, your 2nd dose is due tomorrow. Please visit Sector 14 Camp.' },
    { id: 2, title: 'Camp Announcement', text: 'HealthConnect: Free Health Camp on Jan 20 at {location}. Services: General Checkup, Child Vax.' },
    { id: 3, title: 'Missed Follow-up', text: 'HealthConnect: You missed your appointment yesterday. Please contact 9876543210 to reschedule.' },
];

export default function CommunicationModel() {
    const [selectedTemplate, setSelectedTemplate] = useState(TEMPLATES[0]);
    const [customText, setCustomText] = useState(TEMPLATES[0].text);
    const [sent, setSent] = useState(false);

    const handleTemplateClick = (t) => {
        setSelectedTemplate(t);
        setCustomText(t.text);
        setSent(false);
    };

    const handleSend = () => {
        setSent(true);
        setTimeout(() => setSent(false), 3000);
    };

    return (
        <div className="space-y-6">
            <header>
                <h1 className="text-2xl font-bold text-gray-900">Communication Center</h1>
                <p className="text-gray-500">Send alerts and reminders to beneficiaries via SMS/WhatsApp.</p>
            </header>

            <div className="grid md:grid-cols-3 gap-8">
                {/* Templates */}
                <Card className="col-span-1 border-none shadow-md bg-gray-50">
                    <h3 className="font-bold text-gray-800 mb-4 flex items-center gap-2">
                        <MessageSquare className="h-5 w-5" /> Templates
                    </h3>
                    <div className="space-y-3">
                        {TEMPLATES.map(t => (
                            <div
                                key={t.id}
                                onClick={() => handleTemplateClick(t)}
                                className={`p-3 rounded-lg border cursor-pointer transition-all ${selectedTemplate.id === t.id ? 'bg-white border-primary shadow-sm' : 'bg-transparent border-gray-200 hover:bg-white'}`}
                            >
                                <h4 className="font-semibold text-sm mb-1">{t.title}</h4>
                                <p className="text-xs text-gray-500 truncate">{t.text}</p>
                            </div>
                        ))}
                    </div>
                </Card>

                {/* Editor */}
                <Card className="col-span-2 md:col-span-2">
                    <h3 className="font-bold text-gray-800 mb-4">Message Preview</h3>

                    <div className="space-y-4">
                        <div className="bg-white border border-gray-200 rounded-xl p-6 min-h-[150px] relative">
                            <span className="absolute top-2 right-2 text-xs text-gray-400 bg-gray-100 px-2 py-0.5 rounded">SMS / WhatsApp</span>
                            <p className="text-gray-800 font-mono text-sm">{customText}</p>
                        </div>

                        <div className="flex gap-4">
                            <div className="flex-1">
                                <label className="text-xs font-semibold text-gray-500 mb-1 block">Language</label>
                                <select className="w-full px-3 py-2 border rounded-lg text-sm">
                                    <option>English</option>
                                    <option>Hindi</option>
                                    <option>Marathi</option>
                                    <option>Tamil</option>
                                </select>
                            </div>
                            <div className="flex-[2]">
                                <label className="text-xs font-semibold text-gray-500 mb-1 block">Recipients Filter</label>
                                <select className="w-full px-3 py-2 border rounded-lg text-sm">
                                    <option>All Low Coverage Areas (1,204 users)</option>
                                    <option>Due Tomorrow (45 users)</option>
                                    <option>Missed Appointments (12 users)</option>
                                </select>
                            </div>
                        </div>

                        <div className="pt-4 border-t border-gray-100 flex items-center justify-end gap-3">
                            {sent ? (
                                <span className="text-green-600 flex items-center gap-2 text-sm font-bold animate-pulse">
                                    <CheckCircle className="h-5 w-5" /> Sent Successfully!
                                </span>
                            ) : (
                                <Button onClick={handleSend} className="flex items-center gap-2 px-8">
                                    <Send className="h-4 w-4" /> Send Broadcast
                                </Button>
                            )}
                        </div>
                    </div>
                </Card>
            </div>
        </div>
    );
}
