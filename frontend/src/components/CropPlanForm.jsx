import React, { useState } from 'react';
import { Leaf, MapPin, Droplets, Calendar, Ruler, TrendingUp, Loader2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useTranslation } from 'react-i18next';

const CropPlanForm = () => {
    const { token } = useAuth();
    const { t } = useTranslation();
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    
    const [formData, setFormData] = useState({
        crop_type: '',
        soil_type: 'Loamy',
        season: 'Kharif',
        land_acres: '',
        water_source: 'Medium',
        location: '',
        sowing_date: ''
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        try {
            const response = await fetch('http://localhost:8000/api/crop-plans', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify({
                    ...formData,
                    land_acres: parseFloat(formData.land_acres)
                }),
            });

            if (response.ok) {
                const data = await response.json();
                navigate(`/crop-dashboard/${data.plan_id}`);
            } else {
                const data = await response.json();
                setError(data.detail || "Failed to create crop plan.");
            }
        } catch (error) {
            console.error("Error creating plan:", error);
            setError("Unable to create crop plan. Please check your inputs.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="bg-white/80 p-6 md:p-8 rounded-3xl shadow-lg border border-gray-100 max-w-3xl mx-auto backdrop-blur-md animate-fade-in relative overflow-hidden">
            {/* Background design elements */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-green-200/30 rounded-full blur-3xl -z-10 translate-x-1/2 -translate-y-1/2"></div>
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-yellow-200/30 rounded-full blur-3xl -z-10 -translate-x-1/2 translate-y-1/2"></div>
            
            <div className="flex items-center gap-3 mb-6 border-b pb-4">
                <div className="bg-green-100 p-3 rounded-xl text-green-700 shadow-inner">
                    <TrendingUp className="w-6 h-6" />
                </div>
                <div>
                    <h2 className="text-2xl font-bold text-gray-800">{t('new_crop_plan')}</h2>
                    <p className="text-gray-500 text-sm mt-1">{t('register_crop')}</p>
                </div>
            </div>

            {error && (
                <div className="mb-6 bg-red-50 text-red-600 p-4 rounded-xl text-sm font-semibold border border-red-100 flex items-center">
                    {error}
                </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Basic Crop Details */}
                    <div className="space-y-4">
                        <div className="relative">
                            <label className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1 block">{t('crop_type')}</label>
                            <div className="relative flex items-center">
                                <Leaf className="absolute left-3 w-5 h-5 text-gray-400" />
                                <input
                                    type="text" name="crop_type" required
                                    placeholder="e.g. Rice, Cotton, Wheat"
                                    className="w-full pl-10 pr-4 py-3 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-shadow outline-none"
                                    value={formData.crop_type} onChange={handleChange}
                                />
                            </div>
                        </div>

                        <div className="relative">
                            <label className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1 block">{t('soil_type')}</label>
                            <select
                                name="soil_type"
                                className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-shadow outline-none text-gray-700"
                                value={formData.soil_type} onChange={handleChange}
                            >
                                <option value="Loamy">Loamy (Balanced)</option>
                                <option value="Clay">Clay (Heavy)</option>
                                <option value="Sandy">Sandy (Light)</option>
                                <option value="Alluvial">Alluvial (River Basin)</option>
                                <option value="Black">Black (Regur)</option>
                                <option value="Red">Red Soil</option>
                            </select>
                        </div>

                        <div className="relative">
                            <label className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1 block">{t('planting_season')}</label>
                            <select
                                name="season"
                                className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-shadow outline-none text-gray-700"
                                value={formData.season} onChange={handleChange}
                            >
                                <option value="Kharif">Kharif (Monsoon)</option>
                                <option value="Rabi">Rabi (Winter)</option>
                                <option value="Summer">Zaid (Summer)</option>
                                <option value="Perennial">Perennial (Year-round)</option>
                            </select>
                        </div>
                    </div>

                    {/* Env Details */}
                    <div className="space-y-4">
                        <div className="relative">
                            <label className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1 block">{t('location')}</label>
                            <div className="relative flex items-center">
                                <MapPin className="absolute left-3 w-5 h-5 text-gray-400 z-10" />
                                <input
                                    type="text" name="location" required
                                    placeholder="City, State"
                                    className="w-full pl-10 pr-4 py-3 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-shadow outline-none relative z-0"
                                    value={formData.location} onChange={handleChange}
                                />
                            </div>
                        </div>

                        <div className="flex gap-4">
                            <div className="relative flex-1">
                                <label className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1 block">{t('land_acres')}</label>
                                <div className="relative flex items-center">
                                    <Ruler className="absolute left-2 w-5 h-5 text-gray-400" />
                                    <input
                                        type="number" step="0.1" min="0" name="land_acres" required
                                        placeholder="0.0"
                                        className="w-full pl-9 pr-3 py-3 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none"
                                        value={formData.land_acres} onChange={handleChange}
                                    />
                                </div>
                            </div>
                            
                            <div className="relative flex-1">
                                <label className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1 block">{t('sowing_date')}</label>
                                <div className="relative flex items-center">
                                    <Calendar className="absolute left-2 w-5 h-5 text-gray-400" />
                                    <input
                                        type="date" name="sowing_date" required
                                        className="w-full pl-9 pr-3 py-3 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-green-500 text-gray-600 outline-none"
                                        value={formData.sowing_date} onChange={handleChange}
                                    />
                                </div>
                            </div>
                        </div>

                        <div className="relative">
                            <label className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1 block">{t('water_source')}</label>
                            <div className="relative flex items-center">
                                <Droplets className="absolute left-3 w-5 h-5 text-blue-400 z-10" />
                                <select
                                    name="water_source"
                                    className="w-full pl-10 pr-4 py-3 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-shadow outline-none text-gray-700 relative z-0"
                                    value={formData.water_source} onChange={handleChange}
                                >
                                    <option value="High">High (Canal / Reliable Tube Well)</option>
                                    <option value="Medium">Medium (Seasonal Well)</option>
                                    <option value="Low">Low (Rainfed Only)</option>
                                </select>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="pt-4 border-t mt-4 flex justify-end">
                    <button
                        type="submit"
                        disabled={loading}
                        className="bg-green-600 hover:bg-green-700 text-white px-8 py-3.5 rounded-xl font-bold flex items-center gap-2 shadow-lg shadow-green-200 transition-all hover:-translate-y-0.5"
                    >
                        {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <TrendingUp className="w-5 h-5" />}
                        {t('generate_dashboard')}
                    </button>
                </div>
            </form>
        </div>
    );
};

export default CropPlanForm;
