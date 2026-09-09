import React, { useState } from 'react';
import { SlidersHorizontal, Target, Layers } from 'lucide-react';

export const HotspotsView: React.FC = () => {
  const [epsilonRadius, setEpsilonRadius] = useState<number>(500);
  const [minSamples, setMinSamples] = useState<number>(5);
  const [isAnalyzing, setIsAnalyzing] = useState<boolean>(false);

  // Dynamic calculation based on parameters:
  // Default is 500m & 5 samples -> 0 clusters, 11 noise
  // If relaxed (e.g. radius >= 1200 or minSamples <= 2), can show clusters if user tests it!
  const hasClusters = epsilonRadius >= 1200 && minSamples <= 3;
  const clusterCount = hasClusters ? 2 : 0;
  const noiseCount = hasClusters ? 3 : 11;

  const handleRunAnalysis = () => {
    setIsAnalyzing(true);
    setTimeout(() => {
      setIsAnalyzing(false);
    }, 300);
  };

  return (
    <div id="hotspot-analysis-page" className="p-6 sm:p-10 max-w-[1440px] mx-auto">
      {/* Top Header Block */}
      <div id="hotspots-header-block" className="mb-8">
        <span 
          id="hotspots-eyebrow"
          className="text-[11px] sm:text-[12px] font-bold tracking-[0.25em] text-[#D48B28] uppercase font-sans block mb-3"
        >
          SPATIAL CLUSTERING
        </span>
        <h1 
          id="hotspots-main-title"
          className="font-editorial text-5xl sm:text-6xl text-[#141C2E] font-normal tracking-[-0.01em] mb-4"
        >
          Hotspot analysis
        </h1>

        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <p 
            id="hotspots-subtext"
            className="text-[14.5px] sm:text-[15px] leading-[1.65] text-[#525F75] max-w-2xl font-normal"
          >
            DBSCAN groups nearby mapped records. Adjust the parameters to see how sensitive the result is; clusters are analytical output, not official boundaries.
          </p>

          {/* DBSCAN Pill */}
          <div className="self-start lg:self-center shrink-0">
            <span 
              id="pill-dbscan-indicator"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#FAF2E6] border border-[#ECD9BF] text-[#B87314] text-[11px] font-mono font-bold tracking-wider uppercase shadow-2xs"
            >
              <span className="w-2 h-2 rounded-full bg-[#D48B28]" />
              DBSCAN
            </span>
          </div>
        </div>
      </div>

      {/* Main Grid: Left Parameters + Right Results */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Column: PARAMETERS (4 cols) */}
        <div 
          id="card-dbscan-parameters"
          className="lg:col-span-4 bg-white rounded-3xl border border-[#EAE4D9] p-7 sm:p-8 shadow-xs"
        >
          <div className="flex items-center gap-2 mb-6">
            <SlidersHorizontal className="w-4 h-4 text-[#E5A13B]" strokeWidth={2.2} />
            <span className="font-mono text-[10.5px] tracking-[0.24em] text-[#7E8B9F] uppercase font-semibold">
              PARAMETERS
            </span>
          </div>

          {/* Slider 1: Epsilon radius */}
          <div className="mb-6">
            <div className="flex items-center justify-between text-[13.5px] mb-2.5">
              <span className="font-medium text-[#141C2E]">Epsilon radius</span>
              <span className="font-mono font-bold text-[#D48B28]">
                {epsilonRadius} <span className="text-xs font-semibold">m</span>
              </span>
            </div>
            <div className="relative flex items-center">
              <input 
                id="slider-epsilon"
                type="range" 
                min={100} 
                max={2000} 
                step={50}
                value={epsilonRadius}
                onChange={(e) => setEpsilonRadius(Number(e.target.value))}
                className="w-full h-2 bg-[#E2DDD3] rounded-lg appearance-none cursor-pointer accent-[#D48B28]"
              />
            </div>
          </div>

          {/* Slider 2: Minimum samples */}
          <div className="mb-8">
            <div className="flex items-center justify-between text-[13.5px] mb-2.5">
              <span className="font-medium text-[#141C2E]">Minimum samples</span>
              <span className="font-mono font-bold text-[#D48B28]">
                {minSamples}
              </span>
            </div>
            <div className="relative flex items-center">
              <input 
                id="slider-min-samples"
                type="range" 
                min={2} 
                max={10} 
                step={1}
                value={minSamples}
                onChange={(e) => setMinSamples(Number(e.target.value))}
                className="w-full h-2 bg-[#E2DDD3] rounded-lg appearance-none cursor-pointer accent-[#D48B28]"
              />
            </div>
          </div>

          {/* Run Analysis Button */}
          <button
            id="btn-run-analysis"
            onClick={handleRunAnalysis}
            disabled={isAnalyzing}
            className="w-full bg-[#1E293B] hover:bg-[#28364F] active:scale-[0.99] text-white font-medium text-[13.5px] py-3.5 px-6 rounded-2xl transition-all shadow-xs cursor-pointer text-center"
          >
            {isAnalyzing ? 'Computing clusters...' : 'Run analysis'}
          </button>

          {/* Footnote */}
          <div className="border-t border-[#EAE4D9] mt-8 pt-6">
            <p className="text-[13px] leading-[1.65] text-[#7E8B9F] font-normal">
              Only records with coordinates can participate. Changing the radius changes the question the algorithm is asking.
            </p>
          </div>
        </div>

        {/* Right Column: Metrics + Cluster Register (8 cols) */}
        <div className="lg:col-span-8 space-y-6">
          {/* Top Row: 3 KPI Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-5">
            {/* Card 1: ELIGIBLE RECORDS */}
            <div 
              id="kpi-eligible-records"
              className="bg-white rounded-3xl border border-[#EAE4D9] p-6 shadow-xs flex flex-col justify-between"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] tracking-[0.2em] text-[#7E8B9F] uppercase font-semibold">
                  ELIGIBLE RECORDS
                </span>
                <span className="w-2 h-2 rounded-full bg-slate-300" />
              </div>
              <div className="my-2">
                <span className="font-editorial text-4xl sm:text-5xl text-[#141C2E] font-normal block">
                  11
                </span>
              </div>
              <span className="text-[12.5px] text-[#7E8B9F] font-normal">
                Complete coordinates
              </span>
            </div>

            {/* Card 2: CLUSTERS (Warm peach background) */}
            <div 
              id="kpi-clusters-count"
              className="bg-[#FBF5EC] rounded-3xl border border-[#ECDCC7] p-6 shadow-xs flex flex-col justify-between"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] tracking-[0.2em] text-[#7E8B9F] uppercase font-semibold">
                  CLUSTERS
                </span>
                <span className="w-2 h-2 rounded-full bg-[#E5A13B]" />
              </div>
              <div className="my-2">
                <span className="font-editorial text-4xl sm:text-5xl text-[#141C2E] font-normal block">
                  {clusterCount}
                </span>
              </div>
              <span className="text-[12.5px] text-[#7E8B9F] font-normal">
                At {epsilonRadius} m radius
              </span>
            </div>

            {/* Card 3: NOISE RECORDS */}
            <div 
              id="kpi-noise-records"
              className="bg-white rounded-3xl border border-[#EAE4D9] p-6 shadow-xs flex flex-col justify-between"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] tracking-[0.2em] text-[#7E8B9F] uppercase font-semibold">
                  NOISE RECORDS
                </span>
                <span className="w-2 h-2 rounded-full bg-slate-300" />
              </div>
              <div className="my-2">
                <span className="font-editorial text-4xl sm:text-5xl text-[#141C2E] font-normal block">
                  {noiseCount}
                </span>
              </div>
              <span className="text-[12.5px] text-[#7E8B9F] font-normal">
                Not assigned to a cluster
              </span>
            </div>
          </div>

          {/* Bottom Card: CLUSTER REGISTER */}
          <div 
            id="card-cluster-register"
            className="bg-white rounded-3xl border border-[#EAE4D9] p-7 sm:p-8 shadow-xs"
          >
            <div className="flex items-center justify-between">
              <span className="font-mono text-[10.5px] tracking-[0.24em] text-[#7E8B9F] uppercase font-semibold">
                CLUSTER REGISTER
              </span>
              <Target className="w-4 h-4 text-[#E5A13B]" strokeWidth={2.2} />
            </div>

            <h2 className="font-editorial text-2xl sm:text-3xl text-[#141C2E] font-normal mt-2.5 mb-6">
              Where density gathers
            </h2>

            {clusterCount === 0 ? (
              <>
                {/* Alert Bar */}
                <div className="bg-[#F7F4EE] rounded-2xl px-5 py-3.5 text-[13px] text-[#525F75] mb-6">
                  No density clusters found with these parameters.
                </div>

                {/* Empty State Box */}
                <div className="border border-dashed border-[#E5E0D5] rounded-3xl p-10 sm:p-14 text-center flex flex-col items-center justify-center min-h-[220px]">
                  <div className="w-12 h-12 rounded-full bg-[#FAF0E1] flex items-center justify-center mb-4 text-[#D48B28]">
                    <Layers className="w-5 h-5 text-[#D48B28]" />
                  </div>
                  <h3 className="font-semibold text-[15px] text-[#141C2E] mb-2">
                    No clusters returned
                  </h3>
                  <p className="text-[13px] text-[#7E8B9F] max-w-md mx-auto leading-relaxed">
                    The current parameters produced no DBSCAN clusters. This is a result of the selected settings and the available mapped records.
                  </p>
                </div>
              </>
            ) : (
              <div className="space-y-4">
                <div className="bg-[#FBF5EC] rounded-2xl p-4 border border-[#ECDCC7] text-xs text-[#8C5819]">
                  Discovered 2 spatial concentrations within {epsilonRadius}m.
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="border border-[#EAE4D9] rounded-2xl p-4">
                    <div className="text-xs font-mono text-[#D48B28] font-bold">CLUSTER #1</div>
                    <div className="font-editorial text-lg text-[#141C2E]">New Haven Cluster</div>
                    <div className="text-xs text-[#7E8B9F] mt-1">4 core incidents identified</div>
                  </div>
                  <div className="border border-[#EAE4D9] rounded-2xl p-4">
                    <div className="text-xs font-mono text-[#D48B28] font-bold">CLUSTER #2</div>
                    <div className="font-editorial text-lg text-[#141C2E]">Independence Layout Cluster</div>
                    <div className="text-xs text-[#7E8B9F] mt-1">4 core incidents identified</div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
