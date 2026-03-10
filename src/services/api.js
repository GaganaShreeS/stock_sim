const BASE_URL = '/api';

// Helper to simulate API delay
const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

export const getStocks = async () => {
  // Example fetch code (commented out as it's a placeholder)
  // const response = await fetch(`${BASE_URL}/stocks`);
  // return await response.json();

  await delay(500);
  return [
    { id: '1', symbol: 'AAPL', name: 'Apple Inc.', price: 189.43, change: 0.45, sector: 'Technology' },
    { id: '2', symbol: 'TSLA', name: 'Tesla, Inc.', price: 238.12, change: -1.20, sector: 'Automotive' },
    { id: '3', symbol: 'AMZN', name: 'Amazon.com Inc.', price: 178.22, change: 1.42, sector: 'Consumer Cyclical' },
    { id: '4', symbol: 'GOOGL', name: 'Alphabet Inc.', price: 142.55, change: 0.85, sector: 'Technology' },
    { id: '5', symbol: 'MSFT', name: 'Microsoft Corp.', price: 412.55, change: 0.85, sector: 'Technology' },
    { id: '6', symbol: 'NVDA', name: 'NVIDIA Corp.', price: 726.13, change: 2.15, sector: 'Technology' },
  ];
};

export const executeTrade = async (tradeData) => {
  // const response = await fetch(`${BASE_URL}/trade`, {
  //   method: 'POST',
  //   body: JSON.stringify(tradeData)
  // });
  // return await response.json();

  await delay(800);
  console.log('Trade Executed:', tradeData);
  return { success: true, message: 'Trade executed successfully' };
};

export const getPortfolio = async () => {
  // const response = await fetch(`${BASE_URL}/portfolio`);
  // return await response.json();

  await delay(500);
  return {
    totalValue: 125430.50,
    unrealizedPL: 12340.20,
    unrealizedPercentage: 10.9,
    availableBalance: 8500.00,
    holdings: [
      { symbol: 'AAPL', name: 'Apple Inc.', shares: 150, avgPrice: 175.20, currentPrice: 190.50, pl: 2295.00, plPercentage: 8.7 },
      { symbol: 'TSLA', name: 'Tesla, Inc.', shares: 45, avgPrice: 242.10, currentPrice: 215.40, pl: -1201.50, plPercentage: -11.0 },
      { symbol: 'MSFT', name: 'Microsoft', shares: 80, avgPrice: 385.00, currentPrice: 410.25, pl: 2020.00, plPercentage: 6.5 },
    ]
  };
};

export const getRiskAnalysis = async () => {
  // const response = await fetch(`${BASE_URL}/risk`);
  // return await response.json();

  await delay(500);
  return {
    riskScore: 65,
    riskLevel: 'Moderate',
    exposure: 78,
    maxDrawdown: 12.4,
    volatility: 'Low-Mid',
    allocation: [
      { name: 'Technology', value: 45 },
      { name: 'EV/Auto', value: 25 },
      { name: 'AI/Software', value: 15 },
      { name: 'Cash/Others', value: 15 },
    ],
    assetClasses: [
      { name: 'Equities', value: 45200, percentage: 45, change: -0.8 },
      { name: 'Cryptocurrency', value: 30120, percentage: 30, change: 5.2 },
      { name: 'Bonds', value: 15050, percentage: 15, change: 0.0 },
    ]
  };
};

export const getTradeHistory = async () => {
  // const response = await fetch(`${BASE_URL}/history`);
  // return await response.json();

  await delay(500);
  return [
    { id: '1', symbol: 'AAPL', type: 'BUY', quantity: 10, price: 185.20, date: '2024-03-01' },
    { id: '2', symbol: 'TSLA', type: 'SELL', quantity: 5, price: 240.10, date: '2024-03-02' },
  ];
};

export const login = async (email, password) => {
  await delay(1000);
  if (email && password) {
    return { success: true, user: { email, name: 'John Doe' } };
  }
  return { success: false, message: 'Invalid credentials' };
};
