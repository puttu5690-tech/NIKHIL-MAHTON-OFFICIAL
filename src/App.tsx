/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { AnimatePresence } from 'motion/react';
import { Patient, User, UserRole, RecentActivity } from './types';
import { INITIAL_PATIENTS, INITIAL_ACTIVITIES } from './data';

// Components
import LoginScreen from './components/LoginScreen';
import DashboardScreen from './components/DashboardScreen';
import OPDRegistrationScreen from './components/OPDRegistrationScreen';
import MRDScreen from './components/MRDScreen';
import Navbar from './components/Navbar';
import {
  PatientsListScreen,
  ScheduleScreen,
  VitalsOverviewScreen,
  AlertsScreen
} from './components/PlaceholderScreens';

export default function App() {
  // Global states initialized with clinical seeds
  const [user, setUser] = useState<User | null>(null);
  const [activeTab, setActiveTab] = useState<string>('dashboard');
  const [patients, setPatients] = useState<Patient[]>(INITIAL_PATIENTS);
  const [recentActivities, setRecentActivities] = useState<RecentActivity[]>(INITIAL_ACTIVITIES);
  const [selectedPatientId, setSelectedPatientId] = useState<string>('MR-7721');

  // Load from localStorage if present to secure persistent workflow of registrations
  useEffect(() => {
    const savedUser = localStorage.getItem('hospitlink_user');
    const savedPatients = localStorage.getItem('hospitlink_patients');
    
    if (savedUser) {
      try {
        setUser(JSON.parse(savedUser));
      } catch (e) {
        console.error('Failed to parse cached clinician data');
      }
    }
    if (savedPatients) {
      try {
        setPatients(JSON.parse(savedPatients));
      } catch (e) {
        console.error('Failed to parse cached patient data');
      }
    }
  }, []);

  // Sync state changes with localStorage
  const handleLoginSuccess = (clinician: { name: string; role: UserRole; staffId: string }) => {
    const freshUser: User = {
      id: `u-${Math.floor(100 + Math.random() * 900)}`,
      name: clinician.name,
      role: clinician.role,
      staffId: clinician.staffId,
    };
    setUser(freshUser);
    localStorage.setItem('hospitlink_user', JSON.stringify(freshUser));

    // Log login activity to feed
    const loginActivity: RecentActivity = {
      id: `act-login-${Date.now()}`,
      type: 'billing',
      title: `Clinician Authorized: ${clinician.name}`,
      subtitle: `${clinician.role.toUpperCase()} • Staff ID ${clinician.staffId}`,
      timeAgo: 'Just now',
    };
    setRecentActivities((prev) => [loginActivity, ...prev]);
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('hospitlink_user');
    setActiveTab('dashboard');
  };

  const handleRegisterPatient = (newPatient: Patient) => {
    const updatedPatients = [newPatient, ...patients];
    setPatients(updatedPatients);
    setSelectedPatientId(newPatient.id);
    localStorage.setItem('hospitlink_patients', JSON.stringify(updatedPatients));

    // Append registration log activity
    const regActivity: RecentActivity = {
      id: `act-reg-${Date.now()}`,
      type: 'opd',
      title: `OPD Registered: ${newPatient.name}`,
      subtitle: `${newPatient.department} • Wait ~${newPatient.waitMinutes}m`,
      timeAgo: 'Just now',
    };
    setRecentActivities((prev) => [regActivity, ...prev]);

    // Switch tab to MRD to immediately view the patient card detail
    setActiveTab('mrd');
  };

  const handleUpdatePatientVitals = (
    patientId: string,
    bp: string,
    pulse: number,
    weight: number,
    temp: number
  ) => {
    const updated = patients.map((p) => {
      if (p.id === patientId) {
        return {
          ...p,
          vitals: { bp, pulse, weight, temp },
        };
      }
      return p;
    });
    setPatients(updated);
    localStorage.setItem('hospitlink_patients', JSON.stringify(updated));

    // Append vitals activity log
    const target = patients.find((p) => p.id === patientId);
    if (target) {
      const vitActivity: RecentActivity = {
        id: `act-vits-${Date.now()}`,
        type: 'lab',
        title: `Vitals Updated: ${target.name}`,
        subtitle: `BP: ${bp} • HR: ${pulse} bpm • T: ${temp}°F`,
        timeAgo: 'Just now',
      };
      setRecentActivities((prev) => [vitActivity, ...prev]);
    }
  };

  const handleDeletePatient = (patientId: string) => {
    const updated = patients.filter((p) => p.id !== patientId);
    setPatients(updated);
    localStorage.setItem('hospitlink_patients', JSON.stringify(updated));
    
    // Choose another patient if active was deleted
    if (selectedPatientId === patientId && updated.length > 0) {
      setSelectedPatientId(updated[0].id);
    }
  };

  return (
    <div className="min-h-screen bg-brand-surface font-sans antialiased text-brand-on-surface">
      <AnimatePresence mode="wait">
        {!user ? (
          <LoginScreen key="login" onLoginSuccess={handleLoginSuccess} />
        ) : (
          <div key="app-core" className="min-h-screen flex flex-col pt-16 md:pl-[260px]">
            {/* Topbar & navigation sidebar layout controls */}
            <Navbar
              activeTab={activeTab}
              setActiveTab={setActiveTab}
              user={user}
              onLogout={handleLogout}
            />

            {/* Inner scrollable main content region */}
            <main className="flex-1 overflow-x-hidden min-h-[calc(100vh-4rem)]">
              <AnimatePresence mode="wait">
                {activeTab === 'dashboard' && (
                  <DashboardScreen
                    key="dashboard"
                    patients={patients}
                    recentActivities={recentActivities}
                    setActiveTab={setActiveTab}
                    onSelectPatient={setSelectedPatientId}
                  />
                )}
                
                {activeTab === 'opd' && (
                  <OPDRegistrationScreen
                    key="opd"
                    onRegisterPatient={handleRegisterPatient}
                    existingPatientsCount={patients.length}
                  />
                )}

                {activeTab === 'mrd' && (
                  <MRDScreen
                    key="mrd"
                    patients={patients}
                    selectedPatientId={selectedPatientId}
                    setSelectedPatientId={setSelectedPatientId}
                    onUpdatePatientVitals={handleUpdatePatientVitals}
                    onDeletePatient={handleDeletePatient}
                  />
                )}

                {activeTab === 'patients' && (
                  <PatientsListScreen
                    key="patients"
                    patients={patients}
                    setActiveTab={setActiveTab}
                    setSelectedPatientId={setSelectedPatientId}
                  />
                )}

                {activeTab === 'schedule' && <ScheduleScreen key="schedule" />}

                {activeTab === 'vitals' && (
                  <VitalsOverviewScreen key="vitals" patients={patients} />
                )}

                {activeTab === 'alerts' && <AlertsScreen key="alerts" />}
              </AnimatePresence>
            </main>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
