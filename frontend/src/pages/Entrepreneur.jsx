import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Sprout, Users, Trophy, Lightbulb, Zap } from 'lucide-react';
import BuyerFinderTab from '../components/BuyerFinderTab';
import SuccessStoriesTab from '../components/SuccessStoriesTab';
import SmartRecommendTab from '../components/SmartRecommendTab';

const Entrepreneur = () => {
  const { t } = useTranslation();
  const [activeTab, setActiveTab] = useState('smart');

  const TABS = [
    { id: 'smart', label: t('recommendations'), icon: Zap, desc: 'AI-powered dynamic business recommendations' },
    { id: 'buyers', label: t('buyer_finder'), icon: Users, desc: 'Find buyers across India' },
    { id: 'stories', label: t('success_stories'), icon: Trophy, desc: 'Learn from real farmer entrepreneurs' },
  ];



  return (
    <div className="max-w-7xl mx-auto pt-24 pb-12 px-4">
      {/* Hero Header */}
      <div className="text-center mb-8">
        <h1 className="text-4xl md:text-5xl font-black text-gray-800 mb-4 tracking-tight">
          Smart Agri <span className="text-green-600">Venture Planner</span>
        </h1>
        <p className="text-gray-600 text-lg max-w-2xl mx-auto">
          Convert your farm resources into profitable businesses with intelligent, data-driven recommendations.
        </p>
      </div>

      {/* Tab Navigation */}
      <div className="flex flex-wrap justify-center gap-3 mb-8">
        {TABS.map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex items-center gap-2 px-6 py-3 rounded-2xl font-bold text-sm transition-all ${
              activeTab === tab.id
                ? 'bg-green-600 text-white shadow-lg shadow-green-600/20'
                : 'bg-white text-gray-600 border border-gray-200 hover:border-green-300 hover:text-green-600'
            }`}
          >
            <tab.icon size={18} /> {tab.label}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      {activeTab === 'smart' && <SmartRecommendTab />}
      {activeTab === 'buyers' && <BuyerFinderTab />}
      {activeTab === 'stories' && <SuccessStoriesTab />}
    </div>
  );
};

export default Entrepreneur;
