import React, { useState } from 'react';
import { ConsoleSidebar, ConsoleTab } from './ConsoleSidebar';
import { ConsoleHeader } from './ConsoleHeader';
import { ConsoleOverview } from './ConsoleOverview';
import { CrimeRecordsView } from './CrimeRecordsView';
import { RecordMapView } from './RecordMapView';
import { AnalysisView } from './AnalysisView';
import { HotspotsView } from './HotspotsView';
import { PredictionView } from './PredictionView';
import { ReportsView } from './ReportsView';
import { AboutView } from './AboutView';
import { AuthModal } from './AuthModal';
import { 
  FileText, 
  MapPin, 
  BarChart3, 
  Layers, 
  Sparkles, 
  BookOpen, 
  Info, 
  Menu, 
  X,
  Search,
  ArrowUpDown
} from 'lucide-react';

interface ConsoleWorkspaceProps {
  onReturnHome: () => void;
  onOpenMethodology: () => void;
}

export const ConsoleWorkspace: React.FC<ConsoleWorkspaceProps> = ({
  onReturnHome,
  onOpenMethodology,
}) => {
  const [currentTab, setCurrentTab] = useState<ConsoleTab>('overview');
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [signInOpen, setSignInOpen] = useState(false);

  // Sample records data for the 'records' tab
  const records = [
    { id: 'EN-2024-001', date: '2024-04-02', category: 'Theft', area: 'New Haven', coords: '6.4482° N, 7.5255° E', severity: 'High', source: 'Blotter 14B' },
    { id: 'EN-2024-002', date: '2024-04-05', category: 'Burglary', area: 'Independence Layout', coords: '6.4421° N, 7.5186° E', severity: 'Critical', source: 'State Div Form C' },
    { id: 'EN-2024-003', date: '2024-04-09', category: 'Theft', area: 'New Haven', coords: '6.4475° N, 7.5240° E', severity: 'Medium', source: 'Station Log 08' },
    { id: 'EN-2024-004', date: '2024-04-12', category: 'Vehicle Interference', area: 'Ogui New Layout', coords: '6.4389° N, 7.5021° E', severity: 'Low', source: 'Watch Report' },
    { id: 'EN-2024-005', date: '2024-04-15', category: 'Robbery', area: 'Trans-Ekulu Phase 2', coords: '6.4671° N, 7.5124° E', severity: 'Critical', source: 'Emergency Dispatch' },
    { id: 'EN-2024-006', date: '2024-04-18', category: 'Theft', area: 'Abakpa Nike', coords: '6.4715° N, 7.5342° E', severity: 'Medium', source: 'Division Log' },
    { id: 'EN-2024-007', date: '2024-04-20', category: 'Assault', area: 'Coal Camp', coords: '6.4312° N, 7.4988° E', severity: 'High', source: 'Station Desk' },
    { id: 'EN-2024-008', date: '2024-04-22', category: 'Theft', area: 'Ogui New Layout', coords: '6.4395° N, 7.5015° E', severity: 'Medium', source: 'Incident Sheet' },
    { id: 'EN-2024-009', date: '2024-04-24', category: 'Vandalism', area: 'Independence Layout', coords: '6.4410° N, 7.5195° E', severity: 'Low', source: 'Patrol Log' },
    { id: 'EN-2024-010', date: '2024-04-26', category: 'Burglary', area: 'New Haven', coords: '6.4468° N, 7.5262° E', severity: 'High', source: 'Division Blotter' },
    { id: 'EN-2024-011', date: '2024-04-28', category: 'Theft', area: 'Trans-Ekulu Phase 2', coords: '6.4658° N, 7.5110° E', severity: 'Low', source: 'Station Desk' },
    { id: 'EN-2024-012', date: '2024-04-30', category: 'Other', area: 'Enugu Central', coords: 'Unmapped', severity: 'Low', source: 'General Registry' },
  ];

  return (
    <div className="flex h-screen w-full bg-[#FBF9F5] text-[#141C2E] overflow-hidden">
      {/* Desktop Left Sidebar */}
      <div className="hidden lg:block shrink-0 h-full overflow-y-auto">
        <ConsoleSidebar
          currentTab={currentTab}
          onSelectTab={(tab) => setCurrentTab(tab)}
          onReturnHome={onReturnHome}
        />
      </div>

      {/* Mobile Drawer Overlay */}
      {mobileSidebarOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div 
            className="fixed inset-0 bg-slate-950/60 backdrop-blur-xs"
            onClick={() => setMobileSidebarOpen(false)}
          />
          <div className="relative z-10 w-72 h-full bg-[#121826] overflow-y-auto">
            <div className="p-4 flex justify-end">
              <button 
                onClick={() => setMobileSidebarOpen(false)}
                className="p-2 text-slate-400 hover:text-white rounded-lg"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <ConsoleSidebar
              currentTab={currentTab}
              onSelectTab={(tab) => {
                setCurrentTab(tab);
                setMobileSidebarOpen(false);
              }}
              onReturnHome={onReturnHome}
            />
          </div>
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col h-full overflow-hidden">
        {/* Top Header */}
        <div className="flex items-center">
          {/* Mobile Hamburger Toggle */}
          <button
            onClick={() => setMobileSidebarOpen(true)}
            className="lg:hidden p-4 text-[#141C2E] border-b border-[#EAE4D9] bg-[#FBF9F5]"
            aria-label="Open sidebar"
          >
            <Menu className="w-5 h-5" />
          </button>
          
          <div className="flex-1">
            <ConsoleHeader
              onOpenMethodology={onOpenMethodology}
              onSignIn={() => setSignInOpen(true)}
              onReturnHome={onReturnHome}
            />
          </div>
        </div>

        {/* Dynamic Workspace Tab Content */}
        <div className="flex-1 overflow-y-auto">
          {currentTab === 'overview' && (
            <ConsoleOverview
              onInspectRecords={() => setCurrentTab('records')}
              onOpenAnalysis={() => setCurrentTab('analysis')}
            />
          )}

          {currentTab === 'records' && (
            <CrimeRecordsView />
          )}

          {currentTab === 'map' && (
            <RecordMapView onNavigateToRecords={() => setCurrentTab('records')} />
          )}

          {currentTab === 'analysis' && (
            <AnalysisView />
          )}

          {currentTab === 'hotspots' && (
            <HotspotsView />
          )}

          {currentTab === 'prediction' && (
            <PredictionView />
          )}

          {currentTab === 'reports' && (
            <ReportsView />
          )}

          {currentTab === 'about' && (
            <AboutView 
              onBackToConsole={() => setCurrentTab('overview')} 
              onOpenSignIn={() => setSignInOpen(true)} 
            />
          )}
        </div>
      </div>

      {/* Supabase Authentication Modal */}
      <AuthModal
        isOpen={signInOpen}
        onClose={() => setSignInOpen(false)}
      />
    </div>
  );
};

