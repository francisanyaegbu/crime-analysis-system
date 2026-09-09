import React from 'react';
import { 
  Activity, 
  FileText, 
  MapPin, 
  BarChart3, 
  Layers, 
  Sparkles, 
  BookOpen, 
  Info, 
  ShieldCheck, 
  ChevronRight,
  Fingerprint
} from 'lucide-react';

export type ConsoleTab = 
  | 'overview' 
  | 'records' 
  | 'map' 
  | 'analysis' 
  | 'hotspots' 
  | 'prediction' 
  | 'reports' 
  | 'about';

interface ConsoleSidebarProps {
  currentTab: ConsoleTab;
  onSelectTab: (tab: ConsoleTab) => void;
  onReturnHome: () => void;
}

export const ConsoleSidebar: React.FC<ConsoleSidebarProps> = ({
  currentTab,
  onSelectTab,
  onReturnHome,
}) => {
  const workspaceItems = [
    { id: 'overview' as ConsoleTab, label: 'Overview', icon: Activity },
    { id: 'records' as ConsoleTab, label: 'Crime records', icon: FileText },
    { id: 'map' as ConsoleTab, label: 'Record map', icon: MapPin },
    { id: 'analysis' as ConsoleTab, label: 'Analysis', icon: BarChart3 },
    { id: 'hotspots' as ConsoleTab, label: 'Hotspots', icon: Layers },
    { id: 'prediction' as ConsoleTab, label: 'Prediction', icon: Sparkles },
    { id: 'reports' as ConsoleTab, label: 'Reports', icon: BookOpen },
  ];

  return (
    <aside 
      id="console-sidebar"
      className="w-64 sm:w-72 bg-[#121826] text-slate-300 flex flex-col justify-between shrink-0 min-h-screen border-r border-slate-800/70 select-none"
    >
      {/* Top Branding */}
      <div className="p-6">
        <div 
          id="sidebar-brand"
          onClick={onReturnHome}
          className="flex items-center gap-3.5 group cursor-pointer"
          title="Click to return to landing page"
        >
          {/* Circular Badge with Fingerprint and Amber Accent Dot */}
          <div className="relative shrink-0">
            <div className="w-10 h-10 rounded-full bg-[#1A2338] border border-slate-700/60 flex items-center justify-center text-white shadow-sm transition-transform group-hover:scale-105">
              <Fingerprint className="w-5 h-5 text-white/95" strokeWidth={1.75} />
            </div>
            <span 
              className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-[#D48B28] ring-2 ring-[#121826]"
              aria-hidden="true"
            />
          </div>

          <div className="flex flex-col">
            <span className="text-[14px] font-bold tracking-[0.06em] text-white leading-tight">
              ENUGU / CRS
            </span>
            <span className="text-[9.5px] font-semibold tracking-[0.24em] text-[#7E8B9F] uppercase leading-tight mt-0.5">
              RESEARCH CONSOLE
            </span>
          </div>
        </div>

        {/* Navigation - WORKSPACE */}
        <div className="mt-9">
          <span className="text-[10px] font-mono tracking-[0.25em] text-[#6B788E] uppercase font-bold px-3 block mb-3">
            WORKSPACE
          </span>
          <nav className="space-y-1.5" aria-label="Console Workspace">
            {workspaceItems.map((item) => {
              const Icon = item.icon;
              const isActive = currentTab === item.id;

              return (
                <button
                  key={item.id}
                  id={`nav-item-${item.id}`}
                  onClick={() => onSelectTab(item.id)}
                  className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all duration-150 cursor-pointer ${
                    isActive
                      ? 'bg-[#EAA745] text-[#121826] font-semibold shadow-sm'
                      : 'text-[#94A3B8] hover:text-white hover:bg-[#1A2338]/60'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Icon 
                      className={`w-4 h-4 ${isActive ? 'text-[#121826]' : 'text-[#7E8B9F]'}`} 
                      strokeWidth={isActive ? 2.2 : 1.75} 
                    />
                    <span>{item.label}</span>
                  </div>
                  {isActive && <ChevronRight className="w-4 h-4 text-[#121826]" />}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Navigation - REFERENCE */}
        <div className="mt-8">
          <span className="text-[10px] font-mono tracking-[0.25em] text-[#6B788E] uppercase font-bold px-3 block mb-3">
            REFERENCE
          </span>
          <nav className="space-y-1.5" aria-label="Reference Materials">
            <button
              id="nav-item-about"
              onClick={() => onSelectTab('about')}
              className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all duration-150 cursor-pointer ${
                currentTab === 'about'
                  ? 'bg-[#EAA745] text-[#121826] font-semibold shadow-sm'
                  : 'text-[#94A3B8] hover:text-white hover:bg-[#1A2338]/60'
              }`}
            >
              <div className="flex items-center gap-3">
                <Info 
                  className={`w-4 h-4 ${currentTab === 'about' ? 'text-[#121826]' : 'text-[#7E8B9F]'}`} 
                  strokeWidth={1.75} 
                />
                <span>About & method</span>
              </div>
              {currentTab === 'about' && <ChevronRight className="w-4 h-4 text-[#121826]" />}
            </button>
          </nav>
        </div>
      </div>

      {/* Bottom Callout: PROVENANCE FIRST */}
      <div className="p-5">
        <div 
          id="sidebar-provenance-callout"
          className="bg-[#161F33] rounded-2xl p-4 border border-slate-800/80 shadow-xs"
        >
          <div className="flex items-center gap-2 mb-2">
            <ShieldCheck className="w-4 h-4 text-[#D48B28]" />
            <span className="text-[10px] font-mono tracking-[0.2em] font-bold text-[#D48B28] uppercase">
              PROVENANCE FIRST
            </span>
          </div>
          <p className="text-[12px] text-[#8695AA] leading-relaxed">
            Every view distinguishes database evidence from development placeholders.
          </p>
        </div>
      </div>
    </aside>
  );
};
