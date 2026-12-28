import { useState, useEffect } from 'react';
import { X, Shield, SearchCheck, CheckCircle2 } from 'lucide-react';

const AccessModal = ({ open, mode, defaultRole = 'investigator', onClose }) => {
  const [role, setRole] = useState(defaultRole);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!open) return;
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  if (!open) return null;

  const isSignIn = mode === 'signin';

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-[#4A412A]/55 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="access-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md bg-[#F5EFDA] border border-[#A4955B] rounded-xl overflow-hidden archival-shadow"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="bg-[#4A412A] text-[#F5EFDA] px-6 py-4 flex items-center justify-between">
          <div>
            <p className="font-condensed text-[10px] font-semibold uppercase tracking-[0.2em] text-[#CBBE8A]">
              Digital Evidence Preservation System
            </p>
            <h3 id="access-modal-title" className="font-slab text-lg font-bold">
              {isSignIn ? 'Authorized Role Sign In' : 'Request Forensic Portal Access'}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded hover:bg-[#7B693F] transition-colors cursor-pointer"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6">
          {submitted ? (
            <div className="text-center py-6 space-y-4">
              <div className="w-12 h-12 rounded-full bg-[#E5D9B8] border border-[#7B693F] mx-auto flex items-center justify-center">
                <CheckCircle2 className="w-6 h-6 text-[#4A412A]" />
              </div>
              <h4 className="font-slab text-xl font-bold text-[#4A412A]">
                {isSignIn ? 'Session Preview Ready' : 'Access Request Logged'}
              </h4>
              <p className="font-sans text-sm text-[#4A412A]/80 leading-relaxed">
                {isSignIn
                  ? `You selected the ${role === 'admin' ? 'Admin' : 'Investigator'} portal. Connect your backend authentication route to finalize sign-in.`
                  : `Your ${role === 'admin' ? 'Admin' : 'Investigator'} onboarding request has been captured for review.`}
              </p>
              <button
                type="button"
                onClick={onClose}
                className="font-display text-sm font-semibold bg-[#4A412A] text-[#F5EFDA] px-6 py-2.5 rounded-md hover:bg-[#7B693F] transition-colors cursor-pointer"
              >
                Return to Landing Page
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block font-condensed text-xs font-semibold uppercase tracking-[0.16em] text-[#7B693F] mb-2">
                  Select Role
                </label>
                <div className="grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => setRole('investigator')}
                    className={`p-3 rounded-lg border text-left flex items-center gap-2 transition-colors cursor-pointer ${
                      role === 'investigator'
                        ? 'bg-[#E5D9B8] border-[#7B693F] text-[#4A412A]'
                        : 'bg-[#F5EFDA] border-[#CBBE8A] text-[#4A412A]/80'
                    }`}
                  >
                    <SearchCheck className="w-4 h-4 text-[#7B693F]" />
                    <span className="font-display text-xs font-semibold">Investigator</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setRole('admin')}
                    className={`p-3 rounded-lg border text-left flex items-center gap-2 transition-colors cursor-pointer ${
                      role === 'admin'
                        ? 'bg-[#E5D9B8] border-[#7B693F] text-[#4A412A]'
                        : 'bg-[#F5EFDA] border-[#CBBE8A] text-[#4A412A]/80'
                    }`}
                  >
                    <Shield className="w-4 h-4 text-[#7B693F]" />
                    <span className="font-display text-xs font-semibold">Admin</span>
                  </button>
                </div>
              </div>

              <div>
                <label
                  htmlFor="portal-email"
                  className="block font-condensed text-xs font-semibold uppercase tracking-[0.16em] text-[#7B693F] mb-1.5"
                >
                  Official Email
                </label>
                <input
                  id="portal-email"
                  type="email"
                  required
                  placeholder={role === 'admin' ? 'admin@cyberforensics.gov' : 'investigator@cyberforensics.gov'}
                  className="w-full px-3.5 py-2.5 rounded-md bg-[#E5D9B8]/45 border border-[#CBBE8A] focus:border-[#7B693F] focus:outline-none text-sm text-[#4A412A] placeholder:text-[#4A412A]/45"
                />
              </div>

              <div>
                <label
                  htmlFor="portal-id"
                  className="block font-condensed text-xs font-semibold uppercase tracking-[0.16em] text-[#7B693F] mb-1.5"
                >
                  {isSignIn ? 'Passphrase' : 'Badge / Department ID'}
                </label>
                <input
                  id="portal-id"
                  type={isSignIn ? 'password' : 'text'}
                  required
                  placeholder={isSignIn ? '••••••••••••' : 'e.g., CYB-UNIT-042'}
                  className="w-full px-3.5 py-2.5 rounded-md bg-[#E5D9B8]/45 border border-[#CBBE8A] focus:border-[#7B693F] focus:outline-none text-sm text-[#4A412A] placeholder:text-[#4A412A]/45"
                />
              </div>

              <button
                type="submit"
                className="w-full font-display text-sm font-semibold bg-[#4A412A] text-[#F5EFDA] py-3 rounded-md hover:bg-[#7B693F] transition-colors cursor-pointer"
              >
                {isSignIn
                  ? `Continue to ${role === 'admin' ? 'Admin' : 'Investigator'} Portal`
                  : 'Submit Access Request'}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default AccessModal;
