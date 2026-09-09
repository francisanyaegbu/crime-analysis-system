import React from 'react';
import { Compass, Info, UserCheck, LogOut } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

interface ConsoleHeaderProps {
  onOpenMethodology: () => void;
  onSignIn: () => void;
  onReturnHome: () => void;
}

export const ConsoleHeader: React.FC<ConsoleHeaderProps> = ({
  onOpenMethodology,
  onSignIn,
  onReturnHome,
}) => {
  const { user, signOut } = useAuth();

  return (
    <header 
      id="console-top-header"
      className="w-full bg-[#FBF9F5] border-b border-[#EAE4D9] px-6 sm:px-10 py-4 flex items-center justify-between"
    >
      {/* Breadcrumbs */}
      <div className="flex items-center gap-2.5">
        <button 
          onClick={onReturnHome}
          className="flex items-center gap-2 text-xs font-mono font-medium text-[#7E8B9F] hover:text-[#141C2E] transition-colors cursor-pointer"
          title="Return to Landing Page"
        >
          <div className="w-5 h-5 rounded-full bg-[#FAF2E6] border border-[#ECD9BF] flex items-center justify-center text-[#D48B28]">
            <Compass className="w-3.5 h-3.5" />
          </div>
          <span className="text-[#141C2E] font-semibold">Enugu Metropolis</span>
        </button>
        <span className="text-slate-400 text-xs">/</span>
        <span className="text-[11px] font-mono tracking-wider text-[#6B788E] uppercase font-medium">
          EVIDENCE WORKSPACE
        </span>
      </div>

      {/* Right Controls */}
      <div className="flex items-center gap-4 sm:gap-5">
        <button
          id="btn-methodology"
          onClick={onOpenMethodology}
          className="flex items-center gap-1.5 text-xs font-medium text-[#525F75] hover:text-[#141C2E] transition-colors cursor-pointer"
        >
          <Info className="w-3.5 h-3.5 text-[#525F75]" />
          <span>Methodology</span>
        </button>

        {user ? (
          <div className="flex items-center gap-2.5">
            <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white border border-[#E2DDD3]">
              <UserCheck className="w-3.5 h-3.5 text-emerald-600" />
              <span className="text-[11.5px] font-mono font-medium text-[#141C2E] max-w-[140px] truncate">
                {user.email}
              </span>
              <span className="px-1.5 py-0.5 rounded-md bg-[#FAF2E6] text-[#B87314] text-[9px] font-mono uppercase font-bold">
                AUTH
              </span>
            </div>
            <button
              id="btn-sign-out"
              onClick={() => signOut()}
              title="Sign out of console"
              className="bg-white hover:bg-neutral-50 text-[#141C2E] border border-[#DDD5CA] px-3 py-1.5 rounded-xl text-xs font-medium shadow-2xs transition-all cursor-pointer flex items-center gap-1.5"
            >
              <LogOut className="w-3.5 h-3.5 text-[#7E8B9F]" />
              <span className="hidden sm:inline">Sign out</span>
            </button>
          </div>
        ) : (
          <button
            id="btn-sign-in"
            onClick={onSignIn}
            className="bg-white hover:bg-neutral-50 text-[#141C2E] border border-[#DDD5CA] px-4 py-1.5 rounded-xl text-xs font-semibold shadow-2xs transition-all cursor-pointer active:scale-98"
          >
            Sign in
          </button>
        )}
      </div>
    </header>
  );
};

