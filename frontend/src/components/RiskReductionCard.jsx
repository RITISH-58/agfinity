import React from 'react';
import { ShieldCheck, CheckCircle2, Sprout } from 'lucide-react';

const RiskReductionCard = ({ riskData }) => {
    if (!riskData || !riskData.recommended_companion_crops) return null;

    return (
        <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-2xl p-6 shadow-sm border border-indigo-100 hover:shadow-md transition-shadow h-full">
            <div className="flex items-center gap-3 mb-6">
                <div className="bg-indigo-100 p-2.5 rounded-xl text-indigo-700">
                    <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                    <h3 className="text-lg font-bold text-gray-800">Risk Reduction Core</h3>
                    <p className="text-xs text-indigo-600 font-medium">Diversify to minimize financial exposure</p>
                </div>
            </div>

            <div className="mb-6">
                <p className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-3">Suggested Companion Crops</p>
                <div className="flex flex-wrap gap-2">
                    {riskData.recommended_companion_crops.map((crop, idx) => (
                        <div key={idx} className="bg-white px-4 py-2 rounded-lg border border-indigo-100 font-semibold text-indigo-800 shadow-sm flex items-center gap-2">
                            <Sprout className="w-4 h-4 text-indigo-400" />
                            {crop}
                        </div>
                    ))}
                </div>
            </div>

            <div>
                 <p className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-3">Predicted Benefits</p>
                 <ul className="space-y-3">
                    {riskData.benefits.map((benefit, idx) => (
                        <li key={idx} className="flex gap-3 text-sm text-gray-700 items-start">
                            <CheckCircle2 className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                            <span className="leading-snug">{benefit}</span>
                        </li>
                    ))}
                 </ul>
            </div>
        </div>
    );
};

export default RiskReductionCard;
