import React from 'react';
import { Beaker, Info } from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts';

const FertilizerCard = ({ fertilizerData }) => {
    if (!fertilizerData) return null;

    const data = [
        { name: 'Nitrogen (N)', value: fertilizerData.nitrogen_kg_per_acre, color: '#3B82F6' },
        { name: 'Phosphorus (P)', value: fertilizerData.phosphorus_kg_per_acre, color: '#F59E0B' },
        { name: 'Potassium (K)', value: fertilizerData.potassium_kg_per_acre, color: '#10B981' },
    ];

    return (
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow flex flex-col h-full">
            <div className="flex items-center gap-3 mb-4">
                <div className="bg-blue-100 p-2.5 rounded-xl text-blue-700">
                    <Beaker className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-bold text-gray-800">Fertilizer Recommendation</h3>
            </div>

            <div className="relative" style={{ height: '220px' }}>
                <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                        <Pie
                            data={data}
                            cx="50%"
                            cy="45%"
                            innerRadius={55}
                            outerRadius={75}
                            paddingAngle={5}
                            dataKey="value"
                        >
                            {data.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={entry.color} />
                            ))}
                        </Pie>
                        <Tooltip 
                            formatter={(value) => [`${value} kg/acre`, 'Amount']}
                            contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                        />
                        <Legend verticalAlign="bottom" height={36} iconType="circle" />
                    </PieChart>
                </ResponsiveContainer>
                <div className="absolute inset-0 flex flex-col items-center pointer-events-none" style={{ top: '25%' }}>
                  <span className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">NPK Ratio</span>
                  <span className="text-lg font-black text-gray-800">
                    {Math.round(data[0].value/10)}:{Math.round(data[1].value/10)}:{Math.round(data[2].value/10)}
                  </span>
                </div>
            </div>

            <div className="mt-6 bg-blue-50/50 p-4 rounded-xl border border-blue-100/50">
                <div className="flex items-start gap-3">
                    <Info className="w-5 h-5 text-blue-500 mt-0.5 flex-shrink-0" />
                    <div>
                        <p className="text-xs font-bold text-blue-800 uppercase tracking-wider mb-1">AI Recommendation</p>
                        <p className="text-sm text-gray-700 leading-relaxed">{fertilizerData.advice}</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default FertilizerCard;
