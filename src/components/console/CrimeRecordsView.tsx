import React, { useState, useMemo } from 'react';
import { Plus, Search, Filter, Trash2, Edit2, ChevronLeft, ChevronRight, X, AlertCircle } from 'lucide-react';

export interface CrimeRecordItem {
  id: string; // e.g. "#0012"
  title: string;
  category: string;
  area: string;
  lga: string;
  date: string;
  severity: 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW';
  status: 'INVESTIGATING' | 'RESOLVED' | 'CLOSED' | 'REPORTED';
}

const INITIAL_RECORDS: CrimeRecordItem[] = [
  {
    id: '#0012',
    title: 'Synthetic development record',
    category: 'Burglary',
    area: 'New Haven',
    lga: 'Enugu North',
    date: '2025-05-18T00:00:00.000Z',
    severity: 'CRITICAL',
    status: 'INVESTIGATING',
  },
  {
    id: '#0011',
    title: 'Synthetic development record',
    category: 'Theft',
    area: 'Independence Layout',
    lga: 'Enugu North',
    date: '2025-05-03T00:00:00.000Z',
    severity: 'LOW',
    status: 'RESOLVED',
  },
  {
    id: '#0010',
    title: 'Synthetic development record',
    category: 'Assault',
    area: 'Trans-Ekulu',
    lga: 'Enugu North',
    date: '2025-04-22T00:00:00.000Z',
    severity: 'MEDIUM',
    status: 'CLOSED',
  },
  {
    id: '#0009',
    title: 'Synthetic development record',
    category: 'Robbery',
    area: 'Trans-Ekulu',
    lga: 'Enugu North',
    date: '2025-04-09T00:00:00.000Z',
    severity: 'HIGH',
    status: 'INVESTIGATING',
  },
  {
    id: '#0008',
    title: 'Synthetic development record',
    category: 'Theft',
    area: 'Abakpa Nike',
    lga: 'Enugu North',
    date: '2025-03-29T00:00:00.000Z',
    severity: 'MEDIUM',
    status: 'REPORTED',
  },
  {
    id: '#0007',
    title: 'Synthetic development record',
    category: 'Vandalism',
    area: 'Abakpa Nike',
    lga: 'Enugu North',
    date: '2025-03-16T00:00:00.000Z',
    severity: 'LOW',
    status: 'RESOLVED',
  },
  {
    id: '#0006',
    title: 'Synthetic development record ...',
    category: 'Fraud',
    area: 'Ogui',
    lga: 'Enugu North',
    date: '2025-03-06T00:00:00.000Z',
    severity: 'MEDIUM',
    status: 'REPORTED',
  },
  {
    id: '#0005',
    title: 'Synthetic development record',
    category: 'Burglary',
    area: 'Ogui',
    lga: 'Enugu North',
    date: '2025-02-23T00:00:00.000Z',
    severity: 'HIGH',
    status: 'INVESTIGATING',
  },
  {
    id: '#0004',
    title: 'Synthetic development record',
    category: 'Vehicle Theft',
    area: 'Coal Camp',
    lga: 'Enugu South',
    date: '2025-02-14T00:00:00.000Z',
    severity: 'HIGH',
    status: 'INVESTIGATING',
  },
  {
    id: '#0003',
    title: 'Synthetic development record',
    category: 'Assault',
    area: 'Independence Layout',
    lga: 'Enugu North',
    date: '2025-02-02T00:00:00.000Z',
    severity: 'MEDIUM',
    status: 'RESOLVED',
  },
  {
    id: '#0002',
    title: 'Synthetic development record',
    category: 'Theft',
    area: 'New Haven',
    lga: 'Enugu North',
    date: '2025-01-20T00:00:00.000Z',
    severity: 'LOW',
    status: 'CLOSED',
  },
  {
    id: '#0001',
    title: 'Synthetic development record',
    category: 'Commercial Burglary',
    area: 'Enugu Central',
    lga: 'Enugu North',
    date: '2025-01-08T00:00:00.000Z',
    severity: 'HIGH',
    status: 'RESOLVED',
  },
];

