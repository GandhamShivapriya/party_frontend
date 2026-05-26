import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaTimes, FaUserPlus, FaCheckCircle } from 'react-icons/fa';
import { validateMemberForm } from '../utils/validators';
import api from '../utils/api';

const INITIAL = {
  fullName: '', mobileNumber: '', email: '', address: '',
  district: '', state: '', profession: '', age: '', gender: '',
};

const INDIAN_STATES = [
  'Andhra Pradesh','Arunachal Pradesh','Assam','Bihar','Chhattisgarh','Goa','Gujarat',
  'Haryana','Himachal Pradesh','Jharkhand','Karnataka','Kerala','Madhya Pradesh',
  'Maharashtra','Manipur','Meghalaya','Mizoram','Nagaland','Odisha','Punjab',
  'Rajasthan','Sikkim','Tamil Nadu','Telangana','Tripura','Uttar Pradesh',
  'Uttarakhand','West Bengal','Delhi','Jammu & Kashmir','Ladakh',
];

export default function MembershipModal({ delay = 1500, onClose }) {
  const [visible, setVisible] = useState(false);
  const [formData, setFormData] = useState(INITIAL);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [apiError, setApiError] = useState('');

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), delay);
    return () => clearTimeout(t);
  }, [delay]);

  const handleClose = () => {
    setVisible(false);
    setTimeout(onClose, 300);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validateMemberForm(formData);
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }

    setSubmitting(true);
    setApiError('');
    try {
      await api.post('/api/members', { ...formData, age: parseInt(formData.age, 10) });
      setSubmitted(true);
    } catch (err) {
      const msg = err.response?.data?.errors?.[0]?.message || 'Registration failed. Please try again.';
      setApiError(msg);
    } finally {
      setSubmitting(false);
    }
  };

  const fields = [
    { name: 'fullName', label: 'Full Name', type: 'text', placeholder: 'Enter your full name' },
    { name: 'mobileNumber', label: 'Mobile Number', type: 'tel', placeholder: '10-digit mobile number' },
    { name: 'email', label: 'Email Address', type: 'email', placeholder: 'your@email.com' },
    { name: 'address', label: 'Address', type: 'text', placeholder: 'Your full address' },
    { name: 'district', label: 'District', type: 'text', placeholder: 'Your district' },
    { name: 'profession', label: 'Profession', type: 'text', placeholder: 'Your profession' },
    { name: 'age', label: 'Age', type: 'number', placeholder: '18-120' },
  ];

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4"
          onClick={handleClose}
        >
          <motion.div
            initial={{ scale: 0.85, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.85, opacity: 0 }}
            transition={{ duration: 0.35, type: 'spring', stiffness: 200 }}
            className="bg-white dark:bg-gray-900 rounded-2xl shadow-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto"
            onClick={e => e.stopPropagation()}
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-primary to-blue-800 p-6 rounded-t-2xl relative">
              <button onClick={handleClose} className="absolute top-4 right-4 text-white/70 hover:text-white transition-colors">
                <FaTimes size={20} />
              </button>
              <div className="flex items-center gap-3">
                <div className="bg-accent/20 rounded-full p-3">
                  <FaUserPlus className="text-accent text-2xl" />
                </div>
                <div>
                  <h2 className="text-white font-heading font-bold text-xl">Join the Movement</h2>
                  <p className="text-white/70 text-sm">Register as a party member today</p>
                </div>
              </div>
            </div>

            <div className="p-6">
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-8"
                >
                  <FaCheckCircle className="text-green-500 text-6xl mx-auto mb-4" />
                  <h3 className="font-heading font-bold text-2xl text-primary dark:text-white mb-2">
                    Welcome to the Party!
                  </h3>
                  <p className="text-textLight/70 dark:text-textDark/70 mb-6">
                    Your membership registration was successful. We'll be in touch soon.
                  </p>
                  <button
                    onClick={handleClose}
                    className="bg-primary text-white px-8 py-3 rounded-full font-heading font-semibold hover:bg-primary/90 transition-colors"
                  >
                    Close
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  {apiError && (
                    <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 text-red-600 dark:text-red-400 rounded-lg px-4 py-3 text-sm">
                      {apiError}
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {fields.map(f => (
                      <div key={f.name} className={f.name === 'address' ? 'sm:col-span-2' : ''}>
                        <label className="block text-sm font-medium text-textLight dark:text-textDark mb-1">
                          {f.label} <span className="text-red-500">*</span>
                        </label>
                        <input
                          type={f.type}
                          name={f.name}
                          value={formData[f.name]}
                          onChange={handleChange}
                          placeholder={f.placeholder}
                          className={`w-full px-4 py-2.5 rounded-lg border text-sm bg-bgLight dark:bg-gray-800 text-textLight dark:text-textDark outline-none transition-colors focus:ring-2 focus:ring-primary/30 ${
                            errors[f.name] ? 'border-red-400' : 'border-gray-300 dark:border-gray-600'
                          }`}
                        />
                        {errors[f.name] && <p className="text-red-500 text-xs mt-1">{errors[f.name]}</p>}
                      </div>
                    ))}

                    {/* State dropdown */}
                    <div>
                      <label className="block text-sm font-medium text-textLight dark:text-textDark mb-1">
                        State <span className="text-red-500">*</span>
                      </label>
                      <select
                        name="state"
                        value={formData.state}
                        onChange={handleChange}
                        className={`w-full px-4 py-2.5 rounded-lg border text-sm bg-bgLight dark:bg-gray-800 text-textLight dark:text-textDark outline-none focus:ring-2 focus:ring-primary/30 ${
                          errors.state ? 'border-red-400' : 'border-gray-300 dark:border-gray-600'
                        }`}
                      >
                        <option value="">Select State</option>
                        {INDIAN_STATES.map(s => <option key={s} value={s}>{s}</option>)}
                      </select>
                      {errors.state && <p className="text-red-500 text-xs mt-1">{errors.state}</p>}
                    </div>

                    {/* Gender */}
                    <div>
                      <label className="block text-sm font-medium text-textLight dark:text-textDark mb-1">
                        Gender <span className="text-red-500">*</span>
                      </label>
                      <select
                        name="gender"
                        value={formData.gender}
                        onChange={handleChange}
                        className={`w-full px-4 py-2.5 rounded-lg border text-sm bg-bgLight dark:bg-gray-800 text-textLight dark:text-textDark outline-none focus:ring-2 focus:ring-primary/30 ${
                          errors.gender ? 'border-red-400' : 'border-gray-300 dark:border-gray-600'
                        }`}
                      >
                        <option value="">Select Gender</option>
                        <option value="Male">Male</option>
                        <option value="Female">Female</option>
                        <option value="Other">Other</option>
                      </select>
                      {errors.gender && <p className="text-red-500 text-xs mt-1">{errors.gender}</p>}
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full bg-secondary hover:bg-red-700 disabled:opacity-60 text-white font-heading font-bold py-3 rounded-full text-base transition-all duration-300 hover:scale-[1.02] mt-2"
                  >
                    {submitting ? 'Registering...' : 'Register Now'}
                  </button>
                </form>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
