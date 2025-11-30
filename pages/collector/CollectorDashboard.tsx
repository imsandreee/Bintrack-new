import React, { useState } from 'react';
import { Card } from '../../components/Card';
import { MapVisual } from '../../components/MapVisual';
import { useBins } from '../../contexts/BinContext';
import { BinStatus } from '../../types';
import { CheckCircle, Navigation, Clock, MapPin, Truck, Calendar } from 'lucide-react';
import { Button } from '../../components/Button';
import { Modal } from '../../components/Modal';

export const CollectorDashboard: React.FC = () => {
  const { bins, updateBin } = useBins();
  const [isNavModalOpen, setIsNavModalOpen] = useState(false);
  
  // Filter for bins that need collection
  const urgentBins = bins.filter(b => b.status === BinStatus.FULL || b.status === BinStatus.NEAR_FULL)
    .sort((a, b) => b.fillLevel - a.fillLevel);

  const handleMarkCollected = (id: string) => {
    // Simulate emptying the bin
    updateBin(id, { 
      fillLevel: 0, 
      status: BinStatus.NORMAL, 
      weight: 0, 
      lastCollection: new Date().toLocaleString() 
    });
  };

  const handleStartNavigation = () => {
    // In a real app, this would open Google Maps with waypoints
    const baseUrl = "https://www.google.com/maps/dir/";
    const waypoints = urgentBins.map(b => encodeURIComponent(b.location)).join('/');
    window.open(`${baseUrl}${waypoints}`, '_blank');
    setIsNavModalOpen(false);
  };

  const totalDistance = (urgentBins.length * 1.2).toFixed(1); // Mock calculation
  const estTime = Math.ceil(urgentBins.length * 15); // Mock 15 mins per stop

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">My Collection Route</h1>
          <p className="text-gray-500">Zone: Central District • Truck ID: T-404</p>
        </div>
        <Button variant="primary" onClick={() => setIsNavModalOpen(true)}>
          <Navigation className="w-4 h-4 mr-2" /> Start Navigation
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Task List */}
        <div className="lg:col-span-1 space-y-4">
          <div className="flex items-center justify-between bg-white p-4 rounded-xl shadow-sm border border-gray-100">
             <div className="text-center flex-1 border-r border-gray-100">
               <p className="text-xs text-gray-500 uppercase">Stops</p>
               <p className="font-bold text-xl text-brand-600">{urgentBins.length}</p>
             </div>
             <div className="text-center flex-1 border-r border-gray-100">
               <p className="text-xs text-gray-500 uppercase">Est. Time</p>
               <p className="font-bold text-xl text-gray-800">{estTime}m</p>
             </div>
             <div className="text-center flex-1">
               <p className="text-xs text-gray-500 uppercase">Load</p>
               <p className="font-bold text-xl text-gray-800">
                 {urgentBins.reduce((acc, b) => acc + b.weight, 0).toFixed(0)}kg
               </p>
             </div>
          </div>

          <h3 className="text-lg font-semibold text-gray-800 flex items-center gap-2">
            <Clock className="w-5 h-5 text-brand-600" />
            Pending Pickups
          </h3>
          
          <div className="space-y-3 max-h-[600px] overflow-y-auto pr-2">
            {urgentBins.map((bin, index) => (
              <div key={bin.id} className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition-shadow relative">
                <div className="absolute top-4 right-4 text-gray-300 font-bold text-4xl opacity-20">{index + 1}</div>
                <div className="flex justify-between items-start mb-2 relative z-10">
                  <div>
                    <span className="text-xs font-bold bg-gray-100 text-gray-700 px-2 py-0.5 rounded">
                      {bin.id}
                    </span>
                    <h4 className="text-sm font-bold text-gray-900 mt-1">{bin.location}</h4>
                  </div>
                  <span className={`text-xs font-bold px-2 py-1 rounded-full ${bin.status === BinStatus.FULL ? 'bg-red-100 text-red-700' : 'bg-yellow-100 text-yellow-700'}`}>
                    {bin.status}
                  </span>
                </div>
                
                <div className="flex items-center justify-between mt-3 relative z-10">
                  <div className="text-xs text-gray-500">
                    Load: {bin.weight}kg
                  </div>
                  <button 
                    onClick={() => handleMarkCollected(bin.id)}
                    className="text-xs bg-brand-50 hover:bg-brand-100 text-brand-700 px-3 py-1.5 rounded-lg font-semibold transition-colors flex items-center gap-1"
                  >
                    <CheckCircle size={14} /> Mark Collected
                  </button>
                </div>
                {/* Progress bar visual */}
                <div className="w-full bg-gray-100 h-1.5 mt-2 rounded-full overflow-hidden">
                   <div 
                    className={`h-full transition-all duration-500 ${bin.fillLevel > 90 ? 'bg-red-500' : 'bg-yellow-500'}`} 
                    style={{ width: `${bin.fillLevel}%`}}
                   />
                </div>
              </div>
            ))}
            
            {urgentBins.length === 0 && (
              <div className="p-8 text-center text-gray-500 bg-gray-50 rounded-xl border border-dashed border-gray-300">
                No urgent tasks. Good job!
              </div>
            )}
          </div>
        </div>

        {/* Map View */}
        <div className="lg:col-span-2">
          <Card className="h-full min-h-[500px] flex flex-col">
            <h3 className="text-lg font-semibold mb-4">Live Route Map</h3>
            <div className="flex-1 bg-gray-100 rounded-xl overflow-hidden relative">
              <MapVisual bins={urgentBins} height="h-full" />
              
              <div className="absolute top-4 left-4 bg-white p-3 rounded-lg shadow-md max-w-xs z-20 border border-gray-100">
                <p className="text-xs font-bold text-gray-500 uppercase mb-1">Next Stop</p>
                <div className="flex items-center gap-2">
                   <MapPin className="text-brand-600 w-4 h-4" />
                   <p className="font-bold text-gray-900">{urgentBins[0]?.location || 'Return to Depot'}</p>
                </div>
                <p className="text-sm text-gray-600 ml-6">Est. Arrival: 5 mins</p>
              </div>
            </div>
          </Card>
        </div>
      </div>

      {/* Navigation Confirmation Modal */}
      <Modal
        isOpen={isNavModalOpen}
        onClose={() => setIsNavModalOpen(false)}
        title="Start Route Navigation"
        footer={
          <>
            <Button variant="secondary" onClick={() => setIsNavModalOpen(false)}>Cancel</Button>
            <Button onClick={handleStartNavigation} className="bg-blue-600 hover:bg-blue-700">
              <Navigation size={16} className="mr-2" /> Launch Google Maps
            </Button>
          </>
        }
      >
        <div className="space-y-6">
          <div className="bg-blue-50 p-4 rounded-xl border border-blue-100 flex items-start gap-3">
             <Truck className="text-blue-600 w-6 h-6 mt-1" />
             <div>
               <h4 className="font-bold text-blue-900">Route Summary</h4>
               <p className="text-sm text-blue-700 mt-1">
                 You are about to start a route with <span className="font-bold">{urgentBins.length} stops</span>.
                 Total estimated distance is <span className="font-bold">{totalDistance} km</span>.
               </p>
             </div>
          </div>

          <div className="relative border-l-2 border-gray-200 ml-3 space-y-6 py-2">
             {urgentBins.map((bin, idx) => (
               <div key={bin.id} className="relative pl-6">
                 <div className="absolute -left-[9px] top-1 w-4 h-4 rounded-full bg-white border-2 border-brand-500"></div>
                 <div className="flex justify-between items-start">
                   <div>
                     <p className="text-sm font-bold text-gray-900">{bin.location}</p>
                     <p className="text-xs text-gray-500">Fill: {bin.fillLevel}% • {bin.weight}kg</p>
                   </div>
                   <span className="text-xs font-mono bg-gray-100 px-2 py-1 rounded text-gray-600">Stop {idx + 1}</span>
                 </div>
               </div>
             ))}
             {urgentBins.length > 0 && (
               <div className="relative pl-6">
                 <div className="absolute -left-[9px] top-1 w-4 h-4 rounded-full bg-gray-300"></div>
                 <p className="text-sm font-bold text-gray-500">End of Route (Depot)</p>
               </div>
             )}
          </div>
        </div>
      </Modal>
    </div>
  );
};