export const CrimeRecordsView: React.FC = () => {
  const [recordsList, setRecordsList] = useState<CrimeRecordItem[]>(INITIAL_RECORDS);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedArea, setSelectedArea] = useState('All');
  const [selectedSeverity, setSelectedSeverity] = useState('All');
  const [selectedStatus, setSelectedStatus] = useState('All');
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 8;

  // Add/Edit modal state
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingRecord, setEditingRecord] = useState<CrimeRecordItem | null>(null);
  const [formData, setFormData] = useState({
    title: 'Synthetic development record',
    category: 'Theft',
    area: 'New Haven',
    lga: 'Enugu North',
    severity: 'MEDIUM' as CrimeRecordItem['severity'],
    status: 'INVESTIGATING' as CrimeRecordItem['status'],
  });

  const categories = ['All', 'Burglary', 'Theft', 'Assault', 'Robbery', 'Vandalism', 'Fraud', 'Vehicle Theft', 'Commercial Burglary'];
  const areas = ['All', 'New Haven', 'Independence Layout', 'Trans-Ekulu', 'Abakpa Nike', 'Ogui', 'Coal Camp', 'Enugu Central'];
  const severities = ['All', 'CRITICAL', 'HIGH', 'MEDIUM', 'LOW'];
  const statuses = ['All', 'INVESTIGATING', 'RESOLVED', 'CLOSED', 'REPORTED'];

  const filteredRecords = useMemo(() => {
    return recordsList.filter((item) => {
      const matchSearch = 
        searchQuery.trim() === '' ||
        item.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.area.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.lga.toLowerCase().includes(searchQuery.toLowerCase());

      const matchCategory = selectedCategory === 'All' || item.category === selectedCategory;
      const matchArea = selectedArea === 'All' || item.area === selectedArea;
      const matchSeverity = selectedSeverity === 'All' || item.severity === selectedSeverity;
      const matchStatus = selectedStatus === 'All' || item.status === selectedStatus;

      return matchSearch && matchCategory && matchArea && matchSeverity && matchStatus;
    });
  }, [recordsList, searchQuery, selectedCategory, selectedArea, selectedSeverity, selectedStatus]);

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
    setRecordsList((prev) => prev.filter((r) => r.id !== id));
  };

  const handleOpenAdd = () => {
    setEditingRecord(null);
    setFormData({
      title: 'Synthetic development record',
      category: 'Theft',
      area: 'New Haven',
      lga: 'Enugu North',
      severity: 'MEDIUM',
      status: 'INVESTIGATING',
    });
    setIsModalOpen(true);
  };

  const handleOpenEdit = (record: CrimeRecordItem) => {
    setEditingRecord(record);
    setFormData({
      title: record.title,
      category: record.category,
      area: record.area,
      lga: record.lga,
      severity: record.severity,
      status: record.status,
    });
    setIsModalOpen(true);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingRecord) {
      setRecordsList((prev) =>
        prev.map((r) => (r.id === editingRecord.id ? { ...r, ...formData } : r))
      );
    } else {
      const nextNum = (recordsList.length + 1).toString().padStart(4, '0');
      const newRecord: CrimeRecordItem = {
        id: `#${nextNum}`,
        ...formData,
        date: new Date().toISOString(),
      };
      setRecordsList((prev) => [newRecord, ...prev]);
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
            EVIDENCE LEDGER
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
            Search the underlying database records. Coordinates may be missing; that absence is preserved rather than inferred.
          </p>
        </div>

        {/* Add Record Primary Button */}
        <button
          id="btn-add-record"
          onClick={handleOpenAdd}
          className="self-start md:self-auto bg-[#141C2E] hover:bg-[#20293F] text-white text-xs sm:text-[13px] font-semibold px-5 py-3 rounded-2xl shadow-xs transition-all flex items-center gap-2 cursor-pointer active:scale-98 shrink-0"
        >
          <Plus className="w-4 h-4 text-white" strokeWidth={2.2} />
          <span>Add record</span>
        </button>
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
              placeholder="Search area, category, description..."
              className="w-full bg-[#FAF8F5]/80 border border-[#E2DDD3] rounded-2xl pl-10 pr-4 py-2.5 text-xs text-[#141C2E] focus:outline-none focus:border-[#D48B28] placeholder:text-slate-400"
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
            className="bg-white border border-[#E2DDD3] rounded-2xl px-3.5 py-2.5 text-xs text-[#141C2E] focus:outline-none focus:border-[#D48B28] cursor-pointer"
          >
            <option value="All">All categories</option>
            {categories.filter(c => c !== 'All').map(c => (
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
            className="bg-white border border-[#E2DDD3] rounded-2xl px-3.5 py-2.5 text-xs text-[#141C2E] focus:outline-none focus:border-[#D48B28] cursor-pointer"
          >
            <option value="All">All areas</option>
            {areas.filter(a => a !== 'All').map(a => (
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
            className="bg-white border border-[#E2DDD3] rounded-2xl px-3.5 py-2.5 text-xs text-[#141C2E] focus:outline-none focus:border-[#D48B28] cursor-pointer"
          >
            <option value="All">Any severity</option>
            {severities.filter(s => s !== 'All').map(s => (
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
            className="bg-white border border-[#E2DDD3] rounded-2xl px-3.5 py-2.5 text-xs text-[#141C2E] focus:outline-none focus:border-[#D48B28] cursor-pointer"
          >
            <option value="All">Any status</option>
            {statuses.filter(st => st !== 'All').map(st => (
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
                <th className="pb-4 font-semibold w-[28%]">RECORD</th>
                <th className="pb-4 font-semibold w-[14%]">CATEGORY</th>
                <th className="pb-4 font-semibold w-[16%]">AREA / LGA</th>
                <th className="pb-4 font-semibold w-[16%]">DATE</th>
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
                    id={`record-row-${item.id.replace('#', '')}`}
                    className="hover:bg-[#FAF8F5]/60 transition-colors duration-150"
                  >
                    {/* RECORD */}
                    <td className="py-4 pr-4">
                      <div className="flex flex-col">
                        <span className="font-mono text-xs font-semibold text-[#D48B28] leading-tight">
                          {item.id}
                        </span>
                        <span className="text-[14px] font-semibold text-[#141C2E] leading-snug mt-1">
                          {item.title}
                        </span>
                      </div>
                    </td>

                    {/* CATEGORY */}
                    <td className="py-4 pr-4">
                      <span className="text-[14px] font-normal text-[#141C2E]">
                        {item.category}
                      </span>
                    </td>

                    {/* AREA / LGA */}
                    <td className="py-4 pr-4">
                      <div className="flex flex-col">
                        <span className="text-[14px] font-normal text-[#141C2E] leading-tight">
                          {item.area}
                        </span>
                        <span className="text-[12px] text-[#7E8B9F] font-normal mt-0.5">
                          {item.lga}
                        </span>
                      </div>
                    </td>

                    {/* DATE */}
                    <td className="py-4 pr-4">
                      <span className="font-mono text-[11.5px] text-[#525F75]">
                        {item.date}
                      </span>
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
                          id={`edit-${item.id.replace('#', '')}`}
                          onClick={() => handleOpenEdit(item)}
                          className="px-2.5 py-1 text-xs font-medium text-[#374151] hover:text-[#141C2E] border border-[#E5E7EB] hover:bg-neutral-50 rounded-lg transition-colors cursor-pointer"
                        >
                          Edit
                        </button>
                        <button
                          id={`delete-${item.id.replace('#', '')}`}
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
          <div className="bg-white rounded-3xl p-7 max-w-lg w-full shadow-2xl border border-neutral-200">
            <div className="flex items-center justify-between pb-4 border-b border-neutral-100">
              <h3 className="font-editorial text-2xl text-[#141C2E]">
                {editingRecord ? `Edit Record ${editingRecord.id}` : 'Add New Record'}
              </h3>
              <button 
                onClick={() => setIsModalOpen(false)}
                className="p-1.5 text-slate-400 hover:text-slate-700 rounded-xl"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSave} className="mt-5 space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Title / Descriptor</label>
                <input
                  type="text"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  required
                  className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-neutral-300 focus:outline-none focus:border-[#D48B28]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Category</label>
                  <select
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-neutral-300 focus:outline-none focus:border-[#D48B28]"
                  >
                    {categories.filter(c => c !== 'All').map(c => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Area</label>
                  <select
                    value={formData.area}
                    onChange={(e) => setFormData({ ...formData, area: e.target.value })}
                    className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-neutral-300 focus:outline-none focus:border-[#D48B28]"
                  >
                    {areas.filter(a => a !== 'All').map(a => (
                      <option key={a} value={a}>{a}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Severity</label>
                  <select
                    value={formData.severity}
                    onChange={(e) => setFormData({ ...formData, severity: e.target.value as any })}
                    className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-neutral-300 focus:outline-none focus:border-[#D48B28]"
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
                    className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-neutral-300 focus:outline-none focus:border-[#D48B28]"
                  >
                    <option value="INVESTIGATING">INVESTIGATING</option>
                    <option value="RESOLVED">RESOLVED</option>
                    <option value="CLOSED">CLOSED</option>
                    <option value="REPORTED">REPORTED</option>
                  </select>
                </div>
              </div>

              <div className="pt-4 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2.5 text-xs text-slate-600 hover:bg-neutral-100 rounded-xl"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 bg-[#141C2E] hover:bg-[#222E48] text-white text-xs font-semibold rounded-xl"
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
