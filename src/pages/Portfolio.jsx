import React, { useState, useEffect } from 'react';
import { PieChart, TrendingUp, ArrowUpRight, ArrowDownRight, Briefcase } from 'lucide-react';
import PortfolioTable from '../components/PortfolioTable';
import { getPortfolio } from '../services/api';

const Portfolio = () => {
  const [portfolio, setPortfolio] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPortfolio = async () => {
      const data = await getPortfolio();
      setPortfolio(data);
      setLoading(false);
    };
    fetchPortfolio();
  }, []);

  if (loading) return <div className="p-8 text-slate-500">Loading portfolio...</div>;

  return (
    <div className="p-4 lg:p-8 space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white">My Portfolio</h2>
          <p className="text-slate-500">Comprehensive view of your assets and performance.</p>
        </div>
        <button className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-2xl shadow-lg shadow-blue-600/20 transition-all flex items-center justify-center gap-2">
          <Briefcase size={18} />
          Export Report
        </button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-gradient-to-br from-blue-600 to-indigo-700 p-8 rounded-3xl text-white shadow-xl shadow-blue-600/20 relative overflow-hidden">
          <div className="relative z-10">
            <p className="text-blue-100 text-sm font-medium mb-2">Total Investment Value</p>
            <h3 className="text-4xl font-bold tracking-tight">${portfolio.totalValue.toLocaleString()}</h3>
            <div className="flex items-center gap-2 mt-4 bg-white/10 w-fit px-3 py-1 rounded-full backdrop-blur-md">
              <TrendingUp size={16} className="text-emerald-400" />
              <span className="text-sm font-bold text-emerald-400">+2.5% ($3,120.40)</span>
            </div>
          </div>
          {/* Decorative Circle */}
          <div className="absolute -right-12 -bottom-12 w-48 h-48 bg-white/10 rounded-full blur-3xl"></div>
        </div>

        <div className="bg-white dark:bg-slate-900 p-8 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col justify-center">
          <p className="text-slate-500 text-sm font-medium mb-2">Unrealized Profit/Loss</p>
          <h3 className="text-4xl font-bold text-emerald-500 tracking-tight">
            +${portfolio.unrealizedPL.toLocaleString()}
          </h3>
          <div className="flex items-center gap-2 mt-4">
            <div className="flex items-center gap-1 text-emerald-500 font-bold">
              <ArrowUpRight size={18} />
              <span>+10.9% Overall</span>
            </div>
            <div className="h-4 w-[1px] bg-slate-200 dark:bg-slate-800 mx-2"></div>
            <p className="text-slate-400 text-sm">Since inception</p>
          </div>
        </div>
      </div>

      {/* Holdings Section */}
      <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
          <h3 className="font-bold text-slate-900 dark:text-white">Active Holdings</h3>
          <div className="flex items-center gap-2 text-blue-600 text-xs font-bold bg-blue-50 dark:bg-blue-900/20 px-3 py-1 rounded-full uppercase tracking-wider">
            {portfolio.holdings.length} Assets
          </div>
        </div>
        <PortfolioTable holdings={portfolio.holdings} />
      </div>

      {/* Allocation Placeholder Chart (Visual representation) */}
      <div className="bg-white dark:bg-slate-900 p-8 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm">
        <div className="flex items-center gap-3 mb-8">
          <div className="p-2 bg-blue-100 dark:bg-blue-900/30 rounded-lg text-blue-600">
            <PieChart size={20} />
          </div>
          <h3 className="text-lg font-bold text-slate-900 dark:text-white">Portfolio Allocation</h3>
        </div>
        
        <div className="flex flex-col md:flex-row items-center gap-12">
          <div className="relative w-48 h-48 rounded-full border-[16px] border-slate-100 dark:border-slate-800 flex items-center justify-center">
            <div className="absolute inset-[-16px] rounded-full border-[16px] border-blue-600 border-t-transparent border-r-transparent rotate-45"></div>
            <div className="text-center">
              <p className="text-2xl font-bold text-slate-900 dark:text-white">4</p>
              <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">Sectors</p>
            </div>
          </div>
          
          <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 gap-6 w-full">
            {[
              { label: 'Technology', value: '45%', color: 'bg-blue-600' },
              { label: 'Energy', value: '25%', color: 'bg-indigo-500' },
              { label: 'Finance', value: '15%', color: 'bg-blue-400' },
              { label: 'Others', value: '15%', color: 'bg-slate-400' },
            ].map(item => (
              <div key={item.label} className="flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-800/50 rounded-2xl">
                <div className="flex items-center gap-3">
                  <div className={`w-3 h-3 rounded-full ${item.color}`}></div>
                  <span className="text-sm font-medium text-slate-600 dark:text-slate-300">{item.label}</span>
                </div>
                <span className="font-bold text-slate-900 dark:text-white">{item.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Portfolio;
