import React, { useState } from 'react';
import { X, Lock, Mail, User, AlertCircle, CheckCircle2, Shield, Info } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({ isOpen, onClose }) => {
  const { signIn, signUp, isConfigured } = useAuth();
  const [mode, setMode] = useState<'signin' | 'signup'>('signin');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setSuccessMsg(null);

    if (!email || !password) {
      setErrorMsg('Please provide both email and password.');
      return;
    }

    setSubmitting(true);
    try {
      if (mode === 'signin') {
        const { error } = await signIn(email, password);
        if (error) {
          setErrorMsg(error.message || 'Unable to sign in. Please check your credentials.');
        } else {
          setSuccessMsg('Signed in successfully.');
          setTimeout(() => {
            onClose();
          }, 800);
        }
      } else {
        const { error, data } = await signUp(email, password, fullName);
        if (error) {
          setErrorMsg(error.message || 'Unable to register account.');
        } else if (data?.session) {
          setSuccessMsg('Account registered and signed in successfully!');
          setTimeout(() => {
            onClose();
          }, 900);
        } else if (data?.user && (!data.user.identities || data.user.identities.length === 0)) {
          setErrorMsg('An account with this email already exists. Please switch to Sign in.');
        } else {
          setSuccessMsg('Account registered! A confirmation email may have been sent. Please check your inbox or sign in.');
          setTimeout(() => {
            setMode('signin');
            setSuccessMsg(null);
          }, 2500);
        }
      }
    } catch (err: any) {
      setErrorMsg(err.message || 'An unexpected error occurred.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div 
      id="modal-auth-container"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-xs transition-opacity"
    >
      <div 
        id="modal-auth-card"
        className="bg-[#FBF9F5] border border-[#EAE4D9] rounded-3xl p-7 sm:p-9 max-w-md w-full shadow-2xl relative"
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-xl text-[#7E8B9F] hover:text-[#141C2E] hover:bg-black/5 transition-colors cursor-pointer"
          aria-label="Close authentication modal"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Top Eyebrow & Title */}
        <div className="text-center mb-6">
          <div className="w-10 h-10 rounded-2xl bg-[#FAF2E6] border border-[#ECD9BF] flex items-center justify-center mx-auto mb-3 text-[#D48B28]">
            <Shield className="w-5 h-5 text-[#D48B28]" />
          </div>
          <span className="text-[10.5px] font-mono tracking-[0.24em] text-[#D48B28] uppercase font-bold block mb-1">
            RESEARCHER ACCESS
          </span>
          <h2 className="font-editorial text-3xl sm:text-4xl text-[#141C2E] font-normal">
            {mode === 'signin' ? 'Sign in to Console' : 'Register Account'}
          </h2>
          <p className="text-xs text-[#7E8B9F] mt-1.5 max-w-xs mx-auto">
            {mode === 'signin'
              ? 'Authorized researcher credentials for Enugu CRS workspace'
              : 'Create researcher profile for analytical ledger participation'}
          </p>
        </div>

        {/* Mode Selector Tabs */}
        <div className="flex rounded-xl bg-[#EFEAE1] p-1 mb-5">
          <button
            type="button"
            onClick={() => {
              setMode('signin');
              setErrorMsg(null);
            }}
            className={`flex-1 py-1.5 text-xs font-semibold rounded-lg transition-all ${
              mode === 'signin'
                ? 'bg-white text-[#141C2E] shadow-xs'
                : 'text-[#7E8B9F] hover:text-[#141C2E]'
            }`}
          >
            Sign in
          </button>
          <button
            type="button"
            onClick={() => {
              setMode('signup');
              setErrorMsg(null);
            }}
            className={`flex-1 py-1.5 text-xs font-semibold rounded-lg transition-all ${
              mode === 'signup'
                ? 'bg-white text-[#141C2E] shadow-xs'
                : 'text-[#7E8B9F] hover:text-[#141C2E]'
            }`}
          >
            Register
          </button>
        </div>

        {/* Configuration Notice if Supabase keys not present yet */}
        {!isConfigured && (
          <div className="bg-[#FAF2E6] border border-[#ECD9BF] rounded-2xl p-3.5 mb-5 flex items-start gap-2.5">
            <Info className="w-4 h-4 text-[#D48B28] shrink-0 mt-0.5" />
            <div className="text-[11.5px] text-[#7E8B9F] leading-relaxed">
              <span className="font-semibold text-[#8A5B20]">Configuration ready: </span>
              Supabase SDK is installed and configured. When you provide your keys in your hosting environment (e.g. <code className="font-mono text-[10.5px] bg-white/70 px-1 py-0.5 rounded border border-[#ECD9BF]">VITE_SUPABASE_URL</code> or <code className="font-mono text-[10.5px] bg-white/70 px-1 py-0.5 rounded border border-[#ECD9BF]">SUPABASE_URL</code>), live authentication and storage activate automatically.
            </div>
          </div>
        )}

        {/* Error / Success Alerts */}
        {errorMsg && (
          <div className="bg-red-50 border border-red-200 text-red-700 text-xs rounded-2xl p-3.5 mb-4 flex items-start gap-2">
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
            <span className="flex-1">{errorMsg}</span>
          </div>
        )}

        {successMsg && (
          <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs rounded-2xl p-3.5 mb-4 flex items-start gap-2">
            <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
            <span className="flex-1">{successMsg}</span>
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-3.5">
          {mode === 'signup' && (
            <div>
              <label className="text-[12px] font-medium text-[#141C2E] block mb-1">
                Full Name
              </label>
              <div className="relative">
                <input
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="e.g. Dr. Adaobi Okeke"
                  className="w-full text-xs px-3.5 py-2.5 pl-9 rounded-xl border border-[#E2DDD3] bg-white focus:outline-hidden focus:border-[#D48B28] transition-colors"
                />
                <User className="w-4 h-4 text-[#7E8B9F] absolute left-3 top-1/2 -translate-y-1/2" />
              </div>
            </div>
          )}

          <div>
            <label className="text-[12px] font-medium text-[#141C2E] block mb-1">
              Email address
            </label>
            <div className="relative">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="researcher@enugu-crs.org"
                className="w-full text-xs px-3.5 py-2.5 pl-9 rounded-xl border border-[#E2DDD3] bg-white focus:outline-hidden focus:border-[#D48B28] transition-colors"
              />
              <Mail className="w-4 h-4 text-[#7E8B9F] absolute left-3 top-1/2 -translate-y-1/2" />
            </div>
          </div>

          <div>
            <label className="text-[12px] font-medium text-[#141C2E] block mb-1">
              Password
            </label>
            <div className="relative">
              <input
                type="password"
                required
                minLength={6}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••••••"
                className="w-full text-xs px-3.5 py-2.5 pl-9 rounded-xl border border-[#E2DDD3] bg-white focus:outline-hidden focus:border-[#D48B28] transition-colors"
              />
              <Lock className="w-4 h-4 text-[#7E8B9F] absolute left-3 top-1/2 -translate-y-1/2" />
            </div>
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full mt-2 bg-[#1E293B] hover:bg-[#28364F] active:scale-[0.99] disabled:opacity-60 text-white text-xs font-semibold py-3 rounded-xl transition-all cursor-pointer shadow-xs flex items-center justify-center gap-2"
          >
            {submitting ? (
              <span className="inline-block w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            ) : mode === 'signin' ? (
              'Sign in to Console'
            ) : (
              'Create Researcher Account'
            )}
          </button>
        </form>

        {/* Footer info */}
        <div className="mt-5 text-center">
          <p className="text-[11px] text-[#7E8B9F]">
            {mode === 'signin' ? (
              <>
                Need an authorized account?{' '}
                <button
                  type="button"
                  onClick={() => setMode('signup')}
                  className="text-[#D48B28] font-semibold hover:underline"
                >
                  Register here
                </button>
              </>
            ) : (
              <>
                Already registered?{' '}
                <button
                  type="button"
                  onClick={() => setMode('signin')}
                  className="text-[#D48B28] font-semibold hover:underline"
                >
                  Sign in
                </button>
              </>
            )}
          </p>
        </div>
      </div>
    </div>
  );
};
