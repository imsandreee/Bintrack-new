import React, { useState } from 'react';
import { useBins } from '../../contexts/BinContext';
import { Card } from '../../components/Card';
import { Button } from '../../components/Button';
import { Modal } from '../../components/Modal';
import { Trash2, Edit2, Plus, Scale, Battery } from 'lucide-react';
import { Bin } from '../../types';

export const AdminBins: React.FC = () => {
  const { bins, addBin, updateBin, deleteBin } = useBins();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingBin, setEditingBin] = useState<Bin | null>(null);

  // Form State
  const [formData, setFormData] = useState({
    location: '',
    maxWeight: 50,
    coordinates: { x: 50, y: 50 }
  });

  const handleOpenModal = (bin?: Bin) => {
    if (bin) {
      setEditingBin(bin);
      setFormData({
        location: bin.location,
        maxWeight: bin.maxWeight,
        coordinates: bin.coordinates
      });
    } else {
      setEditingBin(null);
      setFormData({
        location: '',
        maxWeight: 50,
        coordinates: { x: 50, y: 50 }
      });
    }
    setIsModalOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingBin) {
      updateBin(editingBin.id, formData);
    } else {
      addBin(formData);
    }
    setIsModalOpen(false);
  };

  const handleDelete = (id: string) => {
    if (window.confirm('Are you sure you want to delete this bin?')) {
      deleteBin(id);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Bin Management</h1>
          <p className="text-gray-500">Register, update, and monitor smart bin configurations.</p>
        </div>
        <Button onClick={() => handleOpenModal()} className="gap-2">
          <Plus size={18} /> Register Bin
        </Button>
      </div>

      <Card className="!p-0 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Bin ID</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Location</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Fill Level</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Weight (kg)</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Device Health</th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {bins.map((bin) => (
                <tr key={bin.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-bold text-gray-900">{bin.id}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">{bin.location}</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center gap-2">
                       <div className="w-16 bg-gray-200 rounded-full h-2">
                         <div 
                           className={`h-2 rounded-full transition-all duration-500 ${bin.fillLevel > 90 ? 'bg-red-500' : 'bg-brand-500'}`} 
                           style={{ width: `${bin.fillLevel}%` }}
                         ></div>
                       </div>
                       <span className="text-xs text-gray-500">{bin.fillLevel}%</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center gap-2 text-sm text-gray-700">
                      <Scale size={16} className="text-gray-400" />
                      <span className="font-mono">{bin.weight.toFixed(1)} / {bin.maxWeight}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full 
                      ${bin.status === 'FULL' ? 'bg-red-100 text-red-800' : 
                        bin.status === 'NEAR_FULL' ? 'bg-yellow-100 text-yellow-800' : 
                        'bg-green-100 text-green-800'}`}>
                      {bin.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center gap-3 text-xs text-gray-500">
                      <div className="flex items-center gap-1" title="Battery">
                        <Battery size={14} className={bin.battery && bin.battery < 20 ? 'text-red-500' : 'text-green-500'} />
                        {bin.battery}%
                      </div>
                      <div>{bin.temperature}°C</div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                    <button onClick={() => handleOpenModal(bin)} className="text-brand-600 hover:text-brand-900 mr-3">
                      <Edit2 size={18} />
                    </button>
                    <button onClick={() => handleDelete(bin.id)} className="text-red-600 hover:text-red-900">
                      <Trash2 size={18} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      <Modal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        title={editingBin ? `Edit Bin ${editingBin.id}` : "Register New Bin"}
        footer={
          <>
            <Button variant="secondary" onClick={() => setIsModalOpen(false)}>Cancel</Button>
            <Button onClick={handleSubmit}>{editingBin ? "Save Changes" : "Register Bin"}</Button>
          </>
        }
      >
        <form className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Location / Zone</label>
            <input 
              type="text" 
              required
              className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-brand-500 outline-none"
              placeholder="e.g. Central Station Gate 1"
              value={formData.location}
              onChange={(e) => setFormData({...formData, location: e.target.value})}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Max Capacity (Weight in kg)</label>
            <input 
              type="number" 
              required
              className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-brand-500 outline-none"
              placeholder="50"
              value={formData.maxWeight}
              onChange={(e) => setFormData({...formData, maxWeight: Number(e.target.value)})}
            />
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Lat (Map X%)</label>
              <input 
                type="number" 
                className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-brand-500 outline-none"
                value={formData.coordinates.x}
                onChange={(e) => setFormData({...formData, coordinates: {...formData.coordinates, x: Number(e.target.value)}})}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Lng (Map Y%)</label>
              <input 
                type="number" 
                className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-brand-500 outline-none"
                value={formData.coordinates.y}
                onChange={(e) => setFormData({...formData, coordinates: {...formData.coordinates, y: Number(e.target.value)}})}
              />
            </div>
          </div>
        </form>
      </Modal>
    </div>
  );
};