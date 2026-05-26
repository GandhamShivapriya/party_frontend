import { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  FaUsers, FaDownload, FaSearch, FaSignOutAlt, FaStar,
  FaChevronLeft, FaChevronRight, FaFilter, FaVideo, FaImage
} from 'react-icons/fa';
import { useAuth } from '../context/AuthContext';
import { useDebounce } from '../hooks/useDebounce';
import api from '../utils/api';
import LoadingSpinner from '../components/LoadingSpinner';

const INDIAN_STATES = [
  '', 'Andhra Pradesh', 'Arunachal Pradesh', 'Assam', 'Bihar', 'Chhattisgarh',
  'Goa', 'Gujarat', 'Haryana', 'Himachal Pradesh', 'Jharkhand', 'Karnataka',
  'Kerala', 'Madhya Pradesh', 'Maharashtra', 'Manipur', 'Meghalaya', 'Mizoram',
  'Nagaland', 'Odisha', 'Punjab', 'Rajasthan', 'Sikkim', 'Tamil Nadu',
  'Telangana', 'Tripura', 'Uttar Pradesh', 'Uttarakhand', 'West Bengal',
  'Delhi', 'Jammu & Kashmir', 'Ladakh',
];

export default function AdminDashboard() {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const [members, setMembers] = useState([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [exporting, setExporting] = useState(false);
  const [stats, setStats] = useState({ total: 0, byState: [], byGender: [] });
  const [mediaMessage, setMediaMessage] = useState('');
  const [mediaError, setMediaError] = useState('');
  const [addingVideo, setAddingVideo] = useState(false);
  const [addingPhoto, setAddingPhoto] = useState(false);

  const [search, setSearch] = useState('');
  const [filters, setFilters] = useState({ state: '', gender: '', profession: '' });
  const [videoForm, setVideoForm] = useState({ title: '', youtubeUrl: '' });
  const [photoForm, setPhotoForm] = useState({ title: '', url: '', alt: '' });

  const debouncedSearch = useDebounce(search, 300);
  const LIMIT = 25;

  const fetchMembers = useCallback(async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams({
        page, limit: LIMIT,
        search: debouncedSearch,
        state: filters.state,
        gender: filters.gender,
        profession: filters.profession,
      });
      const res = await api.get(`/api/members?${params}`);
      const d = res.data.data;
      setMembers(d.members || []);
      setTotal(d.total || 0);
      if (d.stats) setStats(d.stats);
    } catch (err) {
      if (err.response?.status === 403) { logout(); navigate('/admin/login'); }
    } finally {
      setLoading(false);
    }
  }, [page, debouncedSearch, filters, logout, navigate]);

  useEffect(() => { fetchMembers(); }, [fetchMembers]);
  useEffect(() => { setPage(1); }, [debouncedSearch, filters]);

  const handleExport = async () => {
    setExporting(true);
    try {
      const res = await api.get('/api/admin/export', { responseType: 'blob' });
      const url = URL.createObjectURL(new Blob([res.data]));
      const a = document.createElement('a');
      a.href = url;
      a.download = 'members.xlsx';
      a.click();
      URL.revokeObjectURL(url);
    } catch {
      alert('Export failed. Please try again.');
    } finally {
      setExporting(false);
    }
  };

  const getApiMessage = (err, fallback) => (
    err.response?.data?.errors?.[0]?.message || fallback
  );

  const handleAddVideo = async (e) => {
    e.preventDefault();
    setMediaMessage('');
    setMediaError('');
    setAddingVideo(true);
    try {
      await api.post('/api/videos', videoForm);
      setVideoForm({ title: '', youtubeUrl: '' });
      setMediaMessage('Video added. Carousel keeps only the latest 7 videos automatically.');
    } catch (err) {
      setMediaError(getApiMessage(err, 'Failed to add video.'));
    } finally {
      setAddingVideo(false);
    }
  };

  const handleAddPhoto = async (e) => {
    e.preventDefault();
    setMediaMessage('');
    setMediaError('');
    setAddingPhoto(true);
    try {
      await api.post('/api/gallery/photos', photoForm);
      setPhotoForm({ title: '', url: '', alt: '' });
      setMediaMessage('Photo added. Gallery keeps only the latest 15 photos automatically.');
    } catch (err) {
      setMediaError(getApiMessage(err, 'Failed to add photo.'));
    } finally {
      setAddingPhoto(false);
    }
  };

  const handleLogout = () => { logout(); navigate('/admin/login'); };
  const totalPages = Math.ceil(total / LIMIT);

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-950">
      {/* Top Nav */}
      <header className="bg-primary shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2 text-white font-heading font-bold text-lg">
            <FaStar className="text-accent" />
            <span>Admin Dashboard</span>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={handleExport}
              disabled={exporting}
              className="flex items-center gap-2 bg-accent hover:bg-yellow-400 text-gray-900 font-semibold px-4 py-2 rounded-full text-sm transition-colors disabled:opacity-60"
            >
              <FaDownload size={14} />
              {exporting ? 'Exporting...' : 'Export Excel'}
            </button>
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 text-white/70 hover:text-white text-sm transition-colors"
            >
              <FaSignOutAlt />
              Logout
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            className="bg-white dark:bg-gray-900 rounded-2xl p-5 shadow flex items-center gap-4"
          >
            <div className="bg-primary/10 rounded-xl p-3">
              <FaUsers className="text-primary text-2xl" />
            </div>
            <div>
              <p className="text-textLight/60 dark:text-textDark/60 text-xs font-medium">Total Members</p>
              <p className="text-3xl font-heading font-bold text-primary dark:text-white">{stats.total || total}</p>
            </div>
          </motion.div>

          {(stats.byGender || []).map((g, i) => (
            <motion.div
              key={g.gender}
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 * (i + 1) }}
              className="bg-white dark:bg-gray-900 rounded-2xl p-5 shadow"
            >
              <p className="text-textLight/60 dark:text-textDark/60 text-xs font-medium mb-1">{g.gender}</p>
              <p className="text-2xl font-heading font-bold text-primary dark:text-white">{g.count}</p>
              <p className="text-xs text-textLight/40 dark:text-textDark/40 mt-1">members</p>
            </motion.div>
          ))}

          {stats.byState?.slice(0, 1).map(s => (
            <motion.div
              key={s.state}
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}
              className="bg-white dark:bg-gray-900 rounded-2xl p-5 shadow"
            >
              <p className="text-textLight/60 dark:text-textDark/60 text-xs font-medium mb-1">Top State</p>
              <p className="text-lg font-heading font-bold text-primary dark:text-white">{s.state}</p>
              <p className="text-xs text-textLight/40 dark:text-textDark/40">{s.count} members</p>
            </motion.div>
          ))}
        </div>

        {/* Media Management */}
        <div className="bg-white dark:bg-gray-900 rounded-2xl p-5 shadow">
          <div className="flex flex-col gap-1 mb-5">
            <h3 className="font-heading font-bold text-textLight dark:text-textDark">Media Management</h3>
            <p className="text-xs text-textLight/50 dark:text-textDark/50">
              Add homepage carousel videos and gallery photos. Videos keep the latest 7, photos keep the latest 15.
            </p>
          </div>

          {mediaMessage && (
            <div className="mb-4 rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-700 dark:border-green-800 dark:bg-green-900/20 dark:text-green-300">
              {mediaMessage}
            </div>
          )}
          {mediaError && (
            <div className="mb-4 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700 dark:border-red-800 dark:bg-red-900/20 dark:text-red-300">
              {mediaError}
            </div>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            <form onSubmit={handleAddVideo} className="rounded-xl border border-gray-100 dark:border-gray-800 p-4 space-y-3">
              <div className="flex items-center gap-2 text-primary dark:text-accent font-heading font-semibold">
                <FaVideo />
                <span>Add Carousel Video</span>
              </div>
              <input
                type="text"
                value={videoForm.title}
                onChange={e => setVideoForm(prev => ({ ...prev, title: e.target.value }))}
                placeholder="Video title"
                className="w-full px-4 py-2.5 rounded-lg border border-gray-200 dark:border-gray-700 bg-bgLight dark:bg-gray-800 text-textLight dark:text-textDark text-sm outline-none focus:ring-2 focus:ring-primary/30"
              />
              <input
                type="url"
                value={videoForm.youtubeUrl}
                onChange={e => setVideoForm(prev => ({ ...prev, youtubeUrl: e.target.value }))}
                placeholder="https://www.youtube.com/watch?v=..."
                className="w-full px-4 py-2.5 rounded-lg border border-gray-200 dark:border-gray-700 bg-bgLight dark:bg-gray-800 text-textLight dark:text-textDark text-sm outline-none focus:ring-2 focus:ring-primary/30"
              />
              <button
                type="submit"
                disabled={addingVideo}
                className="bg-primary hover:bg-primary/90 disabled:opacity-60 text-white font-semibold px-5 py-2.5 rounded-full text-sm transition-colors"
              >
                {addingVideo ? 'Adding...' : 'Add Video'}
              </button>
            </form>

            <form onSubmit={handleAddPhoto} className="rounded-xl border border-gray-100 dark:border-gray-800 p-4 space-y-3">
              <div className="flex items-center gap-2 text-primary dark:text-accent font-heading font-semibold">
                <FaImage />
                <span>Add Gallery Photo</span>
              </div>
              <input
                type="text"
                value={photoForm.title}
                onChange={e => setPhotoForm(prev => ({ ...prev, title: e.target.value }))}
                placeholder="Photo title"
                className="w-full px-4 py-2.5 rounded-lg border border-gray-200 dark:border-gray-700 bg-bgLight dark:bg-gray-800 text-textLight dark:text-textDark text-sm outline-none focus:ring-2 focus:ring-primary/30"
              />
              <input
                type="url"
                value={photoForm.url}
                onChange={e => setPhotoForm(prev => ({ ...prev, url: e.target.value }))}
                placeholder="https://example.com/photo.jpg"
                className="w-full px-4 py-2.5 rounded-lg border border-gray-200 dark:border-gray-700 bg-bgLight dark:bg-gray-800 text-textLight dark:text-textDark text-sm outline-none focus:ring-2 focus:ring-primary/30"
              />
              <input
                type="text"
                value={photoForm.alt}
                onChange={e => setPhotoForm(prev => ({ ...prev, alt: e.target.value }))}
                placeholder="Alt text optional"
                className="w-full px-4 py-2.5 rounded-lg border border-gray-200 dark:border-gray-700 bg-bgLight dark:bg-gray-800 text-textLight dark:text-textDark text-sm outline-none focus:ring-2 focus:ring-primary/30"
              />
              <button
                type="submit"
                disabled={addingPhoto}
                className="bg-primary hover:bg-primary/90 disabled:opacity-60 text-white font-semibold px-5 py-2.5 rounded-full text-sm transition-colors"
              >
                {addingPhoto ? 'Adding...' : 'Add Photo'}
              </button>
            </form>
          </div>
        </div>

        {/* Search & Filters */}
        <div className="bg-white dark:bg-gray-900 rounded-2xl p-5 shadow">
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <FaSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm" />
              <input
                type="text"
                value={search}
                onChange={e => setSearch(e.target.value)}
                placeholder="Search by name, email, district, state..."
                className="w-full pl-9 pr-4 py-2.5 rounded-lg border border-gray-200 dark:border-gray-700 bg-bgLight dark:bg-gray-800 text-textLight dark:text-textDark text-sm outline-none focus:ring-2 focus:ring-primary/30"
              />
            </div>
            <div className="flex items-center gap-2 flex-wrap">
              <FaFilter className="text-gray-400 text-sm" />
              {[
                { key: 'state', options: INDIAN_STATES, placeholder: 'All States' },
                { key: 'gender', options: ['', 'Male', 'Female', 'Other'], placeholder: 'All Genders' },
              ].map(f => (
                <select
                  key={f.key}
                  value={filters[f.key]}
                  onChange={e => setFilters(prev => ({ ...prev, [f.key]: e.target.value }))}
                  className="px-3 py-2.5 rounded-lg border border-gray-200 dark:border-gray-700 bg-bgLight dark:bg-gray-800 text-textLight dark:text-textDark text-sm outline-none focus:ring-2 focus:ring-primary/30"
                >
                  <option value="">{f.placeholder}</option>
                  {f.options.filter(Boolean).map(o => <option key={o} value={o}>{o}</option>)}
                </select>
              ))}
              {(search || filters.state || filters.gender) && (
                <button
                  onClick={() => { setSearch(''); setFilters({ state: '', gender: '', profession: '' }); }}
                  className="text-secondary text-sm hover:underline"
                >
                  Clear
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Table */}
        <div className="bg-white dark:bg-gray-900 rounded-2xl shadow overflow-hidden">
          <div className="px-5 py-4 border-b border-gray-100 dark:border-gray-800 flex items-center justify-between">
            <h3 className="font-heading font-bold text-textLight dark:text-textDark">
              Members ({total})
            </h3>
            <span className="text-xs text-textLight/50 dark:text-textDark/50">
              Page {page} of {totalPages || 1}
            </span>
          </div>

          {loading ? (
            <LoadingSpinner />
          ) : members.length === 0 ? (
            <div className="text-center py-16 text-textLight/50 dark:text-textDark/50">
              No members found.
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-gray-50 dark:bg-gray-800">
                  <tr>
                    {['#', 'Full Name', 'Mobile', 'Email', 'District', 'State', 'Profession', 'Age', 'Gender', 'Registered'].map(h => (
                      <th key={h} className="px-4 py-3 text-left text-xs font-semibold text-textLight/60 dark:text-textDark/60 uppercase tracking-wider whitespace-nowrap">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
                  {members.map((m, i) => (
                    <tr key={m.id} className="hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors">
                      <td className="px-4 py-3 text-textLight/50 dark:text-textDark/50">{(page - 1) * LIMIT + i + 1}</td>
                      <td className="px-4 py-3 font-medium text-textLight dark:text-textDark whitespace-nowrap">{m.full_name}</td>
                      <td className="px-4 py-3 text-textLight/70 dark:text-textDark/70">{m.mobile_number}</td>
                      <td className="px-4 py-3 text-textLight/70 dark:text-textDark/70">{m.email}</td>
                      <td className="px-4 py-3 text-textLight/70 dark:text-textDark/70">{m.district}</td>
                      <td className="px-4 py-3 text-textLight/70 dark:text-textDark/70">{m.state}</td>
                      <td className="px-4 py-3 text-textLight/70 dark:text-textDark/70">{m.profession}</td>
                      <td className="px-4 py-3 text-textLight/70 dark:text-textDark/70">{m.age}</td>
                      <td className="px-4 py-3">
                        <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                          m.gender === 'Male' ? 'bg-blue-100 text-blue-700' :
                          m.gender === 'Female' ? 'bg-pink-100 text-pink-700' :
                          'bg-gray-100 text-gray-700'
                        }`}>{m.gender}</span>
                      </td>
                      <td className="px-4 py-3 text-textLight/50 dark:text-textDark/50 whitespace-nowrap">
                        {new Date(m.created_at).toLocaleDateString('en-IN')}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="px-5 py-4 border-t border-gray-100 dark:border-gray-800 flex items-center justify-between">
              <button
                onClick={() => setPage(p => Math.max(1, p - 1))}
                disabled={page === 1}
                className="flex items-center gap-1 text-sm text-primary disabled:text-gray-300 hover:underline disabled:no-underline"
              >
                <FaChevronLeft size={12} /> Previous
              </button>
              <div className="flex gap-1">
                {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                  const p = Math.max(1, Math.min(page - 2, totalPages - 4)) + i;
                  return (
                    <button
                      key={p}
                      onClick={() => setPage(p)}
                      className={`w-8 h-8 rounded-lg text-sm font-medium transition-colors ${
                        p === page ? 'bg-primary text-white' : 'text-textLight dark:text-textDark hover:bg-gray-100 dark:hover:bg-gray-800'
                      }`}
                    >
                      {p}
                    </button>
                  );
                })}
              </div>
              <button
                onClick={() => setPage(p => Math.min(totalPages, p + 1))}
                disabled={page === totalPages}
                className="flex items-center gap-1 text-sm text-primary disabled:text-gray-300 hover:underline disabled:no-underline"
              >
                Next <FaChevronRight size={12} />
              </button>
            </div>
          )}
        </div>

        {/* Top States */}
        {stats.byState?.length > 0 && (
          <div className="bg-white dark:bg-gray-900 rounded-2xl p-5 shadow">
            <h3 className="font-heading font-bold text-textLight dark:text-textDark mb-4">Top States</h3>
            <div className="space-y-3">
              {stats.byState.map(s => (
                <div key={s.state} className="flex items-center gap-3">
                  <span className="text-sm text-textLight/70 dark:text-textDark/70 w-32 truncate">{s.state}</span>
                  <div className="flex-1 bg-gray-100 dark:bg-gray-800 rounded-full h-2">
                    <div
                      className="bg-primary rounded-full h-2 transition-all duration-500"
                      style={{ width: `${Math.min(100, (s.count / (stats.total || 1)) * 100)}%` }}
                    />
                  </div>
                  <span className="text-sm font-semibold text-primary dark:text-accent w-8 text-right">{s.count}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
