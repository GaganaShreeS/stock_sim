import React from 'react';
import { TrendingUp, TrendingDown } from 'lucide-react';

const PortfolioTable = ({ holdings }) => {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="text-slate-500 dark:text-slate-400 text-xs uppercase tracking-wider border-b border-slate-200 dark:border-slate-800">
            <th className="px-4 py-4 font-semibold">Asset</th>
            <th className="px-4 py-4 font-semibold text-right">Shares</th>
            <th className="px-4 py-4 font-semibold text-right">Avg Price</th>
            <th className="px-4 py-4 font-semibold text-right">Current</th>
            <th className="px-4 py-4 font-semibold text-right">Profit/Loss</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
          {holdings.map((holding) => (
            <tr key={holding.symbol} className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
              <td className="px-4 py-4">
                <div>
                  <p className="font-bold text-slate-900 dark:text-white">{holding.symbol}</p>
                  <p className="text-xs text-slate-500">{holding.name}</p>
                </div>
              </td>
              <td className="px-4 py-4 text-right">
                <span className="font-medium text-slate-700 dark:text-slate-300">{holding.shares}</span>
              </td>
              <td className="px-4 py-4 text-right">
                <span className="text-sm text-slate-600 dark:text-slate-400">${holding.avgPrice.toFixed(2)}</span>
              </td>
              <td className="px-4 py-4 text-right">
                <span className="font-semibold text-blue-600">${holding.currentPrice.toFixed(2)}</span>
              </td>
              <td className="px-4 py-4 text-right">
                <div className={`text-right ${holding.pl >= 0 ? 'text-emerald-500' : 'text-rose-500'}`}>
                  <p className="font-bold text-sm">
                    {holding.pl >= 0 ? '+' : ''}${Math.abs(holding.pl).toLocaleString()}
                  </p>
                  <p className="text-xs font-medium">
                    {holding.plPercentage >= 0 ? '+' : ''}{holding.plPercentage}%
                  </p>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default PortfolioTable;
