import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { Activity, Lock, Mail } from 'lucide-react';

const LoginPage = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = (e) => {
        e.preventDefault();
        if (login(email, password)) {
            // Login successful - Redirect logic is handled by the protected layout or manual nav here? 
            // Actually AuthContext just sets user. We should navigate based on role.
            // But we can just rely on the user state updating and us invoking navigate.
            // Let's get the user ID or role from the context *after* login? 
            // The login function in context is synchronous for mock.
            // We can check the role of the user *after* login returns true.
            // But context update might be async-ish in React batching. 
            // Better to just let the user log in and then look up the role from the mock data or return user from login.
            // I'll update AuthContext.login to return the user object or just navigate inside.

            // Since login is synchronous mock:
            const users = [
                { email: 'doctor@hospital.com', role: 'doctor' },
                { email: 'nurse@hospital.com', role: 'nurse' },
                { email: 'admin@hospital.com', role: 'admin' },
            ];
            const role = users.find(u => u.email === email)?.role;

            if (role === 'admin') navigate('/admin');
            else if (role === 'nurse') navigate('/nurse');
            else if (role === 'doctor') navigate('/doctor');
        } else {
            setError('Invalid credentials');
        }
    };

    return (
        <div className="min-h-screen bg-slate-900 flex items-center justify-center p-4">
            <div className="bg-slate-800 p-8 rounded-2xl shadow-2xl w-full max-w-md border border-slate-700">
                <div className="text-center mb-8">
                    <div className="bg-blue-600 w-16 h-16 rounded-2xl mx-auto flex items-center justify-center mb-4 shadow-lg shadow-blue-900/50">
                        <Activity className="h-8 w-8 text-white" />
                    </div>
                    <h1 className="text-2xl font-bold text-white tracking-tight">Welcome Back</h1>
                    <p className="text-slate-400 mt-2">Sign in to access your dashboard</p>
                </div>

                {error && (
                    <div className="bg-red-500/10 border border-red-500/20 text-red-400 px-4 py-3 rounded-lg mb-6 text-sm text-center">
                        {error}
                    </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                        <label className="block text-sm font-medium text-slate-300 mb-2">Email Address</label>
                        <div className="relative">
                            <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-500" />
                            <input
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="w-full bg-slate-900/50 border border-slate-700 text-white rounded-lg pl-10 pr-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all placeholder:text-slate-600"
                                placeholder="name@hospital.com"
                                required
                            />
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-slate-300 mb-2">Password</label>
                        <div className="relative">
                            <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-500" />
                            <input
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="w-full bg-slate-900/50 border border-slate-700 text-white rounded-lg pl-10 pr-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all placeholder:text-slate-600"
                                placeholder="••••••••"
                                required
                            />
                        </div>
                    </div>

                    <button
                        type="submit"
                        className="w-full bg-blue-600 hover:bg-blue-500 text-white font-semibold py-3 rounded-lg transition-all duration-200 transform hover:scale-[1.02] shadow-lg shadow-blue-900/20"
                    >
                        Sign In
                    </button>
                </form>

                <div className="mt-8 pt-6 border-t border-slate-700">
                    <p className="text-xs text-center text-slate-500 mb-4">Demo Credentials</p>
                    <div className="grid grid-cols-3 gap-2 text-xs text-slate-400 text-center">
                        <div className="bg-slate-900/50 p-2 rounded cursor-pointer hover:bg-slate-700 transition" onClick={() => { setEmail('admin@hospital.com'); setPassword('123'); }}>
                            Admin
                        </div>
                        <div className="bg-slate-900/50 p-2 rounded cursor-pointer hover:bg-slate-700 transition" onClick={() => { setEmail('nurse@hospital.com'); setPassword('123'); }}>
                            Nurse
                        </div>
                        <div className="bg-slate-900/50 p-2 rounded cursor-pointer hover:bg-slate-700 transition" onClick={() => { setEmail('doctor@hospital.com'); setPassword('123'); }}>
                            Doctor
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default LoginPage;
