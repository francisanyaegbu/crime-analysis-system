import React from 'react';
import { X, BookOpen, Compass, ShieldCheck, HelpCircle } from 'lucide-react';

export type InfoSection = 'how-it-works' | 'scope' | 'method' | 'about';

interface InfoModalProps {
  section: InfoSection | null;
  onClose: () => void;
}

export const InfoModal: React.FC<InfoModalProps> = ({ section, onClose }) => {
  if (!section) return null;

  const contentMap: Record<InfoSection, { title: string; subtitle: string; icon: React.ReactNode; body: React.ReactNode }> = {
    'how-it-works': {
      title: 'How This Instrument Works',
      subtitle: 'Principles of empirical crime pattern analysis in Enugu',
      icon: <HelpCircle className="w-5 h-5 text-[#D48B28]" />,
      body: (
        <div className="space-y-4 text-slate-700 text-sm leading-relaxed">
          <p>
            The Enugu CRS (Crime Research System) console is built as an observational workspace rather than a predictive model.
            It provides researchers, civic leaders, and citizens a clear lens into recorded crime data without sensationalism.
          </p>
          <div className="border-l-2 border-[#D48B28] pl-4 space-y-2 my-4">
            <h4 className="font-semibold text-slate-900">1. Coordinate Precision</h4>
            <p className="text-xs text-slate-600">
              Every documented report is mapped to strict spatial coordinates within the metropolitan boundary (6.42°N – 6.48°N, 7.48°E – 7.55°E).
            </p>
          </div>
          <div className="border-l-2 border-[#D48B28] pl-4 space-y-2 my-4">
            <h4 className="font-semibold text-slate-900">2. Provenance Transparency</h4>
            <p className="text-xs text-slate-600">
              The platform exposes the exact primary document or log source (division blotter, dispatch log, or audited neighborhood log) for every entry.
            </p>
          </div>
          <div className="border-l-2 border-[#D48B28] pl-4 space-y-2 my-4">
            <h4 className="font-semibold text-slate-900">3. Acknowledging Data Gaps</h4>
            <p className="text-xs text-slate-600">
              Unlike typical heatmaps that assume unrecorded areas are crime-free, this workspace distinctly marks under-reported zones to prevent statistical distortion.
            </p>
          </div>
        </div>
      )
    },
    'scope': {
      title: 'Geographic & Temporal Scope',
      subtitle: 'Boundary definition for Enugu Metropolis',
      icon: <Compass className="w-5 h-5 text-[#D48B28]" />,
      body: (
        <div className="space-y-4 text-slate-700 text-sm leading-relaxed">
          <p>
            The study encompasses the core metropolitan zones of Enugu State:
          </p>
          <ul className="list-disc pl-5 space-y-1.5 text-xs text-slate-600">
            <li><strong>Independence Layout & GRA:</strong> Administrative and high-density institutional corridors.</li>
            <li><strong>Ogui New Layout & Asata:</strong> Dense commercial and transit intersections.</li>
            <li><strong>Trans-Ekulu & Thinkers Corner:</strong> Residential and peripheral feeder routes.</li>
            <li><strong>Coal Camp, Uwani & Achara Layout:</strong> Historical industrial and artisanal settlements.</li>
            <li><strong>Abakpa Nike & Emene:</strong> Eastern commuter and semi-industrial fringe.</li>
          </ul>
        </div>
      )
    },
    'method': {
      title: 'Research Methodology',
      subtitle: 'Evidence, not spectacle',
      icon: <BookOpen className="w-5 h-5 text-[#D48B28]" />,
      body: (
        <div className="space-y-4 text-slate-700 text-sm leading-relaxed">
          <p>
            Traditional crime mapping often falls prey to sensational visual effects and predictive algorithmic bias.
            The Enugu / CRS protocol relies on three foundational pillars:
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
            <div className="p-3 bg-[#F7F5F0] rounded-xl border border-neutral-200">
              <span className="text-xs font-semibold text-slate-900 block mb-1">Direct Verification</span>
              <span className="text-xs text-slate-600">Zero synthetic or AI-interpolated crime incidents; every point maps to a tangible physical paper or digital record.</span>
            </div>
            <div className="p-3 bg-[#F7F5F0] rounded-xl border border-neutral-200">
              <span className="text-xs font-semibold text-slate-900 block mb-1">Audit Trail</span>
              <span className="text-xs text-slate-600">Timestamped ledger tracking when each record was entered, cross-checked, or marked as incomplete.</span>
            </div>
          </div>
        </div>
      )
    },
    'about': {
      title: 'About The Study',
      subtitle: 'Enugu Metropolitan Crime Records Project',
      icon: <ShieldCheck className="w-5 h-5 text-[#D48B28]" />,
      body: (
        <div className="space-y-4 text-slate-700 text-sm leading-relaxed">
          <p>
            The Enugu CRS initiative is an open civic research instrument designed to democratize urban safety data.
            By providing rigorous geospatial accounting, the console supports urban planners, criminologists, and community leaders in making data-grounded decisions.
          </p>
          <div className="p-4 bg-[#141C2E] text-white rounded-2xl">
            <span className="text-xs font-mono tracking-widest text-[#E5A13B] uppercase block mb-1">ETHICAL COMMITMENT</span>
            <p className="text-xs text-slate-300">
              Respect for personal privacy, non-stigmatization of historical neighborhoods, and strict separation between verified empirical data and statistical conjecture.
            </p>
          </div>
        </div>
      )
    }
  };

  const active = contentMap[section];

  return (
    <div 
      id="info-modal-backdrop"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-950/60 backdrop-blur-xs animate-in fade-in duration-200"
    >
      <div 
        id="info-modal-panel"
        className="bg-[#FBF9F5] text-slate-900 rounded-3xl w-full max-w-xl max-h-[85vh] overflow-hidden shadow-2xl border border-neutral-200/80 flex flex-col"
      >
        {/* Modal Header */}
        <div className="px-6 sm:px-8 pt-6 pb-4 border-b border-neutral-200/70 flex items-start justify-between bg-white/60">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-[#F4EFE6] border border-[#E8DFC8]">
              {active.icon}
            </div>
            <div>
              <h3 className="text-lg font-bold text-[#141C2E]">{active.title}</h3>
              <p className="text-xs text-slate-500 font-medium">{active.subtitle}</p>
            </div>
          </div>

          <button
            id="close-info-modal-btn"
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-slate-800 hover:bg-neutral-200/60 rounded-xl transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 sm:p-8 overflow-y-auto flex-1">
          {active.body}
        </div>

        {/* Modal Footer */}
        <div className="px-6 sm:px-8 py-4 border-t border-neutral-200/70 bg-white/60 flex items-center justify-between">
          <span className="text-[11px] font-mono tracking-wider text-slate-400 uppercase">ENUGU CRS INSTRUMENT</span>
          <button
            onClick={onClose}
            className="px-5 py-2 bg-[#141C2E] hover:bg-[#20293F] text-white text-xs font-medium rounded-xl transition-colors cursor-pointer"
          >
            Dismiss
          </button>
        </div>
      </div>
    </div>
  );
};
