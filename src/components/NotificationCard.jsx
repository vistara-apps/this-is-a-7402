import React, { useState, useEffect } from 'react';
import { X, AlertTriangle, Target, TrendingUp } from 'lucide-react';

function NotificationCard({ alert, onDismiss }) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
    const timer = setTimeout(() => {
      handleDismiss();
    }, 8000); // Auto dismiss after 8 seconds

    return () => clearTimeout(timer);
  }, []);

  const handleDismiss = () => {
    setIsVisible(false);
    setTimeout(() => {
      onDismiss();
    }, 300);
  };

  const getAlertConfig = (type) => {
    const configs = {
      overtrading: {
        icon: AlertTriangle,
        bgColor: 'bg-red-500/20 border-red-500/30',
        iconColor: 'text-red-400',
        title: 'Overtrading Alert'
      },
      optimal_hours: {
        icon: Target,
        bgColor: 'bg-accent/20 border-accent/30',
        iconColor: 'text-accent',
        title: 'Optimal Trading Window'
      },
      pattern_warning: {
        icon: TrendingUp,
        bgColor: 'bg-yellow-500/20 border-yellow-500/30',
        iconColor: 'text-yellow-400',
        title: 'Pattern Warning'
      },
      performance_insight: {
        icon: TrendingUp,
        bgColor: 'bg-blue-500/20 border-blue-500/30',
        iconColor: 'text-blue-400',
        title: 'Performance Insight'
      }
    };

    return configs[type] || configs.performance_insight;
  };

  const config = getAlertConfig(alert.type);
  const Icon = config.icon;

  return (
    <div className={`transition-all duration-300 transform ${
      isVisible ? 'translate-y-0 opacity-100' : '-translate-y-4 opacity-0'
    }`}>
      <div className={`${config.bgColor} border rounded-xl p-4 backdrop-blur-sm`}>
        <div className="flex items-start space-x-3">
          <div className={`w-8 h-8 rounded-full bg-surface flex items-center justify-center`}>
            <Icon size={16} className={config.iconColor} />
          </div>
          
          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between mb-1">
              <h4 className="text-sm font-medium text-text-primary">
                {config.title}
              </h4>
              <button
                onClick={handleDismiss}
                className="text-text-secondary hover:text-text-primary transition-colors"
              >
                <X size={16} />
              </button>
            </div>
            
            <p className="text-sm text-text-secondary leading-relaxed">
              {alert.message}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default NotificationCard;