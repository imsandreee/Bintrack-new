import React from 'react';
import { Bin, BinStatus } from '../types';
import { MapPin } from 'lucide-react';

interface MapVisualProps {
  bins: Bin[];
  onBinClick?: (bin: Bin) => void;
  height?: string;
}

export const MapVisual: React.FC<MapVisualProps> = ({ bins, onBinClick, height = "h-96" }) => {
  const getPinColor = (status: BinStatus) => {
    switch (status) {
      case BinStatus.FULL: return 'text-red-600';
      case BinStatus.NEAR_FULL: return 'text-yellow-500';
      default: return 'text-brand-600';
    }
  };

  return (
    <div className={`relative w-full ${height} bg-slate-100 rounded-xl overflow-hidden border border-gray-200 group`}>
      {/* Fake Map Background */}
      <div className="absolute inset-0 opacity-40 bg-[url('https://upload.wikimedia.org/wikipedia/commons/e/ec/Map_of_New_York_City_location_map.png')] bg-cover bg-center grayscale transition-all duration-500 group-hover:grayscale-0" />
      
      {/* Interactive Pins */}
      {bins.map((bin) => (
        <div
          key={bin.id}
          onClick={() => onBinClick && onBinClick(bin)}
          className={`absolute cursor-pointer transform -translate-x-1/2 -translate-y-1/2 hover:scale-125 transition-transform duration-200 z-10`}
          style={{ left: `${bin.coordinates.x}%`, top: `${bin.coordinates.y}%` }}
        >
          <div className="relative group/pin">
             <MapPin className={`w-8 h-8 ${getPinColor(bin.status)} drop-shadow-md fill-current`} />
             
             {/* Tooltip */}
             <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 w-32 bg-white text-xs p-2 rounded shadow-lg border border-gray-100 opacity-0 group-hover/pin:opacity-100 transition-opacity pointer-events-none z-20 text-center">
               <p className="font-bold text-gray-800">{bin.id}</p>
               <p className="text-gray-500 truncate">{bin.location}</p>
               <p className={`font-semibold ${bin.fillLevel > 80 ? 'text-red-600' : 'text-brand-600'}`}>{bin.fillLevel}% Full</p>
             </div>
          </div>
        </div>
      ))}

      <div className="absolute bottom-4 right-4 bg-white/90 backdrop-blur p-2 rounded-lg text-xs shadow-sm">
        <div className="flex items-center gap-2 mb-1"><div className="w-2 h-2 rounded-full bg-brand-500"></div> Normal</div>
        <div className="flex items-center gap-2 mb-1"><div className="w-2 h-2 rounded-full bg-yellow-500"></div> Near Full</div>
        <div className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-red-600"></div> Full</div>
      </div>
    </div>
  );
};