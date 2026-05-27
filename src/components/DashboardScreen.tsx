/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  Stethoscope,
  Bed,
  DoorOpen,
  DollarSign,
  TrendingUp,
  UserPlus,
  Scissors,
  Receipt,
  User,
  FlaskConical,
  Activity,
  Calendar,
  ChevronRight,
  ArrowRight
} from 'lucide-react';
import { RecentActivity, Patient } from '../types';

interface DashboardScreenProps {
  key?: React.Key;
  patients: Patient[];
  recentActivities: RecentActivity[];
  setActiveTab: (tab: string) => void;
  onSelectPatient: (patientId: string) => void;
}

export default function DashboardScreen({
  patients,
  recentActivities,
  setActiveTab,
  onSelectPatient,
}: DashboardScreenProps) {
  // Stats calculation
  const todayOPDCount = patients.length;
  const ipdAdmissions = 12;
  const totalBedsUsed = 8;
  const totalBeds = 50;
  
  // Daily revenue calculation
  const baseRevenue = 4200;
  // Let's add registration fees of newly added patients to the base revenue
  const totalRevenue = baseRevenue + patients.reduce((acc, p) => acc + (p.paymentStatus === 'PAID' ? p.registrationFee : 0), 0);

  // Simple list for traffic bars
  const weeklyVisits = [12, 18, 15, 24, 17, 21, 13];
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  const maxVisits = Math.max(...weeklyVisits);

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      className="p-4 md:p-8 space-y-6 max-w-7xl mx-auto pb-24"
    >
      {/* Banner / Header */}
      <section>
        <p className="text-xs font-bold text-brand-secondary uppercase tracking-widest mb-1">
          System Overview
        </p>
        <h2 className="text-2xl md:text-3xl font-bold text-brand-on-surface tracking-tight">
          Good Morning, Dr. Smith
        </h2>
        <p className="text-xs text-brand-on-surface-variant/80 mt-1">
          HospitLink integrated medical system is active. Check real-time stats below.
        </p>
      </section>

      {/* Stats Bento Grid */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Today OPD */}
        <div className="bg-brand-surface-lowest border border-brand-outline-variant/30 p-5 rounded-2xl flex flex-col justify-between shadow-sm hover:shadow-md transition-shadow">
          <div className="flex justify-between items-start">
            <span className="p-2.5 bg-brand-primary/10 rounded-xl text-brand-primary">
              <Stethoscope className="w-5 h-5" />
            </span>
            <div className="flex items-center text-green-600 text-xs font-bold gap-0.5">
              <TrendingUp className="w-4 h-4" />
              <span>8%</span>
            </div>
          </div>
          <div className="mt-4">
            <p className="text-xs font-semibold text-brand-on-surface-variant">Today OPD</p>
            <p className="text-3xl font-bold text-brand-on-surface mt-1">{todayOPDCount + 12}</p>
          </div>
        </div>

        {/* IPD Admissions */}
        <div className="bg-brand-surface-lowest border border-brand-outline-variant/30 p-5 rounded-2xl flex flex-col justify-between shadow-sm hover:shadow-md transition-shadow">
          <div className="flex justify-between items-start">
            <span className="p-2.5 bg-brand-secondary/10 rounded-xl text-brand-secondary">
              <Bed className="w-5 h-5" />
            </span>
            <div className="flex items-center text-brand-on-surface-variant text-xs font-medium">
              <span>Standard</span>
            </div>
          </div>
          <div className="mt-4">
            <p className="text-xs font-semibold text-brand-on-surface-variant">IPD Admissions</p>
            <p className="text-3xl font-bold text-brand-on-surface mt-1">{ipdAdmissions}</p>
          </div>
        </div>

        {/* Bed Capacity */}
        <div className="bg-brand-surface-lowest border border-brand-outline-variant/30 p-5 rounded-2xl flex flex-col justify-between shadow-sm hover:shadow-md transition-shadow">
          <div className="flex justify-between items-start">
            <span className="p-2.5 bg-brand-on-surface-variant/5 rounded-xl text-brand-on-surface-variant">
              <DoorOpen className="w-5 h-5" />
            </span>
            <div className="bg-brand-outline-variant/20 px-2 py-0.5 rounded text-[9px] font-bold text-brand-on-surface-variant uppercase">
              RESERVED
            </div>
          </div>
          <div className="mt-4">
            <p className="text-xs font-semibold text-brand-on-surface-variant">Bed Capacity</p>
            <p className="text-3xl font-bold text-brand-on-surface mt-1">
              {totalBedsUsed}/{totalBeds}
            </p>
          </div>
        </div>

        {/* Revenue */}
        <div className="bg-brand-primary text-white p-5 rounded-2xl flex flex-col justify-between shadow-md hover:translate-y-[-2px] transition-all">
          <div className="flex justify-between items-start">
            <span className="p-2.5 bg-white/20 rounded-xl text-white">
              <DollarSign className="w-5 h-5" />
            </span>
            <span className="text-[10px] font-bold bg-white/15 px-2.5 py-1 rounded-full text-white uppercase tracking-wider">
              REAL-TIME
            </span>
          </div>
          <div className="mt-4">
            <p className="text-xs font-medium opacity-80">Daily Revenue</p>
            <p className="text-3xl font-bold text-white mt-1">
              ${totalRevenue.toLocaleString(undefined, { minimumFractionDigits: 0 })}
            </p>
          </div>
        </div>
      </section>

      {/* Quick Actions Scroll section */}
      <section className="space-y-3">
        <h3 className="text-xs font-bold text-brand-on-surface-variant uppercase tracking-wider">
          Quick Actions
        </h3>
        <div className="flex gap-3 overflow-x-auto pb-2 custom-scrollbar">
          <button
            onClick={() => setActiveTab('opd')}
            className="flex-none flex items-center gap-2 px-5 py-3.5 bg-brand-secondary-container/20 text-brand-on-secondary-container border border-brand-secondary-container/30 rounded-full text-xs font-bold cursor-pointer hover:bg-brand-secondary-container/35 hover:scale-102 transition-all active:scale-95"
          >
            <UserPlus className="w-4 h-4" />
            <span>Register New Patient</span>
          </button>
          
          <button
            onClick={() => alert('Opening Operating Theatre booking module...')}
            className="flex-none flex items-center gap-2 px-5 py-3.5 bg-brand-surface-lowest border border-brand-outline-variant text-brand-on-surface hover:text-brand-primary hover:border-brand-primary hover:bg-brand-surface-low rounded-full text-xs font-semibold cursor-pointer transition-all active:scale-95"
          >
            <Scissors className="w-4 h-4" />
            <span>Book OT Session</span>
          </button>

          <button
            onClick={() => {
              setActiveTab('mrd');
              alert('Opening Medical Record list. Choose any unpaid record to generate bill.');
            }}
            className="flex-none flex items-center gap-2 px-5 py-3.5 bg-brand-surface-lowest border border-brand-outline-variant text-brand-on-surface hover:text-brand-primary hover:border-brand-primary hover:bg-brand-surface-low rounded-full text-xs font-semibold cursor-pointer transition-all active:scale-95"
          >
            <Receipt className="w-4 h-4" />
            <span>Generate Bill</span>
          </button>
          
          <button
            onClick={() => setActiveTab('mrd')}
            className="flex-none flex items-center gap-2 px-5 py-3.5 bg-brand-surface-lowest border border-brand-outline-variant text-brand-on-surface hover:text-brand-primary hover:border-brand-primary hover:bg-brand-surface-low rounded-full text-xs font-semibold cursor-pointer transition-all active:scale-95"
          >
            <User className="w-4 h-4" />
            <span>Search Central Archive</span>
          </button>
        </div>
      </section>

      {/* Middle Grid: Charts & Patient List */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Chart Card */}
        <section className="lg:col-span-7 bg-brand-surface-lowest border border-brand-outline-variant/30 rounded-2xl p-5 shadow-sm space-y-4">
          <div className="flex justify-between items-center bg-brand-surface-low/30 p-2.5 rounded-xl border border-brand-outline-variant/10">
            <div>
              <h3 className="text-sm font-bold text-brand-primary uppercase tracking-wide">Patient Traffic</h3>
              <p className="text-[11px] text-brand-on-surface-variant">Daily outpatient admissions</p>
            </div>
            <span className="text-[10px] font-bold text-brand-primary bg-brand-primary-container/10 px-2.5 py-1 rounded-md">
              WEEKLY
            </span>
          </div>

          <div className="h-44 flex items-end justify-between gap-3 px-2 pt-6">
            {weeklyVisits.map((val, i) => {
              const parsedVal = i === 3 ? val + todayOPDCount : val; // let current day reflect OPD registrations
              const percent = (parsedVal / (maxVisits + 5)) * 100;
              const isCurrentDay = i === 3; // Highlight Thursday/today for simulation
              return (
                <div key={i} className="flex-1 flex flex-col items-center gap-2 group relative">
                  {/* Tooltip on hover */}
                  <span className="absolute bottom-full mb-1 opacity-0 group-hover:opacity-100 transition-opacity bg-brand-primary text-white text-[9px] font-bold px-1.5 py-0.5 rounded shadow">
                    {parsedVal} Patients
                  </span>
                  
                  {/* Bar */}
                  <div className="w-full bg-brand-outline-variant/20 rounded-t-md relative overflow-hidden h-36 flex items-end">
                    <motion.div
                      initial={{ height: 0 }}
                      animate={{ height: `${percent}%` }}
                      transition={{ duration: 0.8, delay: i * 0.05 }}
                      className={`w-full rounded-t-md transition-colors ${
                        isCurrentDay
                          ? 'bg-brand-primary shadow-lg shadow-brand-primary/25'
                          : 'bg-brand-secondary/45 group-hover:bg-brand-secondary/65'
                      }`}
                    ></motion.div>
                  </div>

                  <span className={`text-[10px] uppercase font-bold tracking-wider ${
                    isCurrentDay ? 'text-brand-primary font-black' : 'text-brand-on-surface-variant'
                  }`}>
                    {days[i]}
                  </span>
                </div>
              );
            })}
          </div>
        </section>

        {/* Live Active Queue Card */}
        <section className="lg:col-span-5 bg-brand-surface-lowest border border-brand-outline-variant/30 rounded-2xl p-5 shadow-sm space-y-4">
          <div className="flex justify-between items-center">
            <h3 className="text-sm font-bold text-brand-primary uppercase tracking-wide">
              Active OPD Queue ({patients.length})
            </h3>
            <button
              onClick={() => setActiveTab('opd')}
              className="text-xs font-bold text-brand-primary hover:underline flex items-center gap-0.5"
            >
              <span>Admission</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="space-y-2.5 max-h-[190px] overflow-y-auto custom-scrollbar pr-0.5">
            {patients.map((p, idx) => (
              <div
                key={p.id}
                onClick={() => {
                  onSelectPatient(p.id);
                  setActiveTab('mrd');
                }}
                className="flex items-center justify-between p-3 bg-brand-surface-low/80 hover:bg-brand-primary/5 rounded-xl border border-brand-outline-variant/20 cursor-pointer transition-all hover:translate-x-0.5"
              >
                <div className="flex items-center gap-2.5 select-none">
                  <div className="w-8 h-8 rounded-full bg-brand-primary-container/10 flex items-center justify-center text-xs font-bold text-brand-primary">
                    {idx + 1}
                  </div>
                  <div>
                    <h5 className="text-xs font-bold text-brand-on-surface">{p.name}</h5>
                    <p className="text-[10px] text-brand-on-surface-variant/80">
                      {p.age}Y / {p.gender} • {p.department}
                    </p>
                  </div>
                </div>
                <div className="text-right flex flex-col items-end">
                  <span className={`text-[8px] px-2 py-0.5 rounded-full font-bold uppercase ${
                    p.emergencyLevel === 'Critical'
                      ? 'bg-brand-error/15 text-brand-error'
                      : p.emergencyLevel === 'Urgent'
                      ? 'bg-orange-600/10 text-orange-700'
                      : 'bg-green-600/10 text-green-700'
                  }`}>
                    {p.emergencyLevel}
                  </span>
                  <span className="text-[9px] font-semibold text-brand-outline mt-1 font-mono">
                    {p.waitMinutes} mins wait
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Bottom Grid: Recent Activities & Support Resources */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Recent Activities Feed */}
        <div className="md:col-span-2 bg-brand-surface-lowest border border-brand-outline-variant/30 rounded-2xl p-5 shadow-sm space-y-4">
          <div className="flex justify-between items-center">
            <h3 className="text-sm font-bold text-brand-primary uppercase tracking-wide">
              Recent Activity Feed
            </h3>
            <span className="text-[10px] font-bold text-brand-on-surface-variant bg-brand-surface-low px-2 py-0.5 rounded">
              SYSTEM LIVE
            </span>
          </div>

          <div className="space-y-3">
            {recentActivities.map((act) => {
              // Decide icon based on activity type
              let Icon = Stethoscope;
              let bg = 'bg-brand-primary/10 text-brand-primary';
              if (act.type === 'lab') {
                Icon = FlaskConical;
                bg = 'bg-teal-600/10 text-teal-700';
              } else if (act.type === 'billing') {
                Icon = DollarSign;
                bg = 'bg-green-600/10 text-green-700';
              } else if (act.type === 'ot') {
                Icon = Scissors;
                bg = 'bg-brand-secondary/10 text-brand-secondary';
              }

              return (
                <div
                  key={act.id}
                  className="flex items-start gap-4 p-3.5 bg-brand-surface border border-brand-outline-variant/20 rounded-xl"
                >
                  <span className={`p-2 rounded-xl shrink-0 ${bg}`}>
                    <Icon className="w-4 h-4" />
                  </span>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-bold text-brand-on-surface leading-tight">
                      {act.title}
                    </p>
                    <p className="text-[10px] text-brand-on-surface-variant/85 mt-1">
                      {act.subtitle}
                    </p>
                  </div>
                  <span className="text-[9px] text-brand-outline font-semibold uppercase shrink-0">
                    {act.timeAgo}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Resources / Compliance guidelines */}
        <div className="bg-brand-surface-lowest border border-brand-outline-variant/30 rounded-2xl p-5 shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="w-1.5 h-4 bg-brand-primary rounded-full"></span>
              <h3 className="text-sm font-bold text-brand-primary uppercase tracking-wide">
                Staff Guidelines
              </h3>
            </div>
            
            <p className="text-xs text-brand-on-surface-variant leading-relaxed">
              Every clinician must verify patient identity with at least two identifiers before editing central medical records or prescribing medicine.
            </p>

            <ul className="mt-4 space-y-2 text-[11px] text-brand-on-surface-variant/90 border-t border-brand-outline-variant/20 pt-3">
              <li className="flex items-center gap-1.5">
                <span className="w-1 h-1 rounded-full bg-brand-primary"></span>
                <span>Uphold strict HIPAA protocol</span>
              </li>
              <li className="flex items-center gap-1.5">
                <span className="w-1 h-1 rounded-full bg-brand-primary"></span>
                <span>Review vitals values upon admission</span>
              </li>
              <li className="flex items-center gap-1.5">
                <span className="w-1 h-1 rounded-full bg-brand-primary"></span>
                <span>Confirm payment status on exit</span>
              </li>
            </ul>
          </div>

          <div className="mt-6 pt-3 border-t border-brand-outline-variant/20">
            <button
              onClick={() => alert('Opening clinic guidelines PDF... (Simulated)')}
              className="w-full flex items-center justify-between text-[11px] font-bold text-brand-primary hover:underline bg-brand-primary/5 py-2.5 px-3 rounded-lg border border-brand-primary/15"
            >
              <span>Download Admin Handbook</span>
              <ArrowRight className="w-4.5 h-4.5" />
            </button>
          </div>
        </div>
      </section>
    </motion.div>
  );
}
