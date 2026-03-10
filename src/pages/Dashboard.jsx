import React, { useState, useEffect } from 'react';
import { TrendingUp, TrendingDown, Wallet, PieChart, Shield, ArrowUpRight } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { getPortfolio, getStocks } from '../services/api';

const Dashboard = () => {
  const [portfolio, setPortfolio] = useState(null);
  const [stocks, setStocks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      const [pData, sData] = await Promise.all([getPortfolio(), getStocks()]);
      setPortfolio(pData);
      setStocks(sData.slice(0, 3));
      setLoading(false);
    };
    fetchData();
  }, []);

  const chartData = [
    { name: 'Mon', value: 98000 },
    { name: 'Tue', value: 102000 },
    { name: 'Wed', value: 101000 },
    { name: 'Thu', value: 105000 },
    { name: 'Fri', value: 112000 },
    { name: 'Sat', value: 118000 },
    { name: 'Sun', value: 125430 },
  ];

  if (loading) return <div className="p-8 text-slate-500">Loading dashboard...</div>;

  return (
    <div className="p-4 lg:p-8 space-y-8">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Welcome back, John</h2>
        <p className="text-slate-500">Here's what's happening with your portfolio today.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-blue-100 dark:bg-blue-900/30 rounded-lg text-blue-600">
              <PieChart size={20} />
            </div>
            <span className="text-sm font-medium text-slate-500">Portfolio Value</span>
          </div>
          <p className="text-2xl font-bold text-slate-900 dark:text-white">${portfolio.totalValue.toLocaleString()}</p>
          <div className="flex items-center gap-1 text-emerald-500 mt-2">
            <TrendingUp size={14} />
            <span className="text-xs font-bold">+1.2% today</span>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-emerald-100 dark:bg-emerald-900/30 rounded-lg text-emerald-600">
              <Wallet size={20} />
            </div>
            <span className="text-sm font-medium text-slate-500">Available Balance</span>
          </div>
          <p className="text-2xl font-bold text-slate-900 dark:text-white">${portfolio.availableBalance.toLocaleString()}</p>
          <p className="text-xs text-slate-400 mt-2">Buying Power Ready</p>
        </div>

        <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-indigo-100 dark:bg-indigo-900/30 rounded-lg text-indigo-600">
              <TrendingUp size={20} />
            </div>
            <span className="text-sm font-medium text-slate-500">Profit/Loss</span>
          </div>
          <p className="text-2xl font-bold text-emerald-500">+{portfolio.unrealizedPL.toLocaleString()}</p>
          <div className="px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-500 w-fit text-xs font-bold mt-2">+{portfolio.unrealizedPercentage}%</div>
        </div>

        <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-amber-100 dark:bg-amber-900/30 rounded-lg text-amber-600">
              <Shield size={20} />
            </div>
            <span className="text-sm font-medium text-slate-500">Risk Score</span>
          </div>
          <p className="text-2xl font-bold text-slate-900 dark:text-white">Low</p>
          <div className="w-full h-1.5 bg-slate-100 dark:bg-slate-800 rounded-full mt-3 overflow-hidden">
            <div className="bg-blue-600 h-full w-1/4 rounded-full"></div>
          </div>
        </div>
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Chart Section */}
        <div className="lg:col-span-2 bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm">
          <div className="flex justify-between items-center mb-8">
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">Portfolio Performance</h3>
            <div className="flex gap-2">
              {['1D', '1W', '1M', '1Y'].map(t => (
                <button key={t} className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-all ${t === '1W' ? 'bg-blue-600 text-white' : 'bg-slate-100 dark:bg-slate-800 text-slate-500 hover:bg-slate-200'}`}>
                  {t}
                </button>
              ))}
            </div>
          </div>
          <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#2563eb" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#2563eb" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#334155" opacity={0.1} />
                <XAxis 
                  dataKey="name" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fontSize: 12, fill: '#64748b' }} 
                  dy={10}
                />
                <YAxis hide />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#1e293b', 
                    border: 'none', 
                    borderRadius: '12px',
                    color: '#fff'
                  }}
                  itemStyle={{ color: '#fff' }}
                />
                <Area 
                  type="monotone" 
                  dataKey="value" 
                  stroke="#2563eb" 
                  strokeWidth={3}
                  fillOpacity={1} 
                  fill="url(#colorValue)" 
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Market Overview */}
        <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">Market Watch</h3>
            <button className="text-blue-600 text-xs font-bold hover:underline">View All</button>
          </div>
          <div className="space-y-4">
            {stocks.map(stock => (
              <div key={stock.symbol} className="flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-800/50 rounded-2xl border border-slate-100 dark:border-slate-800">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-white dark:bg-slate-800 rounded-xl flex items-center justify-center font-bold text-blue-600 border border-slate-200 dark:border-slate-700">
                    {stock.symbol.slice(0, 2)}
                  </div>
                  <div>
                    <p className="font-bold text-slate-900 dark:text-white">{stock.symbol}</p>
                    <p className="text-[10px] text-slate-500 uppercase font-bold tracking-wider">{stock.sector}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-bold text-slate-900 dark:text-white">${stock.price}</p>
                  <p className={`text-xs font-bold ${stock.change >= 0 ? 'text-emerald-500' : 'text-rose-500'}`}>
                    {stock.change >= 0 ? '+' : ''}{stock.change}%
                  </p>
                </div>
              </div>
            ))}
          </div>
          <button className="w-full mt-6 py-3 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300 font-bold rounded-xl transition-all flex items-center justify-center gap-2">
            Explore Market <ArrowUpRight size={16} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
