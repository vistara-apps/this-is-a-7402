import React from 'react';
import { TrendingUp, TrendingDown } from 'lucide-react';

function MetricCard({ title, value, change, trend, icon: Icon, color }) {
  return (
    <div className="bg-surface rounded-xl p-4 card-shadow">
      <div className="flex items-center justify-between mb-2">
        <Icon size={20} className={color} />
        {trend && (
          <div className={`flex items-center space-x-1 ${
            trend === 'up' ? 'text-accent' : 'text-red-400'
          }`}>
            {trend === 'up' ? <TrendingUp size={14} /> : <TrendingDown size={14} />}
            <span className="text-xs">{change}</span>
          </div>
        )}
      </div>
      <div className="text-xl font-semibold text-text-primary mb-1">{value}</div>
      <div className="text-xs text-text-secondary">{title}</div>
    </div>
  );
}

export default MetricCard;