import React, { useState } from 'react';
import { Card } from '../../components/Card';
import { MapVisual } from '../../components/MapVisual';
import { useBins } from '../../contexts/BinContext';
import { BinStatus } from '../../types';
import { Search, Filter } from 'lucide-react';

export const AdminMap: React.FC = () => {
  const { bins } = useBins();
  const [filter, setFilter] = useState<string>('ALL');

  const filteredBins = bins.filter(bin => {
    if (filter === 'ALL') return true;
    return bin.status === filter;
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Live Map Monitoring</h1>
          <p className="text-gray-500">Real-time geospatial view of all municipal sensors.</p>
        </div>
        
        <div className="flex gap-2">
          <div className="relative">
            <Filter className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
            <select 
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              className="pl-9 pr-4 py-2 border border-gray-300 rounded-lg text-sm focus:ring-brand-500 focus:border-brand-500 outline-none appearance-none bg-white min-w-[150px]"
            >
              <option value="ALL">All Statuses</option>
              <option value={BinStatus.NORMAL}>Normal</option>
              <option value={BinStatus.NEAR_FULL}>Near Full</option>
              <option value={BinStatus.FULL}>Full</option>
            </select>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 h-[600px]">
        {/* Sidebar List */}
        <div className="lg:col-span-1 flex flex-col gap-4 h-full overflow-hidden">
          <Card className="flex-1 flex flex-col overflow-hidden !p-0">
             <div className="p-4 border-b border-gray-100 bg-gray-50">
               <h3 className="font-semibold text-gray-700">Bin List ({filteredBins.length})</h3>
             </div>
             <div className="flex-1 overflow-y-auto p-2 space-y-2">
               {filteredBins.map(bin => (
                 <div key={bin.id} className="p-3 bg-white border border-gray-100 rounded-lg hover:border-brand-300 transition-colors cursor-pointer shadow-sm">
                    <div className="flex justify-between items-start">
                      <span className="font-bold text-gray-800 text-sm">{bin.id}</span>
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                        bin.status === BinStatus.FULL ? 'bg-red-100 text-red-600' :
                        bin.status === BinStatus.NEAR_FULL ? 'bg-yellow-100 text-yellow-600' :
                        'bg-green-100 text-green-600'
                      }`}>
                        {bin.status}
                      </span>
                    </div>
                    <p className="text-xs text-gray-500 truncate mt-1">{bin.location}</p>
                    <div className="mt-2 flex items-center gap-2">
                      <div className="flex-1 h-1.5 bg-gray-100 rounded-full overflow-hidden">
                        <div 
                          className={`h-full rounded-full transition-all duration-500 ${
                            bin.fillLevel > 90 ? 'bg-red-500' : 
                            bin.fillLevel > 75 ? 'bg-yellow-500' : 'bg-brand-500'
                          }`}
                          style={{ width: `${bin.fillLevel}%` }}
                        />
                      </div>
                      <span className="text-xs font-medium text-gray-600">{bin.fillLevel}%</span>
                    </div>
                 </div>
               ))}
               {filteredBins.length === 0 && (
                 <div className="p-4 text-center text-gray-400 text-sm">No bins found.</div>
               )}
             </div>
          </Card>
        </div>

        {/* Map Visual */}
        <div className="lg:col-span-3 h-full">
          <Card className="h-full !p-0 overflow-hidden relative border-0 shadow-lg">
             <div className="absolute top-4 right-4 z-10 bg-white/90 backdrop-blur px-3 py-1 rounded-md shadow-sm border border-gray-200 text-xs font-medium">
               <span className="animate-pulse text-green-600">●</span> Live Updates Active
             </div>
             <MapVisual bins={filteredBins} height="h-full" />
          </Card>
        </div>
      </div>
    </div>
  );
};