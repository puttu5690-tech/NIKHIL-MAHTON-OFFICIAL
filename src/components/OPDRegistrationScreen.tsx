/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  User,
  Fingerprint,
  Phone,
  Activity,
  Heart,
  Weight,
  Thermometer,
  Stethoscope,
  Clock,
  Users,
  Megaphone,
  Printer,
  ChevronRight,
  RefreshCw,
  Sparkles,
  CheckCircle,
  TrendingUp,
  Gauge
} from 'lucide-react';
import { Patient, VitalSigns } from '../types';
import { DEPARTMENTS, DOCTORS } from '../data';

interface OPDRegistrationScreenProps {
  key?: React.Key;
  onRegisterPatient: (patient: Patient) => void;
  existingPatientsCount: number;
}

export default function OPDRegistrationScreen({
  onRegisterPatient,
  existingPatientsCount,
}: OPDRegistrationScreenProps) {
  // Generate random stable mock values or let users enter them
  const [name, setName] = useState('');
  const [age, setAge] = useState('');
  const [gender, setGender] = useState<'Male' | 'Female' | 'Other'>('Male');
  const [mobile, setMobile] = useState('');
  const [address, setAddress] = useState('');

  // Vitals State
  const [bp, setBp] = useState('120/80');
  const [pulse, setPulse] = useState('72');
  const [weight, setWeight] = useState('65');
  const [temp, setTemp] = useState('98.6');

  // Visit Details State
  const [department, setDepartment] = useState('General Medicine');
  
  // Filter doctors based on selected department
  const doctorsInDept = DOCTORS.filter((doc) => doc.dept === department);
  const [doctor, setDoctor] = useState(doctorsInDept[0]?.name || 'Dr. Sarah Jenkins');

  // Payment Sync Status State
  const [paymentStatus, setPaymentStatus] = useState<'PAID' | 'UNPAID'>('UNPAID');
  const [emergencyLevel, setEmergencyLevel] = useState<'Standard' | 'Urgent' | 'Critical'>('Standard');

  // Printing animation state
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [registeredId, setRegisteredId] = useState('');

  // Auto generated OPD code
  const incrementNum = existingPatientsCount + 1;
  const currentOPDNumber = `OPD-2026-${String(incrementNum).padStart(4, '0')}`;

  const handleDepartmentChange = (dept: string) => {
    setDepartment(dept);
    const relatedDocs = DOCTORS.filter((doc) => doc.dept === dept);
    if (relatedDocs.length > 0) {
      setDoctor(relatedDocs[0].name);
    }
  };

  const handleTogglePayment = () => {
    setPaymentStatus((prev) => (prev === 'UNPAID' ? 'PAID' : 'UNPAID'));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      alert('Please enter patient full name.');
      return;
    }
    if (!mobile || mobile.length < 10) {
      alert('Please provide a valid 10-digit mobile number.');
      return;
    }

    setIsSubmitting(true);

    setTimeout(() => {
      // Create new Patient object
      const patientId = `MR-${Math.floor(1000 + Math.random() * 9000)}`;
      
      const newPatient: Patient = {
        id: patientId,
        opdNumber: currentOPDNumber,
        name: name.trim(),
        age: Number(age) || 30,
        gender,
        mobile,
        address: address.trim() || 'Not specified',
        diagnosis: `Admitted under ${department}`,
        department,
        doctor,
        registrationFee: 45.0,
        paymentStatus,
        createdAt: new Date().toISOString(),
        waitMinutes: emergencyLevel === 'Critical' ? 2 : emergencyLevel === 'Urgent' ? 10 : 15,
        queuePosition: `#0${existingPatientsCount + 1} In Line`,
        emergencyLevel,
        vitals: {
          bp: bp || '120/80',
          pulse: Number(pulse) || 72,
          weight: Number(weight) || 65,
          temp: Number(temp) || 98.6,
        },
        visitHistory: [
          {
            id: `v-${Math.random().toString(36).substring(2, 6)}`,
            title: `OPD Consultation - ${doctor}`,
            doctor,
            date: 'May 27, 2026 (Today)',
            notes: `Patient admitted at OPD Desk for initial assessment with emergency score: ${emergencyLevel}.`,
            hasPdf: false,
          },
        ],
        labReports: [],
        prescriptions: [],
      };

      onRegisterPatient(newPatient);
      setRegisteredId(patientId);
      setIsSubmitting(false);
      setShowSuccessModal(true);

      // Clean form lines
      setName('');
      setAge('');
      setMobile('');
      setAddress('');
      setBp('120/80');
      setPulse('72');
      setWeight('65');
      setTemp('98.6');
      setPaymentStatus('UNPAID');
      setEmergencyLevel('Standard');
    }, 1200);
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0 }}
      className="p-4 md:p-8 space-y-6 max-w-7xl mx-auto pb-24"
    >
      {/* OPD Header Banner */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <nav className="flex items-center gap-1.5 text-xs text-brand-on-surface-variant mb-2">
            <span>OPD</span>
            <ChevronRight className="w-3.5 h-3.5 text-brand-outline-variant" />
            <span className="text-brand-primary font-bold">New Registration</span>
          </nav>
          <h2 className="text-2xl md:text-3xl font-bold text-brand-on-surface tracking-tight">
            Outpatient Admission
          </h2>
          <p className="text-xs text-brand-on-surface-variant/85 mt-1">
            Complete the form below to register the patient and generate a medical token.
          </p>
        </div>

        {/* Dynamic OPD Number Counter indicator badge */}
        <div className="bg-brand-primary/10 border border-brand-primary/20 px-5 py-3.5 rounded-2xl flex items-center gap-4 shadow-sm">
          <Fingerprint className="text-brand-primary w-8 h-8" />
          <div>
            <p className="text-[10px] text-brand-primary font-bold uppercase tracking-widest leading-none">
              OPD Number
            </p>
            <p className="text-lg md:text-xl font-bold text-brand-primary mt-1 font-mono">{currentOPDNumber}</p>
          </div>
        </div>
      </div>

      {/* Main Form Bento Grid */}
      <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Column (8 cols): Patient Information Form */}
        <div className="lg:col-span-8 space-y-6">
          
          <section className="bg-brand-surface-lowest rounded-2xl border border-brand-outline-variant/30 p-6 shadow-sm space-y-6">
            <div className="flex items-center gap-2 border-b border-brand-surface-high pb-4">
              <User className="text-brand-primary w-5 h-5" />
              <h3 className="text-sm font-bold text-brand-primary uppercase tracking-wide">
                Patient Personal Details
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              
              {/* Patient Full Name */}
              <div className="space-y-1.5 col-span-1 md:col-span-2">
                <label className="text-xs text-brand-on-surface-variant font-bold block">
                  Patient Full Name *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. John Doe"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full h-12 bg-brand-surface border border-brand-outline-variant rounded-lg focus:border-brand-primary focus:ring-1 focus:ring-brand-primary text-sm px-4 outline-none transition-all"
                />
              </div>

              {/* Age */}
              <div className="space-y-1.5">
                <label className="text-xs text-brand-on-surface-variant font-bold block">
                  Age *
                </label>
                <input
                  type="number"
                  required
                  placeholder="Years"
                  value={age}
                  min={1}
                  max={120}
                  onChange={(e) => setAge(e.target.value)}
                  className="w-full h-12 bg-brand-surface border border-brand-outline-variant rounded-lg focus:border-brand-primary focus:ring-1 focus:ring-brand-primary text-sm px-4 outline-none transition-all"
                />
              </div>

              {/* Gender */}
              <div className="space-y-1.5">
                <label className="text-xs text-brand-on-surface-variant font-bold block">
                  Gender *
                </label>
                <select
                  value={gender}
                  onChange={(e) => setGender(e.target.value as any)}
                  className="w-full h-12 bg-brand-surface border border-brand-outline-variant rounded-lg focus:border-brand-primary focus:ring-1 focus:ring-brand-primary text-sm px-4 outline-none transition-all cursor-pointer"
                >
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              {/* Mobile phone with +91 prepended */}
              <div className="space-y-1.5">
                <label className="text-xs text-brand-on-surface-variant font-bold block">
                  Mobile Number *
                </label>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-brand-on-surface-variant font-semibold text-xs select-none">
                    +91
                  </span>
                  <input
                    type="tel"
                    required
                    maxLength={10}
                    placeholder="10-digit number"
                    value={mobile}
                    onChange={(e) => setMobile(e.target.value.replace(/\D/g, ''))} // digit only filter
                    className="w-full h-12 bg-brand-surface border border-brand-outline-variant rounded-lg focus:border-brand-primary focus:ring-1 focus:ring-brand-primary text-xs pl-12 pr-4 outline-none transition-all"
                  />
                </div>
              </div>

              {/* Emergency triage severity rating */}
              <div className="space-y-1.5">
                <label className="text-xs text-brand-on-surface-variant font-bold block">
                  Emergency Level
                </label>
                <select
                  value={emergencyLevel}
                  onChange={(e) => setEmergencyLevel(e.target.value as any)}
                  className="w-full h-12 bg-brand-surface border border-brand-outline-variant rounded-lg focus:border-brand-primary focus:ring-1 focus:ring-brand-primary text-sm px-4 outline-none transition-all cursor-pointer"
                >
                  <option value="Standard">Standard (Low risk)</option>
                  <option value="Urgent">Urgent (Medium risk)</option>
                  <option value="Critical">Critical (Immediate care)</option>
                </select>
              </div>

              {/* Residential Address */}
              <div className="space-y-1.5 col-span-1 md:col-span-2">
                <label className="text-xs text-brand-on-surface-variant font-bold block">
                  Residential Address
                </label>
                <textarea
                  rows={2}
                  placeholder="Full address details..."
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  className="w-full rounded-lg bg-brand-surface border border-brand-outline-variant focus:border-brand-primary focus:ring-1 focus:ring-brand-primary text-xs p-4 outline-none transition-all resize-none"
                ></textarea>
              </div>
            </div>
          </section>

          {/* Visit Department Selection Details */}
          <section className="bg-brand-surface-lowest rounded-2xl border border-brand-outline-variant/30 p-6 shadow-sm space-y-6">
            <div className="flex items-center gap-2 border-b border-brand-surface-high pb-4">
              <Stethoscope className="text-brand-primary w-5 h-5" />
              <h3 className="text-sm font-bold text-brand-primary uppercase tracking-wide">
                Visit & Consult Details
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {/* Department */}
              <div className="space-y-1.5">
                <label className="text-xs text-brand-on-surface-variant font-bold block">
                  Department Selection
                </label>
                <select
                  value={department}
                  onChange={(e) => handleDepartmentChange(e.target.value)}
                  className="w-full h-12 bg-brand-surface border border-brand-outline-variant rounded-lg focus:border-brand-primary focus:ring-1 focus:ring-brand-primary text-sm px-4 outline-none transition-all cursor-pointer"
                >
                  {DEPARTMENTS.map((dept) => (
                    <option key={dept} value={dept}>
                      {dept}
                    </option>
                  ))}
                </select>
              </div>

              {/* Doctor */}
              <div className="space-y-1.5">
                <label className="text-xs text-brand-on-surface-variant font-bold block">
                  Consulting Physician
                </label>
                <select
                  value={doctor}
                  onChange={(e) => setDoctor(e.target.value)}
                  className="w-full h-12 bg-brand-surface border border-brand-outline-variant rounded-lg focus:border-brand-primary focus:ring-1 focus:ring-brand-primary text-sm px-4 outline-none transition-all cursor-pointer"
                >
                  {doctorsInDept.map((doc) => (
                    <option key={doc.name} value={doc.name}>
                      {doc.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </section>
        </div>

        {/* Right Column (4 cols): Vitals + Fee Confirmation Card */}
        <div className="lg:col-span-4 space-y-6">
          
          {/* Patient Vitals Tracker */}
          <section className="bg-brand-surface-lowest rounded-2xl border border-brand-outline-variant/30 p-6 shadow-sm space-y-5">
            <div className="flex items-center gap-2 border-b border-brand-surface-high pb-4">
              <Activity className="text-brand-secondary w-5 h-5" />
              <h3 className="text-sm font-bold text-brand-secondary uppercase tracking-wide">
                Vital Signs Intake
              </h3>
            </div>

            <div className="space-y-3.5">
              {/* BP */}
              <div className="flex items-center justify-between p-3.5 bg-brand-surface rounded-xl border border-brand-outline-variant/30 shadow-xs">
                <div className="flex items-center gap-2.5">
                  <span className="p-1.5 bg-brand-surface-high text-brand-on-surface-variant rounded-lg">
                    <Gauge className="w-4 h-4" />
                  </span>
                  <span className="text-xs text-brand-on-surface-variant font-bold uppercase tracking-wider">
                    BP (mmHg)
                  </span>
                </div>
                <input
                  type="text"
                  placeholder="120/80"
                  value={bp}
                  onChange={(e) => setBp(e.target.value)}
                  className="w-24 text-right bg-transparent border-none outline-none text-sm font-bold text-brand-on-surface font-mono"
                />
              </div>

              {/* Pulse */}
              <div className="flex items-center justify-between p-3.5 bg-brand-surface rounded-xl border border-brand-outline-variant/30 shadow-xs">
                <div className="flex items-center gap-2.5">
                  <span className="p-1.5 bg-brand-surface-high text-brand-on-surface-variant rounded-lg">
                    <Heart className="w-4 h-4 text-brand-error" />
                  </span>
                  <span className="text-xs text-brand-on-surface-variant font-bold uppercase tracking-wider">
                    Pulse (bpm)
                  </span>
                </div>
                <input
                  type="number"
                  placeholder="72"
                  value={pulse}
                  onChange={(e) => setPulse(e.target.value)}
                  className="w-20 text-right bg-transparent border-none outline-none text-sm font-bold text-brand-on-surface font-mono"
                />
              </div>

              {/* Weight */}
              <div className="flex items-center justify-between p-3.5 bg-brand-surface rounded-xl border border-brand-outline-variant/30 shadow-xs">
                <div className="flex items-center gap-2.5">
                  <span className="p-1.5 bg-brand-surface-high text-brand-on-surface-variant rounded-lg">
                    <Weight className="w-4 h-4 text-brand-secondary" />
                  </span>
                  <span className="text-xs text-brand-on-surface-variant font-bold uppercase tracking-wider">
                    Weight (kg)
                  </span>
                </div>
                <input
                  type="number"
                  placeholder="65"
                  value={weight}
                  onChange={(e) => setWeight(e.target.value)}
                  className="w-20 text-right bg-transparent border-none outline-none text-sm font-bold text-brand-on-surface font-mono"
                />
              </div>

              {/* Temp */}
              <div className="flex items-center justify-between p-3.5 bg-brand-surface rounded-xl border border-brand-outline-variant/30 shadow-xs">
                <div className="flex items-center gap-2.5">
                  <span className="p-1.5 bg-brand-surface-high text-brand-on-surface-variant rounded-lg">
                    <Thermometer className="w-4 h-4 text-orange-600" />
                  </span>
                  <span className="text-xs text-brand-on-surface-variant font-bold uppercase tracking-wider">
                    Temp (°F)
                  </span>
                </div>
                <input
                  type="number"
                  step={0.1}
                  placeholder="98.6"
                  value={temp}
                  onChange={(e) => setTemp(e.target.value)}
                  className="w-20 text-right bg-transparent border-none outline-none text-sm font-bold text-brand-on-surface font-mono"
                />
              </div>
            </div>
          </section>

          {/* Payment Fees and Print Token Card */}
          <section className="bg-brand-primary text-white rounded-2xl p-6 shadow-lg flex flex-col justify-between space-y-7 hover:shadow-xl transition-shadow border border-white/10">
            <div>
              <h3 className="text-[10px] font-bold uppercase tracking-widest opacity-80 mb-4 text-white">
                Payment Summary
              </h3>
              
              <div className="space-y-4">
                <div className="flex justify-between items-center border-b border-white/20 pb-4">
                  <span className="text-xs font-semibold">Registration Fee</span>
                  <span className="text-xl font-bold font-mono">$45.00</span>
                </div>
                
                <div className="flex justify-between items-center">
                  <span className="text-xs font-semibold">Billing Status</span>
                  
                  {/* Sync status interactive click option */}
                  <button
                    type="button"
                    onClick={handleTogglePayment}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full cursor-pointer text-[10px] font-bold border outline-none shadow-xs active:scale-95 transition-all ${
                      paymentStatus === 'PAID'
                        ? 'bg-green-500 border-green-400 text-white'
                        : 'bg-white/10 hover:bg-white/20 border-white/20 text-white'
                    }`}
                  >
                    <span>{paymentStatus}</span>
                    <RefreshCw className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-white text-brand-primary font-bold py-3.5 rounded-xl flex items-center justify-center gap-2 hover:bg-brand-surface transition-all active:scale-[0.98] cursor-pointer shadow-md text-xs"
              >
                {isSubmitting ? (
                  <>
                    <RefreshCw className="w-4 h-4 animate-spin text-brand-primary" />
                    <span>PRINTING MEDICAL TOKEN...</span>
                  </>
                ) : (
                  <>
                    <Printer className="w-4 h-4 text-brand-primary" />
                    <span>GENERATE TOKEN &amp; PRINT</span>
                  </>
                )}
              </button>
              
              <button
                type="button"
                onClick={() => {
                  setName('');
                  setMobile('');
                  setAddress('');
                }}
                className="w-full bg-brand-primary-container text-brand-primary-light text-xs font-semibold py-3 rounded-xl hover:bg-white/10 hover:text-white transition-all outline-none"
              >
                CANCEL &amp; RESET
              </button>
            </div>
          </section>
        </div>
      </form>

      {/* Secondary Information Cards Bottom Section */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-5">
        
        {/* Wait */}
        <div className="bg-brand-surface-low border border-brand-outline-variant/30 p-4 rounded-xl flex items-center gap-4">
          <span className="p-3 bg-brand-surface-lowest text-brand-primary rounded-xl shrink-0">
            <Clock className="w-5 h-5" />
          </span>
          <div>
            <p className="text-[10px] text-brand-on-surface-variant font-bold uppercase leading-none">
              Estimated Wait
            </p>
            <p className="text-sm font-bold text-brand-on-surface mt-1.5">
              ~ {emergencyLevel === 'Critical' ? '2 Mins' : emergencyLevel === 'Urgent' ? '10 Mins' : '15 Mins'}
            </p>
          </div>
        </div>

        {/* Position */}
        <div className="bg-brand-surface-low border border-brand-outline-variant/30 p-4 rounded-xl flex items-center gap-4">
          <span className="p-3 bg-brand-surface-lowest text-brand-secondary rounded-xl shrink-0">
            <Users className="w-5 h-5" />
          </span>
          <div>
            <p className="text-[10px] text-brand-on-surface-variant font-bold uppercase leading-none">
              Queue Position
            </p>
            <p className="text-sm font-bold text-brand-on-surface mt-1.5">
              #{existingPatientsCount + 1} In Line
            </p>
          </div>
        </div>

        {/* Level */}
        <div className="bg-brand-surface-low border border-brand-outline-variant/30 p-4 rounded-xl flex items-center gap-4">
          <span className="p-3 bg-brand-surface-lowest text-brand-error rounded-xl shrink-0">
            <Megaphone className={`w-5 h-5 ${emergencyLevel !== 'Standard' ? 'animate-bounce text-brand-error' : ''}`} />
          </span>
          <div>
            <p className="text-[10px] text-brand-on-surface-variant font-bold uppercase leading-none">
              Emergency Level
            </p>
            <p className="text-sm font-bold text-brand-on-surface mt-1.5">
              {emergencyLevel} Assessment
            </p>
          </div>
        </div>
      </section>

      {/* SUCCESS MODAL FOR DEMONSTRATION PRINTING */}
      <AnimatePresence>
        {showSuccessModal && (
          <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4 bg-brand-on-surface/50 backdrop-blur-xs">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-brand-surface-lowest max-w-md w-full rounded-2xl p-6 shadow-2xl border border-brand-outline-variant/30 text-center space-y-4"
            >
              <div className="w-12 h-12 bg-green-150 text-green-600 rounded-full flex items-center justify-center mx-auto">
                <CheckCircle className="w-8 h-8" />
              </div>
              
              <div className="space-y-1">
                <h3 className="text-lg font-bold text-brand-primary uppercase tracking-wide">
                  Medical Record Registered!
                </h3>
                <p className="text-xs text-brand-on-surface-variant">
                  Consultation admission token issued and routed to active practitioner.
                </p>
              </div>

              {/* Patient Badge summary */}
              <div className="bg-brand-surface-low p-4 rounded-xl border border-brand-outline-variant/20 text-left font-mono text-[11px] space-y-1 bg-gradient-to-r from-brand-surface-low to-brand-surface-lowest">
                <div><span className="font-bold">ID:</span> {registeredId}</div>
                <div><span className="font-bold">OPD:</span> {currentOPDNumber}</div>
                <div><span className="font-bold">DEPT:</span> {department}</div>
                <div><span className="font-bold">PRACTITIONER:</span> {doctor}</div>
                <div><span className="font-bold">BILLING </span> {paymentStatus} (₹45.00)</div>
              </div>

              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => setShowSuccessModal(false)}
                  className="w-full bg-brand-primary text-white py-3 rounded-lg font-bold hover:bg-brand-primary-container transition-colors text-xs cursor-pointer shadow"
                >
                  DISMISS &amp; CONTINUE
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
