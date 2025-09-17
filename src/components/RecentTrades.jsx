import React from 'react';
import { ArrowUpRight, ArrowDownRight } from 'lucide-react';

function RecentTrades({ trades }) {
  return (
    <div className="bg-surface rounded-xl p-6 card-shadow">
      <h3 className="text-lg font-semibold mb-4">Recent Trades</h3>
      <div className="space-y-3">
        {trades.map(trade => (
          <div key={trade.tradeId} className="flex items-center justify-between bg-bg rounded-lg p-4">
            <div className="flex items-center space-x-3">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                trade.action === 'BUY' ? 'bg-accent/20' : 'bg-red-500/20'
              }`}>
                {trade.action === 'BUY' ? (
                  <ArrowUpRight size={16} className="text-accent" />
                ) : (
                  <ArrowDownRight size={16} className="text-red-400" />
                )}
              </div>
              <div>
                <div className="font-medium text-text-primary">
                  {trade.action} {trade.asset}
                </div>
                <div className="text-sm text-text-secondary">
                  {new Date(trade.timestamp).toLocaleTimeString()}
                </div>
              </div>
            </div>
            <div className="text-right">
              <div className="font-medium text-text-primary">
                ${trade.price.toLocaleString()}
              </div>
              <div className={`text-sm ${trade.profitLoss >= 0 ? 'text-accent' : 'text-red-400'}`}>
                {trade.profitLoss >= 0 ? '+' : ''}${trade.profitLoss.toFixed(2)}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default RecentTrades;