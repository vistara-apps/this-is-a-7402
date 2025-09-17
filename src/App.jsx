import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Dashboard from './components/Dashboard';
import AlertsPanel from './components/AlertsPanel';
import TradingChat from './components/TradingChat';
import NotificationCard from './components/NotificationCard';
import { useAlerts } from './hooks/useAlerts';
import { useTradingData } from './hooks/useTradingData';

function App() {
  const [activeView, setActiveView] = useState('dashboard');
  const [user, setUser] = useState({
    farcasterId: 'trader123',
    walletAddress: '0x1234...5678',
    subscriptionTier: 'free',
    totalTrades: 47,
    winRate: 68.2,
    totalPnL: 2847.50
  });

  const { alerts, addAlert, markAlertAsRead } = useAlerts();
  const { tradingData, marketData } = useTradingData();

  // Simulate AI alerts
  useEffect(() => {
    const interval = setInterval(() => {
      const alertTypes = ['overtrading', 'optimal_hours', 'pattern_warning', 'performance_insight'];
      const randomType = alertTypes[Math.floor(Math.random() * alertTypes.length)];
      
      const alertMessages = {
        overtrading: "⚠️ You've made 5 trades in the last hour. Consider taking a break to avoid emotional decisions.",
        optimal_hours: "🎯 Optimal trading window detected! High volatility expected in the next 2 hours.",
        pattern_warning: "🔍 Revenge trading pattern detected. Your last 3 trades show signs of emotional decision-making.",
        performance_insight: "📊 Your win rate increases by 23% when you trade during 2-4 PM EST. Consider focusing trades during this window."
      };

      if (Math.random() > 0.7) { // 30% chance every 10 seconds
        addAlert({
          type: randomType,
          message: alertMessages[randomType],
          status: 'unread'
        });
      }
    }, 10000);

    return () => clearInterval(interval);
  }, [addAlert]);

  return (
    <div className="min-h-screen bg-bg text-text-primary">
      <div className="w-full max-w-lg mx-auto">
        <Header 
          user={user} 
          activeView={activeView} 
          setActiveView={setActiveView}
          alertCount={alerts.filter(a => a.status === 'unread').length}
        />
        
        <main className="px-4 pb-20">
          {activeView === 'dashboard' && (
            <Dashboard 
              user={user} 
              tradingData={tradingData} 
              marketData={marketData}
            />
          )}
          
          {activeView === 'alerts' && (
            <AlertsPanel 
              alerts={alerts} 
              onMarkAsRead={markAlertAsRead}
            />
          )}
          
          {activeView === 'chat' && (
            <TradingChat user={user} />
          )}
        </main>

        {/* Active Notifications */}
        <div className="fixed top-20 left-4 right-4 z-50 space-y-2 max-w-lg mx-auto">
          {alerts
            .filter(alert => alert.status === 'unread')
            .slice(0, 2)
            .map(alert => (
              <NotificationCard
                key={alert.alertId}
                alert={alert}
                onDismiss={() => markAlertAsRead(alert.alertId)}
              />
            ))
          }
        </div>
      </div>
    </div>
  );
}

export default App;