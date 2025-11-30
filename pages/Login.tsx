import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { Button } from '../components/Button';
import { Loader2, AlertCircle, CheckCircle2 } from 'lucide-react';
import { UserRole } from '../types';

export const Login: React.FC = () => {
  const navigate = useNavigate();
  const { login } = useAuth();
  
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    
    try {
      await login(email, password);
      // Navigation is handled by the ProtectedRoute or useEffect in App, 
      // but we can force redirect here for better UX
      navigate('/dashboard-redirect');
    } catch (err: any) {
      setError(err.message || 'Failed to login');
    } finally {
      setLoading(false);
    }
  };

  const fillDemoCredentials = (role: UserRole) => {
    switch (role) {
      case UserRole.ADMIN:
        setEmail('admin@bintrack.com');
        setPassword('password123');
        break;
      case UserRole.COLLECTOR:
        setEmail('collector@bintrack.com');
        setPassword('password123');
        break;
      case UserRole.CITIZEN:
        setEmail('citizen@bintrack.com');
        setPassword('password123');
        break;
    }
    setError(null);
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-xl border border-gray-100 w-full max-w-md p-8 relative overflow-hidden">
        {/* Decorative background element */}
        <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-brand-400 to-brand-600"></div>

        <div className="text-center mb-8">
          <div className="w-12 h-12 bg-brand-600 rounded-xl flex items-center justify-center text-white font-bold text-2xl mx-auto mb-4 shadow-lg shadow-brand-200">B</div>
          <h2 className="text-2xl font-bold text-gray-900">Welcome Back</h2>
          <p className="text-gray-500 mt-2">Sign in to your BinTrack account.</p>
        </div>

        {error && (
          <div className="mb-6 p-4 bg-red-50 border border-red-100 rounded-lg flex items-start gap-3 text-red-700 text-sm">
            <AlertCircle size={18} className="mt-0.5 flex-shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-5">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
            <input 
              type="email" 
              required
              className="w-full px-4 py-2.5 rounded-lg border border-gray-300 focus:ring-2 focus:ring-brand-500 focus:border-brand-500 outline-none transition-all"
              placeholder="name@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div>
            <div className="flex justify-between mb-1">
              <label className="block text-sm font-medium text-gray-700">Password</label>
              <a href="#" className="text-xs font-medium text-brand-600 hover:text-brand-700">Forgot password?</a>
            </div>
            <input 
              type="password" 
              required
              className="w-full px-4 py-2.5 rounded-lg border border-gray-300 focus:ring-2 focus:ring-brand-500 focus:border-brand-500 outline-none transition-all"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <Button type="submit" disabled={loading} className="w-full py-2.5" size="lg">
            {loading ? (
              <div className="flex items-center justify-center gap-2">
                <Loader2 className="animate-spin w-5 h-5" /> Signing in...
              </div>
            ) : 'Sign In'}
          </Button>
        </form>

        <div className="mt-8">
          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-200"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-2 bg-white text-gray-500">Demo Access</span>
            </div>
          </div>

          <div className="mt-4 grid grid-cols-3 gap-2">
            {[UserRole.ADMIN, UserRole.COLLECTOR, UserRole.CITIZEN].map((role) => (
              <button
                key={role}
                type="button"
                onClick={() => fillDemoCredentials(role)}
                className="flex flex-col items-center justify-center p-2 rounded-lg border border-gray-200 hover:bg-gray-50 hover:border-gray-300 transition-all text-xs font-medium text-gray-600 group"
              >
                <div className="w-8 h-8 rounded-full bg-gray-100 group-hover:bg-white flex items-center justify-center mb-1 transition-colors">
                  <CheckCircle2 size={16} className="text-gray-400 group-hover:text-brand-500" />
                </div>
                {role}
              </button>
            ))}
          </div>
        </div>

        <p className="mt-8 text-center text-sm text-gray-500">
          Don't have an account? <Link to="/register" className="text-brand-600 font-medium hover:underline">Create Account</Link>
        </p>
      </div>
    </div>
  );
};