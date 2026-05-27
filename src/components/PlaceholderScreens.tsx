/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  Users,
  Calendar,
  Activity,
  AlertTriangle,
  Search,
  Bell,
  Clock,
  Check,
  Stethoscope,
  ChevronRight,
  User,
  Zap,
  PhoneCall,
  Shield,
  Gauge
} from 'lucide-react';
import { Patient } from '../types';

interface PlaceholderProps {
  key?: React.Key;
  patients: Patient[];
  setActiveTab: (tab: string) => void;
  setSelectedPatientId: (id: string) => void;
}

export function PatientsListScreen({ patients, setActiveTab, setSelectedPatientId }: PlaceholderProps) {
  const [query, setQuery] = useState('');
  
  const hits = patients.filter(
    (p) => p.name.toLowerCase().includes(query.toLowerCase()) || p.id.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      className="p-4 md:p-8 space-y-6 max-w-7xl mx-auto pb-24"
    >
      <div>
        <p className="text-xs font-bold text-brand-secondary uppercase tracking-widest mb-1">
          Clinician Lookup
        </p>
        <h2 className="text-2xl md:text-3xl font-bold text-brand-on-surface tracking-tight">
          Patient Roster Directory
        </h2>
        <p className="text-xs text-brand-on-surface-variant/80 mt-1">
          Quickly view and access any inpatient or outpatient digital EHR record.
        </p>
      </div>

      {/* Search Roster */}
      <div className="relative max-w-md w-full">
        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-brand-outline">
          <Search className="w-5 h-5" />
        </span>
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search roster by patient ID or name..."
          className="w-full pl-10 pr-4 py-3 bg-brand-surface-lowest border border-brand-outline-variant rounded-xl text-sm outline-none focus:border-brand-primary focus:ring-1 focus:ring-brand-primary"
        />
      </div>

      {/* Grid of cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {hits.map((p) => (
          <div
            key={p.id}
            onClick={() => {
              setSelectedPatientId(p.id);
              setActiveTab('mrd');
            }}
            className="bg-brand-surface-lowest border border-brand-outline-variant/30 p-5 rounded-2xl flex items-center justify-between shadow-xs hover:shadow-md hover:translate-y-[-2px] transition-all cursor-pointer select-none"
          >
            <div className="flex items-center gap-3.5 select-none text-xs">
              <div className="w-11 h-11 rounded-full bg-brand-primary text-white flex items-center justify-center font-bold text-sm">
                {p.name.at(0)}
              </div>
              <div className="space-y-1">
                <h4 className="font-bold text-sm text-brand-on-surface">{p.name}</h4>
                <p className="text-brand-on-surface-variant font-medium">Record ID: {p.id}</p>
                <div className="flex items-center gap-1.5 text-[10px] text-brand-outline font-bold">
                  <span>{p.age}Y</span>
                  <span>•</span>
                  <span>{p.gender}</span>
                  <span>•</span>
                  <span>{p.department}</span>
                </div>
              </div>
            </div>
            <ChevronRight className="w-5 h-5 text-brand-outline-variant" />
          </div>
        ))}
      </div>
    </motion.div>
  );
}

export function ScheduleScreen() {
  const events = [
    { time: '09:00 AM', type: 'Clinical Conf', title: 'Internal Cardiology Audit', status: 'Completed' },
    { time: '10:30 AM', type: 'Surgery Room 1', title: 'Bilateral TKR - Joint Replacement', status: 'In Progress' },
    { time: '01:00 PM', type: 'OPD Checkup', title: 'Aman Singh Diabetes Followup', status: 'Scheduled' },
    { time: '03:00 PM', type: 'Emergency', title: 'Telemetry Status Review', status: 'Scheduled' },
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="p-4 md:p-8 space-y-6 max-w-7xl mx-auto pb-24"
    >
      <div>
        <p className="text-xs font-bold text-brand-secondary uppercase tracking-widest mb-1">
          Operational Calendar
        </p>
        <h2 className="text-2xl md:text-3xl font-bold text-brand-on-surface tracking-tight">
          Clinician Timings &amp; Tasks
        </h2>
        <p className="text-xs text-brand-on-surface-variant/80 mt-1">
          Stay synchronized with operating theatre bookings and diagnostic schedules.
        </p>
      </div>

      <div className="bg-brand-surface-lowest border border-brand-outline-variant/30 rounded-2xl p-5 shadow-sm space-y-4">
        {events.map((e, idx) => (
          <div
            key={idx}
            className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-4 bg-brand-surface rounded-xl border border-brand-outline-variant/15 text-xs text-brand-on-surface"
          >
            <div className="flex items-center gap-4">
              <span className="p-3.5 bg-brand-primary/10 text-brand-primary rounded-xl font-bold font-mono">
                {e.time}
              </span>
              <div>
                <span className="text-[10px] bg-brand-surface-high text-brand-on-surface-variant font-bold px-2 py-0.5 rounded uppercase tracking-wider">
                  {e.type}
                </span>
                <h4 className="font-bold text-brand-on-surface text-sm mt-1.5">{e.title}</h4>
              </div>
            </div>
            
            <div className="flex items-center gap-2">
              <span className={`px-3 py-1.5 rounded-full font-bold uppercase text-[9px] tracking-wide ${
                e.status === 'Completed'
                  ? 'bg-green-600/10 text-green-700'
                  : e.status === 'In Progress'
                  ? 'bg-brand-error-container/20 text-brand-error'
                  : 'bg-brand-secondary/15 text-brand-on-secondary-container'
              }`}>
                {e.status}
              </span>
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );
}

export function VitalsOverviewScreen({ patients }: { key?: React.Key; patients: Patient[] }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="p-4 md:p-8 space-y-6 max-w-7xl mx-auto pb-24 text-xs font-semibold"
    >
      <div>
        <p className="text-xs font-bold text-brand-secondary uppercase tracking-widest mb-1">
          Telemetry &amp; Signs Overview
        </p>
        <h2 className="text-2xl md:text-3xl font-bold text-brand-on-surface tracking-tight">
          Active Inpatient Vitals Dashboard
        </h2>
        <p className="text-xs text-brand-on-surface-variant/80 mt-1">
          Real-time patient ward metrics synced systematically to central EHR systems.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {patients.map((p) => (
          <div
            key={p.id}
            className="bg-brand-surface-lowest border border-brand-outline-variant/30 p-5 rounded-2xl shadow-sm space-y-4 text-brand-on-surface"
          >
            <div className="flex justify-between items-start border-b border-brand-surface-high pb-2">
              <div>
                <h4 className="font-bold text-sm text-brand-primary">{p.name}</h4>
                <p className="text-[10px] text-brand-outline font-semibold mt-0.5">ID: {p.id}</p>
              </div>
              <span className="px-2 py-0.5 bg-green-500/10 text-green-700 rounded text-[9px] uppercase font-bold">
                Online
              </span>
            </div>

            <div className="space-y-2.5">
              <div className="flex justify-between items-center">
                <span className="text-brand-on-surface-variant opacity-80">Blood Pressure</span>
                <span className="font-bold text-sm text-brand-on-surface font-mono">{p.vitals.bp}</span>
              </div>
              
              <div className="flex justify-between items-center">
                <span className="text-brand-on-surface-variant opacity-80">Pulse (BPM)</span>
                <span className="font-bold text-sm text-brand-on-surface font-mono">{p.vitals.pulse}</span>
              </div>

              <div className="flex justify-between items-center">
                <span className="text-brand-on-surface-variant opacity-80">Weight (KG)</span>
                <span className="font-bold text-sm text-brand-on-surface font-mono">{p.vitals.weight} kg</span>
              </div>

              <div className="flex justify-between items-center">
                <span className="text-brand-on-surface-variant opacity-80">Temp (°F)</span>
                <span className="font-bold text-sm text-brand-on-surface font-mono">{p.vitals.temp} °F</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );
}

export function AlertsScreen() {
  const alerts = [
    { level: 'Critical', source: 'Ward 4B Bed 12', message: 'EKG telemetry warning: irregular rhythm', time: '1m ago' },
    { level: 'High', source: 'OPD Registration Desk', message: 'Patient Admission count threshold reached', time: '15m ago' },
    { level: 'Info', source: 'EHR Database', message: 'HIPAA systematic cryptokey rotated successfully', time: '1h ago' },
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="p-4 md:p-8 space-y-6 max-w-7xl mx-auto pb-24 font-semibold text-xs text-brand-on-surface"
    >
      <div>
        <p className="text-xs font-bold text-brand-error uppercase tracking-widest mb-1">
          Hospital Alarms
        </p>
        <h2 className="text-2xl md:text-3xl font-bold text-brand-on-surface tracking-tight">
          Real-time System Warning Centre
        </h2>
        <p className="text-xs text-brand-on-surface-variant/80 mt-1">
          Monitor warning systems, physical telemetry status, or active clinician calls.
        </p>
      </div>

      <div className="space-y-4">
        {alerts.map((al, idx) => (
          <div
            key={idx}
            className={`p-4 rounded-xl border flex gap-4 ${
              al.level === 'Critical'
                ? 'bg-brand-error-container/15 border-brand-error/25 text-brand-error'
                : al.level === 'High'
                ? 'bg-orange-600/10 border-orange-300/30 text-orange-700'
                : 'bg-brand-surface-low border-brand-outline-variant/20 text-brand-on-surface-variant'
            }`}
          >
            <AlertTriangle className="w-5 h-5 shrink-0" />
            <div className="flex-1 space-y-1">
              <div className="flex justify-between">
                <span className="font-bold text-sm">{al.source}</span>
                <span className="text-[10px] opacity-75">{al.time}</span>
              </div>
              <p className="opacity-90 leading-relaxed">{al.message}</p>
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );
}
