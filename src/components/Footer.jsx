import { useState } from 'react';
import { FaFacebook, FaInstagram, FaTwitter, FaYoutube, FaWhatsapp, FaStar } from 'react-icons/fa';
import { validateEmail } from '../utils/validators';
import api from '../utils/api';

const SOCIAL = [
  { icon: FaFacebook,  href: 'https://facebook.com',       label: 'Facebook',  color: 'hover:text-blue-500' },
  { icon: FaInstagram, href: 'https://instagram.com',      label: 'Instagram', color: 'hover:text-pink-500' },
  { icon: FaTwitter,   href: 'https://twitter.com',        label: 'Twitter/X', color: 'hover:text-sky-400' },
  { icon: FaYoutube,   href: 'https://youtube.com',        label: 'YouTube',   color: 'hover:text-red-500' },
  { icon: FaWhatsapp,  href: 'https://wa.me/919999999999', label: 'WhatsApp',  color: 'hover:text-green-400' },
];

const QUICK_LINKS = [
  { label: 'Home',            href: '#home' },
  { label: 'Party Manifesto', href: '#principles' },
  { label: 'Gallery',         href: '#gallery' },
  { label: 'Contact',         href: '#contact' },
];

export default function Footer() {
  const [email, setEmail] = useState('');
  const [emailError, setEmailError] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [subError, setSubError] = useState('');
  const [loading, setLoading] = useState(false);

  const scrollTo = (href) => {
    const el = document.getElementById(href.replace('#', ''));
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSubscribe = async () => {
    if (!email.trim() || !validateEmail(email)) {
      setEmailError('Please enter a valid email address.');
      return;
    }
    setEmailError('');
    setSubError('');
    setLoading(true);
    try {
      await api.post('/api/newsletter/subscribe', { email: email.trim() });
      setSubscribed(true);
      setEmail('');
    } catch (err) {
      const msg = err.response?.data?.errors?.[0]?.message || 'Subscription failed. Please try again.';
      setSubError(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <footer className="bg-gray-950 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <FaStar className="text-accent text-2xl" />
              <span className="font-heading font-bold text-xl">People's Party</span>
            </div>
            <p className="text-white/60 text-sm leading-relaxed mb-5">
              Building a stronger, more transparent, and prosperous nation for every citizen.
            </p>
            <div className="flex gap-4">
              {SOCIAL.map(s => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className={`text-white/50 ${s.color} text-xl transition-colors duration-200`}
                >
                  <s.icon />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading font-bold text-base mb-4 text-white">Quick Links</h4>
            <ul className="space-y-2">
              {QUICK_LINKS.map(link => (
                <li key={link.href}>
                  <button
                    onClick={() => scrollTo(link.href)}
                    className="text-white/60 hover:text-accent text-sm transition-colors duration-200"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-heading font-bold text-base mb-4 text-white">Contact</h4>
            <ul className="space-y-2 text-white/60 text-sm">
              <li>123 Democracy Street</li>
              <li>New Delhi, India - 110001</li>
              <li className="pt-1">contact@peoplesparty.org</li>
              <li>+91 98765 43210</li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="font-heading font-bold text-base mb-4 text-white">Newsletter</h4>
            <p className="text-white/60 text-sm mb-4">Stay updated with our latest news and events.</p>
            {subscribed ? (
              <p className="text-green-400 text-sm font-medium">✓ You're subscribed! Thank you.</p>
            ) : (
              <div className="space-y-2">
                <div className="flex gap-2">
                  <input
                    type="email"
                    value={email}
                    onChange={e => { setEmail(e.target.value); setEmailError(''); setSubError(''); }}
                    onKeyDown={e => e.key === 'Enter' && handleSubscribe()}
                    placeholder="your@email.com"
                    className="flex-1 bg-white/10 border border-white/20 text-white placeholder-white/40 rounded-lg px-3 py-2 text-sm outline-none focus:border-accent transition-colors"
                  />
                  <button
                    onClick={handleSubscribe}
                    disabled={loading}
                    className="bg-accent hover:bg-yellow-400 text-gray-900 font-bold px-4 py-2 rounded-lg text-sm transition-colors disabled:opacity-60"
                  >
                    {loading ? '...' : 'Join'}
                  </button>
                </div>
                {emailError && <p className="text-red-400 text-xs">{emailError}</p>}
                {subError && <p className="text-red-400 text-xs">{subError}</p>}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-white/40 text-sm">
            Copyright {new Date().getFullYear()} People's Party. All rights reserved.
          </p>
          <p className="text-white/30 text-xs">
            Built for the people of India
          </p>
        </div>
      </div>
    </footer>
  );
}
