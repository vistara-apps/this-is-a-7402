import React from 'react';
import { TrendingUp, TrendingDown, Activity, DollarSign, Clock } from 'lucide-react';
import MetricCard from './MetricCard';
import TradingChart from './TradingChart';
import RecentTrades from './RecentTrades';

function Dashboard({ user, tradingData, marketData }) {
  const metrics = [
    {
      title: 'Total P&L',
      value: `$${user.totalPnL.toFixed(2)}`,
      change: '+12.3%',
      trend: 'up',
      icon: DollarSign,
      color: 'text-accent'
    },
    {
      title: 'Win Rate',
      value: `${user.winRate}%`,
      change: '+5.2%',
      trend: 'up',
      icon: TrendingUp,
      color: 'text-accent'
    },
    {
      title: 'Total Trades',
      value: user.totalTrades,
      change: '+3 today',
      trend: 'up',
      icon: Activity,
      color: 'text-primary'
    },
    {
      title: 'Avg Hold Time',
      value: '2.3h',
      change: '-0.5h',
      trend: 'down',
      icon: Clock,
      color: 'text-text-secondary'
    }
  ];

  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-primary to-accent rounded-xl p-6 text-white">
        <h2 className="text-xl font-semibold mb-2">Welcome back, Trader!</h2>
        <p className="text-blue-100 text-sm">
          Your AI coach has identified 3 new patterns to improve your trading performance.
        </p>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-2 gap-4">
        {metrics.map((metric, index) => (
          <MetricCard key={index} {...metric} />
        ))}
      </div>

      {/* AI Insights */}
      <div className="bg-surface rounded-xl p-6 card-shadow">
        <h3 className="text-lg font-semibold mb-4">🤖 AI Insights</h3>
        <div className="space-y-3">
          <div className="bg-bg rounded-lg p-4">
            <div className="flex items-center space-x-2 mb-2">
              <div className="w-2 h-2 bg-accent rounded-full"></div>
              <span className="text-sm font-medium">Optimal Trading Window</span>
            </div>
            <p className="text-sm text-text-secondary">
              Market volatility peaks at 2-4 PM EST. Your success rate is 23% higher during this window.
            </p>
          </div>
          
          <div className="bg-bg rounded-lg p-4">
            <div className="flex items-center space-x-2 mb-2">
              <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
              <span className="text-sm font-medium">Pattern Alert</span>
            </div>
            <p className="text-sm text-text-secondary">
              Detected potential revenge trading pattern. Consider taking a 15-minute break.
            </p>
          </div>
        </div>
      </div>

      {/* Trading Chart */}
      <TradingChart marketData={marketData} />

      {/* Recent Trades */}
      <RecentTrades trades={tradingData.recentTrades} />
    </div>
  );
}

export default Dashboard;