import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { UserRole } from '../types';
import { 
  LayoutDashboard, 
  Map as MapIcon, 
  Users, 
  FileText, 
  LogOut, 
  AlertTriangle,
  PlusCircle,
  Trash2
} from 'lucide-react';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ isOpen, onClose }) => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate('/');
  };

  if (!user) return null;

  const getLinks = () => {
    switch (user.role) {
      case UserRole.ADMIN:
        return [
          { to: '/admin/dashboard', icon: <LayoutDashboard size={20} />, label: 'Dashboard' },
          { to: '/admin/map', icon: <MapIcon size={20} />, label: 'Live Map' },
          { to: '/admin/bins', icon: <Trash2 size={20} />, label: 'Bin Registry' },
          { to: '/admin/users', icon: <Users size={20} />, label: 'User Management' },
          { to: '/admin/reports', icon: <FileText size={20} />, label: 'Reports' },
        ];
      case UserRole.COLLECTOR:
        return [
          { to: '/collector/dashboard', icon: <LayoutDashboard size={20} />, label: 'Tasks & Route' },
          { to: '/collector/alerts', icon: <AlertTriangle size={20} />, label: 'Urgent Alerts' },
        ];
      case UserRole.CITIZEN:
        return [
          { to: '/citizen/dashboard', icon: <LayoutDashboard size={20} />, label: 'Dashboard' },
          { to: '/citizen/report', icon: <PlusCircle size={20} />, label: 'Report Issue' },
        ];
      default:
        return [];
    }
  };

  const links = getLinks();

  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-20 md:hidden" 
          onClick={onClose}
        />
      )}

      {/* Sidebar Container */}
      <aside className={`fixed top-0 left-0 z-30 h-full w-64 bg-white border-r border-gray-200 transform transition-transform duration-300 ease-in-out md:translate-x-0 ${isOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="flex flex-col h-full">
          {/* Logo */}
          <div className="h-16 flex items-center px-6 border-b border-gray-100">
            <div className="flex items-center gap-2 text-brand-600">
              <div className="w-8 h-8 bg-brand-600 rounded-lg flex items-center justify-center text-white font-bold text-lg">B</div>
              <span className="text-xl font-bold text-gray-900 tracking-tight">BinTrack</span>
            </div>
          </div>

          {/* User Info */}
          <div className="p-6 bg-brand-50/50 border-b border-gray-100">
             <div className="flex items-center gap-3">
               <img src={user.avatar} alt={user.name} className="w-10 h-10 rounded-full border-2 border-white shadow-sm" />
               <div className="overflow-hidden">
                 <p className="text-sm font-semibold text-gray-900 truncate">{user.name}</p>
                 <p className="text-xs text-brand-600 font-medium">{user.role}</p>
               </div>
             </div>
          </div>

          {/* Navigation */}
          <nav className="flex-1 px-4 py-6 space-y-1 overflow-y-auto">
            {links.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                onClick={() => window.innerWidth < 768 && onClose()}
                className={({ isActive }) => `
                  flex items-center gap-3 px-4 py-3 text-sm font-medium rounded-lg transition-colors
                  ${isActive 
                    ? 'bg-brand-50 text-brand-700' 
                    : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'}
                `}
              >
                {link.icon}
                {link.label}
              </NavLink>
            ))}
          </nav>

          {/* Logout */}
          <div className="p-4 border-t border-gray-100">
            <button 
              onClick={handleLogout}
              className="flex w-full items-center gap-3 px-4 py-3 text-sm font-medium text-red-600 rounded-lg hover:bg-red-50 transition-colors"
            >
              <LogOut size={20} />
              Sign Out
            </button>
          </div>
        </div>
      </aside>
    </>
  );
};