import React from 'react';
import { useBins } from '../../contexts/BinContext';
import { BinStatus } from '../../types';
import { Card } from '../../components/Card';
import { Button } from '../../components/Button';
import { AlertOctagon, MapPin, CheckCircle, ArrowRight, Battery, Thermometer } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export const CollectorAlerts: React.FC = () => {
  const { bins, updateBin } = useBins();
  const navigate = useNavigate();

  // Filter only Critical (Full) and Warning (Near Full) bins
  const criticalBins = bins.filter(b => b.status === BinStatus.FULL);
  const warningBins = bins.filter(b => b.status === BinStatus.NEAR_FULL);

  const handleAcknowledge = (id: string) => {
    // In a real app, this might change status to 'COLLECTION_SCHEDULED'
    // Here we just alert for demo
    alert(`Acknowledgment sent for Bin ${id}. Dispatch team notified.`);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Urgent Alerts</h1>
          <p className="text-gray-500">Prioritized list of bins requiring immediate attention.</p>
        </div>
        <div className="flex gap-2">
           <span className="px-3 py-1 bg-red-100 text-red-700 rounded-full text-sm font-bold flex items-center gap-2">
             <AlertOctagon size={16} /> {criticalBins.length} Critical
           </span>
           <span className="px-3 py-1 bg-yellow-100 text-yellow-700 rounded-full text-sm font-bold flex items-center gap-2">
             <AlertOctagon size={16} /> {warningBins.length} Warnings
           </span>
        </div>
      </div>

      {criticalBins.length === 0 && warningBins.length === 0 && (
        <Card className="p-12 text-center">
          <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
            <CheckCircle size={32} />
          </div>
          <h3 className="text-xl font-bold text-gray-900">All Clear!</h3>
          <p className="text-gray-500">No urgent alerts at this time. Check your dashboard for standard routes.</p>
          <Button className="mt-6" onClick={() => navigate('/collector/dashboard')}>
            Go to Dashboard
          </Button>
        </Card>
      )}

      {/* Critical Section */}
      {criticalBins.length > 0 && (
        <div className="space-y-4">
          <h2 className="text-lg font-bold text-red-700 flex items-center gap-2">
            <AlertOctagon className="w-5 h-5" /> Critical Overflow Risks
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {criticalBins.map(bin => (
              <div key={bin.id} className="bg-white rounded-xl shadow-sm border-l-4 border-red-500 p-6 relative overflow-hidden">
                <div className="absolute top-0 right-0 p-4 opacity-5">
                   <AlertOctagon size={100} />
                </div>
                
                <div className="flex justify-between items-start mb-4 relative z-10">
                  <div>
                    <h3 className="text-xl font-bold text-gray-900">{bin.location}</h3>
                    <span className="text-sm text-gray-500 font-mono">ID: {bin.id}</span>
                  </div>
                  <span className="px-3 py-1 bg-red-100 text-red-800 rounded-lg text-xs font-bold uppercase tracking-wider">
                    {bin.status}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-4 mb-6 relative z-10">
                  <div className="bg-gray-50 p-3 rounded-lg">
                    <p className="text-xs text-gray-500 mb-1">Fill Level</p>
                    <div className="flex items-center gap-2">
                      <div className="flex-1 h-2 bg-gray-200 rounded-full">
                        <div className="h-2 bg-red-500 rounded-full" style={{width: `${bin.fillLevel}%`}}></div>
                      </div>
                      <span className="font-bold text-red-600">{bin.fillLevel}%</span>
                    </div>
                  </div>
                  <div className="bg-gray-50 p-3 rounded-lg">
                    <p className="text-xs text-gray-500 mb-1">Current Weight</p>
                    <p className="font-bold text-gray-800">{bin.weight.toFixed(1)} kg <span className="text-xs text-gray-400 font-normal">/ {bin.maxWeight} kg</span></p>
                  </div>
                </div>

                <div className="flex items-center gap-4 text-xs text-gray-500 mb-6 relative z-10">
                  <div className="flex items-center gap-1"><Battery size={14} className={bin.battery && bin.battery < 20 ? "text-red-500" : "text-green-500"}/> Bat: {bin.battery}%</div>
                  <div className="flex items-center gap-1"><Thermometer size={14} /> Temp: {bin.temperature}°C</div>
                </div>

                <div className="flex gap-3 relative z-10">
                  <Button onClick={() => handleAcknowledge(bin.id)} className="flex-1 bg-red-600 hover:bg-red-700">
                    Acknowledge Alert
                  </Button>
                  <Button variant="outline" className="flex-1" onClick={() => navigate('/collector/dashboard')}>
                    View Route <ArrowRight size={16} className="ml-1" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Warning Section */}
      {warningBins.length > 0 && (
        <div className="space-y-4 pt-4 border-t border-gray-200">
          <h2 className="text-lg font-bold text-yellow-700 flex items-center gap-2">
            <AlertOctagon className="w-5 h-5" /> Approaching Capacity
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
             {warningBins.map(bin => (
               <Card key={bin.id} className="border-l-4 border-l-yellow-400">
                 <div className="flex justify-between items-start mb-2">
                   <div>
                     <h4 className="font-bold text-gray-900">{bin.location}</h4>
                     <p className="text-xs text-gray-500">{bin.id}</p>
                   </div>
                   <span className="text-yellow-600 font-bold text-sm">{bin.fillLevel}%</span>
                 </div>
                 <div className="w-full bg-gray-100 h-1.5 rounded-full mt-2 mb-4">
                   <div className="bg-yellow-400 h-1.5 rounded-full" style={{width: `${bin.fillLevel}%`}}></div>
                 </div>
                 <div className="flex justify-end">
                   <button onClick={() => navigate('/collector/dashboard')} className="text-sm text-brand-600 hover:text-brand-800 font-medium">Add to Route</button>
                 </div>
               </Card>
             ))}
          </div>
        </div>
      )}
    </div>
  );
};