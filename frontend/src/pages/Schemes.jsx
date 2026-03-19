import React, { useState } from 'react';
import axios from 'axios';
import { useTranslation } from 'react-i18next';

const API_BASE = 'http://localhost:8000/api';

const Schemes = () => {
  const { t } = useTranslation();
  const [formData, setFormData] = useState({
    soil_type: 'black',
    nitrogen: 40.0,
    phosphorus: 30.0,
    potassium: 25.0,
    ph_level: 7.2,
    land_size: 3.5,
    water_availability: 'medium',
    state: 'Telangana',
    district: 'Warangal'
  });

  const [schemes, setSchemes] = useState([]);
  const [crops, setCrops] = useState([]);
  const [opportunities, setOpportunities] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [expandedScheme, setExpandedScheme] = useState(null);
  const [activeTab, setActiveTab] = useState('schemes');

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    const numericFields = ['nitrogen', 'phosphorus', 'potassium', 'ph_level', 'land_size'];
    setFormData(prev => ({
      ...prev,
      [name]: numericFields.includes(name) ? parseFloat(value) || 0 : value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setSchemes([]);
    setCrops([]);
    setOpportunities([]);
    setExpandedScheme(null);
    setActiveTab('schemes');

    try {
      // 1. Scheme Recommendation
      const schemePayload = {
        soil_type: formData.soil_type,
        land_size: formData.land_size,
        water_availability: formData.water_availability,
        state: formData.state,
        district: formData.district
      };
      const schemeRes = await axios.post(`${API_BASE}/scheme-recommendation`, schemePayload);
      setSchemes(schemeRes.data.recommended_schemes || []);

      // 2. Crop Recommendation
      const cropPayload = {
        soil_type: formData.soil_type,
        nitrogen: formData.nitrogen,
        phosphorus: formData.phosphorus,
        potassium: formData.potassium,
        ph_level: formData.ph_level,
        water_availability: formData.water_availability,
        state: formData.state
      };
      const cropRes = await axios.post(`${API_BASE}/crop-recommendation`, cropPayload);
      const recommendedCrops = cropRes.data.recommended_crops || [];
      setCrops(recommendedCrops);

      // 3. Entrepreneur Opportunities (uses crop names from step 2)
      if (recommendedCrops.length > 0) {
        const cropNames = recommendedCrops.map(c => c.crop_name);
        const entRes = await axios.post(`${API_BASE}/agro-entrepreneur-opportunities`, { recommended_crops: cropNames });
        setOpportunities(entRes.data.entrepreneur_opportunities || []);
      }
    } catch (err) {
      console.error("Error fetching recommendations:", err);
      setError("Failed to fetch recommendations. Please check if the backend is running.");
    } finally {
      setLoading(false);
    }
  };

  const toggleExpand = (index) => {
    setExpandedScheme(expandedScheme === index ? null : index);
  };

  const tabs = [
    { key: 'schemes', label: t('tab_schemes'), count: schemes.length },
    { key: 'crops', label: t('tab_crops'), count: crops.length },
    { key: 'entrepreneur', label: t('tab_opportunities'), count: opportunities.length }
  ];

  return (
    <div className="pt-24 min-h-screen bg-gray-50 flex flex-col items-center pb-12">
      <div className="w-full max-w-5xl bg-white shadow-xl rounded-2xl overflow-hidden mt-8 border border-green-100">
        <div className="bg-gradient-to-r from-green-600 to-green-500 p-8 text-white text-center">
          <h1 className="text-4xl font-extrabold tracking-tight mb-2">{t('engine_title')}</h1>
          <p className="text-green-100 text-lg">{t('engine_desc')}</p>
        </div>

        <div className="p-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <div className="flex flex-col">
                <label className="text-sm font-semibold text-gray-700 mb-1">{t('soil_type')}</label>
                <select name="soil_type" value={formData.soil_type} onChange={handleInputChange} className="p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all outline-none bg-gray-50 hover:bg-white text-gray-700 cursor-pointer">
                  <option value="black">Black Soil</option>
                  <option value="red">Red Soil</option>
                  <option value="alluvial">Alluvial Soil</option>
                  <option value="laterite">Laterite Soil</option>
                  <option value="desert">Desert/Sandy Soil</option>
                </select>
              </div>

              <div className="flex flex-col">
                <label className="text-sm font-semibold text-gray-700 mb-1">{t('land_size')}</label>
                <input type="number" step="0.1" name="land_size" value={formData.land_size} onChange={handleInputChange} className="p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 transition-all outline-none bg-gray-50" placeholder="e.g. 3.5"/>
              </div>

              <div className="flex flex-col">
                <label className="text-sm font-semibold text-gray-700 mb-1">{t('water_source')}</label>
                <select name="water_availability" value={formData.water_availability} onChange={handleInputChange} className="p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 hover:bg-white bg-gray-50 cursor-pointer">
                  <option value="good">Good (Irrigation)</option>
                  <option value="medium">Medium</option>
                  <option value="poor">Poor (Rainfed only)</option>
                </select>
              </div>

              <div className="flex flex-col">
                <label className="text-sm font-semibold text-gray-700 mb-1">{t('state')}</label>
                <select name="state" value={formData.state} onChange={handleInputChange} className="p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 hover:bg-white bg-gray-50 cursor-pointer">
                  <option value="Telangana">Telangana</option>
                  <option value="Andhra Pradesh">Andhra Pradesh</option>
                  <option value="Maharashtra">Maharashtra</option>
                  <option value="Karnataka">Karnataka</option>
                  <option value="Tamil Nadu">Tamil Nadu</option>
                  <option value="Madhya Pradesh">Madhya Pradesh</option>
                  <option value="Uttar Pradesh">Uttar Pradesh</option>
                  <option value="Punjab">Punjab</option>
                  <option value="Haryana">Haryana</option>
                  <option value="Rajasthan">Rajasthan</option>
                  <option value="Gujarat">Gujarat</option>
                  <option value="Odisha">Odisha</option>
                  <option value="West Bengal">West Bengal</option>
                  <option value="Bihar">Bihar</option>
                  <option value="Kerala">Kerala</option>
                </select>
              </div>

              <div className="flex flex-col">
                <label className="text-sm font-semibold text-gray-700 mb-1">{t('district')}</label>
                <input type="text" name="district" value={formData.district} onChange={handleInputChange} className="p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 bg-gray-50" />
              </div>

              <div className="flex flex-col">
                <label className="text-sm font-semibold text-gray-700 mb-1">{t('ph_level')}</label>
                <input type="number" step="0.1" name="ph_level" value={formData.ph_level} onChange={handleInputChange} className="p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 bg-gray-50" />
              </div>

              <div className="flex flex-col">
                <label className="text-sm font-semibold text-gray-700 mb-1">{t('nitrogen')}</label>
                <input type="number" name="nitrogen" value={formData.nitrogen} onChange={handleInputChange} className="p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 bg-gray-50" />
              </div>

              <div className="flex flex-col">
                <label className="text-sm font-semibold text-gray-700 mb-1">{t('phosphorus')}</label>
                <input type="number" name="phosphorus" value={formData.phosphorus} onChange={handleInputChange} className="p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 bg-gray-50" />
              </div>

              <div className="flex flex-col">
                <label className="text-sm font-semibold text-gray-700 mb-1">{t('potassium')}</label>
                <input type="number" name="potassium" value={formData.potassium} onChange={handleInputChange} className="p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 bg-gray-50" />
              </div>
            </div>

            <div className="mt-8 flex justify-center">
              <button type="submit" disabled={loading}
                className="bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-10 rounded-full shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all flex items-center gap-2 duration-300 disabled:opacity-50 disabled:cursor-not-allowed">
                {loading ? (
                  <>
                    <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    <span>{t('analyzing')}</span>
                  </>
                ) : (
                  <span>{t('get_recommendations')}</span>
                )}
              </button>
            </div>
          </form>

          {/* Results Section */}
          <div className="mt-10">
            {error && (
              <div className="p-4 bg-red-50 text-red-600 rounded-lg border border-red-200 shadow-sm">{error}</div>
            )}

            {!loading && !error && (schemes.length > 0 || crops.length > 0 || opportunities.length > 0) && (
              <div>
                {/* Tabs */}
                <div className="flex border-b border-gray-200 mb-6">
                  {tabs.map(tab => (
                    <button
                      key={tab.key}
                      onClick={() => setActiveTab(tab.key)}
                      className={`py-3 px-6 font-semibold text-sm transition-all border-b-2 ${
                        activeTab === tab.key
                          ? 'border-green-600 text-green-700'
                          : 'border-transparent text-gray-500 hover:text-gray-700'
                      }`}
                    >
                      {tab.label} ({tab.count})
                    </button>
                  ))}
                </div>

                {/* Schemes Tab */}
                {activeTab === 'schemes' && schemes.length > 0 && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    {schemes.map((scheme, index) => (
                      <div key={index} className="bg-white p-6 rounded-xl border-l-4 border-green-500 shadow-sm hover:shadow-md transition-shadow relative overflow-hidden group">
                        <div className="absolute top-0 right-0 p-4 opacity-10 transform scale-150 -translate-y-4 translate-x-4 group-hover:scale-110 transition-transform text-green-500">🌾</div>
                        
                        {/* Scheme Name */}
                        <h3 className="font-bold text-lg text-gray-800 mb-3 relative z-10">{scheme.name}</h3>
                        
                        {/* Benefit - Always Visible */}
                        <p className="text-sm text-gray-600 leading-relaxed mb-4 relative z-10">
                          <span className="font-semibold text-gray-700">{t('benefit')} </span>
                          {scheme.benefit || "N/A"}
                        </p>
                        
                        {/* Official Link - Always Visible */}
                        <div className="relative z-10">
                          {scheme.link ? (
                            <a
                              href={scheme.link}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 text-blue-600 hover:text-blue-800 font-semibold text-sm hover:underline transition-colors cursor-pointer"
                            >
                              {t('official_website')}
                              <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6" />
                                <polyline points="15 3 21 3 21 9" />
                                <line x1="10" y1="14" x2="21" y2="3" />
                              </svg>
                            </a>
                          ) : (
                            <span className="text-sm text-gray-400 italic">Official website not available.</span>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {/* Crops Tab */}
                {activeTab === 'crops' && crops.length > 0 && (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {crops.map((crop, index) => (
                      <div key={index} className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
                        <h3 className="font-bold text-lg text-gray-800 mb-2 capitalize">{crop.crop_name}</h3>
                        <div className="flex items-center gap-2">
                          <div className="w-full bg-gray-200 rounded-full h-2">
                            <div className="bg-green-500 h-2 rounded-full transition-all duration-500" style={{ width: `${crop.suitability_score}%` }}></div>
                          </div>
                          <span className="text-sm font-bold text-green-700">{crop.suitability_score}%</span>
                        </div>
                        <p className="text-xs text-gray-500 mt-1">{t('suitability_score')}</p>
                      </div>
                    ))}
                  </div>
                )}

                {/* Entrepreneur Tab */}
                {activeTab === 'entrepreneur' && opportunities.length > 0 && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {opportunities.map((opp, index) => (
                      <div key={index} className="bg-gradient-to-br from-yellow-50 to-orange-50 p-5 rounded-xl shadow-sm border border-yellow-200 hover:shadow-md transition-shadow">
                        <div className="flex items-center gap-2 mb-2">
                          <span className="text-2xl">💼</span>
                          <h3 className="font-bold text-lg text-gray-800">{opp.business_opportunity}</h3>
                        </div>
                        <p className="text-sm text-gray-600 mb-1"><strong>Crop:</strong> {opp.crop}</p>
                        <p className="text-sm text-gray-600 mb-1"><strong>{t('processing')}</strong> {opp.processing_idea}</p>
                        <p className="text-sm font-semibold text-green-700 mt-2">💰 {t('expected_profit')}: {opp.expected_profit_potential}</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Schemes;
