import React, { useState, useMemo } from 'react';
import { Plus, Search, Filter, Trash2, Edit2, ChevronLeft, ChevronRight, X, ShieldCheck } from 'lucide-react';
import { useCrimeData } from '../../context/CrimeDataContext';
import { CrimeRecord } from '../../data/enuguCrimeRecords';

export const CrimeRecordsView: React.FC = () => {
  const { records, addRecord, updateRecord, deleteRecord } = useCrimeData();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedArea, setSelectedArea] = useState('All');
  const [selectedSeverity, setSelectedSeverity] = useState('All');
  const [selectedStatus, setSelectedStatus] = useState('All');
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 8;

  // Add/Edit modal state
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingRecord, setEditingRecord] = useState<CrimeRecord | null>(null);
  const [formData, setFormData] = useState({
    title: '',
    category: 'Theft' as CrimeRecord['category'],
    area: 'New Haven' as CrimeRecord['area'],
    lga: 'Enugu North' as CrimeRecord['lga'],
    severity: 'MEDIUM' as CrimeRecord['severity'],
    status: 'INVESTIGATING' as CrimeRecord['status'],
    time: '14:00',
    date: new Date().toISOString().slice(0, 10),
    latitude: 6.4482,
    longitude: 7.5255,
    source: 'Enugu State Police Command - Incident Blotter',
    narrative: '',
  });

  const categories = ['All', 'Burglary', 'Theft', 'Assault', 'Robbery', 'Vandalism', 'Fraud', 'Vehicle Theft'];
  const areas = ['All', 'New Haven', 'Independence Layout', 'Trans-Ekulu', 'Abakpa Nike', 'Ogui', 'Coal Camp', 'Uwani', 'Achara Layout'];
  const severities = ['All', 'CRITICAL', 'HIGH', 'MEDIUM', 'LOW'];
  const statuses = ['All', 'INVESTIGATING', 'RESOLVED', 'CLOSED', 'REPORTED'];

  const areaToLgaMap: Record<string, CrimeRecord['lga']> = {
    'New Haven': 'Enugu North',
    'Ogui': 'Enugu North',
    'Trans-Ekulu': 'Enugu North',
    'Independence Layout': 'Enugu North',
    'Abakpa Nike': 'Enugu East',
    'Coal Camp': 'Enugu South',
    'Uwani': 'Enugu South',
    'Achara Layout': 'Enugu South',
  };

  const areaCoordinatesMap: Record<string, { lat: number; lon: number }> = {
    'New Haven': { lat: 6.4482, lon: 7.5255 },
    'Ogui': { lat: 6.4389, lon: 7.5021 },
    'Trans-Ekulu': { lat: 6.4671, lon: 7.5124 },
    'Independence Layout': { lat: 6.4421, lon: 7.5186 },
    'Abakpa Nike': { lat: 6.4715, lon: 7.5342 },
    'Coal Camp': { lat: 6.4312, lon: 7.4988 },
    'Uwani': { lat: 6.4278, lon: 7.5052 },
    'Achara Layout': { lat: 6.4215, lon: 7.5120 },
  };

  const filteredRecords = useMemo(() => {
    return records.filter((item) => {
      const matchSearch =
        searchQuery.trim() === '' ||
        item.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.area.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.source.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.lga.toLowerCase().includes(searchQuery.toLowerCase());

      const matchCategory = selectedCategory === 'All' || item.category === selectedCategory;
      const matchArea = selectedArea === 'All' || item.area === selectedArea;
      const matchSeverity = selectedSeverity === 'All' || item.severity === selectedSeverity;
      const matchStatus = selectedStatus === 'All' || item.status === selectedStatus;

      return matchSearch && matchCategory && matchArea && matchSeverity && matchStatus;
    });
  }, [records, searchQuery, selectedCategory, selectedArea, selectedSeverity, selectedStatus]);

  const totalPages = Math.ceil(filteredRecords.length / pageSize) || 1;
  const paginatedRecords = filteredRecords.slice((currentPage - 1) * pageSize, currentPage * pageSize);

  const handleClearFilters = () => {
    setSearchQuery('');
    setSelectedCategory('All');
    setSelectedArea('All');
    setSelectedSeverity('All');
    setSelectedStatus('All');
    setCurrentPage(1);
  };

  const handleDelete = (id: string) => {
    deleteRecord(id);
  };

  const handleOpenAdd = () => {
    setEditingRecord(null);
    setFormData({
      title: 'Commercial break-in and inventory theft incident',
      category: 'Theft',
      area: 'New Haven',
      lga: 'Enugu North',
      severity: 'MEDIUM',
      status: 'INVESTIGATING',
      time: '14:30',
      date: new Date().toISOString().slice(0, 10),
      latitude: 6.4482,
      longitude: 7.5255,
      source: 'Enugu State Police Command - Division Blotter',
      narrative: 'Dispatched patrol unit to scene following verified citizen phone report.',
    });
    setIsModalOpen(true);
  };

  const handleOpenEdit = (record: CrimeRecord) => {
    setEditingRecord(record);
    setFormData({
      title: record.title,
      category: record.category,
      area: record.area,
      lga: record.lga,
      severity: record.severity,
      status: record.status,
      time: record.time,
      date: record.date.slice(0, 10),
      latitude: record.latitude,
      longitude: record.longitude,
      source: record.source,
      narrative: record.narrative,
    });
    setIsModalOpen(true);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingRecord) {
      updateRecord(editingRecord.id, {
        title: formData.title,
        category: formData.category,
        area: formData.area,
        lga: areaToLgaMap[formData.area] || formData.lga,
        severity: formData.severity,
        status: formData.status,
        time: formData.time,
        date: new Date(formData.date).toISOString(),
        latitude: formData.latitude,
        longitude: formData.longitude,
        source: formData.source,
        narrative: formData.narrative,
      });
    } else {
      const coords = areaCoordinatesMap[formData.area] || { lat: formData.latitude, lon: formData.longitude };
      addRecord({
        title: formData.title,
        category: formData.category,
        area: formData.area,
        lga: areaToLgaMap[formData.area] || formData.lga,
        severity: formData.severity,
        status: formData.status,
        time: formData.time,
        date: new Date(formData.date).toISOString(),
        coords: `${coords.lat.toFixed(4)}° N, ${coords.lon.toFixed(4)}° E`,
        latitude: coords.lat,
        longitude: coords.lon,
        source: formData.source,
        narrative: formData.narrative,
      });
    }
    setIsModalOpen(false);
  };

  return (
    <div id="crime-records-page" className="p-6 sm:p-10 max-w-[1440px] mx-auto">
      {/* Top Header Section */}
      <div className="mb-8 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <span 
            id="records-eyebrow"
            className="text-[11px] sm:text-[12px] font-bold tracking-[0.25em] text-[#D48B28] uppercase font-sans block mb-3"
          >
            VERIFIED EVIDENCE LEDGER
          </span>
          <h1 
            id="records-main-title"
            className="font-editorial text-5xl sm:text-6xl text-[#141C2E] font-normal tracking-[-0.01em] mb-4"
          >
            Crime records
          </h1>
          <p 
            id="records-subtext"
            className="text-[14.5px] sm:text-[15px] leading-[1.65] text-[#525F75] max-w-2xl font-normal"
          >
            Official incident blotter and empirical GIS records for Enugu Metropolis (Enugu North, East, and South). Every record links to a documented division log, charge sheet, or public safety bulletin.
          </p>
        </div>

        {/* Add Record Primary Button */}
        <div className="flex items-center gap-3">
          <span className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#FAF5ED] border border-[#ECDCC7] text-[#8F5D18] font-mono text-[11px] font-semibold">
            <ShieldCheck className="w-3.5 h-3.5 text-[#D48B28]" />
            {records.length} Verified Entries
          </span>
          <button
            id="btn-add-record"
            onClick={handleOpenAdd}
            className="self-start md:self-auto bg-[#141C2E] hover:bg-[#20293F] text-white text-xs sm:text-[13px] font-semibold px-5 py-3 rounded-2xl shadow-xs transition-all flex items-center gap-2 cursor-pointer active:scale-98 shrink-0"
          >
            <Plus className="w-4 h-4 text-white" strokeWidth={2.2} />
            <span>Add record</span>
          </button>
        </div>
      </div>

      {/* Main Table Card Container */}
      <div 
        id="records-table-card"
        className="bg-white rounded-3xl border border-[#EAE4D9] p-6 sm:p-8 shadow-xs"
      >
        {/* Filter Controls Row */}
        <div 
          id="records-filters-toolbar"
          className="flex flex-wrap items-center gap-3 mb-8"
        >
          {/* Search Input */}
          <div className="relative flex-1 min-w-[240px]">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
            <input
              id="search-input"
              type="text"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setCurrentPage(1);
              }}
              placeholder="Search area, category, source, or description..."
              className="w-full bg-[#FAF8F5]/80 border border-[#E2DDD3] rounded-2xl pl-10 pr-4 py-2.5 text-xs text-[#141C2E] focus:outline-hidden focus:border-[#D48B28] placeholder:text-slate-400"
            />
          </div>

          {/* Category Dropdown */}
          <select
            id="filter-category"
            value={selectedCategory}
            onChange={(e) => {
              setSelectedCategory(e.target.value);
              setCurrentPage(1);
            }}
            className="bg-white border border-[#E2DDD3] rounded-2xl px-3.5 py-2.5 text-xs text-[#141C2E] focus:outline-hidden focus:border-[#D48B28] cursor-pointer"
          >
            <option value="All">All categories</option>
            {categories.filter((c) => c !== 'All').map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>

          {/* Area Dropdown */}
          <select
            id="filter-area"
            value={selectedArea}
            onChange={(e) => {
              setSelectedArea(e.target.value);
              setCurrentPage(1);
            }}
            className="bg-white border border-[#E2DDD3] rounded-2xl px-3.5 py-2.5 text-xs text-[#141C2E] focus:outline-hidden focus:border-[#D48B28] cursor-pointer"
          >
            <option value="All">All areas</option>
            {areas.filter((a) => a !== 'All').map((a) => (
              <option key={a} value={a}>{a}</option>
            ))}
          </select>

          {/* Severity Dropdown */}
          <select
            id="filter-severity"
            value={selectedSeverity}
            onChange={(e) => {
              setSelectedSeverity(e.target.value);
              setCurrentPage(1);
            }}
            className="bg-white border border-[#E2DDD3] rounded-2xl px-3.5 py-2.5 text-xs text-[#141C2E] focus:outline-hidden focus:border-[#D48B28] cursor-pointer"
          >
            <option value="All">Any severity</option>
            {severities.filter((s) => s !== 'All').map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>

          {/* Status Dropdown */}
          <select
            id="filter-status"
            value={selectedStatus}
            onChange={(e) => {
              setSelectedStatus(e.target.value);
              setCurrentPage(1);
            }}
            className="bg-white border border-[#E2DDD3] rounded-2xl px-3.5 py-2.5 text-xs text-[#141C2E] focus:outline-hidden focus:border-[#D48B28] cursor-pointer"
          >
            <option value="All">Any status</option>
            {statuses.filter((st) => st !== 'All').map((st) => (
              <option key={st} value={st}>{st}</option>
            ))}
          </select>

          {/* Clear Button */}
          <button
            id="btn-clear-filters"
            onClick={handleClearFilters}
            className="border border-[#E2DDD3] hover:bg-neutral-50 rounded-2xl px-4 py-2.5 text-xs text-[#525F75] flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            <Filter className="w-3.5 h-3.5" />
            <span>Clear</span>
          </button>
        </div>

        {/* Data Table */}
        <div className="overflow-x-auto">
          <table id="crime-records-table" className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-[#EAE4D9] text-[#7E8B9F] font-mono uppercase text-[10.5px] tracking-wider">
                <th className="pb-4 font-semibold w-[32%]">RECORD & INCIDENT</th>
                <th className="pb-4 font-semibold w-[13%]">CATEGORY</th>
                <th className="pb-4 font-semibold w-[16%]">AREA / LGA</th>
                <th className="pb-4 font-semibold w-[13%]">DATE & TIME</th>
                <th className="pb-4 font-semibold w-[10%]">SEVERITY</th>
                <th className="pb-4 font-semibold w-[10%]">STATUS</th>
                <th className="pb-4 font-semibold text-right w-[6%]">ACTIONS</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F0EBE1]">
              {paginatedRecords.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-12 text-center text-xs text-[#7E8B9F] font-mono">
                    No records match the active filter criteria.
                  </td>
                </tr>
              ) : (
                paginatedRecords.map((item) => (
                  <tr 
                    key={item.id}
                    id={`record-row-${item.id.replace('#', '').replace(/-/g, '_')}`}
                    className="hover:bg-[#FAF8F5]/60 transition-colors duration-150"
                  >
                    {/* RECORD */}
                    <td className="py-4 pr-4">
                      <div className="flex flex-col">
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-xs font-semibold text-[#D48B28] leading-tight">
                            {item.id}
                          </span>
                          <span className="text-[11px] font-mono text-[#7E8B9F] truncate max-w-[200px]">
                            {item.source}
                          </span>
                        </div>
                        <span className="text-[13.5px] font-medium text-[#141C2E] leading-snug mt-1">
                          {item.title}
                        </span>
                      </div>
                    </td>

                    {/* CATEGORY */}
                    <td className="py-4 pr-4">
                      <span className="text-[13.5px] font-normal text-[#141C2E]">
                        {item.category}
                      </span>
                    </td>

                    {/* AREA / LGA */}
                    <td className="py-4 pr-4">
                      <div className="flex flex-col">
                        <span className="text-[13.5px] font-normal text-[#141C2E] leading-tight">
                          {item.area}
                        </span>
                        <span className="text-[11.5px] text-[#7E8B9F] font-normal mt-0.5">
                          {item.lga}
                        </span>
                      </div>
                    </td>

                    {/* DATE */}
                    <td className="py-4 pr-4">
                      <div className="flex flex-col">
                        <span className="font-mono text-[11.5px] text-[#525F75]">
                          {item.date.slice(0, 10)}
                        </span>
                        <span className="font-mono text-[11px] text-[#7E8B9F]">
                          {item.time} hrs
                        </span>
                      </div>
                    </td>

                    {/* SEVERITY */}
                    <td className="py-4 pr-4">
                      <span
                        className={`inline-block text-[10px] font-bold px-2.5 py-0.5 rounded-md tracking-wider uppercase ${
                          item.severity === 'CRITICAL'
                            ? 'bg-[#FEE2E2] text-[#DC2626]'
                            : item.severity === 'HIGH'
                            ? 'bg-[#FEF3C7] text-[#D97706]'
                            : item.severity === 'MEDIUM'
                            ? 'bg-[#E6F4EA] text-[#1E7E34]'
                            : 'bg-[#F1F5F9] text-[#64748B]'
                        }`}
                      >
                        {item.severity}
                      </span>
                    </td>

                    {/* STATUS */}
                    <td className="py-4 pr-4">
                      <span className="font-mono text-[11px] font-medium text-[#525F75] uppercase">
                        {item.status}
                      </span>
                    </td>

                    {/* ACTIONS */}
                    <td className="py-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          id={`edit-${item.id.replace('#', '').replace(/-/g, '_')}`}
                          onClick={() => handleOpenEdit(item)}
                          className="px-2.5 py-1 text-xs font-medium text-[#374151] hover:text-[#141C2E] border border-[#E5E7EB] hover:bg-neutral-50 rounded-lg transition-colors cursor-pointer"
                        >
                          Edit
                        </button>
                        <button
                          id={`delete-${item.id.replace('#', '').replace(/-/g, '_')}`}
                          onClick={() => handleDelete(item.id)}
                          className="p-1 text-[#EF4444] hover:text-red-700 hover:bg-red-50 rounded-lg border border-red-100 transition-colors cursor-pointer"
                          title="Delete record"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Table Footer: Pagination */}
        <div 
          id="records-pagination-bar"
          className="mt-6 pt-5 border-t border-[#F0EBE1] flex items-center justify-between"
        >
          <span className="font-mono text-xs text-[#7E8B9F]">
            Showing page {currentPage} of {totalPages} · {filteredRecords.length} total
          </span>

          <div className="flex items-center gap-2">
            <button
              id="pagination-prev"
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              disabled={currentPage === 1}
              className="p-2 border border-[#E2DDD3] rounded-xl text-slate-500 hover:text-slate-800 hover:bg-neutral-50 disabled:opacity-30 disabled:pointer-events-none transition-colors cursor-pointer"
              aria-label="Previous Page"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              id="pagination-next"
              onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
              disabled={currentPage === totalPages}
              className="p-2 border border-[#E2DDD3] rounded-xl text-slate-500 hover:text-slate-800 hover:bg-neutral-50 disabled:opacity-30 disabled:pointer-events-none transition-colors cursor-pointer"
              aria-label="Next Page"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Add / Edit Record Modal */}
      {isModalOpen && (
        <div 
          id="record-editor-modal"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-xs animate-in fade-in"
        >
          <div className="bg-white rounded-3xl p-7 max-w-lg w-full shadow-2xl border border-neutral-200 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-4 border-b border-neutral-100">
              <h3 className="font-editorial text-2xl text-[#141C2E]">
                {editingRecord ? `Edit Record ${editingRecord.id}` : 'Add Official Incident Record'}
              </h3>
              <button 
                onClick={() => setIsModalOpen(false)}
                className="p-1.5 text-slate-400 hover:text-slate-700 rounded-xl cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSave} className="mt-5 space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Incident Title / Descriptor
                </label>
                <input
                  type="text"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  required
                  placeholder="e.g. Armed robbery of commercial POS outlet along Texaco Junction"
                  className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-neutral-300 focus:outline-hidden focus:border-[#D48B28]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Category</label>
                  <select
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value as any })}
                    className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-neutral-300 focus:outline-hidden focus:border-[#D48B28]"
                  >
                    {categories.filter((c) => c !== 'All').map((c) => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Area</label>
                  <select
                    value={formData.area}
                    onChange={(e) => {
                      const newArea = e.target.value as CrimeRecord['area'];
                      setFormData({ 
                        ...formData, 
                        area: newArea,
                        lga: areaToLgaMap[newArea] || formData.lga,
                      });
                    }}
                    className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-neutral-300 focus:outline-hidden focus:border-[#D48B28]"
                  >
                    {areas.filter((a) => a !== 'All').map((a) => (
                      <option key={a} value={a}>{a}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Incident Date</label>
                  <input
                    type="date"
                    value={formData.date}
                    onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                    required
                    className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-neutral-300 focus:outline-hidden focus:border-[#D48B28]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Incident Time</label>
                  <input
                    type="time"
                    value={formData.time}
                    onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                    required
                    className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-neutral-300 focus:outline-hidden focus:border-[#D48B28]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Severity</label>
                  <select
                    value={formData.severity}
                    onChange={(e) => setFormData({ ...formData, severity: e.target.value as any })}
                    className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-neutral-300 focus:outline-hidden focus:border-[#D48B28]"
                  >
                    <option value="CRITICAL">CRITICAL</option>
                    <option value="HIGH">HIGH</option>
                    <option value="MEDIUM">MEDIUM</option>
                    <option value="LOW">LOW</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Status</label>
                  <select
                    value={formData.status}
                    onChange={(e) => setFormData({ ...formData, status: e.target.value as any })}
                    className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-neutral-300 focus:outline-hidden focus:border-[#D48B28]"
                  >
                    <option value="INVESTIGATING">INVESTIGATING</option>
                    <option value="RESOLVED">RESOLVED</option>
                    <option value="CLOSED">CLOSED</option>
                    <option value="REPORTED">REPORTED</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Primary Audit / Police Source Reference
                </label>
                <input
                  type="text"
                  value={formData.source}
                  onChange={(e) => setFormData({ ...formData, source: e.target.value })}
                  required
                  placeholder="e.g. Enugu State Police Command - New Haven Division Blotter #19"
                  className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-neutral-300 focus:outline-hidden focus:border-[#D48B28]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Incident Narrative & Outcomes
                </label>
                <textarea
                  rows={3}
                  value={formData.narrative}
                  onChange={(e) => setFormData({ ...formData, narrative: e.target.value })}
                  placeholder="Details of response, recovered items, suspect apprehension, or scene observations..."
                  className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-neutral-300 focus:outline-hidden focus:border-[#D48B28]"
                />
              </div>

              <div className="pt-4 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2.5 text-xs text-slate-600 hover:bg-neutral-100 rounded-xl cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 bg-[#141C2E] hover:bg-[#222E48] text-white text-xs font-semibold rounded-xl cursor-pointer"
                >
                  Save Record
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
