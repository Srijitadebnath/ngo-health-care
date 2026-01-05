import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { Button, Input, Card } from '../../components/ui';
import { motion } from 'framer-motion';
import { HeartPulse } from 'lucide-react';

export function Login() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        try {
            await login(email, password);
            // Update redirect to new app structure
            navigate('/app/roles');
        } catch (err) {
            setError('Invalid credentials (try password: "password")');
        }
    };

    return (
        <div className="flex items-center justify-center min-h-screen bg-gray-50">
            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="w-full max-w-md px-4"
            >
                <Card className="shadow-xl border-t-4 border-t-primary">
                    <div className="text-center mb-8">
                        <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                            <HeartPulse className="h-8 w-8 text-primary" />
                        </div>
                        <h1 className="text-2xl font-bold text-gray-900">HealthConnect Login</h1>
                        <p className="text-gray-500 mt-2">Sign in to manage health camps</p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-4">
                        <Input
                            label="Email Address"
                            type="email"
                            placeholder="admin@ngo.org"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />
                        <Input
                            label="Password"
                            type="password"
                            placeholder="••••••••"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />

                        {error && (
                            <div className="p-3 bg-red-50 text-red-600 text-sm rounded-lg border border-red-100 flex items-center justify-center">
                                {error}
                            </div>
                        )}

                        <Button type="submit" className="w-full justify-center py-2.5 text-lg">
                            Sign In to Dashboard
                        </Button>

                        <p className="text-center text-sm text-gray-500 mt-4 cursor-pointer hover:text-primary" onClick={() => navigate('/')}>
                            &larr; Back to Home
                        </p>
                    </form>
                </Card>
            </motion.div>
        </div>
    );
}
