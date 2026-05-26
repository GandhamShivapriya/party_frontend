import { useState } from 'react';
import { motion } from 'framer-motion';
import { FaMapMarkerAlt, FaEnvelope, FaPhone, FaFacebook, FaInstagram, FaTwitter, FaYoutube, FaWhatsapp, FaCheckCircle } from 'react-icons/fa';
import { validateContactForm } from '../utils/validators';
import api from '../utils/api';

const SOCIAL = [
  { icon: FaFacebook,  href: 'https://facebook.com',  label: 'Facebook',  color: 'hover:text-blue-600' },
  { icon: FaInstagram, href: 'https://instagram.com', label: 'Instagram', color: 'hover:text-pink-500' },
  { icon: FaTwitter,   href: 'https://twitter.com',   label: 'Twitter/X', color: 'hover:text-sky-500' },
  { icon: FaYoutube,   href: 'https://youtube.com',   label: 'YouTube',   color: 'hover:text-red-600' },
  { icon: FaWhatsapp,  href: 'https://wa.me/919999999999', label: 'WhatsApp', color: 'hover:text-green-500' },
];

const INIT = { name: '', email: '', subject: '', message: '' };

export default function Contact() {
  const [formData, setFormData] = useState(INIT);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [apiError, setApiError] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validateContactForm(formData);
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }
    setSubmitting(true);
    setApiError('');
    try {
      await api.post('/api/contact', formData);
      setSubmitted(true);
      setFormData(INIT);
    } catch (err) {
      setApiError(err.response?.data?.errors?.[0]?.message || 'Failed to send message. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-20 bg-white dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <span className="text-accent font-semibold text-sm uppercase tracking-widest">Get In Touch</span>
          <h2 className="text-3xl sm:text-4xl font-heading font-bold text-primary dark:text-white mt-2">Contact Us</h2>
          <p className="text-textLight/70 dark:text-textDark/70 mt-3 max-w-xl mx-auto">
            Reach out to our party office for inquiries, support, or to get involved.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Left: Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-8"
          >
            <div className="space-y-5">
              {[
                { icon: FaMapMarkerAlt, label: 'Office Address', value: '123 Democracy Street, New Delhi, India - 110001', color: 'text-secondary' },
                { icon: FaEnvelope,     label: 'Email',          value: 'contact@peoplesparty.org',                          color: 'text-blue-500' },
                { icon: FaPhone,        label: 'Phone',          value: '+91 98765 43210',                                   color: 'text-green-500' },
              ].map(item => (
                <div key={item.label} className="flex items-start gap-4">
                  <div className={`${item.color} mt-1 text-xl flex-shrink-0`}>
                    <item.icon />
                  </div>
                  <div>
                    <p className="font-heading font-semibold text-textLight dark:text-textDark text-sm">{item.label}</p>
                    <p className="text-textLight/70 dark:text-textDark/70 text-sm">{item.value}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Social Links */}
            <div>
              <p className="font-heading font-semibold text-textLight dark:text-textDark mb-3">Follow Us</p>
              <div className="flex gap-4">
                {SOCIAL.map(s => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    className={`text-textLight/50 dark:text-textDark/50 ${s.color} text-2xl transition-colors duration-200`}
                  >
                    <s.icon />
                  </a>
                ))}
              </div>
            </div>

            {/* Google Maps */}
            <div className="rounded-2xl overflow-hidden shadow-lg">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3501.674!2d77.2090!3d28.6139!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjjCsDM2JzUwLjAiTiA3N8KwMTInMzIuNCJF!5e0!3m2!1sen!2sin!4v1234567890"
                width="100%"
                height="300"
                style={{ border: 0, minHeight: '300px' }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Party Office Location"
              />
            </div>
          </motion.div>

          {/* Right: Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            {submitted ? (
              <div className="flex flex-col items-center justify-center h-full text-center py-16">
                <FaCheckCircle className="text-green-500 text-6xl mb-4" />
                <h3 className="font-heading font-bold text-2xl text-primary dark:text-white mb-2">Message Sent!</h3>
                <p className="text-textLight/70 dark:text-textDark/70 mb-6">We'll get back to you within 24 hours.</p>
                <button onClick={() => setSubmitted(false)} className="bg-primary text-white px-6 py-2.5 rounded-full font-semibold hover:bg-primary/90 transition-colors">
                  Send Another
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5 bg-bgLight dark:bg-gray-800 rounded-2xl p-8 shadow-lg">
                <h3 className="font-heading font-bold text-xl text-primary dark:text-white mb-2">Send a Message</h3>
                {apiError && (
                  <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 text-red-600 rounded-lg px-4 py-3 text-sm">{apiError}</div>
                )}
                {[
                  { name: 'name',    label: 'Your Name',    type: 'text',  placeholder: 'Full name' },
                  { name: 'email',   label: 'Email',        type: 'email', placeholder: 'your@email.com' },
                  { name: 'subject', label: 'Subject',      type: 'text',  placeholder: 'What is this about?' },
                ].map(f => (
                  <div key={f.name}>
                    <label className="block text-sm font-medium text-textLight dark:text-textDark mb-1">{f.label}</label>
                    <input
                      type={f.type}
                      name={f.name}
                      value={formData[f.name]}
                      onChange={handleChange}
                      placeholder={f.placeholder}
                      className={`w-full px-4 py-2.5 rounded-lg border text-sm bg-white dark:bg-gray-700 text-textLight dark:text-textDark outline-none focus:ring-2 focus:ring-primary/30 transition-colors ${errors[f.name] ? 'border-red-400' : 'border-gray-300 dark:border-gray-600'}`}
                    />
                    {errors[f.name] && <p className="text-red-500 text-xs mt-1">{errors[f.name]}</p>}
                  </div>
                ))}
                <div>
                  <label className="block text-sm font-medium text-textLight dark:text-textDark mb-1">Message</label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows={5}
                    placeholder="Write your message here..."
                    className={`w-full px-4 py-2.5 rounded-lg border text-sm bg-white dark:bg-gray-700 text-textLight dark:text-textDark outline-none focus:ring-2 focus:ring-primary/30 resize-none transition-colors ${errors.message ? 'border-red-400' : 'border-gray-300 dark:border-gray-600'}`}
                  />
                  {errors.message && <p className="text-red-500 text-xs mt-1">{errors.message}</p>}
                </div>
                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full bg-primary hover:bg-primary/90 disabled:opacity-60 text-white font-heading font-bold py-3 rounded-full transition-all duration-300 hover:scale-[1.02]"
                >
                  {submitting ? 'Sending...' : 'Send Message'}
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
