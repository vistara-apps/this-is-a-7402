import { useState, useEffect } from 'react';

export function useTradingData() {
  const [tradingData, setTradingData] = useState({
    recentTrades: [
      {
        tradeId: 'T001',
        timestamp: new Date(Date.now() - 1800000), // 30 min ago
        action: 'BUY',
        asset: 'ETH',
        size: 0.5,
        price: 2347.50,
        profitLoss: 23.45
      },
      {
        tradeId: 'T002',
        timestamp: new Date(Date.now() - 3600000), // 1 hour ago
        action: 'SELL',
        asset: 'BTC',
        size: 0.1,
        price: 43250.00,
        profitLoss: -45.20
      },
      {
        tradeId: 'T003',
        timestamp: new Date(Date.now() - 7200000), // 2 hours ago
        action: 'BUY',
        asset: 'SOL',
        size: 10,
        price: 98.75,
        profitLoss: 67.89
      }
    ]
  });

  const [marketData, setMarketData] = useState({
    currentPrice: 43250.00,
    priceChange: 2.5,
    volume: 2400000000,
    priceHistory: [
      42800, 42950, 43100, 42900, 43200, 43400, 43150, 43250, 43300, 43250,
      43400, 43600, 43500, 43750, 43650, 43800, 43950, 44100, 44200, 44000
    ]
  });

  // Simulate real-time price updates
  useEffect(() => {
    const interval = setInterval(() => {
      setMarketData(prev => {
        const priceChange = (Math.random() - 0.5) * 100; // Random price change
        const newPrice = Math.max(40000, prev.currentPrice + priceChange);
        const newPriceHistory = [...prev.priceHistory.slice(1), newPrice];
        
        return {
          ...prev,
          currentPrice: newPrice,
          priceHistory: newPriceHistory,
          priceChange: ((newPrice - prev.priceHistory[0]) / prev.priceHistory[0]) * 100
        };
      });
    }, 5000); // Update every 5 seconds

    return () => clearInterval(interval);
  }, []);

  return {
    tradingData,
    marketData,
    setTradingData,
    setMarketData
  };
}