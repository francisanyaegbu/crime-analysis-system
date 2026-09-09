import React, { useState } from 'react';
import { X, Filter, MapPin, Database, ShieldAlert, CheckCircle2, ChevronRight, Layers } from 'lucide-react';

interface ConsoleModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface IncidentRecord {
  id: string;
  category: string;
  neighborhood: string;
  coordinates: string;
  source: string;
  provenanceGrade: 'Verified' | 'Secondary Report' | 'Direct Log';
  timeframe: string;
  status: 'Audited' | 'Awaiting corroboration';
}

const SAMPLE_RECORDS: IncidentRecord[] = [
  {
    id: 'EN-2024-0412',
    category: 'Commercial Burglary',
    neighborhood: 'Independence Layout',
    coordinates: '6.4421° N, 7.5186° E',
    source: 'State Police Division Form C',
    provenanceGrade: 'Verified',
    timeframe: '22:40 WAT',
    status: 'Audited'
  },
  {
    id: 'EN-2024-0419',
    category: 'Vehicle Interference',
    neighborhood: 'Ogui New Layout',
    coordinates: '6.4389° N, 7.5021° E',
    source: 'Neighborhood Watch Incident Log',
    provenanceGrade: 'Secondary Report',
    timeframe: '18:15 WAT',
    status: 'Awaiting corroboration'
  },
  {
    id: 'EN-2024-0425',
    category: 'Armed Robbery (Attempted)',
    neighborhood: 'Trans-Ekulu Phase 2',
    coordinates: '6.4671° N, 7.5124° E',
    source: 'Emergency Dispatch Log',
    provenanceGrade: 'Direct Log',
    timeframe: '03:10 WAT',
    status: 'Audited'
  },
  {
    id: 'EN-2024-0431',
    category: 'Boundary Dispute Incident',
    neighborhood: 'Abakpa Nike',
    coordinates: '6.4715° N, 7.5342° E',
    source: 'Community Mediation Record',
    provenanceGrade: 'Verified',
    timeframe: '14:20 WAT',
    status: 'Audited'
  },
  {
    id: 'EN-2024-0440',
    category: 'Theft from Residence',
    neighborhood: 'New Haven',
    coordinates: '6.4482° N, 7.5255° E',
    source: 'Division Blotter 14B',
    provenanceGrade: 'Verified',
    timeframe: '11:05 WAT',
    status: 'Audited'
  },
];

