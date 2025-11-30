import React, { useState } from 'react';
import { MOCK_REPORTS } from '../../constants';
import { Card } from '../../components/Card';
import { Report } from '../../types';
import { Button } from '../../components/Button';
import { CheckCircle2, AlertTriangle, MapPin, Calendar, User } from 'lucide-react';

export const AdminReports: React.FC = () => {
  const [reports, setReports] = useState<Report[]>(MOCK_REPORTS);
  const [filter, setFilter] = useState<'ALL' | 'PENDING' | 'RESOLVED'>('ALL');

  const toggleStatus = (id: string) => {
    setReports(reports.map(r => 
      r.id === id 
        ? { ...r, status: r.status === 'PENDING' ? 'RESOLVED' : 'PENDING' }
        : r
    ));
  };

  const filteredReports = reports.filter(r => filter === 'ALL' || r.status === filter);

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Citizen Reports</h1>
          <p className="text-gray-500">Track and resolve issues reported by the community.</p>
        </div>
        <div className="flex gap-2">
           {(['ALL', 'PENDING', 'RESOLVED'] as const).map(status => (
             <button
               key={status}
               onClick={() => setFilter(status)}
               className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors border ${
                 filter === status 
                   ? 'bg-brand-50 text-brand-700 border-brand-200' 
                   : 'bg-white text-gray-600 border-gray-200 hover:bg-gray-50'
               }`}
             >
               {status === 'ALL' ? 'All Reports' : status}
             </button>
           ))}
        </div>
      </div>

      <div className="grid gap-4">
        {filteredReports.map(report => (
          <div key={report.id} className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm flex flex-col md:flex-row gap-6">
             <div className="flex-1">
               <div className="flex items-center gap-3 mb-2">
                 <span className={`px-2 py-1 text-xs font-bold rounded-full border ${
                   report.status === 'PENDING' ? 'bg-yellow-50 text-yellow-700 border-yellow-100' : 'bg-green-50 text-green-700 border-green-100'
                 }`}>
                   {report.status}
                 </span>
                 <span className="text-xs text-gray-400 font-mono">#{report.id}</span>
                 <span className="text-xs text-gray-400 flex items-center gap-1">
                   <Calendar size={12} /> {report.date}
                 </span>
               </div>
               
               <h3 className="text-lg font-bold text-gray-900 mb-1">{report.type}</h3>
               <p className="text-gray-600 mb-4">{report.description}</p>
               
               <div className="flex items-center gap-6 text-sm text-gray-500">
                 <div className="flex items-center gap-2">
                   <User size={16} className="text-gray-400" />
                   {report.citizenName}
                 </div>
                 <div className="flex items-center gap-2">
                   <MapPin size={16} className="text-gray-400" />
                   {report.location || 'Unknown Location'}
                 </div>
               </div>
             </div>
             
             <div className="flex flex-col justify-center gap-3 border-t md:border-t-0 md:border-l border-gray-100 pt-4 md:pt-0 md:pl-6">
                <Button 
                  onClick={() => toggleStatus(report.id)}
                  variant={report.status === 'PENDING' ? 'primary' : 'outline'}
                  size="sm"
                  className={report.status === 'RESOLVED' ? 'text-green-600 border-green-200 bg-green-50 hover:bg-green-100' : ''}
                >
                  {report.status === 'PENDING' ? (
                    <>Mark Resolved <CheckCircle2 size={16} className="ml-2" /></>
                  ) : (
                    <>Reopen Issue <AlertTriangle size={16} className="ml-2" /></>
                  )}
                </Button>
                <Button variant="outline" size="sm">View Location</Button>
             </div>
          </div>
        ))}
        
        {filteredReports.length === 0 && (
          <div className="text-center py-12 bg-white rounded-xl border border-dashed border-gray-300">
            <p className="text-gray-400">No reports found matching your filter.</p>
          </div>
        )}
      </div>
    </div>
  );
};