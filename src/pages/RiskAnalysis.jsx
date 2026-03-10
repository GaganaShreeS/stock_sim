import React, { useState, useEffect } from 'react';
import { Shield, AlertTriangle, Activity, BarChart3, Info } from 'lucide-react';
import RiskCharts from '../components/RiskCharts';
import { getRiskAnalysis } from '../services/api';

const RiskAnalysis = () => {
  const [riskData, setRiskData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchRisk = async () => {
      const data = await getRiskAnalysis();
      setRiskData(data);
      setLoading(false);
    };
    fetchRisk();
  }, []);

  const volatilityData = [
    { name: 'Mon', value: 20 },
    { name: 'Tue', value: 35 },
    { name: 'Wed', value: 45 },
    { name: 'Thu', value: 40 },
    { name: 'Fri', value: 85 },
    { name: 'Sat', value: 60 },
    { name: 'Sun', value: 50 },
  ];

  if (loading) return <div className="p-8 text-slate-500">Loading risk analysis...</div>;

  return (
    <div className="p-4 lg:p-8 space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Risk Engine</h2>
          <p className="text-slate-500">Advanced risk metrics and exposure analysis.</p>
        </div>
        <div className="flex items-center gap-2 px-4 py-2 bg-amber-50 dark:bg-amber-900/20 text-amber-600 dark:text-amber-400 rounded-xl border border-amber-100 dark:border-amber-900/30">
          <AlertTriangle size={18} />
          <span className="text-sm font-bold uppercase tracking-wider">Moderate Risk Level</span>
        </div>
      </div>

      {/* Risk Score Gauge Placeholder */}
      <div className="bg-white dark:bg-slate-900 p-8 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col items-center text-center">
        <div className="relative w-48 h-48 flex items-center justify-center mb-6">
          <svg className="w-full h-full transform -rotate-90">
            <circle 
              cx="96" cy="96" r="80" 
              className="stroke-slate-100 dark:stroke-slate-800 fill-none" 
              strokeWidth="12" 
            />
            <circle 
              cx="96" cy="96" r="80" 
              className="stroke-blue-600 fill-none" 
              strokeWidth="12" 
              strokeDasharray="502.6" 
              strokeDashoffset={502.6 * (1 - riskData.riskScore / 100)}
              strokeLinecap="round"
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-5xl font-black text-slate-900 dark:text-white">{riskData.riskScore}</span>
            <span className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mt-1">Moderate</span>
          </div>
        </div>
        <h3 className="text-xl font-bold text-slate-900 dark:text-white">Portfolio Risk Index</h3>
        <p className="text-slate-500 text-sm max-w-md mt-2">
          Your portfolio risk is currently within acceptable parameters. Consider diversifying your tech exposure to lower volatility.
        </p>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-blue-100 dark:bg-blue-900/30 rounded-lg text-blue-600">
                <Activity size={20} />
              </div>
              <span className="font-bold text-slate-900 dark:text-white">Exposure</span>
            </div>
            <span className="text-2xl font-black text-slate-900 dark:text-white">{riskData.exposure}%</span>
          </div>
          <div className="w-full h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
            <div className="bg-blue-600 h-full" style={{ width: `${riskData.exposure}%` }}></div>
          </div>
          <p className="text-xs text-slate-400 mt-3 font-medium flex items-center gap-1">
            <Info size={12} /> Target exposure: 75%
          </p>
        </div>

        <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-rose-100 dark:bg-rose-900/30 rounded-lg text-rose-600">
                <BarChart3 size={20} />
              </div>
              <span className="font-bold text-slate-900 dark:text-white">Max Drawdown</span>
            </div>
            <span className="text-2xl font-black text-slate-900 dark:text-white">{riskData.maxDrawdown}%</span>
          </div>
          <div className="w-full h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
            <div className="bg-rose-500 h-full" style={{ width: `${riskData.maxDrawdown * 3}%` }}></div>
          </div>
          <p className="text-xs text-slate-400 mt-3 font-medium flex items-center gap-1">
            <Info size={12} /> Historical peak-to-trough decline
          </p>
        </div>
      </div>

      {/* Charts Section */}
      <RiskCharts allocation={riskData.allocation} volatilityData={volatilityData} />

      {/* Asset Class Exposure */}
      <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-slate-100 dark:border-slate-800">
          <h3 className="font-bold text-slate-900 dark:text-white">Exposure by Asset Class</h3>
        </div>
        <div className="divide-y divide-slate-100 dark:divide-slate-800">
          {riskData.assetClasses.map(asset => (
            <div key={asset.name} className="p-6 flex items-center justify-between hover:bg-slate-50 dark:hover:bg-slate-800/30 transition-colors">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center">
                  <Activity size={18} className="text-blue-600" />
                </div>
                <div>
                  <p className="font-bold text-slate-900 dark:text-white">{asset.name}</p>
                  <p className="text-xs text-slate-500 font-medium">{asset.percentage}% of Total</p>
                </div>
              </div>
              <div className="text-right">
                <p className="font-bold text-slate-900 dark:text-white">${asset.value.toLocaleString()}</p>
                <p className={`text-xs font-bold ${asset.change >= 0 ? 'text-emerald-500' : 'text-rose-500'}`}>
                  {asset.change >= 0 ? '+' : ''}{asset.change}%
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default RiskAnalysis;
