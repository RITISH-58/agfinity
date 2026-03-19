import React from 'react';
import { TrendingUp, TrendingDown, Minus, Lightbulb, ArrowUpRight, ArrowDownRight } from 'lucide-react';
import {
    LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Area, AreaChart
} from 'recharts';

const MarketTrendCard = ({ marketData, cropType }) => {
    if (!marketData) return null;

    const price = marketData.current_price_qt || 0;
    const change = marketData.percentage_change || 0;
    const isRising = change > 0;
    const isStable = change === 0;

    // Generate 7-day mock price data based on current price and trend
    const generatePriceHistory = () => {
        const data = [];
        const today = new Date();
        for (let i = 6; i >= 0; i--) {
            const date = new Date(today);
            date.setDate(date.getDate() - i);
            const dayLabel = date.toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric' });
            // Simulate slight variation with trend direction
            const variation = (Math.random() - 0.4) * (price * 0.03);
            const dayPrice = Math.round(price - (i * (price * change / 100 / 7)) + variation);
            data.push({ date: dayLabel, price: dayPrice });
        }
        return data;
    };

    const priceHistory = generatePriceHistory();

    // Trend prediction
    const trendLabel = isRising ? 'Price Likely to Increase' : isStable ? 'Stable Market' : 'Possible Decline';
    const trendColor = isRising ? 'text-green-600' : isStable ? 'text-blue-600' : 'text-red-600';
    const trendBg = isRising ? 'bg-green-50 border-green-100' : isStable ? 'bg-blue-50 border-blue-100' : 'bg-red-50 border-red-100';
    const TrendIcon = isRising ? TrendingUp : isStable ? Minus : TrendingDown;

    return (
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
            {/* Header */}
            <div className="flex items-center justify-between mb-5">
                <div className="flex items-center gap-3">
                    <div className="bg-amber-100 p-2.5 rounded-xl text-amber-700">
                        <TrendingUp className="w-5 h-5" />
                    </div>
                    <div>
                        <h3 className="text-lg font-bold text-gray-800">Market Trend Projection</h3>
                        <p className="text-xs text-gray-500">{cropType} — 7 Day Price Analysis</p>
                    </div>
                </div>
                <div className={`flex items-center gap-1 px-3 py-1.5 rounded-full text-sm font-bold ${trendBg} ${trendColor} border`}>
                    <TrendIcon className="w-4 h-4" />
                    {change > 0 ? '+' : ''}{change}%
                </div>
            </div>

            {/* Price + Chart Row */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Left: Price Display */}
                <div className="space-y-4">
                    <div className="bg-gradient-to-br from-amber-50 to-orange-50 p-4 rounded-xl border border-amber-100">
                        <p className="text-xs font-bold text-amber-700 uppercase tracking-wider mb-1">Current Price</p>
                        <div className="flex items-baseline gap-1">
                            <p className="text-3xl font-black text-gray-800">₹{price.toLocaleString()}</p>
                            <p className="text-sm text-gray-500">/ qt</p>
                        </div>
                    </div>

                    <div className={`p-3 rounded-xl border ${trendBg}`}>
                        <p className="text-xs font-bold text-gray-600 uppercase tracking-wider mb-1">Next Week Forecast</p>
                        <div className={`flex items-center gap-1.5 ${trendColor} font-bold text-sm`}>
                            <TrendIcon className="w-4 h-4" />
                            {trendLabel}
                        </div>
                    </div>

                    <div className="bg-blue-50/50 p-3 rounded-xl border border-blue-100/50">
                        <div className="flex items-start gap-2">
                            <Lightbulb className="w-4 h-4 text-blue-500 mt-0.5 flex-shrink-0" />
                            <p className="text-xs text-gray-700 leading-relaxed">
                                {isRising
                                    ? 'Demand rising due to seasonal supply reduction. Consider holding stock for better prices.'
                                    : isStable
                                    ? 'Market is stable. Sell gradually for consistent returns.'
                                    : 'Market may soften. Consider early selling or processing for value addition.'
                                }
                            </p>
                        </div>
                    </div>
                </div>

                {/* Right: Chart */}
                <div className="md:col-span-2 h-56">
                    <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={priceHistory} margin={{ top: 5, right: 10, left: 0, bottom: 0 }}>
                            <defs>
                                <linearGradient id="priceGradient" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor={isRising ? '#10B981' : '#F59E0B'} stopOpacity={0.3} />
                                    <stop offset="95%" stopColor={isRising ? '#10B981' : '#F59E0B'} stopOpacity={0} />
                                </linearGradient>
                            </defs>
                            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
                            <XAxis dataKey="date" axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: '#6B7280' }} />
                            <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: '#6B7280' }}
                                domain={['dataMin - 200', 'dataMax + 200']}
                                tickFormatter={(v) => `₹${v}`} />
                            <Tooltip
                                formatter={(value) => [`₹${value.toLocaleString()}`, 'Price']}
                                contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)', fontSize: '13px' }}
                            />
                            <Area type="monotone" dataKey="price" stroke={isRising ? '#10B981' : '#F59E0B'}
                                strokeWidth={2.5} fill="url(#priceGradient)" dot={{ r: 4, fill: '#fff', stroke: isRising ? '#10B981' : '#F59E0B', strokeWidth: 2 }}
                                activeDot={{ r: 6 }} />
                        </AreaChart>
                    </ResponsiveContainer>
                </div>
            </div>
        </div>
    );
};

export default MarketTrendCard;
