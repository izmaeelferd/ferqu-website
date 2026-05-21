import React, { createContext, useContext, useState, useEffect } from 'react';

const LoyaltyContext = createContext();

export const useLoyalty = () => {
  const context = useContext(LoyaltyContext);
  if (!context) {
    throw new Error('useLoyalty must be used within LoyaltyProvider');
  }
  return context;
};

export const LoyaltyProvider = ({ children }) => {
  const [points, setPoints] = useState(() => {
    const stored = localStorage.getItem('ferqu_loyalty_points');
    return stored ? parseInt(stored, 10) : 1250;
  });

  const [history, setHistory] = useState(() => {
    try {
      const stored = localStorage.getItem('ferqu_loyalty_history');
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem('ferqu_loyalty_points', points.toString());
  }, [points]);

  useEffect(() => {
    localStorage.setItem('ferqu_loyalty_history', JSON.stringify(history));
  }, [history]);

  const addPoints = (amount, description) => {
    setPoints(prev => prev + amount);
    setHistory(prev => [{
      id: `hist_${Date.now()}`,
      type: 'earned',
      amount,
      description,
      date: new Date().toISOString()
    }, ...prev]);
  };

  const redeemPoints = (amount, description) => {
    if (amount > points) {
      return { success: false, error: 'Insufficient points' };
    }
    setPoints(prev => prev - amount);
    setHistory(prev => [{
      id: `hist_${Date.now()}`,
      type: 'redeemed',
      amount,
      description,
      date: new Date().toISOString()
    }, ...prev]);
    return { success: true };
  };

  const getTier = () => {
    if (points >= 2000) return 'Platinum';
    if (points >= 1000) return 'Gold';
    return 'Silver';
  };

  const value = {
    points,
    history,
    addPoints,
    redeemPoints,
    getTier
  };

  return <LoyaltyContext.Provider value={value}>{children}</LoyaltyContext.Provider>;
};