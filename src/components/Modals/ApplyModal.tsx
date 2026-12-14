import React, { useEffect, useState } from 'react';
import { Check, X } from 'lucide-react';
import { PROGRAMMES } from '../../data/siteData';

interface ApplyModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ApplyModal: React.FC<ApplyModalProps> = ({ isOpen, onClose }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [campus, setCampus] = useState('Chennai');
  const [programme, setProgramme] = useState(PROGRAMMES[0].title);
  const [error, setError] = useState('');
  const [submittedMsg, setSubmittedMsg] = useState('');

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose]);

  const handleClose = () => {
    setError('');
    setSubmittedMsg('');
    onClose();
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !phone.trim()) {
      setError('Please fill in your name, email, and phone number.');
      return;
    }
    setError('');
    setSubmittedMsg(
      `Thank you, ${name.trim()}! Our ${campus} admissions team will contact you shortly regarding ${programme}.`
    );
    setName('');
    setEmail('');
    setPhone('');
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[80] flex items-center justify-center p-4" role="dialog" aria-modal="true">
      <div className="absolute inset-0 bg-icat-midnight/80 backdrop-blur-sm" onClick={handleClose} />
      <div className="relative z-10 w-full max-w-md bg-white rounded-[12px] shadow-2xl overflow-hidden">
        <div className="bg-gradient-to-r from-icat-dark via-icat-blue to-icat-indigo px-6 py-5 text-white flex items-center justify-between">
          <div>
            <p className="text-[10px] uppercase tracking-[0.18em] text-white/80 font-semibold">
              Admissions 2027–28
            </p>
            <h3 className="font-display font-bold text-lg mt-0.5">Apply to ICAT</h3>
          </div>
          <button
            type="button"
            onClick={handleClose}
            aria-label="Close modal"
            className="w-9 h-9 rounded-full bg-white/15 hover:bg-white/25 flex items-center justify-center text-white cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6">
          {!submittedMsg ? (
            <form onSubmit={handleSubmit} className="space-y-4" noValidate>
              <div>
                <label className="block text-xs font-semibold text-icat-dark mb-1">Full Name</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your full name"
                  className="w-full px-4 py-3 rounded-xl border border-icat-line text-sm focus:outline-none focus:border-icat-blue"
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-icat-dark mb-1">Email</label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full px-4 py-3 rounded-xl border border-icat-line text-sm focus:outline-none focus:border-icat-blue"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-icat-dark mb-1">Phone</label>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98XXX XXXXX"
                    className="w-full px-4 py-3 rounded-xl border border-icat-line text-sm focus:outline-none focus:border-icat-blue"
                  />
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-icat-dark mb-1">Campus</label>
                  <select
                    value={campus}
                    onChange={(e) => setCampus(e.target.value)}
                    className="w-full px-3.5 py-3 rounded-xl border border-icat-line text-sm bg-white focus:outline-none focus:border-icat-blue"
                  >
                    <option value="Chennai">Chennai</option>
                    <option value="Bengaluru">Bengaluru</option>
                    <option value="Hyderabad">Hyderabad</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-icat-dark mb-1">Programme</label>
                  <select
                    value={programme}
                    onChange={(e) => setProgramme(e.target.value)}
                    className="w-full px-3.5 py-3 rounded-xl border border-icat-line text-sm bg-white focus:outline-none focus:border-icat-blue"
                  >
                    {PROGRAMMES.map((p) => (
                      <option key={p.title} value={p.title}>{p.title}</option>
                    ))}
                  </select>
                </div>
              </div>

              {error && (
                <p className="text-xs font-medium text-icat-red bg-icat-red/10 px-3 py-2 rounded-xl">
                  {error}
                </p>
              )}

              <button
                type="submit"
                className="w-full py-3.5 rounded-full bg-[#1D4ED8] hover:bg-[#1E40AF] text-white font-semibold text-sm shadow-lg shadow-icat-red/25 cursor-pointer transition-all"
              >
                Submit Application
              </button>
            </form>
          ) : (
            <div className="text-center py-6 space-y-3">
              <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
                <Check className="w-6 h-6" />
              </div>
              <h4 className="font-display font-bold text-lg text-icat-dark">Application Received</h4>
              <p className="text-sm text-icat-slate">{submittedMsg}</p>
              <button
                type="button"
                onClick={handleClose}
                className="mt-2 px-6 py-2.5 rounded-full bg-icat-dark text-white text-sm font-semibold cursor-pointer"
              >
                Done
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
