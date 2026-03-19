import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { User, Lock, Mail, Phone, MapPin, Loader2, Briefcase } from 'lucide-react';

const Signup = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        password: '',
        confirmPassword: '',
        state: '',
        district: '',
        role: 'farmer'
    });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        
        if (formData.password !== formData.confirmPassword) {
            setError("Passwords do not match!");
            return;
        }
        
        if (formData.password.length < 8) {
            setError("Password must be at least 8 characters long.");
            return;
        }
        
        setLoading(true);
        try {
            const response = await fetch('http://localhost:8000/api/auth/signup', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    email: formData.email,
                    password: formData.password,
                    name: formData.name,
                    phone: formData.phone,
                    state: formData.state,
                    district: formData.district,
                    role: formData.role
                }),
            });

            if (response.ok) {
                // Redirect user to login page with success message
                navigate('/login', { state: { message: 'Account created successfully. Please sign in.' } });
            } else {
                const data = await response.json();
                setError(data.detail || "Registration failed");
            }
        } catch (error) {
            console.error("Registration error:", error);
            setError("An network error occurred. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 relative">
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10 pointer-events-none">
                <div className="absolute -bottom-[10%] -right-[10%] w-[40%] h-[40%] rounded-full bg-green-300/20 blur-3xl"></div>
                <div className="absolute top-[10%] left-[10%] w-[30%] h-[30%] rounded-full bg-yellow-300/20 blur-3xl"></div>
            </div>

            <div className="max-w-2xl w-full space-y-8 glass p-10 rounded-3xl shadow-2xl animate-fade-in mt-10">
                <div className="text-center">
                    <h2 className="mt-2 text-3xl font-extrabold text-gray-900">
                        Create Farmer Account
                    </h2>
                    <p className="mt-2 text-sm text-gray-600">
                        Join the community of AgroNexus users and transform your business
                    </p>
                </div>
                
                {error && (
                    <div className="bg-red-50 border-l-4 border-red-500 p-4 mb-4 rounded-md">
                        <p className="text-red-700 text-sm font-medium">{error}</p>
                    </div>
                )}

                <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {/* Personal Details */}
                        <div className="space-y-4">
                            <h3 className="text-sm font-semibold text-gray-700 uppercase tracking-wider border-b pb-2">Personal Details</h3>
                            
                            <div className="relative">
                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                    <User className="h-5 w-5 text-gray-400" />
                                </div>
                                <input
                                    name="name" type="text" required
                                    className="appearance-none block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-green-500 focus:border-green-500 sm:text-sm bg-white/50 backdrop-blur-sm"
                                    placeholder="Full Name" value={formData.name} onChange={handleChange}
                                />
                            </div>
                            
                            <div className="relative">
                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                    <Mail className="h-5 w-5 text-gray-400" />
                                </div>
                                <input
                                    name="email" type="email" required
                                    className="appearance-none block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-green-500 focus:border-green-500 sm:text-sm bg-white/50 backdrop-blur-sm"
                                    placeholder="Email Address" value={formData.email} onChange={handleChange}
                                />
                            </div>
                            
                            <div className="relative">
                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                    <Phone className="h-5 w-5 text-gray-400" />
                                </div>
                                <input
                                    name="phone" type="tel" required pattern="[0-9]{10}"
                                    className="appearance-none block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-green-500 focus:border-green-500 sm:text-sm bg-white/50 backdrop-blur-sm"
                                    placeholder="Phone Number (10 digits)" value={formData.phone} onChange={handleChange}
                                />
                            </div>
                            
                            <div className="relative">
                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                    <Briefcase className="h-5 w-5 text-gray-400" />
                                </div>
                                <select
                                    name="role" required
                                    className="appearance-none block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-green-500 focus:border-green-500 sm:text-sm bg-white/50 backdrop-blur-sm text-gray-700"
                                    value={formData.role} onChange={handleChange}
                                >
                                    <option value="farmer">Farmer</option>
                                    <option value="agri_business">Agri-Business Owner</option>
                                    <option value="expert">Agricultural Expert</option>
                                </select>
                            </div>
                        </div>

                        {/* Location & Security */}
                        <div className="space-y-4">
                            <h3 className="text-sm font-semibold text-gray-700 uppercase tracking-wider border-b pb-2">Location & Security</h3>
                            
                            <div className="flex gap-3">
                                <div className="relative w-1/2">
                                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                        <MapPin className="h-5 w-5 text-gray-400" />
                                    </div>
                                    <input
                                        name="state" type="text" required
                                        className="appearance-none block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-green-500 focus:border-green-500 sm:text-sm bg-white/50 backdrop-blur-sm"
                                        placeholder="State" value={formData.state} onChange={handleChange}
                                    />
                                </div>
                                <div className="relative w-1/2">
                                    <input
                                        name="district" type="text" required
                                        className="appearance-none block w-full pr-3 pl-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-green-500 focus:border-green-500 sm:text-sm bg-white/50 backdrop-blur-sm"
                                        placeholder="District" value={formData.district} onChange={handleChange}
                                    />
                                </div>
                            </div>
                            
                            <div className="relative">
                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                    <Lock className="h-5 w-5 text-gray-400" />
                                </div>
                                <input
                                    name="password" type="password" required minLength={8}
                                    className="appearance-none block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-green-500 focus:border-green-500 sm:text-sm bg-white/50 backdrop-blur-sm"
                                    placeholder="Password (Min 8 chars)" value={formData.password} onChange={handleChange}
                                />
                            </div>
                            
                            <div className="relative">
                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                    <Lock className="h-5 w-5 text-gray-400" />
                                </div>
                                <input
                                    name="confirmPassword" type="password" required
                                    className="appearance-none block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-green-500 focus:border-green-500 sm:text-sm bg-white/50 backdrop-blur-sm"
                                    placeholder="Confirm Password" value={formData.confirmPassword} onChange={handleChange}
                                />
                            </div>
                        </div>
                    </div>

                    <div>
                        <button
                            type="submit"
                            disabled={loading}
                            className="group relative w-full flex justify-center py-3 px-4 border border-transparent text-sm font-bold rounded-xl text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 transition-all shadow-lg hover:scale-[1.01]"
                        >
                            {loading ? <Loader2 className="animate-spin h-5 w-5" /> : 'Create Account & Verify Phone'}
                        </button>
                    </div>
                </form>
                
                <div className="text-center mt-6 border-t pt-4">
                    <p className="text-sm text-gray-600">
                        Already have an account?{' '}
                        <Link to="/login" className="font-bold text-green-600 hover:text-green-700">
                            Sign in here
                        </Link>
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Signup;
