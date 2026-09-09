import React, { useState, useEffect } from 'react';
import { Sparkles, Calendar, Clock, ChevronDown, Database, ShieldAlert, CheckCircle2, TrendingUp, AlertTriangle, ArrowRight, ShieldCheck, RefreshCw } from 'lucide-react';
import { useCrimeData } from '../../context/CrimeDataContext';
import { PredictionResult } from '../../lib/predictionModel';

export const PredictionView: React.FC = () => {
  const { records, runPrediction } = useCrimeData();

  const [area, setArea] = useState<string>('New Haven');
  const [category, setCategory] = useState<string>('Burglary');
  const [date, setDate] = useState<string>(() => new Date().toISOString().slice(0, 10));
  const [time, setTime] = useState<string>('02:30');
  const [severity, setSeverity] = useState<string>('HIGH');
  const [isComputing, setIsComputing] = useState<boolean>(false);
  const [result, setResult] = useState<PredictionResult | null>(null);

  // Automatically calculate initial prediction on load with defaults
  useEffect(() => {
    const initialResult = runPrediction({
      area: 'New Haven',
      category: 'Burglary',
      date: new Date().toISOString().slice(0, 10),
      time: '02:30',
      severity: 'HIGH',
    });
    setResult(initialResult);
  }, []);

  const handleRunPrediction = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!area || !category) return;

    setIsComputing(true);
    setTimeout(() => {
      const pred = runPrediction({
        area,
        category,
        date,
        time,
        severity,
      });
      setResult(pred);
      setIsComputing(false);
    }, 350);
  };

  const getTierBadgeStyle = (tier: string) => {
    switch (tier) {
      case 'CRITICAL':
        return 'bg-red-50 text-red-700 border-red-200';
      case 'HIGH':
        return 'bg-amber-50 text-amber-800 border-amber-200';
      case 'ELEVATED':
        return 'bg-orange-50 text-orange-800 border-orange-200';
      case 'MODERATE':
        return 'bg-blue-50 text-blue-800 border-blue-200';
      default:
        return 'bg-emerald-50 text-emerald-800 border-emerald-200';
    }
  };

  return (
    <div id="prediction-page" className="p-6 sm:p-10 max-w-[1440px] mx-auto">
      {/* Top Header Block */}
      <div id="prediction-header-block" className="mb-8">
        <span 
          id="prediction-eyebrow"
          className="text-[11px] sm:text-[12px] font-bold tracking-[0.25em] text-[#D48B28] uppercase font-sans block mb-3"
        >
          MODEL-ASSISTED SPATIO-TEMPORAL RISK ENGINE
        </span>
        <h1 
          id="prediction-main-title"
          className="font-editorial text-5xl sm:text-6xl text-[#141C2E] font-normal tracking-[-0.01em] mb-4"
        >
          Predictive incident model.
        </h1>

        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <p 
            id="prediction-subtext"
            className="text-[14.5px] sm:text-[15px] leading-[1.65] text-[#525F75] max-w-2xl font-normal"
          >
            Spatio-temporal Bayesian density model trained on {records.length} verified crime occurrences across Enugu Metropolis. Generates empirical risk scores, diurnal curves, and matched historical precedents.
          </p>

          {/* Model Status Pill */}
          <div className="self-start lg:self-center shrink-0">
            <span 
              id="pill-model-status"
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-[11px] font-mono font-bold tracking-wider uppercase shadow-2xs"
            >
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              MODEL ACTIVE & OPERATIONAL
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
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-[#E5A13B]" strokeWidth={2.2} />
              <span className="font-mono text-[10.5px] tracking-[0.24em] text-[#7E8B9F] uppercase font-semibold">
                SCENARIO PARAMETERS
              </span>
            </div>
            <span className="text-[11px] font-mono text-[#D48B28] font-bold">
              KDE-POISSON v2.4
            </span>
          </div>

          <form onSubmit={handleRunPrediction} className="space-y-5">
            {/* Area */}
            <div>
              <label htmlFor="input-area" className="text-[13.5px] font-medium text-[#141C2E] mb-2 block">
                Target Urban Area
              </label>
              <div className="relative">
                <select
                  id="input-area"
                  value={area}
                  onChange={(e) => setArea(e.target.value)}
                  className="w-full appearance-none rounded-2xl border border-[#E2DDD3] bg-white px-4 py-3 text-[13.5px] text-[#141C2E] focus:outline-hidden focus:border-[#D48B28] transition-colors cursor-pointer pr-10"
                >
                  <option value="New Haven">New Haven (Enugu North)</option>
                  <option value="Abakpa Nike">Abakpa Nike (Enugu East)</option>
                  <option value="Ogui">Ogui & Ogbete (Enugu North)</option>
                  <option value="Trans-Ekulu">Trans-Ekulu (Enugu North)</option>
                  <option value="Independence Layout">Independence Layout (Enugu North)</option>
                  <option value="Coal Camp">Coal Camp (Enugu South)</option>
                  <option value="Uwani">Uwani (Enugu South)</option>
                  <option value="Achara Layout">Achara Layout (Enugu South)</option>
                </select>
                <ChevronDown className="w-4 h-4 text-[#7E8B9F] absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              </div>
            </div>

            {/* Category */}
            <div>
              <label htmlFor="input-category" className="text-[13.5px] font-medium text-[#141C2E] mb-2 block">
                Crime Category
              </label>
              <div className="relative">
                <select
                  id="input-category"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full appearance-none rounded-2xl border border-[#E2DDD3] bg-white px-4 py-3 text-[13.5px] text-[#141C2E] focus:outline-hidden focus:border-[#D48B28] transition-colors cursor-pointer pr-10"
                >
                  <option value="Burglary">Burglary (Forced break-in / residential)</option>
                  <option value="Theft">Theft (Larceny, commercial, pickpocketing)</option>
                  <option value="Robbery">Robbery (Armed, street mugging, POS attacks)</option>
                  <option value="Assault">Assault (Battery, physical violence, clashes)</option>
                  <option value="Vehicle Theft">Vehicle Theft (Carjacking, parts stripping)</option>
                  <option value="Vandalism">Vandalism (Utility cable / public asset destruction)</option>
                  <option value="Fraud">Fraud (POS diversion, counterfeit, corporate)</option>
                </select>
                <ChevronDown className="w-4 h-4 text-[#7E8B9F] absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              </div>
            </div>

            {/* Date & Time Row */}
            <div className="grid grid-cols-2 gap-3 sm:gap-4">
              <div>
                <label htmlFor="input-date" className="text-[13.5px] font-medium text-[#141C2E] mb-2 block">
                  Scenario Date
                </label>
                <input
                  id="input-date"
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="w-full rounded-2xl border border-[#E2DDD3] bg-white px-3.5 py-3 text-[13px] text-[#141C2E] focus:outline-hidden focus:border-[#D48B28] transition-colors"
                />
              </div>

              <div>
                <label htmlFor="input-time" className="text-[13.5px] font-medium text-[#141C2E] mb-2 block">
                  Time of Day
                </label>
                <input
                  id="input-time"
                  type="time"
                  value={time}
                  onChange={(e) => setTime(e.target.value)}
                  className="w-full rounded-2xl border border-[#E2DDD3] bg-white px-3.5 py-3 text-[13px] text-[#141C2E] focus:outline-hidden focus:border-[#D48B28] transition-colors"
                />
              </div>
            </div>

            {/* Severity */}
            <div>
              <label htmlFor="input-severity" className="text-[13.5px] font-medium text-[#141C2E] mb-2 block">
                Targeted Severity Baseline
              </label>
              <div className="relative">
                <select
                  id="input-severity"
                  value={severity}
                  onChange={(e) => setSeverity(e.target.value)}
                  className="w-full appearance-none rounded-2xl border border-[#E2DDD3] bg-white px-4 py-3 text-[13.5px] text-[#141C2E] focus:outline-hidden focus:border-[#D48B28] transition-colors cursor-pointer pr-10"
                >
                  <option value="CRITICAL">CRITICAL (Weapons involved / grievous harm)</option>
                  <option value="HIGH">HIGH (Organized, forced entry, significant loss)</option>
                  <option value="MEDIUM">MEDIUM (Opportunistic larceny, misdemeanor)</option>
                  <option value="LOW">LOW (Non-violent trespass, petty theft)</option>
                </select>
                <ChevronDown className="w-4 h-4 text-[#7E8B9F] absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              </div>
            </div>

            {/* Run Prediction Button */}
            <div className="pt-3">
              <button
                id="btn-run-prediction"
                type="submit"
                disabled={isComputing}
                className="w-full bg-[#141C2E] hover:bg-[#222E4A] active:scale-[0.99] text-white font-medium text-[13.5px] py-3.5 px-6 rounded-2xl text-center cursor-pointer shadow-md transition-all flex items-center justify-center gap-2"
              >
                {isComputing ? (
                  <>
                    <RefreshCw className="w-4 h-4 animate-spin text-[#E5A13B]" />
                    <span>Evaluating Historical Incident Matrix...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4 text-[#E5A13B]" />
                    <span>Compute Incident Risk Estimate</span>
                  </>
                )}
              </button>
            </div>
          </form>

          {/* Training corpus information */}
          <div className="mt-6 pt-5 border-t border-[#EAE4D9] flex items-center justify-between text-[11.5px] text-[#7E8B9F]">
            <span>Active training ledger:</span>
            <span className="font-mono font-bold text-[#141C2E]">{records.length} historical records</span>
          </div>
        </div>

        {/* Right Column: Model Status + Active Prediction Results (7 cols) */}
        <div className="lg:col-span-7 space-y-6">
          {/* Card 1: MODEL SPECIFICATIONS & ACTIVE STATUS */}
          <div 
            id="card-model-status"
            className="bg-white rounded-3xl border border-[#EAE4D9] p-7 sm:p-8 shadow-xs"
          >
            <div className="flex items-center justify-between mb-3">
              <span className="font-mono text-[10px] tracking-[0.24em] text-[#7E8B9F] uppercase font-semibold">
                MODEL INFERENCE STATUS
              </span>
              <span className="px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200 font-mono text-[10px] font-bold tracking-wider uppercase flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-600" />
                ONLINE (CALIBRATED)
              </span>
            </div>

            <h2 className="font-editorial text-3xl sm:text-4xl text-[#141C2E] font-normal mt-1 mb-4">
              Bayesian Spatio-Temporal Estimator
            </h2>

            <div className="border-t border-[#EAE4D9] pt-4">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                <div>
                  <span className="text-[11px] text-[#7E8B9F] block mb-0.5">Algorithm</span>
                  <span className="text-[13px] font-semibold text-[#141C2E]">KDE + Poisson</span>
                </div>
                <div>
                  <span className="text-[11px] text-[#7E8B9F] block mb-0.5">Version</span>
                  <span className="text-[13px] text-[#141C2E] font-mono font-medium">v2.4.0-PROD</span>
                </div>
                <div>
                  <span className="text-[11px] text-[#7E8B9F] block mb-0.5">Training Set</span>
                  <span className="text-[13px] text-[#141C2E] font-mono font-medium">{records.length} events</span>
                </div>
                <div>
                  <span className="text-[11px] text-[#7E8B9F] block mb-0.5">Spatial Bounds</span>
                  <span className="text-[13px] text-[#141C2E] font-mono font-medium">Enugu Urban</span>
                </div>
              </div>
            </div>
          </div>

          {/* Card 2: ACTIVE ESTIMATE OUTPUT */}
          {result && (
            <div 
              id="card-prediction-estimate"
              className="bg-white rounded-3xl border border-[#EAE4D9] p-7 sm:p-8 shadow-xs space-y-6"
            >
              {/* Output Header */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#EAE4D9] pb-6">
                <div>
                  <span className="font-mono text-[10.5px] tracking-[0.2em] text-[#7E8B9F] uppercase font-semibold block mb-1">
                    PROJECTED INCIDENT RISK FOR {area.toUpperCase()}
                  </span>
                  <div className="flex items-center gap-3">
                    <span className="font-editorial text-4xl sm:text-5xl font-normal text-[#141C2E]">
                      {result.riskScore}%
                    </span>
                    <div className="flex flex-col">
                      <span className={`px-2.5 py-0.5 rounded-md border text-[11px] font-mono font-bold tracking-wider uppercase inline-block ${getTierBadgeStyle(result.riskTier)}`}>
                        {result.riskTier} RISK
                      </span>
                      <span className="text-[11.5px] text-[#7E8B9F] mt-0.5">
                        {result.confidenceScore}% Confidence (95% CI)
                      </span>
                    </div>
                  </div>
                </div>

                <div className="bg-[#FAF6F0] rounded-2xl p-4 border border-[#EBD6B0] text-right sm:max-w-[200px]">
                  <span className="text-[10px] font-mono uppercase tracking-wider text-[#8F5D18] block mb-1 font-bold">
                    PREVIOUS INCIDENTS
                  </span>
                  <div className="text-xl font-bold text-[#141C2E]">
                    {result.matchedPrecedentsCount} <span className="text-xs font-normal text-[#525F75]">in {area}</span>
                  </div>
                  <span className="text-[11px] text-[#8F5D18]">
                    {result.areaHistoricalIncidentCount} total area records
                  </span>
                </div>
              </div>

              {/* Rationale explanation */}
              <div className="p-4 rounded-2xl bg-[#F8F9FA] border border-[#E8ECEF]">
                <div className="flex items-start gap-2.5">
                  <ShieldAlert className="w-4 h-4 text-[#D48B28] shrink-0 mt-0.5" />
                  <p className="text-[13px] leading-relaxed text-[#4A5568]">
                    {result.rationale}
                  </p>
                </div>
              </div>

              {/* Diurnal 24-Hour Risk Curve */}
              <div>
                <div className="flex items-center justify-between mb-2.5">
                  <span className="text-xs font-semibold text-[#141C2E] flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-[#D48B28]" />
                    Diurnal 24-Hour Risk Distribution ({area} • {category})
                  </span>
                  <span className="text-[11px] font-mono text-[#7E8B9F]">
                    Selected time: <strong className="text-[#141C2E]">{time}</strong>
                  </span>
                </div>

                <div className="grid grid-cols-12 gap-1 sm:gap-1.5 bg-[#FAF8F5] p-3 rounded-2xl border border-[#EAE4D9]">
                  {result.hourlyRiskCurve.slice(0, 24).filter((_, i) => i % 2 === 0).map((pt, idx) => (
                    <div key={idx} className="flex flex-col items-center">
                      <div className="w-full bg-[#E2DDD3] rounded-sm h-16 flex items-end p-0.5">
                        <div 
                          className={`w-full rounded-xs transition-all ${
                            pt.isCurrentHour 
                              ? 'bg-[#D48B28] ring-2 ring-[#D48B28]/30' 
                              : pt.risk > 60 
                              ? 'bg-[#E5A13B]' 
                              : 'bg-[#A0AEC0]'
                          }`}
                          style={{ height: `${pt.risk}%` }}
                        />
                      </div>
                      <span className={`text-[9px] font-mono mt-1 ${pt.isCurrentHour ? 'font-bold text-[#D48B28]' : 'text-[#7E8B9F]'}`}>
                        {pt.hour.slice(0, 2)}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Matched Historical Precedents from Enugu Dataset */}
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-semibold text-[#141C2E] flex items-center gap-1.5">
                    <Database className="w-3.5 h-3.5 text-[#D48B28]" />
                    Matched Historical Precedents ({result.nearestPrecedents.length} closest verified reports)
                  </span>
                  <span className="text-[11px] font-mono text-[#7E8B9F]">
                    Source: Enugu Police Logs
                  </span>
                </div>

                <div className="space-y-3">
                  {result.nearestPrecedents.map((prec) => (
                    <div 
                      key={prec.id}
                      className="p-3.5 rounded-2xl border border-[#EAE4D9] bg-white hover:border-[#D48B28] transition-colors"
                    >
                      <div className="flex items-start justify-between gap-3 mb-1.5">
                        <div>
                          <div className="flex items-center gap-2 mb-1">
                            <span className="font-mono text-[11px] font-bold text-[#141C2E]">{prec.id}</span>
                            <span className="text-[10px] font-mono px-2 py-0.5 rounded-md bg-[#FAF2E6] text-[#B87314] font-semibold">
                              {prec.category}
                            </span>
                            <span className="text-[10px] font-mono text-[#7E8B9F]">
                              {prec.date.slice(0, 10)} at {prec.time}
                            </span>
                          </div>
                          <h4 className="text-[13px] font-medium text-[#141C2E] leading-snug">
                            {prec.title}
                          </h4>
                        </div>
                        <span className={`shrink-0 px-2 py-0.5 rounded text-[9.5px] font-mono font-bold uppercase ${getTierBadgeStyle(prec.severity)}`}>
                          {prec.severity}
                        </span>
                      </div>
                      <p className="text-[12px] text-[#525F75] line-clamp-2 leading-relaxed mb-2">
                        {prec.narrative}
                      </p>
                      <div className="text-[10.5px] font-mono text-[#7E8B9F] truncate">
                        Audit Source: {prec.source}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Actionable Prevention Posture */}
              <div className="pt-2">
                <span className="text-xs font-semibold text-[#141C2E] flex items-center gap-1.5 mb-2.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                  Tactical Preventive Actions
                </span>
                <ul className="space-y-2">
                  {result.recommendations.map((rec, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-[12.5px] text-[#4A5568]">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#D48B28] mt-1.5 shrink-0" />
                      <span>{rec}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
