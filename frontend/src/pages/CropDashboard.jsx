import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import {
    ChevronLeft, Calendar, MapPin, Ruler, Droplets, Loader2,
    Sprout, AlertTriangle, ShieldAlert, TrendingUp, BarChart3,
    Beaker, ShieldCheck, Bug, Thermometer, Wind, Cloud
} from 'lucide-react';
import YieldPredictionCard from '../components/YieldPredictionCard';
import FertilizerCard from '../components/FertilizerCard';
import RiskReductionCard from '../components/RiskReductionCard';
import WeatherCard from '../components/WeatherCard';
import PestRiskCard from '../components/PestRiskCard';
import MarketTrendCard from '../components/MarketTrendCard';
import { useTranslation } from 'react-i18next';

const CropDashboard = () => {
    const { t } = useTranslation();
    const { planId } = useParams();
    const { token } = useAuth();
    const [loading, setLoading] = useState(true);
    const [data, setData] = useState(null);
    const [error, setError] = useState('');

    useEffect(() => {
        const fetchDashboardData = async () => {
            try {
                const response = await fetch(`http://localhost:8000/api/crop-dashboard/${planId}`, {
                    headers: { 'Authorization': `Bearer ${token}` }
                });
                if (response.ok) {
                    setData(await response.json());
                } else {
                    const err = await response.json();
                    setError(err.detail || "Failed to load dashboard data");
                }
            } catch (e) {
                console.error("Dashboard fetch error:", e);
                setError("A network error occurred.");
            } finally {
                setLoading(false);
            }
        };
        if (token && planId) fetchDashboardData();
    }, [planId, token]);

    if (loading) {
        return (
            <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4">
                <Loader2 className="w-10 h-10 animate-spin text-green-600" />
                <p className="text-gray-500 font-medium animate-pulse">{t('running_ml')}</p>
            </div>
        );
    }

    if (error) {
        return (
            <div className="bg-red-50 text-red-600 p-6 rounded-2xl max-w-2xl mx-auto mt-10 text-center border border-red-100">
                <AlertTriangle className="w-12 h-12 mx-auto mb-4 opacity-80" />
                <p className="text-lg font-bold">{t('error_loading')}</p>
                <p className="text-sm mt-2 opacity-80">{error}</p>
                <Link to="/home" className="mt-6 inline-block bg-red-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-red-700 transition">{t('return_home')}</Link>
            </div>
        );
    }

    if (!data) return null;

    const { plan_details: plan, weather, weather_alerts, pest_risk, yield_prediction, fertilizer_recommendation, risk_reduction, market_trend } = data;

    const alertSeverity = (type) => {
        const t = (type || '').toLowerCase();
        if (t.includes('heavy') || t.includes('heat') || t.includes('storm') || t.includes('flood')) return 'high';
        if (t.includes('medium') || t.includes('frost')) return 'medium';
        return 'low';
    };

    const severityStyles = {
        high:   { border: 'border-l-red-500',    bg: 'bg-red-50',    text: 'text-red-700',    badge: 'bg-red-100 text-red-700' },
        medium: { border: 'border-l-amber-500',  bg: 'bg-amber-50',  text: 'text-amber-700',  badge: 'bg-amber-100 text-amber-700' },
        low:    { border: 'border-l-yellow-400',  bg: 'bg-yellow-50', text: 'text-yellow-700', badge: 'bg-yellow-100 text-yellow-700' },
    };

    return (
        <div className="animate-fade-in pb-10" style={{ minHeight: '100vh' }}>

            {/* ─────── HEADER BAR ─────── */}
            <div className="flex items-center justify-between flex-wrap gap-4 bg-white p-4 rounded-2xl border border-gray-100 shadow-sm mb-6">
                <div className="flex items-center gap-3">
                    <Link to="/crop-plan" className="p-2 hover:bg-gray-100 rounded-full transition text-gray-400 hover:text-gray-800">
                        <ChevronLeft className="w-6 h-6" />
                    </Link>
                    <div className="flex items-center gap-3">
                        <div className="bg-green-100 p-2.5 rounded-xl">
                            <Sprout className="w-6 h-6 text-green-700" />
                        </div>
                        <div>
                            <h1 className="text-xl font-black text-gray-800">{plan.crop_type} {t('intelligence')}</h1>
                            <p className="text-xs text-green-600 font-semibold">{t('plan_num')}{plan.plan_id}</p>
                        </div>
                    </div>
                </div>

                <div className="flex bg-white shadow-sm border border-gray-100 rounded-xl overflow-hidden divide-x divide-gray-100 text-xs">
                    <div className="px-3 py-2 flex items-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5 text-gray-400" />
                        <span className="font-semibold text-gray-700">{plan.location}</span>
                    </div>
                    <div className="px-3 py-2 flex items-center gap-1.5">
                        <Ruler className="w-3.5 h-3.5 text-gray-400" />
                        <span className="font-semibold text-gray-700">{plan.land_size} Acres</span>
                    </div>
                    <div className="px-3 py-2 flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5 text-gray-400" />
                        <span className="font-semibold text-gray-700">{t('sown')} {plan.sowing_date}</span>
                    </div>
                    <div className="px-3 py-2 flex items-center gap-1.5">
                        <Droplets className="w-3.5 h-3.5 text-gray-400" />
                        <span className="font-semibold text-gray-700 capitalize">{plan.water_availability} {t('water')}</span>
                    </div>
                </div>
            </div>

            {/* ─────── 3-COLUMN LAYOUT ─────── */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">

                {/* ══════ LEFT PANEL: ALERTS + WEATHER ══════ */}
                <div className="lg:col-span-3 space-y-4">

                    {/* Weather Summary */}
                    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                        <WeatherCard weather={weather} />
                    </div>

                    {/* Alert Panel */}
                    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4">
                        <h3 className="text-sm font-bold text-gray-800 mb-3 flex items-center gap-2">
                            <ShieldAlert className="w-4 h-4 text-red-500" />
                            {t('warning_alerts')}
                        </h3>
                        {(!weather_alerts || weather_alerts.length === 0) ? (
                            <div className="bg-green-50 text-green-700 text-xs p-3 rounded-lg border border-green-100">
                                <ShieldCheck className="w-4 h-4 inline mr-1" />
                                {t('safe_conditions')}
                            </div>
                        ) : (
                            <div className="space-y-2 max-h-[400px] overflow-y-auto pr-1">
                                {weather_alerts.map((alert, idx) => {
                                    const sev = alertSeverity(alert.type);
                                    const s = severityStyles[sev];
                                    return (
                                        <div key={idx} className={`${s.bg} border-l-4 ${s.border} p-3 rounded-lg`}>
                                            <div className="flex items-center gap-2 mb-1">
                                                <AlertTriangle className={`w-3.5 h-3.5 ${s.text}`} />
                                                <span className={`text-xs font-bold ${s.text}`}>{alert.type}</span>
                                                <span className={`text-[10px] px-1.5 py-0.5 rounded-full font-bold ${s.badge}`}>{sev.toUpperCase()}</span>
                                            </div>
                                            <p className={`text-xs ${s.text} opacity-80 mb-1`}>{alert.message || alert.recommendation}</p>
                                            {alert.recommendation && alert.message && (
                                                <p className="text-[11px] bg-white/60 p-1.5 rounded text-gray-600">
                                                    <strong>Action:</strong> {alert.recommendation}
                                                </p>
                                            )}
                                        </div>
                                    );
                                })}
                            </div>
                        )}
                    </div>
                </div>

                {/* ══════ CENTER PANEL: ANALYTICS ══════ */}
                <div className="lg:col-span-6 space-y-6">

                    {/* Row 1: Yield + Fertilizer */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <YieldPredictionCard yieldData={yield_prediction} />
                        <FertilizerCard fertilizerData={fertilizer_recommendation} />
                    </div>

                    {/* Row 2: Market Trend */}
                    <MarketTrendCard marketData={market_trend} cropType={plan.crop_type} />

                    {/* Row 3: Risk Reduction */}
                    <RiskReductionCard riskData={risk_reduction} />
                </div>

                {/* ══════ RIGHT PANEL: PEST RISK ══════ */}
                <div className="lg:col-span-3">
                    <div className="sticky top-28 space-y-4">
                        <PestRiskCard riskData={pest_risk} />

                        {/* Soil Summary Mini Card */}
                        {plan.soil_type && (
                            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4">
                                <h4 className="text-sm font-bold text-gray-700 mb-3 flex items-center gap-2">
                                    <BarChart3 className="w-4 h-4 text-green-600" />
                                    {t('soil_profile')}
                                </h4>
                                <div className="grid grid-cols-2 gap-2 text-xs">
                                    <div className="bg-gray-50 p-2.5 rounded-lg">
                                        <p className="text-gray-500 font-medium">{t('type')}</p>
                                        <p className="font-bold text-gray-800 capitalize">{plan.soil_type}</p>
                                    </div>
                                    <div className="bg-gray-50 p-2.5 rounded-lg">
                                        <p className="text-gray-500 font-medium">Season</p>
                                        <p className="font-bold text-gray-800 capitalize">{plan.season}</p>
                                    </div>
                                    {plan.nitrogen && (
                                        <div className="bg-blue-50 p-2.5 rounded-lg">
                                            <p className="text-blue-600 font-medium">N</p>
                                            <p className="font-bold text-gray-800">{plan.nitrogen}</p>
                                        </div>
                                    )}
                                    {plan.phosphorus && (
                                        <div className="bg-amber-50 p-2.5 rounded-lg">
                                            <p className="text-amber-600 font-medium">P</p>
                                            <p className="font-bold text-gray-800">{plan.phosphorus}</p>
                                        </div>
                                    )}
                                    {plan.potassium && (
                                        <div className="bg-green-50 p-2.5 rounded-lg">
                                            <p className="text-green-600 font-medium">K</p>
                                            <p className="font-bold text-gray-800">{plan.potassium}</p>
                                        </div>
                                    )}
                                    {plan.ph_level && (
                                        <div className="bg-purple-50 p-2.5 rounded-lg">
                                            <p className="text-purple-600 font-medium">pH</p>
                                            <p className="font-bold text-gray-800">{plan.ph_level}</p>
                                        </div>
                                    )}
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CropDashboard;
