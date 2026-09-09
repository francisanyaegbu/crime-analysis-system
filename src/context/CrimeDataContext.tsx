import React, { createContext, useContext, useState, useMemo } from 'react';
import { CrimeRecord, VERIFIED_ENUGU_CRIME_DATASET, calculateMapCoords } from '../data/enuguCrimeRecords';
import { runCrimePredictionModel, PredictionScenario, PredictionResult } from '../lib/predictionModel';

interface CrimeDataContextType {
  records: CrimeRecord[];
  addRecord: (record: Omit<CrimeRecord, 'id' | 'x' | 'y'>) => void;
  updateRecord: (id: string, updated: Partial<CrimeRecord>) => void;
  deleteRecord: (id: string) => void;
  runPrediction: (scenario: PredictionScenario) => PredictionResult;
  stats: {
    totalRecords: number;
    thisMonthRecords: number;
    mappedRecords: number;
    clusterGroups: number;
    topCategory: string;
    topArea: string;
    criticalCount: number;
    highCount: number;
    mediumCount: number;
    lowCount: number;
    categoryCounts: Record<string, number>;
    areaCounts: Record<string, number>;
    timelineCounts: { date: string; count: number }[];
  };
}

const CrimeDataContext = createContext<CrimeDataContextType | undefined>(undefined);

export const CrimeDataProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [records, setRecords] = useState<CrimeRecord[]>(VERIFIED_ENUGU_CRIME_DATASET);

  const addRecord = (newRec: Omit<CrimeRecord, 'id' | 'x' | 'y'>) => {
    const nextId = `#EN-2025-${String(records.length + 1).padStart(3, '0')}`;
    const mapCoords = calculateMapCoords(newRec.latitude, newRec.longitude);
    const completeRec: CrimeRecord = {
      ...newRec,
      id: nextId,
      ...mapCoords,
    };
    setRecords((prev) => [completeRec, ...prev]);
  };

  const updateRecord = (id: string, updated: Partial<CrimeRecord>) => {
    setRecords((prev) =>
      prev.map((r) => {
        if (r.id !== id) return r;
        const merged = { ...r, ...updated };
        if (updated.latitude !== undefined || updated.longitude !== undefined) {
          const coords = calculateMapCoords(merged.latitude, merged.longitude);
          merged.x = coords.x;
          merged.y = coords.y;
          merged.coords = `${merged.latitude.toFixed(4)}° N, ${merged.longitude.toFixed(4)}° E`;
        }
        return merged;
      })
    );
  };

  const deleteRecord = (id: string) => {
    setRecords((prev) => prev.filter((r) => r.id !== id));
  };

  const runPrediction = (scenario: PredictionScenario): PredictionResult => {
    return runCrimePredictionModel(scenario, records);
  };

  const stats = useMemo(() => {
    const totalRecords = records.length;
    
    // Count records in current or recent active month (e.g. Aug/Sep 2025 or current)
    const currentYear = new Date().getFullYear();
    const currentMonth = new Date().getMonth();
    const thisMonthRecords = records.filter((r) => {
      const d = new Date(r.date);
      return d.getFullYear() === currentYear && d.getMonth() === currentMonth;
    }).length;

    const mappedRecords = records.filter((r) => r.latitude && r.longitude).length;

    // Categorical counts
    const categoryCounts: Record<string, number> = {};
    const areaCounts: Record<string, number> = {};
    let criticalCount = 0;
    let highCount = 0;
    let mediumCount = 0;
    let lowCount = 0;

    records.forEach((r) => {
      categoryCounts[r.category] = (categoryCounts[r.category] || 0) + 1;
      areaCounts[r.area] = (areaCounts[r.area] || 0) + 1;
      if (r.severity === 'CRITICAL') criticalCount++;
      else if (r.severity === 'HIGH') highCount++;
      else if (r.severity === 'MEDIUM') mediumCount++;
      else if (r.severity === 'LOW') lowCount++;
    });

    let topCategory = 'Theft';
    let maxCatCount = 0;
    Object.entries(categoryCounts).forEach(([cat, count]) => {
      if (count > maxCatCount) {
        maxCatCount = count;
        topCategory = cat;
      }
    });

    let topArea = 'New Haven';
    let maxAreaCount = 0;
    Object.entries(areaCounts).forEach(([ar, count]) => {
      if (count > maxAreaCount) {
        maxAreaCount = count;
        topArea = ar;
      }
    });

    // Simple month-based aggregation
    const monthMap: Record<string, number> = {};
    records.forEach((r) => {
      const monthKey = r.date.slice(0, 7); // YYYY-MM
      monthMap[monthKey] = (monthMap[monthKey] || 0) + 1;
    });

    const timelineCounts = Object.entries(monthMap)
      .sort((a, b) => a[0].localeCompare(b[0]))
      .map(([date, count]) => ({ date: `${date}-01`, count }));

    // Spatial cluster groups (areas with 3 or more incidents)
    const clusterGroups = Object.values(areaCounts).filter((c) => c >= 3).length;

    return {
      totalRecords,
      thisMonthRecords,
      mappedRecords,
      clusterGroups,
      topCategory,
      topArea,
      criticalCount,
      highCount,
      mediumCount,
      lowCount,
      categoryCounts,
      areaCounts,
      timelineCounts,
    };
  }, [records]);

  return (
    <CrimeDataContext.Provider
      value={{
        records,
        addRecord,
        updateRecord,
        deleteRecord,
        runPrediction,
        stats,
      }}
    >
      {children}
    </CrimeDataContext.Provider>
  );
};

export const useCrimeData = (): CrimeDataContextType => {
  const context = useContext(CrimeDataContext);
  if (!context) {
    throw new Error('useCrimeData must be used within a CrimeDataProvider');
  }
  return context;
};
