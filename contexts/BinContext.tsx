import React, { createContext, useContext, useState, useEffect } from 'react';
import { Bin, BinStatus } from '../types';
import { MOCK_BINS } from '../constants';

interface BinContextType {
  bins: Bin[];
  addBin: (binData: Omit<Bin, 'id' | 'status' | 'fillLevel' | 'weight' | 'lastCollection'>) => void;
  updateBin: (id: string, binData: Partial<Bin>) => void;
  deleteBin: (id: string) => void;
  refreshBins: () => void;
}

const BinContext = createContext<BinContextType | undefined>(undefined);

export const BinProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [bins, setBins] = useState<Bin[]>(MOCK_BINS);

  useEffect(() => {
    // Simulate WebSocket connection receiving real-time updates
    const interval = setInterval(() => {
      setBins(prevBins => {
        return prevBins.map(bin => {
          // Simulate random sensor fluctuation
          // Generally trends upwards (+1 to +3), but sometimes small drops (-1)
          let change = Math.floor(Math.random() * 5) - 1; 

          // 5% chance of a large deposit (e.g. trash bag)
          if (Math.random() > 0.95) change += 15;

          // 1% chance of collection (emptied) if full
          let justCollected = false;
          if (bin.status === BinStatus.FULL && Math.random() > 0.99) {
             change = -100; // Reset to 0
             justCollected = true;
          }

          let newLevel = Math.max(0, Math.min(100, bin.fillLevel + change));
          
          // Determine new status based on level
          let newStatus = BinStatus.NORMAL;
          if (newLevel >= 90) newStatus = BinStatus.FULL;
          else if (newLevel >= 75) newStatus = BinStatus.NEAR_FULL;

          // Simulate Weight: Correlates with fill level but varies by density (0.3 to 0.8 kg per % unit roughly)
          // If collected, weight goes to near 0
          let newWeight = bin.weight;
          if (justCollected) {
            newWeight = 0;
          } else {
             // Add a random weight increment proportional to the fill level change
             if (change > 0) {
               newWeight += change * (bin.maxWeight / 100) * (0.5 + Math.random() * 0.5); 
             }
          }
          // Cap weight at max capacity + 10% overflow
          newWeight = Math.min(newWeight, bin.maxWeight * 1.1);

          return {
            ...bin,
            fillLevel: newLevel,
            weight: parseFloat(newWeight.toFixed(2)),
            status: newStatus,
            // Update timestamp if collected
            lastCollection: justCollected ? new Date().toLocaleString() : bin.lastCollection
          };
        });
      });
    }, 2500); // Update every 2.5 seconds

    return () => clearInterval(interval);
  }, []);

  const addBin = (binData: Omit<Bin, 'id' | 'status' | 'fillLevel' | 'weight' | 'lastCollection'>) => {
    const newBin: Bin = {
      id: `B-${100 + bins.length + 1}`, // Simple ID generation
      ...binData,
      status: BinStatus.NORMAL,
      fillLevel: 0,
      weight: 0,
      lastCollection: 'N/A',
      temperature: 25,
      battery: 100
    };
    setBins([...bins, newBin]);
  };

  const updateBin = (id: string, data: Partial<Bin>) => {
    setBins(bins.map(bin => bin.id === id ? { ...bin, ...data } : bin));
  };

  const deleteBin = (id: string) => {
    setBins(bins.filter(bin => bin.id !== id));
  };

  const refreshBins = () => {
    // In a real app, this would fetch from API
    console.log("Refreshing bin data...");
  };

  return (
    <BinContext.Provider value={{ bins, addBin, updateBin, deleteBin, refreshBins }}>
      {children}
    </BinContext.Provider>
  );
};

export const useBins = () => {
  const context = useContext(BinContext);
  if (context === undefined) {
    throw new Error('useBins must be used within a BinProvider');
  }
  return context;
};