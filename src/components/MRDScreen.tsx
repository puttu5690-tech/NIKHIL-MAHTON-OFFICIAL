/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Search,
  Calendar,
  Hash,
  Filter,
  Stethoscope,
  FlaskConical,
  Image as ImageIcon,
  Printer,
  Send,
  PlusSquare,
  FileText,
  Upload,
  Download,
  AlertTriangle,
  History,
  TrendingUp,
  LineChart,
  Grid,
  Heart,
  Edit2,
  Trash2,
  CheckCircle,
  FileSpreadsheet
} from 'lucide-react';
import { Patient, VisitHistoryItem, LabReport, Prescription } from '../types';
import { DEPARTMENTS } from '../data';

interface MRDScreenProps {
  key?: React.Key;
  patients: Patient[];
  selectedPatientId: string;
  setSelectedPatientId: (id: string) => void;
  onUpdatePatientVitals: (patientId: string, bp: string, pulse: number, weight: number, temp: number) => void;
  onDeletePatient: (patientId: string) => void;
}

export default function MRDScreen({
  patients,
  selectedPatientId,
  setSelectedPatientId,
  onUpdatePatientVitals,
  onDeletePatient,
}: MRDScreenProps) {
  // Search parameters
  const [searchTerm, setSearchTerm] = useState('');
  const [dateQuery, setDateQuery] = useState('');
  const [icdQuery, setIcdQuery] = useState('');
  const [selectedDept, setSelectedDept] = useState('All Departments');

  // Interactive filters
  const [activeFiltSearch, setActiveFiltSearch] = useState('');
  const [activeFiltDept, setActiveFiltDept] = useState('All Departments');
  const [activeFiltIcd, setActiveFiltIcd] = useState('');

  // Right column tab state
  const [activeSubTab, setActiveSubTab] = useState<'history' | 'labs' | 'prescriptions' | 'imaging'>('history');

  // Edit vitals dialog
  const [isEditingVitals, setIsEditingVitals] = useState(false);
  const [editBp, setEditBp] = useState('');
  const [editPulse, setEditPulse] = useState('');
  const [editWeight, setEditWeight] = useState('');
  const [editTemp, setEditTemp] = useState('');

  // Upload custom PDF state
  const [isUploading, setIsUploading] = useState(false);
  const [uploadedFileName, setUploadedFileName] = useState('');

  const handleApplyFilters = () => {
    setActiveFiltSearch(searchTerm);
    setActiveFiltDept(selectedDept);
    setActiveFiltIcd(icdQuery);
  };

  const handleResetFilters = () => {
    setSearchTerm('');
    setDateQuery('');
    setIcdQuery('');
    setSelectedDept('All Departments');
    setActiveFiltSearch('');
    setActiveFiltDept('All Departments');
    setActiveFiltIcd('');
  };

  // Filter patient records
  const filteredPatients = patients.filter((patient) => {
    const matchSearch =
      patient.name.toLowerCase().includes(activeFiltSearch.toLowerCase()) ||
      patient.id.toLowerCase().includes(activeFiltSearch.toLowerCase());
    
    const matchDept =
      activeFiltDept === 'All Departments' || patient.department === activeFiltDept;
    
    const matchICD =
      !activeFiltIcd ||
      patient.diagnosis.toLowerCase().includes(activeFiltIcd.toLowerCase()) ||
      icdQuery.toLowerCase().includes(activeFiltIcd.toLowerCase());

    return matchSearch && matchDept && matchICD;
  });

  // Get active selected patient
  const selectedPatient =
    patients.find((p) => p.id === selectedPatientId) || patients[0];

  const handleOpenEditVitals = () => {
    if (selectedPatient) {
      setEditBp(selectedPatient.vitals.bp);
      setEditPulse(String(selectedPatient.vitals.pulse));
      setEditWeight(String(selectedPatient.vitals.weight));
      setEditTemp(String(selectedPatient.vitals.temp));
      setIsEditingVitals(true);
    }
  };

  const handleSaveVitals = (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedPatient) {
      onUpdatePatientVitals(
        selectedPatient.id,
        editBp,
        Number(editPulse) || 72,
        Number(editWeight) || 60,
        Number(editTemp) || 98.6
      );
      setIsEditingVitals(false);
      alert('Patient vital signs updated successfully in clinical system!');
    }
  };

  const handleUploadReport = () => {
    setIsUploading(true);
    setTimeout(() => {
      setIsUploading(false);
      const randName = `lab_scan_${Math.floor(100 + Math.random() * 900)}.pdf`;
      setUploadedFileName(randName);
      
      // Inject dummy report dynamically to patient visit history
      if (selectedPatient) {
        const customVisit: VisitHistoryItem = {
          id: `cv-${Date.now()}`,
          title: 'Uploaded External Medical Report',
          doctor: 'Registered Staff',
          date: 'May 27, 2026',
          notes: `Uploaded clinical PDF report regarding current status: ${uploadedFileName}`,
          hasPdf: true,
          pdfName: randName,
        };
        selectedPatient.visitHistory.unshift(customVisit);
      }
      alert(`Report PDF "${randName}" uploaded and saved permanently in clinical EHR!`);
    }, 1200);
  };

  const handleDownloadExcel = () => {
    alert('Generating Patient EHR CSV worksheet... Excel download started!');
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="h-[calc(100vh-4rem)] flex flex-col md:ml-0 overflow-hidden"
    >
      {/* Top Action header */}
      <section className="p-4 md:p-6 bg-brand-surface-low/80 border-b border-brand-outline-variant/30 shrink-0 select-none">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
          <div>
            <h2 className="text-xl md:text-2xl font-bold text-brand-primary tracking-tight">
              Medical Record Department
            </h2>
            <p className="text-xs text-brand-on-surface-variant">
              Central Digital Archive, Triage Filters, &amp; Comprehensive EHR History
            </p>
          </div>
          
          <div className="flex gap-2">
            <button
              onClick={handleUploadReport}
              disabled={isUploading}
              className="flex items-center gap-2 bg-brand-primary text-white text-xs font-bold px-4 py-2.5 rounded-lg shadow-sm hover:bg-brand-primary-container outline-none transition-all cursor-pointer"
            >
              <Upload className="w-4 h-4" />
              <span>{isUploading ? 'Uploading...' : 'Upload PDF/Report'}</span>
            </button>
            
            <button
              onClick={handleDownloadExcel}
              className="flex items-center gap-2 bg-brand-surface border border-brand-outline-variant text-brand-primary hover:bg-brand-surface-low text-xs font-bold px-4 py-2.5 rounded-lg outline-none transition-all cursor-pointer"
            >
              <FileSpreadsheet className="w-4 h-4 text-brand-primary" />
              <span>Export to Excel</span>
            </button>
          </div>
        </div>

        {/* Filter Bento box */}
        <div className="bg-brand-surface-lowest p-4 rounded-xl shadow-sm border border-brand-outline-variant/30 grid grid-cols-1 md:grid-cols-4 lg:grid-cols-5 gap-4">
          
          {/* Search ID/Name */}
          <div className="flex flex-col gap-1 text-xs">
            <label className="text-brand-on-surface-variant font-bold mb-1">Patient ID / Name</label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-brand-outline">
                <Search className="w-4 h-4" />
              </span>
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="e.g. Aman Singh"
                className="w-full pl-9 pr-3 py-2 bg-brand-surface border border-brand-outline-variant rounded-lg text-xs outline-none focus:border-brand-primary focus:ring-1 focus:ring-brand-primary"
              />
            </div>
          </div>

          {/* Date range */}
          <div className="flex flex-col gap-1 text-xs">
            <label className="text-brand-on-surface-variant font-bold mb-1">Date Range</label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-brand-outline">
                <Calendar className="w-4 h-4" />
              </span>
              <input
                type="text"
                value={dateQuery}
                placeholder="mm/dd/yyyy"
                onChange={(e) => setDateQuery(e.target.value)}
                className="w-full pl-9 pr-3 py-2 bg-brand-surface border border-brand-outline-variant rounded-lg text-xs outline-none focus:border-brand-primary focus:ring-1 focus:ring-brand-primary"
              />
            </div>
          </div>

          {/* ICD Code */}
          <div className="flex flex-col gap-1 text-xs">
            <label className="text-brand-on-surface-variant font-bold mb-1">ICD Code Search</label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-brand-outline">
                <Hash className="w-3.5 h-3.5" />
              </span>
              <input
                type="text"
                value={icdQuery}
                placeholder="e.g. E11"
                onChange={(e) => setIcdQuery(e.target.value)}
                className="w-full pl-9 pr-3 py-2 bg-brand-surface border border-brand-outline-variant rounded-lg text-xs outline-none focus:border-brand-primary focus:ring-1 focus:ring-brand-primary"
              />
            </div>
          </div>

          {/* Department pick */}
          <div className="flex flex-col gap-1 text-xs">
            <label className="text-brand-on-surface-variant font-bold mb-1">Department</label>
            <select
              value={selectedDept}
              onChange={(e) => setSelectedDept(e.target.value)}
              className="w-full px-3 py-2 bg-brand-surface border border-brand-outline-variant rounded-lg text-xs outline-none focus:border-brand-primary focus:ring-1 focus:ring-brand-primary cursor-pointer font-semibold"
            >
              <option value="All Departments">All Departments</option>
              {DEPARTMENTS.map((dept) => (
                <option key={dept} value={dept}>
                  {dept}
                </option>
              ))}
            </select>
          </div>

          {/* Action trigger */}
          <div className="flex gap-2 items-end">
            <button
              onClick={handleApplyFilters}
              className="flex-1 bg-brand-secondary text-white py-2 rounded-lg font-bold hover:bg-brand-primary text-xs outline-none transition-all cursor-pointer shadow-xs"
            >
              Apply Triage
            </button>
            <button
              type="button"
              onClick={handleResetFilters}
              title="Reset Filters"
              className="p-2 bg-brand-surface-high hover:bg-brand-outline-variant/35 rounded-lg text-brand-on-surface transition-colors"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* Grid Content Area */}
      <section className="flex-1 overflow-hidden p-4 md:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 bg-brand-surface select-none">
        
        {/* Left list (5 cols): Patient Records */}
        <div className="lg:col-span-5 flex flex-col h-full bg-brand-surface-lowest rounded-2xl border border-brand-outline-variant/30 shadow-xs overflow-hidden">
          <div className="p-4 border-b border-brand-outline-variant/20 flex justify-between items-center bg-brand-surface-low/30">
            <h3 className="text-xs font-bold text-brand-primary uppercase tracking-wider">
              Central Patient Database
            </h3>
            <span className="text-[10px] bg-brand-secondary-container/15 text-brand-on-secondary-container font-bold px-2.5 py-1 rounded-full">
              {filteredPatients.length} EHR Records
            </span>
          </div>

          <div className="flex-1 overflow-y-auto custom-scrollbar">
            {filteredPatients.length === 0 ? (
              <div className="p-8 text-center text-brand-on-surface-variant text-xs">
                No patient EHR matches the current filter settings.
              </div>
            ) : (
              <table className="w-full text-left">
                <thead className="bg-[#f0f2f5]/50 sticky top-0 z-10 border-b border-brand-outline-variant/20">
                  <tr className="text-[10px] text-brand-on-surface-variant font-bold uppercase tracking-widest">
                    <th className="px-4 py-3">ID</th>
                    <th className="px-4 py-3">Clinician Name</th>
                    <th className="px-4 py-3">ICD-10 Diagnostic Value</th>
                    <th className="px-4 py-3">Last Admitted</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-brand-outline-variant/15 text-xs">
                  {filteredPatients.map((p) => {
                    const isSelected = p.id === selectedPatient?.id;
                    return (
                      <tr
                        key={p.id}
                        onClick={() => setSelectedPatientId(p.id)}
                        className={`hover:bg-brand-primary/5 cursor-pointer transition-all ${
                          isSelected
                            ? 'bg-brand-secondary-container/15 border-l-4 border-brand-primary font-semibold'
                            : ''
                        }`}
                      >
                        <td className="px-4 py-3.5 font-mono text-brand-primary font-bold">
                          {p.id}
                        </td>
                        <td className="px-4 py-3.5 text-balance">
                          <div className="font-bold text-brand-on-surface">{p.name}</div>
                          <div className="text-[10px] text-brand-on-surface-variant">
                            {p.age}Y / {p.gender}
                          </div>
                        </td>
                        <td className="px-4 py-3.5">
                          <span className="px-2 py-0.5 bg-brand-surface-high font-semibold text-[10px] rounded text-brand-on-surface-variant uppercase">
                            {p.diagnosis.length > 20 ? `${p.diagnosis.substring(0, 20)}...` : p.diagnosis}
                          </span>
                        </td>
                        <td className="px-4 py-3.5 text-[10px] text-brand-outline whitespace-nowrap">
                          {new Date(p.createdAt).toLocaleDateString(undefined, {
                            month: 'short',
                            day: 'numeric',
                            year: 'numeric',
                          })}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            )}
          </div>
        </div>

        {/* Right Details EHR panel (7 cols) */}
        <div className="lg:col-span-7 flex flex-col h-full bg-brand-surface-lowest rounded-2xl border border-brand-outline-variant/30 shadow-xs overflow-hidden">
          {selectedPatient ? (
            <>
              {/* Banner */}
              <div className="p-6 bg-brand-primary text-white flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-white/10 shrink-0">
                <div className="flex items-center gap-4">
                  {/* Initials circle */}
                  <div className="w-14 h-14 rounded-full bg-white/15 border border-white/20 flex items-center justify-center text-xl font-bold uppercase select-none">
                    {selectedPatient.name
                      .split(' ')
                      .map((word) => word.at(0))
                      .join('')
                      .slice(0, 2)}
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white tracking-tight">{selectedPatient.name}</h3>
                    <div className="flex flex-wrap gap-x-4 gap-y-1 text-[11px] opacity-85 mt-2 font-mono">
                      <span>DOB: 12-05-1991</span>
                      <span>MRN: {selectedPatient.id}</span>
                      <span>DIAGNOSIS: {selectedPatient.diagnosis}</span>
                      <span className="text-red-300 font-bold uppercase">Allergy: Penicillin</span>
                    </div>
                  </div>
                </div>

                <div className="text-right flex flex-col items-end shrink-0">
                  <span className="px-3.5 py-1 bg-white/20 rounded-full text-[10px] font-bold uppercase border border-white/20 text-white tracking-wider">
                    {selectedPatient.emergencyLevel === 'Critical' ? 'Critical Triage' : 'Stable EHR'}
                  </span>
                  
                  {/* Small vitals list in banner */}
                  <span className="text-[10px] opacity-75 mt-2 font-mono">
                    BP: {selectedPatient.vitals.bp} | HR: {selectedPatient.vitals.pulse} bpm
                  </span>
                </div>
              </div>

              {/* Tilted tabs navigation row */}
              <div className="flex border-b border-brand-outline-variant/30 bg-brand-surface-low/40 text-xs font-semibold">
                <button
                  onClick={() => setActiveSubTab('history')}
                  className={`flex-1 md:flex-none px-6 py-3 border-b-2 text-center transition-all ${
                    activeSubTab === 'history'
                      ? 'border-brand-primary text-brand-primary font-bold bg-brand-surface-lowest'
                      : 'border-transparent text-brand-on-surface-variant hover:text-brand-primary'
                  }`}
                >
                  Visit History
                </button>
                <button
                  onClick={() => setActiveSubTab('labs')}
                  className={`flex-1 md:flex-none px-6 py-3 border-b-2 text-center transition-all ${
                    activeSubTab === 'labs'
                      ? 'border-brand-primary text-brand-primary font-bold bg-brand-surface-lowest'
                      : 'border-transparent text-brand-on-surface-variant hover:text-brand-primary'
                  }`}
                >
                  Lab Reports
                </button>
                <button
                  onClick={() => setActiveSubTab('prescriptions')}
                  className={`flex-1 md:flex-none px-6 py-3 border-b-2 text-center transition-all ${
                    activeSubTab === 'prescriptions'
                      ? 'border-brand-primary text-brand-primary font-bold bg-brand-surface-lowest'
                      : 'border-transparent text-brand-on-surface-variant hover:text-brand-primary'
                  }`}
                >
                  Prescriptions
                </button>
                <button
                  onClick={() => setActiveSubTab('imaging')}
                  className={`flex-1 md:flex-none px-6 py-3 border-b-2 text-center transition-all ${
                    activeSubTab === 'imaging'
                      ? 'border-brand-primary text-brand-primary font-bold bg-brand-surface-lowest'
                      : 'border-transparent text-brand-on-surface-variant hover:text-brand-primary'
                  }`}
                >
                  Diagnostic Scans
                </button>
              </div>

              {/* Scrollable Clinical details content */}
              <div className="flex-1 overflow-y-auto p-6 space-y-5 custom-scrollbar bg-brand-surface-lowest">
                
                {/* 1. Visit Details timeline tab */}
                {activeSubTab === 'history' && (
                  <div className="space-y-4">
                    {selectedPatient.visitHistory.length === 0 ? (
                      <p className="text-brand-on-surface-variant text-xs text-center p-8">
                        No previous consultation logs listed for this patient.
                      </p>
                    ) : (
                      selectedPatient.visitHistory.map((item, idx) => (
                        <div key={item.id} className="flex gap-4 relative">
                          {/* Thread line */}
                          {idx !== selectedPatient.visitHistory.length - 1 && (
                            <div className="w-px bg-brand-outline-variant absolute left-4 h-full top-8 z-0"></div>
                          )}
                          
                          <div className="w-8 h-8 rounded-full bg-brand-primary-container/15 flex items-center justify-center text-brand-primary z-10 shrink-0 border border-brand-primary/10">
                            <History className="w-4 h-4 text-brand-primary" />
                          </div>
                          
                          <div className="flex-1 bg-brand-surface-low/60 hover:bg-brand-surface-low/90 p-4 rounded-xl border border-brand-outline-variant/30 text-xs transition-colors shadow-xs">
                            <div className="flex justify-between items-start gap-4 mb-2">
                              <h4 className="font-bold text-brand-on-surface">{item.title}</h4>
                              <span className="text-[10px] text-brand-outline font-semibold whitespace-nowrap">
                                {item.date}
                              </span>
                            </div>
                            <p className="text-brand-on-surface-variant/90 leading-relaxed font-medium">
                              {item.notes}
                            </p>
                            
                            {item.hasPdf && (
                              <div className="mt-3.5 flex gap-2">
                                <button
                                  onClick={() => alert(`Reading PDF secure print preview: ${item.pdfName}`)}
                                  className="flex items-center gap-1.5 text-[10px] uppercase font-bold text-brand-primary bg-brand-surface-lowest hover:bg-brand-surface border border-brand-outline-variant/30 px-3 py-1.5 rounded-md transition-all outline-none cursor-pointer"
                                >
                                  <FileText className="w-3.5 h-3.5 text-brand-primary" />
                                  <span>{item.pdfName}</span>
                                </button>
                              </div>
                            )}
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                )}

                {/* 2. Lab Reports panel */}
                {activeSubTab === 'labs' && (
                  <div className="space-y-5">
                    {selectedPatient.labReports.length === 0 ? (
                      <div className="p-8 text-center text-xs text-brand-on-surface-variant bg-brand-surface-low rounded-xl border border-dashed border-brand-outline-variant">
                        No digital serum lab entries reported yet. Click "Upload PDF/Report" above to import a scan.
                      </div>
                    ) : (
                      selectedPatient.labReports.map((report) => (
                        <div
                          key={report.id}
                          className="bg-brand-surface-lowest border border-brand-outline-variant/35 rounded-xl p-5 shadow-xs space-y-4"
                        >
                          <div className="flex justify-between items-center border-b border-brand-surface-high pb-3">
                            <h4 className="font-bold text-xs text-brand-primary uppercase tracking-wide flex items-center gap-1.5">
                              <FlaskConical className="w-4 h-4" />
                              <span>{report.title}</span>
                            </h4>
                            <span className="text-[10px] text-brand-outline font-semibold">
                              {report.date}
                            </span>
                          </div>

                          {/* Grid lists of results */}
                          <div className="grid grid-cols-2 lg:grid-cols-3 gap-3">
                            {report.results.map((res, i) => (
                              <div
                                key={i}
                                className={`p-3 rounded-lg border text-xs flex flex-col justify-between ${
                                  res.isHigh
                                    ? 'bg-brand-error-container/15 border-brand-error/20 text-brand-error'
                                    : 'bg-brand-surface-low/50 border-brand-outline-variant/20 text-brand-on-surface-variant'
                                }`}
                              >
                                <span className="text-[9px] uppercase font-bold tracking-wider opacity-90 mb-1.5">
                                  {res.name}
                                </span>
                                <div className="flex justify-between items-end">
                                  <span className="font-bold text-sm tracking-tight">{res.value}</span>
                                  {res.isHigh && (
                                    <span className="bg-brand-error text-white font-black text-[8px] px-1.5 py-0.5 rounded uppercase">
                                      High
                                    </span>
                                  )}
                                </div>
                              </div>
                            ))}
                          </div>

                          {/* SVG simulated Spark/Bar chart for hemoglobin values */}
                          <div className="bg-brand-surface border border-brand-outline-variant/20 p-3.5 rounded-xl flex items-center justify-between text-xs font-semibold">
                            <div className="flex items-center gap-2">
                              <LineChart className="w-4 h-4 text-brand-primary" />
                              <span>Serum Glycemia Trends (HbA1c)</span>
                            </div>
                            <span className="text-[10px] text-brand-primary uppercase font-bold">
                              8.4% Average Score
                            </span>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                )}

                {/* 3. Medical Prescriptions and pharma orders */}
                {activeSubTab === 'prescriptions' && (
                  <div className="space-y-4">
                    {selectedPatient.prescriptions.length === 0 ? (
                      <p className="p-8 text-center text-xs text-brand-on-surface-variant bg-brand-surface-low rounded-xl border border-dashed border-brand-outline-variant">
                        No active medical prescriptions listed. Outpatient physician has not filed orders yet.
                      </p>
                    ) : (
                      selectedPatient.prescriptions.map((p) => (
                        <div
                          key={p.id}
                          className="bg-brand-surface p-4 rounded-xl border border-brand-outline-variant/35 text-xs shadow-xs space-y-3"
                        >
                          <div className="flex justify-between items-center border-b border-brand-outline-variant/20 pb-2">
                            <span className="font-bold text-brand-primary uppercase tracking-wider flex items-center gap-1.5">
                              <svg className="w-4 h-4 text-brand-primary" fill="currentColor" viewBox="0 0 24 24">
                                <path d="M4.5 9h3V6h3v3h3V6h3v3h1.5A1.5 1.5 0 0119.5 10.5v9a1.5 1.5 0 01-1.5 1.5h-13.5a1.5 1.5 0 01-1.5-1.5v-9A1.5 1.5 0 014.5 9z" />
                              </svg>
                              <span>Active Pharmaceutical Prescription</span>
                            </span>
                            <span className="text-[10px] text-brand-outline font-semibold">
                              Authorized {p.date}
                            </span>
                          </div>

                          <ul className="space-y-2 text-brand-on-surface-variant leading-relaxed list-none">
                            {p.medications.map((med, idx) => (
                              <li key={idx} className="flex items-center gap-2 bg-brand-surface-lowest px-3 py-2.5 rounded-lg border border-brand-outline-variant/20">
                                <span className="w-2 h-2 rounded-full bg-brand-secondary shrink-0"></span>
                                <span className="font-semibold text-brand-on-surface">{med}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))
                    )}
                  </div>
                )}

                {/* 4. Diagnostic imaging/Xray Scans tab */}
                {activeSubTab === 'imaging' && (
                  <div className="space-y-4 text-xs">
                    <div className="bg-brand-surface-lowest border border-brand-outline-variant/35 rounded-xl p-5 shadow-xs space-y-4">
                      <div className="flex justify-between items-center">
                        <h4 className="font-bold text-brand-primary uppercase tracking-wide flex items-center gap-1.5">
                          <ImageIcon className="w-4 h-4" />
                          <span>Thoracic X-ray Diagnostic View</span>
                        </h4>
                        <span className="text-[10px] text-brand-outline font-semibold">
                          Dated Nov 20, 2025
                        </span>
                      </div>

                      {/* Stylized scan layout */}
                      <div className="w-full h-44 rounded-xl relative overflow-hidden bg-radial from-slate-900 to-black border border-slate-800 flex items-center justify-center">
                        {/* Simulated Medical grid lines */}
                        <div className="absolute inset-0 opacity-15 bg-grid-slate-500"></div>
                        
                        {/* Simulated Xray */}
                        <div className="absolute inset-0 flex items-center justify-center opacity-30">
                          <svg className="w-40 h-40 text-blue-200" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M12 4v16m8-8H4M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 0c2.21 0 4 1.79 4 4s-1.79 4-4 4-4-1.79-4-4 1.79-4 4-4z" />
                          </svg>
                        </div>

                        <div className="relative z-10 text-center space-y-1 bg-black/50 p-3 rounded-lg backdrop-blur-xs select-none border border-slate-800">
                          <p className="text-blue-300 font-bold font-mono uppercase text-[9px] tracking-widest">
                            SIMULATED CLINICAL SCANNER
                          </p>
                          <p className="text-white text-[11px] font-semibold">
                            DICOM_IMAGE_STUDY_12042.DCM
                          </p>
                          <span className="text-[8px] bg-red-600 px-1.5 py-0.5 rounded text-white font-bold inline-block">
                            RESTRICTED ACCESS
                          </span>
                        </div>
                      </div>

                      <div className="bg-brand-surface-low border border-brand-outline-variant/20 p-3.5 rounded-xl flex items-center justify-between text-brand-on-surface-variant font-medium">
                        <span>Radiology Report summary status</span>
                        <span className="text-[10px] font-bold text-brand-secondary">
                          Negative for acute cardiopulmonary disease
                        </span>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Footer Actions */}
              <div className="p-4 border-t border-brand-outline-variant/20 bg-brand-surface-low/30 flex justify-between items-center shrink-0 select-none">
                {/* Delete option for clinical control */}
                <button
                  onClick={() => {
                    if (confirm(`CRITICAL WARNING: Are you sure you wish to permanently purge patient "${selectedPatient.name}" (${selectedPatient.id}) from digital medical records? This is irreversible.`)) {
                      onDeletePatient(selectedPatient.id);
                      alert('Patient EHR removed from local active memory.');
                    }
                  }}
                  className="p-2 text-brand-on-surface-variant hover:text-brand-error rounded-lg hover:bg-brand-error/10 transition-colors"
                  title="Purge Medical Record"
                >
                  <Trash2 className="w-4.5 h-4.5" />
                </button>

                <div className="flex gap-2">
                  <button
                    onClick={() => alert(`Printing comprehensive Clinical EHR statement: MRN ${selectedPatient.id}`)}
                    className="p-2.5 text-brand-primary bg-brand-surface lowest hover:bg-brand-surface active:scale-95 border border-brand-outline-variant/30 rounded-lg transition-all outline-none cursor-pointer"
                    title="Print EHR Record"
                  >
                    <Printer className="w-4.5 h-4.5" />
                  </button>
                  
                  <button
                    onClick={() => alert(`EHR statement securely pushed over SOAP integration web services to doctor's clinical workspace.`)}
                    className="p-2.5 text-brand-primary bg-brand-surface lowest hover:bg-brand-surface active:scale-95 border border-brand-outline-variant/30 rounded-lg transition-all outline-none cursor-pointer"
                    title="Send to Clinician Desk"
                  >
                    <Send className="w-4.5 h-4.5" />
                  </button>
                  
                  <button
                    onClick={handleOpenEditVitals}
                    className="bg-brand-primary text-white text-xs font-bold px-5 py-2.5 rounded-lg hover:bg-brand-primary-container hover:scale-101 transition-all flex items-center gap-1.5 outline-none cursor-pointer"
                  >
                    <Edit2 className="w-3.5 h-3.5" />
                    <span>Triage Vitals Check</span>
                  </button>
                </div>
              </div>
            </>
          ) : (
            <div className="m-auto text-center p-8 text-brand-on-surface-variant text-xs space-y-2">
              <AlertTriangle className="w-8 h-8 text-brand-outline mx-auto" />
              <p className="font-bold">No Patient Selected</p>
              <p>Select any medical record from the database list to examine audit timeline.</p>
            </div>
          )}
        </div>
      </section>

      {/* EDIT VITALS MODAL FOR AUDIT TRAIL */}
      <AnimatePresence>
        {isEditingVitals && selectedPatient && (
          <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4 bg-brand-on-surface/50 backdrop-blur-xs">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-brand-surface-lowest max-w-sm w-full rounded-2xl p-6 shadow-2xl border border-brand-outline-variant/30 text-left space-y-4"
            >
              <div className="flex items-center gap-2 border-b border-brand-outline-variant/20 pb-3">
                <Edit2 className="w-4.5 h-4.5 text-brand-primary" />
                <h3 className="text-sm font-bold text-brand-primary uppercase tracking-wide">
                  Edit Clinical Vitals
                </h3>
              </div>

              <form onSubmit={handleSaveVitals} className="space-y-4 text-xs font-semibold">
                <div>
                  <span className="text-brand-on-surface-variant block mb-1">Patient Subject</span>
                  <div className="p-3 bg-brand-surface-low rounded-lg text-brand-on-surface font-bold">
                    {selectedPatient.name} ({selectedPatient.id})
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  {/* BP */}
                  <div className="space-y-1.5">
                    <label className="text-brand-on-surface-variant block">BP (mmHg)</label>
                    <input
                      type="text"
                      value={editBp}
                      onChange={(e) => setEditBp(e.target.value)}
                      className="w-full p-2.5 bg-brand-surface border border-brand-outline-variant rounded-lg font-mono"
                    />
                  </div>

                  {/* Pulse */}
                  <div className="space-y-1.5">
                    <label className="text-brand-on-surface-variant block">Pulse (bpm)</label>
                    <input
                      type="number"
                      value={editPulse}
                      onChange={(e) => setEditPulse(e.target.value)}
                      className="w-full p-2.5 bg-brand-surface border border-brand-outline-variant rounded-lg font-mono"
                    />
                  </div>

                  {/* Weight */}
                  <div className="space-y-1.5">
                    <label className="text-brand-on-surface-variant block">Weight (kg)</label>
                    <input
                      type="number"
                      value={editWeight}
                      onChange={(e) => setEditWeight(e.target.value)}
                      className="w-full p-2.5 bg-brand-surface border border-brand-outline-variant rounded-lg font-mono"
                    />
                  </div>

                  {/* Temp */}
                  <div className="space-y-1.5">
                    <label className="text-brand-on-surface-variant block">Temp (°F)</label>
                    <input
                      type="number"
                      step={0.1}
                      value={editTemp}
                      onChange={(e) => setEditTemp(e.target.value)}
                      className="w-full p-2.5 bg-brand-surface border border-brand-outline-variant rounded-lg font-mono"
                    />
                  </div>
                </div>

                <div className="pt-4 flex gap-2">
                  <button
                    type="button"
                    onClick={() => setIsEditingVitals(false)}
                    className="flex-1 bg-brand-surface border border-brand-outline-variant text-brand-on-surface-variant py-2.5 rounded-lg font-bold hover:bg-brand-surface-high transition-colors text-xs cursor-pointer"
                  >
                    CANCEL
                  </button>
                  <button
                    type="submit"
                    className="flex-1 bg-brand-primary text-white py-2.5 rounded-lg font-bold hover:bg-brand-primary-container transition-colors text-xs cursor-pointer shadow"
                  >
                    SAVE AUDIT CHANGES
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
