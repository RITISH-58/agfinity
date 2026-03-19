import React from 'react';
import { Bug, ShieldCheck, AlertOctagon, Shield, Crosshair, Lightbulb } from 'lucide-react';

const PestRiskCard = ({ riskData }) => {
    if (!riskData) return <div className="p-6 bg-white rounded-2xl shadow-sm animate-pulse h-40">Loading pest risk...</div>;

    const level = (riskData.risk_level || 'low').toLowerCase();

    const styles = {
        high:   { bg: 'bg-red-50',    border: 'border-red-200',    text: 'text-red-700',    badge: 'bg-red-600',    bar: 'bg-red-500',    width: '100%',  icon: AlertOctagon },
        medium: { bg: 'bg-amber-50',  border: 'border-amber-200',  text: 'text-amber-700',  badge: 'bg-amber-500',  bar: 'bg-amber-400',  width: '60%',   icon: Shield },
        low:    { bg: 'bg-green-50',  border: 'border-green-200',  text: 'text-green-700',  badge: 'bg-green-500',  bar: 'bg-green-400',  width: '25%',   icon: ShieldCheck },
    };

    const s = styles[level] || styles.low;
    const RiskIcon = s.icon;

    return (
        <div className={`rounded-2xl shadow-sm border ${s.border} ${s.bg} overflow-hidden`}>
            {/* Header */}
            <div className="px-5 pt-5 pb-3">
                <div className="flex items-center justify-between mb-4">
                    <h3 className="text-sm font-bold text-gray-800 flex items-center gap-2">
                        <Bug className="w-4 h-4 text-gray-500" />
                        Pest Risk Intelligence
                    </h3>
                    <span className={`text-[11px] text-white px-2.5 py-1 rounded-full font-bold ${s.badge}`}>
                        {riskData.risk_level.toUpperCase()}
                    </span>
                </div>

                {/* Risk Level Bar */}
                <div className="mb-4">
                    <div className="flex justify-between text-xs mb-1">
                        <span className="text-gray-500 font-medium">Threat Level</span>
                        <span className={`font-bold ${s.text}`}>{riskData.risk_level}</span>
                    </div>
                    <div className="w-full bg-white/60 h-2 rounded-full overflow-hidden">
                        <div className={`h-full rounded-full ${s.bar} transition-all duration-1000`} style={{ width: s.width }}></div>
                    </div>
                </div>
            </div>

            {/* Sections */}
            <div className="px-5 pb-5 space-y-3">
                {/* Crop */}
                <div className="bg-white/60 p-3 rounded-xl">
                    <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-0.5">Crop Type</p>
                    <p className="text-sm font-bold text-gray-800 capitalize">{riskData.crop}</p>
                </div>

                {/* Identified Threat */}
                <div className="bg-white/60 p-3 rounded-xl">
                    <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-0.5">Identified Threat</p>
                    <div className="flex items-center gap-2">
                        <Crosshair className={`w-4 h-4 ${s.text}`} />
                        <p className="text-sm font-bold text-gray-800">{riskData.identified_pest}</p>
                    </div>
                </div>

                {/* AI Recommendation */}
                <div className="bg-white/60 p-3 rounded-xl">
                    <div className="flex items-start gap-2">
                        <Lightbulb className="w-4 h-4 text-blue-500 mt-0.5 flex-shrink-0" />
                        <div>
                            <p className="text-[10px] font-bold text-blue-700 uppercase tracking-widest mb-0.5">AI Recommendation</p>
                            <p className="text-xs text-gray-700 leading-relaxed">{riskData.recommendation}</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PestRiskCard;
