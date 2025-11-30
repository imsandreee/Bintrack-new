import React, { useState } from 'react';
import { Card } from '../../components/Card';
import { MapVisual } from '../../components/MapVisual';
import { useBins } from '../../contexts/BinContext';
import { MOCK_REPORTS } from '../../constants';
import { Button } from '../../components/Button';
import { Plus, Camera, MapPin } from 'lucide-react';

export const CitizenDashboard: React.FC = () => {
  const { bins } = useBins();
  const [showReportForm, setShowReportForm] = useState(false);

  return (
    <div className="space-y-6">
      <div className="bg-brand-600 rounded-2xl p-8 text-white shadow-lg">
        <h1 className="text-3xl font-bold mb-2">Hello, Citizen!</h1>
        <p className="text-brand-100 max-w-xl">Help us keep the city clean. Check bin availability before you go, or report any issues you see.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Nearby Bins Map */}
        <Card title="Find Nearest Bin" className="h-96 flex flex-col">
          <div className="flex-1 relative rounded-lg overflow-hidden">
             <MapVisual bins={bins} height="h-full" />
          </div>
        </Card>

        {/* Report Issue Section */}
        <Card title="Community Reports">
          {!showReportForm ? (
            <div className="space-y-4">
              <Button onClick={() => setShowReportForm(true)} className="w-full gap-2">
                <Plus size={18} /> Report an Issue
              </Button>
              
              <div className="mt-4">
                <h4 className="text-sm font-semibold text-gray-500 mb-3 uppercase tracking-wider">My Recent Reports</h4>
                <div className="space-y-3">
                  {MOCK_REPORTS.map(report => (
                    <div key={report.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg border border-gray-100">
                       <div>
                         <p className="font-medium text-gray-900 text-sm">{report.type}</p>
                         <p className="text-xs text-gray-500">{report.date}</p>
                       </div>
                       <span className={`px-2 py-1 text-xs rounded-full font-medium ${report.status === 'RESOLVED' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}`}>
                         {report.status}
                       </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <form className="space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-300">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Issue Type</label>
                <select className="w-full rounded-lg border-gray-300 border p-2 text-sm focus:ring-brand-500 focus:border-brand-500">
                  <option>Overflowing Bin</option>
                  <option>Damaged Bin</option>
                  <option>Bad Odor</option>
                  <option>Illegal Dumping</option>
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Location</label>
                <div className="flex gap-2">
                  <input type="text" placeholder="Detecting location..." className="flex-1 rounded-lg border-gray-300 border p-2 text-sm bg-gray-50" disabled />
                  <Button type="button" variant="outline" size="sm"><MapPin size={16} /></Button>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                <textarea rows={3} className="w-full rounded-lg border-gray-300 border p-2 text-sm focus:ring-brand-500 focus:border-brand-500" placeholder="Describe the issue..."></textarea>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Photo Evidence</label>
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:bg-gray-50 cursor-pointer transition-colors">
                  <Camera className="mx-auto h-8 w-8 text-gray-400 mb-2" />
                  <p className="text-xs text-gray-500">Click to upload photo</p>
                </div>
              </div>

              <div className="flex gap-2 pt-2">
                <Button type="button" className="flex-1">Submit Report</Button>
                <Button type="button" variant="secondary" onClick={() => setShowReportForm(false)}>Cancel</Button>
              </div>
            </form>
          )}
        </Card>
      </div>

      <div className="bg-blue-50 border border-blue-100 rounded-xl p-4 flex items-start gap-3">
        <div className="p-2 bg-blue-100 rounded-full text-blue-600">
          <MapPin size={20} />
        </div>
        <div>
          <h4 className="font-semibold text-blue-900">Collection Schedule</h4>
          <p className="text-sm text-blue-700">Your area (Zone 1) is scheduled for collection every <span className="font-bold">Monday and Thursday</span> between 8:00 AM - 11:00 AM.</p>
        </div>
      </div>
    </div>
  );
};