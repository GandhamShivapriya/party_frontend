import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaStar, FaLock } from 'react-icons/fa';
import { useAuth } from '../context/AuthContext';
import api from '../utils/api';

export default function AdminLogin() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email || !password) { setError('Both fields are required.'); return; }
    setLoading(true);
    setError('');
    try {
      const res = await api.post('/api/admin/login', { email, password });
      login(res.data.data.token);
      navigate('/admin/dashboard');
    } catch (err) {
      setError(err.response?.data?.errors?.[0]?.message || 'Login failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary via-blue-900 to-gray-900 flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="bg-white dark:bg-gray-900 rounded-2xl shadow-2xl w-full max-w-md overflow-hidden"
      >
        {/* Header */}
        <div className="bg-gradient-to-r from-primary to-blue-800 p-8 text-center">
          <div className="flex justify-center mb-3">
            <div className="bg-accent/20 rounded-full p-4">
              <FaLock className="text-accent text-3xl" />
            </div>
          </div>
          <div className="flex items-center justify-center gap-2 mb-1">
            <FaStar className="text-accent" />
            <span className="text-white font-heading font-bold text-lg">People's Party</span>
          </div>
          <p className="text-white/70 text-sm">Admin Dashboard Login</p>
        </div>

        <form onSubmit={handleSubmit} className="p-8 space-y-5">
          {error && (
            <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 text-red-600 rounded-lg px-4 py-3 text-sm">
              {error}
            </div>
          )}

          <div>
            <label className="block text-sm font-medium text-textLight dark:text-textDark mb-1">Email Address</label>
            <input
              type="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              placeholder="admin@party.org"
              className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-bgLight dark:bg-gray-800 text-textLight dark:text-textDark outline-none focus:ring-2 focus:ring-primary/30 text-sm"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-textLight dark:text-textDark mb-1">Password</label>
            <input
              type="password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-bgLight dark:bg-gray-800 text-textLight dark:text-textDark outline-none focus:ring-2 focus:ring-primary/30 text-sm"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-primary hover:bg-primary/90 disabled:opacity-60 text-white font-heading font-bold py-3 rounded-full transition-all duration-300 hover:scale-[1.02]"
          >
            {loading ? 'Signing in...' : 'Sign In'}
          </button>

          <p className="text-center text-xs text-textLight/50 dark:text-textDark/50">
            Default: admin@party.org / admin123
          </p>
        </form>
      </motion.div>
    </div>
  );
}
