import React, { useState } from 'react';
import { MapPin, Navigation, ZoomIn, ZoomOut } from 'lucide-react';

interface RecordMapViewProps {
  onNavigateToRecords: () => void;
}

interface MapMarker {
  id: string;
  category: string;
  area: string;
  coords: string;
  x: number; // percentage from left
  y: number; // percentage from top
  severity: string;
}

const MAP_MARKERS: MapMarker[] = [
  { id: '#0012', category: 'Burglary', area: 'New Haven', coords: '6.4482° N, 7.5255° E', x: 67.8, y: 30.5, severity: 'CRITICAL' },
  { id: '#0011', category: 'Theft', area: 'Independence Layout', coords: '6.4421° N, 7.5186° E', x: 63.2, y: 40.2, severity: 'LOW' },
  { id: '#0010', category: 'Assault', area: 'Trans-Ekulu', coords: '6.4671° N, 7.5124° E', x: 65.5, y: 46.8, severity: 'MEDIUM' },
  { id: '#0009', category: 'Robbery', area: 'Trans-Ekulu', coords: '6.4658° N, 7.5110° E', x: 61.4, y: 49.5, severity: 'HIGH' },
  { id: '#0008', category: 'Theft', area: 'Abakpa Nike', coords: '6.4715° N, 7.5342° E', x: 65.0, y: 46.0, severity: 'MEDIUM' },
  { id: '#0007', category: 'Vandalism', area: 'Abakpa Nike', coords: '6.4710° N, 7.5338° E', x: 61.0, y: 49.0, severity: 'LOW' },
  { id: '#0006', category: 'Fraud', area: 'Ogui', coords: '6.4389° N, 7.5021° E', x: 68.0, y: 30.0, severity: 'MEDIUM' },
  { id: '#0005', category: 'Burglary', area: 'Ogui', coords: '6.4395° N, 7.5015° E', x: 63.5, y: 40.5, severity: 'HIGH' },
  { id: '#0004', category: 'Vehicle Theft', area: 'Coal Camp', coords: '6.4312° N, 7.4988° E', x: 65.2, y: 46.5, severity: 'HIGH' },
  { id: '#0003', category: 'Assault', area: 'Independence Layout', coords: '6.4410° N, 7.5195° E', x: 61.2, y: 49.2, severity: 'MEDIUM' },
  { id: '#0002', category: 'Theft', area: 'New Haven', coords: '6.4475° N, 7.5240° E', x: 67.5, y: 30.8, severity: 'LOW' },
];

