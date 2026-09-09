import React, { useState } from 'react';
import { Sparkles, Calendar, Clock, ChevronDown, Database } from 'lucide-react';

export const PredictionView: React.FC = () => {
  const [area, setArea] = useState<string>('');
  const [category, setCategory] = useState<string>('');
  const [date, setDate] = useState<string>('2026-09-08');
  const [time, setTime] = useState<string>('12:00');
  const [severity, setSeverity] = useState<string>('MEDIUM');

  return (
    <div id="prediction-page" className="p-6 sm:p-10 max-w-[1440px] mx-auto">
      {/* Top Header Block */}
      <div id="prediction-header-block" className="mb-8">
        <span 
          id="prediction-eyebrow"
          className="text-[11px] sm:text-[12px] font-bold tracking-[0.25em] text-[#D48B28] uppercase font-sans block mb-3"
        >
          MODEL-ASSISTED VIEW
        </span>
        <h1 
          id="prediction-main-title"
          className="font-editorial text-5xl sm:text-6xl text-[#141C2E] font-normal tracking-[-0.01em] mb-4"
        >
          Estimate, carefully.
        </h1>

        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <p 
            id="prediction-subtext"
            className="text-[14.5px] sm:text-[15px] leading-[1.65] text-[#525F75] max-w-2xl font-normal"
          >
            Submit a structured scenario to the connected model. This is a risk estimate for research exploration—not a prediction of a person or a confirmed event.
          </p>

          {/* Model Status Pill */}
          <div className="self-start lg:self-center shrink-0">
            <span 
              id="pill-model-status"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#FAF2E6] border border-[#ECD9BF] text-[#B87314] text-[11px] font-mono font-bold tracking-wider uppercase shadow-2xs"
            >
              <span className="w-2 h-2 rounded-full bg-[#D48B28]" />
              MODEL STATUS
            </span>
          </div>
        </div>
      </div>

      {/* Main Grid: Left Scenario Inputs Form + Right Model Status & Estimate State */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Column: SCENARIO INPUTS (5 cols) */}
        <div 
          id="card-scenario-inputs"
          className="lg:col-span-5 bg-white rounded-3xl border border-[#EAE4D9] p-7 sm:p-8 shadow-xs"
        >
          <div className="flex items-center gap-2 mb-6">
            <Sparkles className="w-4 h-4 text-[#E5A13B]" strokeWidth={2.2} />
            <span className="font-mono text-[10.5px] tracking-[0.24em] text-[#7E8B9F] uppercase font-semibold">
              SCENARIO INPUTS
            </span>
          </div>

          <form onSubmit={(e) => e.preventDefault()} className="space-y-5">
            {/* Area */}
            <div>
              <label htmlFor="input-area" className="text-[13.5px] font-medium text-[#141C2E] mb-2 block">
                Area
              </label>
              <div className="relative">
                <select
                  id="input-area"
                  value={area}
                  onChange={(e) => setArea(e.target.value)}
                  className="w-full appearance-none rounded-2xl border border-[#E2DDD3] bg-white px-4 py-3 text-[13.5px] text-[#141C2E] focus:outline-hidden focus:border-[#D48B28] transition-colors cursor-pointer pr-10"
                >
                  <option value="">Choose an area</option>
                  <option value="New Haven">New Haven</option>
                  <option value="Independence Layout">Independence Layout</option>
                  <option value="Ogui">Ogui</option>
                  <option value="Trans-Ekulu">Trans-Ekulu</option>
                  <option value="Abakpa Nike">Abakpa Nike</option>
                  <option value="Coal Camp">Coal Camp</option>
                  <option value="Achara Layout">Achara Layout</option>
                </select>
                <ChevronDown className="w-4 h-4 text-[#7E8B9F] absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              </div>
            </div>

            {/* Category */}
            <div>
              <label htmlFor="input-category" className="text-[13.5px] font-medium text-[#141C2E] mb-2 block">
                Category
              </label>
              <div className="relative">
                <select
                  id="input-category"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full appearance-none rounded-2xl border border-[#E2DDD3] bg-white px-4 py-3 text-[13.5px] text-[#141C2E] focus:outline-hidden focus:border-[#D48B28] transition-colors cursor-pointer pr-10"
                >
                  <option value="">Choose a category</option>
                  <option value="Theft">Theft</option>
                  <option value="Burglary">Burglary</option>
                  <option value="Robbery">Robbery</option>
                  <option value="Assault">Assault</option>
                  <option value="Vandalism">Vandalism</option>
                  <option value="Fraud">Fraud</option>
                </select>
                <ChevronDown className="w-4 h-4 text-[#7E8B9F] absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              </div>
            </div>

            {/* Date & Time Row */}
            <div className="grid grid-cols-2 gap-3 sm:gap-4">
              <div>
                <label htmlFor="input-date" className="text-[13.5px] font-medium text-[#141C2E] mb-2 block">
                  Date
                </label>
                <div className="relative">
                  <input
                    id="input-date"
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full rounded-2xl border border-[#E2DDD3] bg-white px-3.5 py-3 text-[13px] text-[#141C2E] focus:outline-hidden focus:border-[#D48B28] transition-colors"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="input-time" className="text-[13.5px] font-medium text-[#141C2E] mb-2 block">
                  Time
                </label>
                <div className="relative">
                  <input
                    id="input-time"
                    type="time"
                    value={time}
                    onChange={(e) => setTime(e.target.value)}
                    className="w-full rounded-2xl border border-[#E2DDD3] bg-white px-3.5 py-3 text-[13px] text-[#141C2E] focus:outline-hidden focus:border-[#D48B28] transition-colors"
                  />
                </div>
              </div>
            </div>

            {/* Severity */}
            <div>
              <label htmlFor="input-severity" className="text-[13.5px] font-medium text-[#141C2E] mb-2 block">
                Severity
              </label>
              <div className="relative">
                <select
                  id="input-severity"
                  value={severity}
                  onChange={(e) => setSeverity(e.target.value)}
                  className="w-full appearance-none rounded-2xl border border-[#E2DDD3] bg-white px-4 py-3 text-[13.5px] text-[#141C2E] focus:outline-hidden focus:border-[#D48B28] transition-colors cursor-pointer pr-10"
                >
                  <option value="LOW">LOW</option>
                  <option value="MEDIUM">MEDIUM</option>
                  <option value="HIGH">HIGH</option>
                  <option value="CRITICAL">CRITICAL</option>
                </select>
                <ChevronDown className="w-4 h-4 text-[#7E8B9F] absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              </div>
            </div>

            {/* Model unavailable button */}
            <div className="pt-3">
              <button
                id="btn-model-unavailable"
                type="button"
                disabled
                className="w-full bg-[#8D96A5] text-white font-medium text-[13.5px] py-3.5 px-6 rounded-2xl text-center cursor-not-allowed opacity-90 shadow-2xs transition-colors"
              >
                Model unavailable
              </button>
            </div>
          </form>
        </div>

        {/* Right Column: Model Status + Empty State Estimate (7 cols) */}
        <div className="lg:col-span-7 space-y-6">
          {/* Card 1: MODEL STATUS */}
          <div 
            id="card-model-status"
            className="bg-white rounded-3xl border border-[#EAE4D9] p-7 sm:p-8 shadow-xs"
          >
            <div className="flex items-center justify-between">
              <span className="font-mono text-[10px] tracking-[0.24em] text-[#7E8B9F] uppercase font-semibold">
                MODEL STATUS
              </span>
              <span className="px-2.5 py-1 rounded-full bg-[#F3EFE9] text-[#7E8B9F] font-mono text-[10px] font-bold tracking-wider uppercase">
                OFFLINE
              </span>
            </div>

            <h2 className="font-editorial text-3xl sm:text-4xl text-[#141C2E] font-normal mt-2.5 mb-6">
              Not trained yet
            </h2>

            <div className="border-t border-[#EAE4D9] pt-5">
              <div className="grid grid-cols-3 gap-4">
                <div>
                  <span className="text-[11.5px] text-[#7E8B9F] block mb-1">
                    Model
                  </span>
                  <span className="text-[13.5px] font-semibold text-[#141C2E]">
                    Not reported
                  </span>
                </div>
                <div>
                  <span className="text-[11.5px] text-[#7E8B9F] block mb-1">
                    Version
                  </span>
                  <span className="text-[13.5px] text-[#7E8B9F] font-mono">
                    —
                  </span>
                </div>
                <div>
                  <span className="text-[11.5px] text-[#7E8B9F] block mb-1">
                    Training set
                  </span>
                  <span className="text-[13.5px] text-[#7E8B9F] font-mono">
                    —
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Card 2: No estimate available */}
          <div 
            id="card-no-estimate"
            className="bg-white rounded-3xl border border-[#EAE4D9] p-10 sm:p-14 shadow-xs text-center flex flex-col items-center justify-center min-h-[300px]"
          >
            <div className="w-12 h-12 rounded-full bg-[#FAF0E1] flex items-center justify-center mb-5 text-[#D48B28]">
              <Database className="w-5 h-5 text-[#D48B28]" />
            </div>
            <h3 className="font-semibold text-[16px] text-[#141C2E] mb-2">
              No estimate available
            </h3>
            <p className="text-[13.5px] text-[#7E8B9F] max-w-md mx-auto leading-relaxed">
              The model status endpoint reports that a trained model is not available. The form remains here so the workflow is clear.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
