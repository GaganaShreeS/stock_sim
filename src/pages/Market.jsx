import React, { useState, useEffect } from 'react';
import { Search, Filter, TrendingUp } from 'lucide-react';
import StockTable from '../components/StockTable';
import TradePanel from '../components/TradePanel';
import { getStocks, executeTrade } from '../services/api';

const Market = () => {
  const [stocks, setStocks] = useState([]);
  const [filteredStocks, setFilteredStocks] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedStock, setSelectedStock] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStocks = async () => {
      const data = await getStocks();
      setStocks(data);
      setFilteredStocks(data);
      setLoading(false);
    };
    fetchStocks();
  }, []);

  useEffect(() => {
    const results = stocks.filter(stock => 
      stock.symbol.toLowerCase().includes(searchTerm.toLowerCase()) ||
      stock.name.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFilteredStocks(results);
  }, [searchTerm, stocks]);

  const handleTrade = async (tradeData) => {
    const res = await executeTrade(tradeData);
    if (res.success) {
      alert(`Successfully executed ${tradeData.type} order for ${tradeData.quantity} shares of ${tradeData.symbol}`);
    }
  };

  if (loading) return <div className="p-8 text-slate-500">Loading market data...</div>;

  return (
    <div className="p-4 lg:p-8 space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Market Explorer</h2>
          <p className="text-slate-500">Real-time stock data and trade execution.</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="relative flex-1 md:w-80">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
            <input 
              type="text" 
              placeholder="Search stocks..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full h-12 bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 rounded-2xl pl-12 pr-4 focus:ring-2 focus:ring-blue-500 transition-all shadow-sm"
            />
          </div>
          <button className="p-3 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl text-slate-500 hover:text-blue-600 transition-colors shadow-sm">
            <Filter size={20} />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Stock List */}
        <div className="lg:col-span-2 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
          <div className="p-6 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
            <h3 className="font-bold text-slate-900 dark:text-white">Trending Stocks</h3>
            <div className="flex items-center gap-2 text-emerald-500 text-xs font-bold bg-emerald-50 dark:bg-emerald-900/20 px-3 py-1 rounded-full">
              <TrendingUp size={14} />
              MARKET OPEN
            </div>
          </div>
          <StockTable stocks={filteredStocks} onSelect={setSelectedStock} />
        </div>

        {/* Trade Execution Panel */}
        <div className="lg:col-span-1">
          <div className="sticky top-24">
            <TradePanel stock={selectedStock} onTrade={handleTrade} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Market;
