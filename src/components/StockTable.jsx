import React from 'react';
import { TrendingUp, TrendingDown } from 'lucide-react';

const StockTable = ({ stocks, onSelect }) => {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="text-slate-500 dark:text-slate-400 text-xs uppercase tracking-wider border-b border-slate-200 dark:border-slate-800">
            <th className="px-4 py-4 font-semibold">Symbol</th>
            <th className="px-4 py-4 font-semibold">Name</th>
            <th className="px-4 py-4 font-semibold text-right">Price</th>
            <th className="px-4 py-4 font-semibold text-right">Change</th>
            <th className="px-4 py-4 font-semibold text-center">Action</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
          {stocks.map((stock) => (
            <tr 
              key={stock.symbol} 
              className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors cursor-pointer group"
              onClick={() => onSelect(stock)}
            >
              <td className="px-4 py-4">
                <span className="font-bold text-slate-900 dark:text-white">{stock.symbol}</span>
              </td>
              <td className="px-4 py-4">
                <span className="text-sm text-slate-600 dark:text-slate-400">{stock.name}</span>
              </td>
              <td className="px-4 py-4 text-right">
                <span className="font-semibold text-slate-900 dark:text-white">${stock.price.toFixed(2)}</span>
              </td>
              <td className="px-4 py-4 text-right">
                <div className={`flex items-center justify-end gap-1 font-medium ${stock.change >= 0 ? 'text-emerald-500' : 'text-rose-500'}`}>
                  {stock.change >= 0 ? <TrendingUp size={14} /> : <TrendingDown size={14} />}
                  <span>{Math.abs(stock.change)}%</span>
                </div>
              </td>
              <td className="px-4 py-4 text-center">
                <button className="px-4 py-1.5 rounded-lg bg-blue-600 text-white text-xs font-bold opacity-0 group-hover:opacity-100 transition-opacity">
                  Trade
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default StockTable;