export const ConsoleModal: React.FC<ConsoleModalProps> = ({ isOpen, onClose }) => {
  const [selectedNeighborhood, setSelectedNeighborhood] = useState<string>('All');
  const [activeTab, setActiveTab] = useState<'records' | 'cartography' | 'provenance'>('records');

  if (!isOpen) return null;

  const neighborhoods = ['All', 'Independence Layout', 'Ogui New Layout', 'Trans-Ekulu Phase 2', 'Abakpa Nike', 'New Haven'];
  const filteredRecords = selectedNeighborhood === 'All' 
    ? SAMPLE_RECORDS 
    : SAMPLE_RECORDS.filter(r => r.neighborhood === selectedNeighborhood);

  return (
    <div 
      id="console-modal-backdrop"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-950/70 backdrop-blur-xs animate-in fade-in duration-200"
    >
      <div 
        id="console-modal-panel"
        className="bg-[#121826] text-slate-100 rounded-3xl w-full max-w-5xl max-h-[90vh] overflow-hidden shadow-2xl border border-slate-800 flex flex-col"
      >
        {/* Console Header */}
        <div className="px-6 py-5 border-b border-slate-800/80 flex items-center justify-between bg-[#161f33]">
          <div className="flex items-center gap-3">
            <span className="w-2.5 h-2.5 rounded-full bg-[#E5A13B] animate-pulse" />
            <div>
              <div className="flex items-center gap-2">
                <span className="font-mono text-xs text-[#8B98AD] uppercase tracking-wider">SYSTEM VIEW / 01</span>
                <span className="text-slate-500">•</span>
                <span className="text-sm font-semibold text-white">Enugu Metropolis Crime Research Console</span>
              </div>
              <p className="text-xs text-slate-400 mt-0.5">Observation boundary: 6.42°N – 6.48°N, 7.48°E – 7.55°E</p>
            </div>
          </div>

          <button
            id="close-console-btn"
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Sub-nav & Filter Bar */}
        <div className="px-6 py-3 border-b border-slate-800/60 bg-[#141C2E] flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <button
              onClick={() => setActiveTab('records')}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-medium cursor-pointer transition-colors ${
                activeTab === 'records' ? 'bg-[#202B42] text-[#E5A13B]' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Audited Records ({filteredRecords.length})
            </button>
            <button
              onClick={() => setActiveTab('cartography')}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-medium cursor-pointer transition-colors ${
                activeTab === 'cartography' ? 'bg-[#202B42] text-[#E5A13B]' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Spatial Matrix
            </button>
            <button
              onClick={() => setActiveTab('provenance')}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-medium cursor-pointer transition-colors ${
                activeTab === 'provenance' ? 'bg-[#202B42] text-[#E5A13B]' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Observation Limits
            </button>
          </div>

          {/* Neighborhood filter */}
          <div className="flex items-center gap-2">
            <Filter className="w-3.5 h-3.5 text-slate-400" />
            <select
              value={selectedNeighborhood}
              onChange={(e) => setSelectedNeighborhood(e.target.value)}
              className="bg-[#1B2438] text-xs text-slate-200 border border-slate-700/60 rounded-lg px-2.5 py-1 focus:outline-none focus:border-[#E5A13B]"
            >
              {neighborhoods.map((n) => (
                <option key={n} value={n}>{n}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Content Area */}
        <div className="p-6 overflow-y-auto flex-1 space-y-4">
          {activeTab === 'records' && (
            <div className="space-y-3">
              <div className="text-xs text-slate-400 font-mono flex items-center justify-between pb-1">
                <span>INCIDENT IDENTIFIER & CLASSIFICATION</span>
                <span>PROVENANCE & COORDINATE RESOLUTION</span>
              </div>
              {filteredRecords.map((item) => (
                <div 
                  key={item.id}
                  className="bg-[#182135] hover:bg-[#1C263E] border border-slate-800/80 rounded-xl p-4 transition-all duration-150 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2.5">
                      <span className="font-mono text-xs text-[#E5A13B] font-semibold">{item.id}</span>
                      <span className="px-2 py-0.5 rounded-md bg-slate-800 text-[11px] font-medium text-slate-300">
                        {item.category}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-slate-400">
                      <MapPin className="w-3.5 h-3.5 text-slate-500" />
                      <span className="text-slate-200 font-medium">{item.neighborhood}</span>
                      <span>•</span>
                      <span className="font-mono text-[11px]">{item.coordinates}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 text-xs">
                    <div className="text-right sm:block flex items-center justify-between">
                      <div className="text-slate-300 font-mono text-[11px]">{item.source}</div>
                      <div className="text-[10px] text-slate-400 flex items-center gap-1.5 justify-end">
                        <span className="inline-block w-1.5 h-1.5 rounded-full bg-emerald-400" />
                        <span>{item.provenanceGrade}</span>
                        <span>({item.timeframe})</span>
                      </div>
                    </div>
                    <span className="hidden sm:inline text-slate-600">
                      <ChevronRight className="w-4 h-4" />
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'cartography' && (
            <div className="bg-[#161F33] rounded-2xl p-6 border border-slate-800 text-center space-y-4">
              <div className="w-12 h-12 rounded-full bg-[#E5A13B]/10 text-[#E5A13B] flex items-center justify-center mx-auto">
                <Layers className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-base font-semibold text-white">Spatial Grid Resolution: Enugu Metropolis</h3>
                <p className="text-xs text-slate-400 max-w-md mx-auto mt-1">
                  Grid tiles calibrated to 500m × 500m parcels across Coal Camp, Ogui, Independence Layout, and New Haven.
                </p>
              </div>
              <div className="h-44 rounded-xl bg-[#0E1420] border border-slate-800/80 flex items-center justify-center relative overflow-hidden">
                <div 
                  className="absolute inset-0 opacity-20"
                  style={{
                    backgroundImage: `linear-gradient(#263550 1px, transparent 1px), linear-gradient(to right, #263550 1px, transparent 1px)`,
                    backgroundSize: '24px 24px'
                  }}
                />
                <div className="relative z-10 text-xs font-mono text-slate-400 flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-[#E5A13B]" />
                  <span>Enugu Coordinates: 6°26′N 7°30′E (Datum: WGS84)</span>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'provenance' && (
            <div className="bg-[#161F33] rounded-2xl p-6 border border-slate-800 space-y-4">
              <div className="flex items-center gap-3">
                <ShieldAlert className="w-5 h-5 text-[#E5A13B]" />
                <h3 className="text-sm font-semibold text-white">Methodological Rule: Observation vs. Inference</h3>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                Crime statistics in urban centers frequently measure police reporting frequency rather than absolute event density.
                This console explicitly retains evidence missing flags in sectors where station coverage is low to prevent erroneous heat-mapping.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-xs font-mono">
                <div className="p-3 bg-[#111724] rounded-lg border border-slate-800">
                  <span className="text-[#E5A13B] block font-semibold mb-1">MAPPED DATA</span>
                  <span className="text-slate-400">Strictly geo-referenced police blotters and verified division logs.</span>
                </div>
                <div className="p-3 bg-[#111724] rounded-lg border border-slate-800">
                  <span className="text-emerald-400 block font-semibold mb-1">UNMAPPED VOIDS</span>
                  <span className="text-slate-400">Marked explicitly as unrecorded zones rather than low-crime areas.</span>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-6 py-4 border-t border-slate-800/80 bg-[#101624] flex items-center justify-between text-xs text-slate-400 font-mono">
          <span>DATA PROVENANCE: GRADE-A EVIDENCE REPOSITORY</span>
          <button 
            onClick={onClose}
            className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-white rounded-lg text-xs font-medium cursor-pointer"
          >
            Close console
          </button>
        </div>
      </div>
    </div>
  );
};
