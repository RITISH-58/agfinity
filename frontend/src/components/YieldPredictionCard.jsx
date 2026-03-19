import React from 'react';
import { Sprout, AlertTriangle, TrendingUp, CheckCircle, Lightbulb } from 'lucide-react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from 'recharts';

const YieldPredictionCard = ({ yieldData }) => {
    if (!yieldData) return null;

    // Simple visual mapping comparing this crop vs an average arbitrary baseline
    const chartData = [
        { name: 'Avg Regional', yield: yieldData.expected_yield_per_acre * 0.85 },
        { name: 'Your Farm', yield: yieldData.expected_yield_per_acre },
        { name: 'Optimal', yield: yieldData.expected_yield_per_acre * 1.15 }
    ];

    return (
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
            <div className="flex items-center gap-3 mb-6">
                <div className="bg-green-100 p-2.5 rounded-xl text-green-700">
                    <TrendingUp className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-bold text-gray-800">Yield Intelligence</h3>
            </div>

            <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="bg-gray-50 p-4 rounded-xl border border-gray-100">
                    <p className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Per Acre Expected</p>
                    <p className="text-2xl font-black text-gray-800">{yieldData.expected_yield_per_acre}</p>
                    <p className="text-sm text-gray-500">{yieldData.unit}</p>
                </div>
                <div className="bg-green-50 p-4 rounded-xl border border-green-100">
                    <p className="text-xs font-bold text-green-700 uppercase tracking-wider mb-1">Total Harvest</p>
                    <p className="text-2xl font-black text-green-700">{yieldData.total_expected_yield}</p>
                    <p className="text-sm text-green-600">{yieldData.unit}</p>
                </div>
            </div>

            <div className="h-48 w-full mt-4">
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
                        <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#6B7280' }} />
                        <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#6B7280' }} />
                        <Tooltip
                            cursor={{ fill: '#F3F4F6' }}
                            contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                        />
                        <Bar dataKey="yield" fill="#10B981" radius={[4, 4, 0, 0]} barSize={40} />
                    </BarChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
};

export default YieldPredictionCard;