export const RecordMapView: React.FC<RecordMapViewProps> = ({ onNavigateToRecords }) => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedArea, setSelectedArea] = useState('All');
  const [hoveredMarker, setHoveredMarker] = useState<MapMarker | null>(null);
  const [zoomLevel, setZoomLevel] = useState(1);

  const categories = ['All', 'Burglary', 'Theft', 'Assault', 'Robbery', 'Vandalism', 'Fraud', 'Vehicle Theft'];
  const areas = ['All', 'New Haven', 'Independence Layout', 'Trans-Ekulu', 'Abakpa Nike', 'Ogui', 'Coal Camp'];

  const filteredMarkers = MAP_MARKERS.filter((m) => {
    const matchCat = selectedCategory === 'All' || m.category === selectedCategory;
    const matchArea = selectedArea === 'All' || m.area === selectedArea;
    return matchCat && matchArea;
  });

  return (
    <div id="record-map-page" className="p-6 sm:p-10 max-w-[1440px] mx-auto">
      {/* Title & Scope Header */}
      <div id="map-header-block" className="mb-6">
        <span 
          id="map-eyebrow"
          className="text-[11px] sm:text-[12px] font-bold tracking-[0.25em] text-[#D48B28] uppercase font-sans block mb-3"
        >
          GEOGRAPHIC VIEW
        </span>
        <h1 
          id="map-main-title"
          className="font-editorial text-5xl sm:text-6xl text-[#141C2E] font-normal tracking-[-0.01em] mb-4"
        >
          Where records land.
        </h1>

        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <p 
            id="map-subtext"
            className="text-[14.5px] sm:text-[15px] leading-[1.65] text-[#525F75] max-w-2xl font-normal"
          >
            Only records with both latitude and longitude appear here. Unmapped records remain available in the ledger.
          </p>

          {/* Coordinates Required Pill */}
          <div 
            id="coordinates-required-pill"
            className="self-start lg:self-center shrink-0 border border-[#EBD6B0] bg-[#FAF3E5] px-4 py-2 rounded-full flex items-center gap-2 shadow-2xs"
          >
            <span className="w-2 h-2 rounded-full bg-[#D48B28] shrink-0" aria-hidden="true" />
            <span className="font-mono text-[9.5px] sm:text-[10px] font-bold tracking-wider text-[#8F5D18] uppercase">
              COORDINATES REQUIRED
            </span>
          </div>
        </div>
      </div>

      {/* Filter Dropdowns */}
      <div id="map-filters-row" className="flex items-center gap-3 mb-6">
        <select
          id="map-category-filter"
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
          className="bg-white border border-[#E2DDD3] rounded-2xl px-4 py-2.5 text-xs text-[#141C2E] focus:outline-none focus:border-[#D48B28] shadow-2xs cursor-pointer min-w-[140px]"
        >
          <option value="All">All categories</option>
          {categories.filter(c => c !== 'All').map(c => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>

        <select
          id="map-area-filter"
          value={selectedArea}
          onChange={(e) => setSelectedArea(e.target.value)}
          className="bg-white border border-[#E2DDD3] rounded-2xl px-4 py-2.5 text-xs text-[#141C2E] focus:outline-none focus:border-[#D48B28] shadow-2xs cursor-pointer min-w-[130px]"
        >
          <option value="All">All areas</option>
          {areas.filter(a => a !== 'All').map(a => (
            <option key={a} value={a}>{a}</option>
          ))}
        </select>
      </div>

      {/* Main Grid: Interactive Map + Right Coverage Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Column: Map Canvas Card */}
        <div 
          id="map-canvas-container"
          className="lg:col-span-8 bg-[#E3EAE1] rounded-3xl border border-[#D5DDD2] overflow-hidden shadow-xs relative min-h-[520px] sm:min-h-[580px] select-none"
        >
          {/* Cartographic Grid Background Pattern */}
          <div 
            className="absolute inset-0 pointer-events-none"
            style={{
              backgroundImage: `
                linear-gradient(to right, rgba(255, 255, 255, 0.4) 1px, transparent 1px),
                linear-gradient(to bottom, rgba(255, 255, 255, 0.4) 1px, transparent 1px)
              `,
              backgroundSize: '40px 40px',
              backgroundColor: '#DEE6DC'
            }}
            aria-hidden="true"
          />

          {/* Major Urban Arterial Roads / Corridors SVG */}
          <svg 
            className="absolute inset-0 w-full h-full pointer-events-none opacity-40"
            preserveAspectRatio="none"
            viewBox="0 0 800 600"
          >
            {/* Diagonal Road Network matching the visual screenshot */}
            <path 
              d="M-50 150 L850 480" 
              stroke="#CBD8C9" 
              strokeWidth="28" 
              strokeLinecap="round" 
            />
            <path 
              d="M260 -50 L560 650" 
              stroke="#CBD8C9" 
              strokeWidth="24" 
              strokeLinecap="round" 
            />
            <path 
              d="M-20 400 L820 180" 
              stroke="#D2DEC0" 
              strokeWidth="16" 
              strokeLinecap="round" 
            />
          </svg>

          {/* Central Spatial Range Target Circle matching screenshot */}
          <div 
            className="absolute w-44 h-44 sm:w-52 sm:h-52 rounded-full border border-[#D48B28]/45 bg-[#E5A13B]/10 pointer-events-none"
            style={{
              left: '42%',
              top: '46%',
              transform: 'translate(-50%, -50%)',
            }}
          >
            {/* Center Datum Point */}
            <div className="absolute w-2 h-2 rounded-full bg-slate-500/70 left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2" />
          </div>

          {/* Floating Badge: STUDY AREA / Enugu Metropolis */}
          <div 
            id="map-study-area-badge"
            className="absolute top-6 left-6 z-20 bg-white rounded-2xl px-5 py-3.5 shadow-md border border-neutral-100/90 flex flex-col min-w-[155px]"
          >
            <span 
              className="text-[9.5px] font-mono tracking-[0.22em] text-[#8C96A6] uppercase font-semibold leading-none mb-1.5"
            >
              STUDY AREA
            </span>
            <span 
              className="text-[14.5px] font-bold text-[#141C2E] leading-tight"
            >
              Enugu Metropolis
            </span>
          </div>

          {/* Coordinate Point Markers */}
          <div 
            className="absolute inset-0 transition-transform duration-300"
            style={{ transform: `scale(${zoomLevel})`, transformOrigin: 'center center' }}
          >
            {filteredMarkers.map((marker) => (
              <div
                key={marker.id}
                onMouseEnter={() => setHoveredMarker(marker)}
                onMouseLeave={() => setHoveredMarker(null)}
                className="absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer group z-10"
                style={{ left: `${marker.x}%`, top: `${marker.y}%` }}
              >
                {/* Glowing Marker Outer Halo */}
                <div className="relative flex items-center justify-center">
                  <span className="w-5 h-5 rounded-full bg-white shadow-md flex items-center justify-center transition-transform group-hover:scale-125">
                    <span className="w-3 h-3 rounded-full bg-[#E5A13B]" />
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Interactive Marker Tooltip */}
          {hoveredMarker && (
            <div 
              className="absolute z-30 bg-[#161D2E] text-white text-xs rounded-xl p-3 shadow-xl border border-slate-700 pointer-events-none transition-all"
              style={{
                left: `${Math.min(75, Math.max(20, hoveredMarker.x))}%`,
                top: `${Math.max(15, hoveredMarker.y - 12)}%`,
                transform: 'translate(-50%, -100%)',
              }}
            >
              <div className="flex items-center gap-2 mb-1">
                <span className="font-mono text-[#E5A13B] font-bold">{hoveredMarker.id}</span>
                <span className="text-slate-300 font-semibold">{hoveredMarker.category}</span>
              </div>
              <div className="text-slate-400 text-[11px] space-y-0.5">
                <div>Area: <span className="text-white">{hoveredMarker.area}</span></div>
                <div className="font-mono text-[10px] text-slate-300">{hoveredMarker.coords}</div>
              </div>
            </div>
          )}

          {/* Map Zoom Controls at bottom-left corner */}
          <div 
            id="map-zoom-controls"
            className="absolute bottom-6 left-6 z-20 flex items-center gap-2"
          >
            <button
              id="btn-zoom-in"
              onClick={() => setZoomLevel((z) => Math.min(1.4, z + 0.1))}
              className="p-2.5 bg-white hover:bg-neutral-50 rounded-xl border border-[#D5DDD2] shadow-xs text-slate-700 hover:text-slate-900 transition-colors cursor-pointer"
              title="Zoom In"
              aria-label="Zoom in map"
            >
              <ZoomIn className="w-4 h-4" />
            </button>
            <button
              id="btn-zoom-out"
              onClick={() => setZoomLevel((z) => Math.max(0.85, z - 0.1))}
              className="p-2.5 bg-white hover:bg-neutral-50 rounded-xl border border-[#D5DDD2] shadow-xs text-slate-700 hover:text-slate-900 transition-colors cursor-pointer"
              title="Zoom Out"
              aria-label="Zoom out map"
            >
              <ZoomOut className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Right Column: Information & Coverage Cards */}
        <div className="lg:col-span-4 flex flex-col gap-6">
          {/* Card 1: MAP COVERAGE */}
          <div 
            id="card-map-coverage"
            className="bg-white rounded-3xl border border-[#EAE4D9] p-7 sm:p-8 shadow-xs flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10.5px] uppercase tracking-[0.22em] text-[#7E8B9F] font-semibold">
                  MAP COVERAGE
                </span>
                <MapPin className="w-4 h-4 text-[#E5A13B]" />
              </div>

              <div className="font-editorial text-5xl sm:text-6xl text-[#141C2E] font-normal my-3 leading-none">
                11
              </div>

              <p className="text-xs text-[#6B788E] font-normal mb-6">
                eligible coordinate records
              </p>

              <div className="h-[1px] bg-[#F0EBE1] w-full my-6" />

              <p className="text-[13px] leading-[1.62] text-[#525F75] font-normal">
                Markers represent stored coordinates only. They are not a heat surface and should not be read as population-adjusted risk.
              </p>
            </div>
          </div>

          {/* Card 2: Hover / Action Callout */}
          <div 
            id="card-marker-guidance"
            className="bg-[#FAF4E9] rounded-3xl border border-[#ECD9BF] p-6 sm:p-7 shadow-xs flex items-start gap-4"
          >
            <div className="mt-0.5 text-[#D48B28] shrink-0">
              <Navigation className="w-4 h-4 text-[#D48B28] rotate-45" />
            </div>

            <p className="text-[13.5px] leading-[1.62] text-[#4A5568] font-normal">
              Hover a marker to inspect its area. Detailed record context remains in the{' '}
              <button
                onClick={onNavigateToRecords}
                className="font-bold text-[#141C2E] underline underline-offset-2 hover:text-[#D48B28] transition-colors cursor-pointer inline"
              >
                records ledger
              </button>
              .
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
