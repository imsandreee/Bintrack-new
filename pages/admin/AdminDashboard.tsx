import React from 'react';
import { Card, StatCard } from '../../components/Card';
import { useBins } from '../../contexts/BinContext';
import { Trash2, Activity, AlertOctagon, Scale } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from 'recharts';
import { BinStatus } from '../../types';

export const AdminDashboard: React.FC = () => {
  const { bins } = useBins();
  
  const totalBins = bins.length;
  const fullBins = bins.filter(b => b.status === BinStatus.FULL).length;
  const nearFullBins = bins.filter(b => b.status === BinStatus.NEAR_FULL).length;
  const normalBins = bins.filter(b => b.status === BinStatus.NORMAL).length;
  const totalWeight = bins.reduce((acc, bin) => acc + bin.weight, 0).toFixed(1);

  const pieData = [
    { name: 'Normal', value: normalBins, color: '#10b981' },
    { name: 'Near Full', value: nearFullBins, color: '#eab308' },
    { name: 'Full', value: fullBins, color: '#dc2626' },
  ];

  const barData = bins.map(bin => ({
    name: bin.id,
    level: bin.fillLevel,
    weight: bin.weight,
  }));

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900">Admin Overview</h1>
        <span className="flex items-center gap-2 text-sm text-brand-600 bg-brand-50 px-3 py-1 rounded-full animate-pulse">
          <span className="w-2 h-2 rounded-full bg-brand-600"></span>
          Live IoT Data Active
        </span>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          title="Total Smart Bins" 
          value={totalBins} 
          icon={<Trash2 size={24} />} 
          trend="+2 added today" 
          trendUp={true}
        />
        <StatCard 
          title="Critical Alerts" 
          value={fullBins} 
          icon={<AlertOctagon size={24} />} 
          color="bg-red-50 text-red-600"
          trend={fullBins > 0 ? "Requires attention" : "Status optimal"} 
          trendUp={fullBins === 0}
        />
        <StatCard 
          title="Current Total Load" 
          value={`${totalWeight} kg`}
          icon={<Scale size={24} />} 
          color="bg-orange-50 text-orange-600"
        />
        <StatCard 
          title="Active Sensors" 
          value="100%" 
          icon={<Activity size={24} />} 
          color="bg-blue-50 text-blue-600"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Status Distribution */}
        <Card title="Bin Status Distribution" className="lg:col-span-1">
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend verticalAlign="bottom" height={36}/>
              </PieChart>
            </ResponsiveContainer>
          </div>
        </Card>

        {/* Fill Levels Chart */}
        <Card title="Real-Time Fill Levels vs Weight" className="lg:col-span-2">
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={barData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="name" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis yAxisId="left" orientation="left" stroke="#10b981" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis yAxisId="right" orientation="right" stroke="#f97316" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip 
                  cursor={{ fill: '#f3f4f6' }}
                  contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                />
                <Bar yAxisId="left" dataKey="level" fill="#10b981" name="Fill %" radius={[4, 4, 0, 0]} barSize={20} />
                <Bar yAxisId="right" dataKey="weight" fill="#f97316" name="Weight (kg)" radius={[4, 4, 0, 0]} barSize={20} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>

      {/* Recent Activity Table */}
      <Card title="Recent Sensor Updates">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead>
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Bin ID</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Location</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Fill Level</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Weight</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {bins.map((bin) => (
                <tr key={bin.id}>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{bin.id}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{bin.location}</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full 
                      ${bin.status === BinStatus.FULL ? 'bg-red-100 text-red-800' : 
                        bin.status === BinStatus.NEAR_FULL ? 'bg-yellow-100 text-yellow-800' : 
                        'bg-green-100 text-green-800'}`}>
                      {bin.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    <div className="w-full bg-gray-200 rounded-full h-2.5 w-24">
                      <div className={`h-2.5 rounded-full transition-all duration-500 ${bin.fillLevel > 90 ? 'bg-red-600' : bin.fillLevel > 75 ? 'bg-yellow-500' : 'bg-brand-500'}`} style={{ width: `${bin.fillLevel}%` }}></div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{bin.weight.toFixed(1)} kg</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
};