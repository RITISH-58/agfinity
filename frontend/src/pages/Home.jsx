import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import WeatherCard from '../components/WeatherCard';
import PestRiskCard from '../components/PestRiskCard';
import FarmingAdvisorCard from '../components/FarmingAdvisorCard';
import { useTranslation } from 'react-i18next';

const Home = () => {
    const { t } = useTranslation();
    const [dashboardData, setDashboardData] = useState({
        weather: null,
        alerts: [],
        pestRisk: null,
        farmingAdvice: null
    });
    
    useEffect(() => {
        const fetchDashboardIntelligence = async () => {
            try {
                // Fetch Weather and Alerts
                const weatherRes = await fetch('http://localhost:8000/api/weather/current?location=Central Valley');
                const weather = await weatherRes.json();
                
                const alertsRes = await fetch('http://localhost:8000/api/weather/alerts?location=Central Valley');
                const alertsData = await alertsRes.json();
                
                // Fetch Pest Risk
                const pestRes = await fetch('http://localhost:8000/api/pest-risk', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        crop: 'Rice',
                        temperature: weather.temperature,
                        humidity: weather.humidity,
                        rainfall_mm: weather.rain_probability > 50 ? 25.0 : 0.0 
                    })
                });
                const pestRisk = await pestRes.json();

                // Fetch Farming Advice
                const adviceRes = await fetch('http://localhost:8000/api/farming-advice', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        crop: 'Rice',
                        soil_type: 'Clay Loam',
                        weather_conditions: weather
                    })
                });
                const farmingAdvice = await adviceRes.json();

                setDashboardData({
                    weather,
                    alerts: alertsData.alerts || [],
                    pestRisk,
                    farmingAdvice
                });

            } catch (error) {
                console.error("Failed to load dashboard intelligence", error);
            }
        };

        fetchDashboardIntelligence();
    }, []);

    return (
        <div className="pt-20 pb-10 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
            <div className="text-center mb-12">
                <h1 className="text-4xl md:text-5xl font-extrabold text-green-800 mb-4 animate-fade-in">
                    {t('home_title')} <span className="text-green-500">{t('home_title_highlight')}</span>
                </h1>
                <p className="text-lg text-gray-600 max-w-2xl mx-auto animate-slide-up">
                    {t('home_subtitle')}
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {/* Feature Cards */}
                <div className="glass p-6 rounded-2xl card-hover cursor-pointer border border-gray-100 bg-gradient-to-br from-blue-50 to-sky-50">
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="text-xl font-bold text-gray-800">{t('weather')}</h3>
                        <span className="bg-blue-100 text-blue-800 text-xs font-semibold px-2.5 py-0.5 rounded">{t('weather_live')}</span>
                    </div>
                    <p className="text-gray-600 mb-4">
                        {t('weather_desc')}
                    </p>
                    <Link to="/weather" className="text-blue-600 font-semibold hover:text-blue-800 flex items-center">
                        {t('view_weather')} →
                    </Link>
                </div>

                <div className="glass p-6 rounded-2xl card-hover cursor-pointer border border-gray-100 bg-gradient-to-br from-green-50 to-emerald-50">
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="text-xl font-bold text-gray-800">{t('crop_intel')}</h3>
                        <span className="bg-emerald-100 text-emerald-800 text-xs font-semibold px-2.5 py-0.5 rounded">{t('crop_ml')}</span>
                    </div>
                    <p className="text-gray-600 mb-4">
                        {t('crop_desc')}
                    </p>
                    <Link to="/crop-plan" className="text-green-600 font-semibold hover:text-green-800 flex items-center">
                        {t('create_crop_plan')} →
                    </Link>
                </div>

                <div className="glass p-6 rounded-2xl card-hover cursor-pointer border border-gray-100">
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="text-xl font-bold text-gray-800">{t('entrepreneur')}</h3>
                        <span className="bg-purple-100 text-purple-800 text-xs font-semibold px-2.5 py-0.5 rounded">Business</span>
                    </div>
                    <p className="text-gray-600 mb-4">
                        {t('discover_value')}
                    </p>
                    <Link to="/entrepreneur" className="text-green-600 font-semibold hover:text-green-800 flex items-center">
                        {t('explore_ideas')} →
                    </Link>
                </div>

                <div className="glass p-6 rounded-2xl card-hover cursor-pointer border border-gray-100 bg-gradient-to-br from-amber-50 to-orange-50">
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="text-xl font-bold text-gray-800">{t('schemes')}</h3>
                        <span className="bg-amber-100 text-amber-800 text-xs font-semibold px-2.5 py-0.5 rounded">Updated</span>
                    </div>
                    <p className="text-gray-600 mb-4">
                        {t('browse_schemes')}
                    </p>
                    <Link to="/schemes" className="text-amber-600 font-semibold hover:text-amber-800 flex items-center">
                        {t('view_schemes')} →
                    </Link>
                </div>
            </div>

            {/* Weather Intelligence Dashboard Section */}
            <div className="mt-16">
                <div className="flex justify-between items-end mb-6">
                    <div>
                        <h2 className="text-3xl font-extrabold text-gray-900 tracking-tight">{t('main_dashboard')}</h2>
                        <p className="text-gray-500 mt-1">{t('realtime_intel')}</p>
                    </div>
                    <Link to="/weather" className="hidden sm:inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-green-600 hover:bg-green-700">
                        {t('full_weather')}
                    </Link>
                </div>
                
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    <div className="lg:col-span-1 flex flex-col gap-6">
                        <WeatherCard weather={dashboardData.weather} />
                        <PestRiskCard riskData={dashboardData.pestRisk} />
                    </div>
                    
                    <div className="lg:col-span-2 flex flex-col gap-6">
                        {dashboardData.alerts.length > 0 && (
                            <div className="bg-red-50 border border-red-200 rounded-2xl p-6 shadow-sm">
                                <h3 className="text-red-800 font-bold text-lg mb-3">{t('critical_alerts')}</h3>
                                <ul className="space-y-2">
                                    {dashboardData.alerts.map((a, i) => (
                                        <li key={i} className="flex justify-between items-center text-sm text-red-700 bg-white/50 p-2 rounded-lg">
                                            <span><strong>{a.type}:</strong> {a.message}</span>
                                            <span className="opacity-70">{a.date}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        )}
                        <FarmingAdvisorCard adviceData={dashboardData.farmingAdvice} />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Home;
