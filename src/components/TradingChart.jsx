import React from 'react';
import { Activity } from 'lucide-react';

function TradingChart({ marketData }) {
  // Generate simple chart visualization
  const generateChartPath = (data) => {
    const width = 300;
    const height = 150;
    const points = data.map((point, index) => {
      const x = (index / (data.length - 1)) * width;
      const y = height - ((point - Math.min(...data)) / (Math.max(...data) - Math.min(...data))) * height;
      return `${x},${y}`;
    });
    return `M ${points.join(' L ')}`;
  };

  return (
    <div className="bg-surface rounded-xl p-6 card-shadow">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold">Market Overview</h3>
        <div className="flex items-center space-x-2 text-accent">
          <Activity size={16} />
          <span className="text-sm">Live</span>
        </div>
      </div>
      
      <div className="flex justify-between items-center mb-4">
        <div>
          <div className="text-2xl font-bold text-text-primary">
            ${marketData.currentPrice.toLocaleString()}
          </div>
          <div className={`text-sm ${marketData.priceChange >= 0 ? 'text-accent' : 'text-red-400'}`}>
            {marketData.priceChange >= 0 ? '+' : ''}{marketData.priceChange}% (24h)
          </div>
        </div>
        <div className="text-right">
          <div className="text-sm text-text-secondary">Volume</div>
          <div className="text-lg font-semibold">${(marketData.volume / 1000000).toFixed(1)}M</div>
        </div>
      </div>

      {/* Simple SVG Chart */}
      <div className="relative bg-bg rounded-lg p-4 h-32 overflow-hidden">
        <svg width="100%" height="100%" viewBox="0 0 300 120" className="absolute inset-0">
          <defs>
            <linearGradient id="chartGradient" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="hsl(210, 70%, 50%)" stopOpacity="0.3"/>
              <stop offset="100%" stopColor="hsl(210, 70%, 50%)" stopOpacity="0.1"/>
            </linearGradient>
          </defs>
          <path
            d={generateChartPath(marketData.priceHistory)}
            stroke="hsl(210, 70%, 50%)"
            strokeWidth="2"
            fill="none"
          />
          <path
            d={`${generateChartPath(marketData.priceHistory)} L 300,120 L 0,120 Z`}
            fill="url(#chartGradient)"
          />
        </svg>
      </div>
      
      <div className="flex justify-center mt-4">
        <div className="flex space-x-4 text-xs text-text-secondary">
          <span>1H</span>
          <span className="text-primary">4H</span>
          <span>1D</span>
          <span>1W</span>
        </div>
      </div>
    </div>
  );
}

export default TradingChart;