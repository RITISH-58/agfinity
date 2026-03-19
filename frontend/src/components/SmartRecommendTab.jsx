import React, { useState } from 'react';
import {
  Search, Sprout, Droplets, Sun, Mountain, BadgeIndianRupee,
  TrendingUp, Target, Zap, Factory, Loader2, ShieldCheck,
  BarChart3, Flame, AlertTriangle, ChevronRight, Star, Filter
} from 'lucide-react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

const API = 'http://localhost:8000/api';

const SOIL_TYPES = ['Alluvial', 'Black Soil', 'Red Soil', 'Sandy', 'Clay', 'Loamy'];
const SEASONS = ['Kharif', 'Rabi', 'Summer'];
const WATER_OPTIONS = [
  { value: 'Low', label: 'Low (Rain dependent)', icon: '🌧️' },
  { value: 'Medium', label: 'Medium (Borewell)', icon: '💧' },
  { value: 'High', label: 'High (Canal/River)', icon: '🌊' },
];
const BUDGET_OPTIONS = [
  { value: 100000, label: '₹1 Lakh' },
  { value: 300000, label: '₹3 Lakhs' },
  { value: 500000, label: '₹5 Lakhs' },
  { value: 1000000, label: '₹10 Lakhs' },
  { value: 2000000, label: '₹20 Lakhs' },
  { value: 5000000, label: '₹50 Lakhs' },
];

const POPULAR_PRODUCTS = [
  'Milk', 'Rice', 'Wheat', 'Turmeric', 'Potato', 'Tomato', 'Honey',
  'Mushroom', 'Maize', 'Banana', 'Mango', 'Coconut', 'Coffee', 'Tea',
  'Groundnut', 'Soybean', 'Chili', 'Onion', 'Sugarcane', 'Cotton',
  'Ginger', 'Garlic', 'Millets', 'Pulses', 'Mustard',
];

const RISK_COLORS = {
  Low: 'bg-green-100 text-green-700 border-green-200',
  Medium: 'bg-amber-100 text-amber-700 border-amber-200',
  High: 'bg-red-100 text-red-700 border-red-200',
};
const DEMAND_COLORS = {
  'Very High': 'bg-red-100 text-red-700',
  High: 'bg-orange-100 text-orange-700',
  Medium: 'bg-blue-100 text-blue-700',
  Low: 'bg-gray-100 text-gray-600',
};

