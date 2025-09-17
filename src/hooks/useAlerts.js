import { useState, useCallback } from 'react';

export function useAlerts() {
  const [alerts, setAlerts] = useState([]);

  const addAlert = useCallback((alertData) => {
    const newAlert = {
      alertId: Date.now() + Math.random(),
      timestamp: new Date(),
      status: 'unread',
      ...alertData
    };

    setAlerts(prevAlerts => [newAlert, ...prevAlerts].slice(0, 50)); // Keep only latest 50 alerts
  }, []);

  const markAlertAsRead = useCallback((alertId) => {
    setAlerts(prevAlerts =>
      prevAlerts.map(alert =>
        alert.alertId === alertId ? { ...alert, status: 'read' } : alert
      )
    );
  }, []);

  const clearAllAlerts = useCallback(() => {
    setAlerts([]);
  }, []);

  return {
    alerts,
    addAlert,
    markAlertAsRead,
    clearAllAlerts
  };
}