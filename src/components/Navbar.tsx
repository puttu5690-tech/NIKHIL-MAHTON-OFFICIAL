/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import {
  LayoutDashboard,
  Stethoscope,
  Bed,
  FlaskConical,
  Volume2,
  FolderOpen,
  CreditCard,
  Bell,
  LogOut,
  Calendar,
  Activity,
  AlertTriangle,
  Users
} from 'lucide-react';
import { UserRole } from '../types';

interface NavbarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  user: { name: string; role: UserRole; staffId: string } | null;
  onLogout: () => void;
}

export default function Navbar({ activeTab, setActiveTab, user, onLogout }: NavbarProps) {
  const adminName = user?.name || 'Dr. Smith';
  const roleLabel = user ? user.role.toUpperCase() : 'ADMINISTRATOR';
  const staffId = user?.staffId || '90210';

  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'opd', label: 'OPD Registration', icon: Stethoscope },
    { id: 'mrd', label: 'Medical Records', icon: FolderOpen },
    { id: 'patients', label: 'Patients', icon: Users },
    { id: 'schedule', label: 'Schedule', icon: Calendar },
    { id: 'vitals', label: 'Vitals Detail', icon: Activity },
    { id: 'alerts', label: 'Alerts', icon: AlertTriangle },
  ];

  return (
    <>
      {/* Persistant Top Header */}
      <header className="fixed top-0 w-full h-16 bg-brand-surface border-b border-brand-outline-variant/50 flex justify-between items-center px-4 md:px-8 z-40 shadow-sm backdrop-blur-md">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-brand-primary-container/15 flex items-center justify-center text-brand-on-surface-variant overflow-hidden">
            <img
              alt="HospitLink Logo"
              referrerPolicy="no-referrer"
              className="w-7 h-7"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAxzMCA7J-PG7Y5PKiI3CLc_LvSLTrk50nT-4nBoWWVsf0qXbAaljcr6aU09pZV364u4l4mpfu-vKZlnfs8k9u0UUnn9Xu1evWWo4P16fCzKazIzteSL56FjWMjwh0CSOSO_oHYpa0zJc01i3HmMysQPRh2_BBaYYQLba8ANbWrEejTfQAw6ieywtP9s3qYJDjGwCeBpWaiDAqiEV_AmOvjnS4wtv-jK8rFCkNkrTWqsvr-sRGJg8RlVAEe6cx3Uqfjf0wLQlDVzrI2"
            />
          </div>
          <div>
            <h1 className="text-lg font-bold text-brand-primary leading-tight">SHREE NARAYAN MEDICAL INSTITUTE AND HOSPITAL</h1>
            <p className="hidden md:block text-[10px] text-brand-on-surface-variant/70 font-semibold tracking-wider uppercase">
              MAHAVIR NAGAR,BHERDHARI,SAHARSA (BIHAR)-852201
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          {/* Active status indicator badge */}
          <div className="hidden sm:flex items-center gap-1.5 bg-green-500/10 border border-green-500/20 text-green-700 font-bold px-3 py-1 rounded-full text-[10px]">
            <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></span>
            <span>SYSTEM ENCRYPTED</span>
          </div>

          <button
            onClick={() => setActiveTab('alerts')}
            className="relative hover:bg-brand-surface-high p-2 rounded-full transition-colors duration-200 outline-none group text-brand-primary"
          >
            <Bell className="w-5 h-5 group-hover:rotate-12 transition-transform" />
            <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-brand-error rounded-full border-2 border-brand-surface"></span>
          </button>
          
          <div className="h-8 w-px bg-brand-outline-variant/50"></div>

          {/* Clinician small avatar & logout trigger */}
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full overflow-hidden border border-brand-outline-variant shrink-0">
              <img
                alt="Clinician User Avatar"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBTb1lGiBCcs2qL6SJYOTbZ66gZK8LKTDq0iKIt7UemWHQ0SKGXGO_m_MqfZBA4RgY3R6IUJuwQqlF_NxeeoJepe3-t6DwpODqN-tQUVWJmnnX-sxVQmYRbkGnfxTAyD9xKbXAzaWzjiKQ7xRha2Img-kqJ8Kdu84pQNgCxp33Wd2cY5quFFY-dwPuEilpSNKHn3DHH3CanWG9peFR6mYWVEV9V52E-zaOPit0m6cF4LAaMNMY8J1RhMdoH85bT9XnJW20ECcN3oTeE"
              />
            </div>
            <button
              onClick={onLogout}
              className="text-brand-on-surface-variant hover:text-brand-error p-1.5 rounded-lg hover:bg-brand-error/10 transition-colors"
              title="Logout Securely"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </header>

      {/* Persistence Sidebar (Desktop Only) */}
      <aside className="hidden md:flex fixed inset-y-0 left-0 z-35 flex-col h-full w-[260px] bg-brand-surface-lowest border-r border-brand-outline-variant/30 pt-20">
        <div className="p-5 flex items-center gap-3.5 border-b border-brand-outline-variant/20 mb-4 bg-brand-surface-low/30">
          <div className="w-11 h-11 rounded-xl bg-brand-secondary-container/20 flex items-center justify-center text-brand-secondary shrink-0">
            <Users className="w-6 h-6" />
          </div>
          <div className="truncate">
            <h3 className="font-bold text-sm text-brand-primary truncate">{adminName}</h3>
            <p className="text-[10px] text-brand-on-surface-variant/80 font-bold uppercase tracking-wide">
              {roleLabel}
            </p>
            <p className="text-[9px] text-brand-outline font-semibold">ID: {staffId}</p>
          </div>
        </div>

        <nav className="flex-1 py-1 px-3 overflow-y-auto space-y-1">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center gap-3.5 px-4 py-3 rounded-xl transition-all font-semibold text-sm cursor-pointer outline-none ${
                  isActive
                    ? 'bg-brand-primary text-white shadow-sm font-bold'
                    : 'text-brand-on-surface-variant hover:bg-brand-surface-low hover:text-brand-primary'
                }`}
              >
                <Icon className={`w-5 h-5 shrink-0 ${isActive ? 'text-white' : ''}`} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="p-4 border-t border-brand-outline-variant/25">
          <div className="p-3 rounded-lg bg-brand-surface-low text-brand-on-surface-variant text-[11px] font-medium leading-relaxed">
            <div className="font-bold text-brand-primary mb-0.5">SHREE NARAYAN MEDICAL INSTITUTE AND HOSPITAL v2.4.0</div>
            Signed in as authorized medical operator.
          </div>
        </div>
      </aside>

      {/* Bottom NavBar (Mobile Only) */}
      <nav className="md:hidden fixed bottom-0 left-0 w-full z-45 bg-brand-surface border-t border-brand-outline-variant/50 shadow-[0_-4px_12px_rgba(0,0,0,0.05)] flex justify-around items-center h-16 px-2 pb-0.5 select-none">
        {[
          { id: 'dashboard', label: 'Home', icon: LayoutDashboard },
          { id: 'opd', label: 'OPD', icon: Stethoscope },
          { id: 'mrd', label: 'MRD', icon: FolderOpen },
          { id: 'patients', label: 'Patients', icon: Users },
          { id: 'alerts', label: 'Alerts', icon: AlertTriangle },
        ].map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`flex flex-col items-center justify-center p-1 font-semibold text-[10px] min-w-16 outline-none transition-transform active:scale-95 ${
                isActive
                  ? 'text-brand-primary'
                  : 'text-brand-on-surface-variant/85 hover:text-brand-primary'
              }`}
            >
              <div className={`p-1.5 rounded-full transition-all ${isActive ? 'bg-brand-primary/10 text-brand-primary scale-110' : 'text-brand-on-surface-variant'}`}>
                <Icon className="w-5 h-5 shrink-0" />
              </div>
              <span className="mt-0.5">{item.label}</span>
            </button>
          );
        })}
      </nav>
    </>
  );
}