const SmartRecommendTab = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [product, setProduct] = useState('');
  const [soilType, setSoilType] = useState('');
  const [landSize, setLandSize] = useState('');
  const [season, setSeason] = useState('');
  const [water, setWater] = useState('');
  const [budget, setBudget] = useState('');
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState(null);
  const [showForm, setShowForm] = useState(true);

  const handleRecommend = async () => {
    if (!product.trim()) return;
    setLoading(true);
    try {
      const { data } = await axios.post(`${API}/venture/entrepreneur/recommend`, {
        product: product.trim(),
        soil_type: soilType || null,
        land_size: landSize ? parseFloat(landSize) : null,
        season: season || null,
        water: water || null,
        budget: budget ? parseFloat(budget) : null,
      });
      setResults(data);
      setShowForm(false);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const resetSearch = () => {
    setResults(null);
    setShowForm(true);
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      {showForm && (
        <>
          {/* Product Input */}
          <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100">
            <div className="flex items-center gap-2 mb-4">
              <Sprout size={20} className="text-green-500" />
              <span className="text-sm font-bold text-gray-500 uppercase tracking-wider">What do you produce?</span>
            </div>
            <input
              type="text"
              placeholder={t('search_product') + "..."}
              className="w-full px-5 py-4 bg-gray-50 border-2 border-gray-200 rounded-2xl focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none text-lg font-medium"
              value={product}
              onChange={(e) => setProduct(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleRecommend()}
            />
            <div className="flex flex-wrap gap-2 mt-3">
              {POPULAR_PRODUCTS.map(p => (
                <button key={p} onClick={() => setProduct(p)}
                  className={`px-3 py-1.5 rounded-full text-xs font-bold transition-all border ${
                    product === p
                      ? 'bg-green-600 text-white border-green-600'
                      : 'bg-gray-50 text-gray-500 border-gray-200 hover:border-green-300 hover:text-green-600'
                  }`}>
                  {p}
                </button>
              ))}
            </div>
          </div>

          {/* Farm Details */}
          <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100">
            <div className="flex items-center gap-2 mb-5">
              <Mountain size={20} className="text-green-500" />
              <span className="text-sm font-bold text-gray-500 uppercase tracking-wider">{t('farm_details')}</span>
              <span className="text-xs text-gray-400 ml-2">(Optional — helps refine recommendations)</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Soil Type */}
              <div>
                <label className="text-xs font-bold text-gray-500 uppercase tracking-wider block mb-2">{t('soil_type')}</label>
                <div className="grid grid-cols-3 gap-2">
                  {SOIL_TYPES.map(s => (
                    <button key={s} onClick={() => setSoilType(soilType === s ? '' : s)}
                      className={`p-2.5 rounded-xl text-xs font-bold transition-all border ${
                        soilType === s ? 'bg-green-600 text-white border-green-600 shadow-md' : 'bg-gray-50 text-gray-600 border-gray-200 hover:border-green-300'
                      }`}>{s}</button>
                  ))}
                </div>
              </div>

              {/* Land Size */}
              <div>
                <label className="text-xs font-bold text-gray-500 uppercase tracking-wider block mb-2">{t('land_size')} (Acres)</label>
                <input type="number" placeholder="e.g., 5" value={landSize}
                  onChange={(e) => setLandSize(e.target.value)}
                  className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-green-500 outline-none" />
              </div>

              {/* Season */}
              <div>
                <label className="text-xs font-bold text-gray-500 uppercase tracking-wider block mb-2">{t('season')}</label>
                <div className="flex gap-2">
                  {SEASONS.map(s => (
                    <button key={s} onClick={() => setSeason(season === s ? '' : s)}
                      className={`flex-1 p-2.5 rounded-xl text-xs font-bold transition-all border ${
                        season === s ? 'bg-green-600 text-white border-green-600 shadow-md' : 'bg-gray-50 text-gray-600 border-gray-200 hover:border-green-300'
                      }`}>
                      <Sun size={12} className="inline mr-1" />{s}
                    </button>
                  ))}
                </div>
              </div>

              {/* Water */}
              <div>
                <label className="text-xs font-bold text-gray-500 uppercase tracking-wider block mb-2">Water Availability</label>
                <div className="grid grid-cols-3 gap-2">
                  {WATER_OPTIONS.map(w => (
                    <button key={w.value} onClick={() => setWater(water === w.value ? '' : w.value)}
                      className={`p-2.5 rounded-xl text-xs font-bold transition-all border text-center ${
                        water === w.value ? 'bg-green-600 text-white border-green-600 shadow-md' : 'bg-gray-50 text-gray-600 border-gray-200 hover:border-green-300'
                      }`}>
                      <span className="text-sm">{w.icon}</span> {w.value}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Budget */}
            <div className="mt-5">
              <label className="text-xs font-bold text-gray-500 uppercase tracking-wider block mb-2">{t('budget')}</label>
              <div className="flex flex-wrap gap-2">
                {BUDGET_OPTIONS.map(b => (
                  <button key={b.value} onClick={() => setBudget(budget == b.value ? '' : b.value)}
                    className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all border ${
                      budget == b.value ? 'bg-green-600 text-white border-green-600 shadow-md' : 'bg-gray-50 text-gray-600 border-gray-200 hover:border-green-300'
                    }`}>
                    <BadgeIndianRupee size={12} className="inline mr-1" />{b.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Submit Button */}
          <button
            onClick={handleRecommend}
            disabled={loading || !product.trim()}
            className="w-full py-4 bg-gradient-to-r from-green-600 via-emerald-600 to-teal-600 text-white rounded-2xl font-bold text-lg shadow-lg hover:shadow-xl transition-all disabled:opacity-50 flex items-center justify-center gap-3"
          >
            {loading ? (
              <><Loader2 size={22} className="animate-spin" /> Analyzing your farm & generating recommendations...</>
            ) : (
              <><Zap size={22} /> Get Smart Business Recommendations</>
            )}
          </button>
        </>
      )}

      {/* Results */}
      {results && !showForm && (
        <div className="space-y-6">
          {/* Header */}
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 className="text-2xl font-black text-gray-800">
                🚀 Recommended for <span className="text-green-600">{product}</span>
              </h2>
              <p className="text-gray-500 text-sm mt-1">
                Found <span className="font-bold text-green-600">{results.total}</span> profitable business opportunities
                {results.total_generated > results.total && ` (from ${results.total_generated} generated)`}
              </p>
            </div>
            <button onClick={resetSearch}
              className="bg-gray-100 text-gray-600 font-bold px-5 py-2.5 rounded-xl hover:bg-gray-200 transition-colors text-sm">
              ← New Search
            </button>
          </div>

          {/* Filter Info */}
          {(results.filters_applied?.length > 0 || results.filters_relaxed?.length > 0) && (
            <div className="flex flex-wrap gap-2 items-center">
              <Filter size={14} className="text-gray-400" />
              {results.filters_applied?.map((f, i) => (
                <span key={i} className="text-xs bg-green-50 text-green-700 px-2.5 py-1 rounded-full font-medium border border-green-100">
                  ✓ {f.type}: {f.value}
                </span>
              ))}
              {results.filters_relaxed?.map((f, i) => (
                <span key={i} className="text-xs bg-amber-50 text-amber-600 px-2.5 py-1 rounded-full font-medium border border-amber-100">
                  ↩ {f} relaxed
                </span>
              ))}
            </div>
          )}

          {/* Recommendation Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {results.recommendations?.map((biz, i) => (
              <div 
                key={i} 
                onClick={() => navigate(`/business-details/${biz.id}`)}
                className="bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-xl hover:border-green-200 hover:-translate-y-1 hover:scale-[1.01] cursor-pointer transition-all duration-300 group"
              >
                {/* Image */}
                <div className="h-40 bg-gradient-to-br from-green-100 via-emerald-50 to-teal-100 relative overflow-hidden">
                  <img
                    src={biz.image}
                    alt={biz.name}
                    className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity"
                    onError={(e) => { e.target.style.display = 'none'; }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                  {/* Score Badge */}
                  <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm px-2.5 py-1 rounded-full shadow-sm">
                    <span className="text-xs font-black text-green-700">⚡ {biz.score}</span>
                  </div>
                  {/* Rank Badge */}
                  <div className="absolute top-3 left-3 bg-green-600 text-white w-8 h-8 rounded-full flex items-center justify-center font-black text-sm shadow-lg">
                    #{i + 1}
                  </div>
                  <div className="absolute bottom-3 left-3 right-3 flex justify-between items-end">
                    <h3 className="text-white font-bold text-lg drop-shadow-lg leading-tight w-4/5">{biz.name}</h3>
                    <div className="w-8 h-8 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-all translate-x-2 group-hover:translate-x-0">
                      <ChevronRight size={18} />
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div className="p-5 space-y-3">
                  {/* Badges */}
                  <div className="flex flex-wrap gap-1.5">
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${DEMAND_COLORS[biz.demand] || 'bg-gray-100 text-gray-600'}`}>
                      {biz.demand} Demand
                    </span>
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${RISK_COLORS[biz.risk] || ''}`}>
                      {biz.risk} Risk
                    </span>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-purple-50 text-purple-600">
                      {biz.category}
                    </span>
                  </div>

                  {/* Metrics Grid */}
                  <div className="grid grid-cols-2 gap-2">
                    <div className="bg-green-50 p-2.5 rounded-xl border border-green-100">
                      <p className="text-[9px] text-gray-500 font-bold uppercase flex items-center gap-1">
                        <BadgeIndianRupee size={10} /> Investment
                      </p>
                      <p className="font-bold text-sm text-gray-800">{biz.investment_range}</p>
                    </div>
                    <div className="bg-blue-50 p-2.5 rounded-xl border border-blue-100">
                      <p className="text-[9px] text-gray-500 font-bold uppercase flex items-center gap-1">
                        <TrendingUp size={10} /> ROI
                      </p>
                      <p className="font-bold text-sm text-gray-800">{biz.roi}</p>
                    </div>
                    <div className="bg-emerald-50 p-2.5 rounded-xl border border-emerald-100">
                      <p className="text-[9px] text-gray-500 font-bold uppercase flex items-center gap-1">
                        <BarChart3 size={10} /> Monthly Income
                      </p>
                      <p className="font-bold text-sm text-gray-800">{biz.monthly_income}</p>
                    </div>
                    <div className="bg-purple-50 p-2.5 rounded-xl border border-purple-100">
                      <p className="text-[9px] text-gray-500 font-bold uppercase flex items-center gap-1">
                        <Target size={10} /> Margin
                      </p>
                      <p className="font-bold text-sm text-gray-800">{biz.profit_margin}</p>
                    </div>
                  </div>

                  {/* Score Bar */}
                  <div>
                    <div className="flex justify-between text-[10px] text-gray-500 mb-1">
                      <span>Relevance Score</span>
                      <span className="font-bold text-green-600">{biz.score}/100</span>
                    </div>
                    <div className="w-full bg-gray-100 rounded-full h-2">
                      <div
                        className="bg-gradient-to-r from-green-500 to-emerald-400 h-2 rounded-full transition-all duration-500"
                        style={{ width: `${Math.min(biz.score, 100)}%` }}
                      />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {results.recommendations?.length === 0 && (
            <div className="bg-white rounded-3xl p-12 text-center border border-gray-100">
              <Sprout size={48} className="mx-auto mb-4 text-gray-300" />
              <p className="text-xl font-medium text-gray-400">No matching ventures found</p>
              <p className="text-sm text-gray-400 mt-2">Try a different product or adjust your filters</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default SmartRecommendTab;
