import React from 'react';
import { AlertTriangle, Clock, Target, TrendingUp, X } from 'lucide-react';

function AlertsPanel({ alerts, onMarkAsRead }) {
  const getAlertIcon = (type) => {
    const icons = {
      overtrading: AlertTriangle,
      optimal_hours: Target,
      pattern_warning: TrendingUp,
      performance_insight: TrendingUp,
    };
    return icons[type] || AlertTriangle;
  };

  const getAlertColor = (type) => {
    const colors = {
      overtrading: 'text-red-400 bg-red-500/20',
      optimal_hours: 'text-accent bg-accent/20',
      pattern_warning: 'text-yellow-400 bg-yellow-500/20',
      performance_insight: 'text-blue-400 bg-blue-500/20',
    };
    return colors[type] || 'text-gray-400 bg-gray-500/20';
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold">AI Alerts</h2>
        <div className="text-sm text-text-secondary">
          {alerts.filter(a => a.status === 'unread').length} unread
        </div>
      </div>

      <div className="space-y-3">
        {alerts.map(alert => {
          const Icon = getAlertIcon(alert.type);
          const colorClass = getAlertColor(alert.type);
          
          return (
            <div
              key={alert.alertId}
              className={`bg-surface rounded-xl p-4 card-shadow transition-opacity ${
                alert.status === 'read' ? 'opacity-60' : ''
              }`}
            >
              <div className="flex items-start space-x-3">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center ${colorClass}`}>
                  <Icon size={18} />
                </div>
                
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium capitalize">
                      {alert.type.replace('_', ' ')}
                    </span>
                    <div className="flex items-center space-x-2">
                      <div className="flex items-center space-x-1 text-xs text-text-secondary">
                        <Clock size={12} />
                        <span>{new Date(alert.timestamp).toLocaleTimeString()}</span>
                      </div>
                      {alert.status === 'unread' && (
                        <button
                          onClick={() => onMarkAsRead(alert.alertId)}
                          className="text-text-secondary hover:text-text-primary"
                        >
                          <X size={16} />
                        </button>
                      )}
                    </div>
                  </div>
                  
                  <p className="text-text-secondary text-sm leading-relaxed">
                    {alert.message}
                  </p>
                  
                  {alert.status === 'unread' && (
                    <div className="mt-3 flex space-x-2">
                      <button
                        onClick={() => onMarkAsRead(alert.alertId)}
                        className="px-3 py-1 bg-primary text-white text-sm rounded-lg hover:bg-blue-600 transition-colors"
                      >
                        Got it
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          );
        })}
        
        {alerts.length === 0 && (
          <div className="text-center py-12">
            <div className="w-16 h-16 bg-surface rounded-full flex items-center justify-center mx-auto mb-4">
              <Target size={24} className="text-text-secondary" />
            </div>
            <h3 className="text-lg font-medium mb-2">No alerts yet</h3>
            <p className="text-text-secondary">
              Your AI coach will notify you of important trading insights and patterns.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

export default AlertsPanel;