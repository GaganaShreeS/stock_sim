import React, { useState } from 'react';
import { DollarSign, ShoppingCart, ArrowRight } from 'lucide-react';

const TradePanel = ({ stock, onTrade }) => {
  const [type, setType] = useState('BUY');
  const [quantity, setQuantity] = useState(1);

  if (!stock) {
    return (
      <div className="h-full flex flex-col items-center justify-center p-8 text-center bg-slate-50 dark:bg-slate-900/50 rounded-2xl border-2 border-dashed border-slate-200 dark:border-slate-800">
        <ShoppingCart className="w-12 h-12 text-slate-300 mb-4" />
        <h3 className="text-slate-900 dark:text-white font-bold text-lg">No Stock Selected</h3>
        <p className="text-slate-500 text-sm mt-2">Select a stock from the market list to start trading.</p>
      </div>
    );
  }

  const estimatedTotal = stock.price * quantity;

  return (
    <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 shadow-sm">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-xl font-bold text-slate-900 dark:text-white">Trade {stock.symbol}</h3>
          <p className="text-sm text-slate-500">{stock.name}</p>
        </div>
        <div className="text-right">
          <p className="text-lg font-bold text-blue-600">${stock.price.toFixed(2)}</p>
          <p className="text-xs text-slate-400">Current Price</p>
        </div>
      </div>

      <div className="flex p-1 bg-slate-100 dark:bg-slate-800 rounded-xl mb-6">
        <button 
          onClick={() => setType('BUY')}
          className={`flex-1 py-2.5 text-sm font-bold rounded-lg transition-all ${
            type === 'BUY' ? 'bg-white dark:bg-slate-700 text-blue-600 shadow-sm' : 'text-slate-500'
          }`}
        >
          BUY
        </button>
        <button 
          onClick={() => setType('SELL')}
          className={`flex-1 py-2.5 text-sm font-bold rounded-lg transition-all ${
            type === 'SELL' ? 'bg-white dark:bg-slate-700 text-rose-600 shadow-sm' : 'text-slate-500'
          }`}
        >
          SELL
        </button>
      </div>

      <div className="space-y-4 mb-8">
        <div>
          <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Quantity</label>
          <div className="relative">
            <input 
              type="number" 
              min="1"
              value={quantity}
              onChange={(e) => setQuantity(parseInt(e.target.value) || 0)}
              className="w-full h-12 bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 rounded-xl px-4 font-bold focus:ring-2 focus:ring-blue-500 transition-all"
            />
            <span className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 font-medium">Shares</span>
          </div>
        </div>

        <div className="p-4 bg-slate-50 dark:bg-slate-800/50 rounded-xl space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-slate-500">Estimated Total</span>
            <span className="font-bold text-slate-900 dark:text-white">${estimatedTotal.toLocaleString(undefined, { minimumFractionDigits: 2 })}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-slate-500">Available Balance</span>
            <span className="font-bold text-blue-600">$8,500.00</span>
          </div>
        </div>
      </div>

      <button 
        onClick={() => onTrade({ symbol: stock.symbol, type, quantity, price: stock.price })}
        className={`w-full py-4 rounded-xl font-bold text-white shadow-lg transition-all active:scale-[0.98] flex items-center justify-center gap-2 ${
          type === 'BUY' ? 'bg-blue-600 shadow-blue-600/20 hover:bg-blue-700' : 'bg-rose-600 shadow-rose-600/20 hover:bg-rose-700'
        }`}
      >
        Execute {type} Order
        <ArrowRight size={18} />
      </button>
    </div>
  );
};

export default TradePanel;
