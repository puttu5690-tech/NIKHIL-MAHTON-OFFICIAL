/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type UserRole =
  | 'admin'
  | 'doctor'
  | 'receptionist'
  | 'lab'
  | 'ot'
  | 'mrd'
  | 'accountant';

export interface User {
  id: string;
  name: string;
  role: UserRole;
  staffId: string;
}

export interface VitalSigns {
  bp: string;
  pulse: number;
  weight: number;
  temp: number;
}

export interface VisitHistoryItem {
  id: string;
  title: string;
  doctor: string;
  date: string;
  notes: string;
  hasPdf: boolean;
  pdfName?: string;
}

export interface LabReportValue {
  name: string;
  value: string;
  isHigh?: boolean;
}

export interface LabReport {
  id: string;
  title: string;
  date: string;
  results: LabReportValue[];
}

export interface Prescription {
  id: string;
  date: string;
  medications: string[];
}

export interface Patient {
  id: string;
  opdNumber: string;
  name: string;
  age: number;
  gender: 'Male' | 'Female' | 'Other';
  mobile: string;
  address: string;
  diagnosis: string;
  department: string;
  doctor: string;
  registrationFee: number;
  paymentStatus: 'PAID' | 'UNPAID';
  createdAt: string;
  waitMinutes: number;
  queuePosition: string;
  emergencyLevel: 'Standard' | 'Urgent' | 'Critical';
  vitals: VitalSigns;
  visitHistory: VisitHistoryItem[];
  labReports: LabReport[];
  prescriptions: Prescription[];
}

export interface RecentActivity {
  id: string;
  type: 'opd' | 'lab' | 'billing' | 'ot';
  title: string;
  subtitle: string;
  timeAgo: string;
}
