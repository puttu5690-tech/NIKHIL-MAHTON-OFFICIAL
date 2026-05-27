/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Patient, RecentActivity } from './types';

export const DEPARTMENTS = [
  'General Medicine',
  'Cardiac Care',
  'Orthopedics',
  'Pediatrics',
  'Neurology',
  'Dermatology',
];

export const DOCTORS = [
  { name: 'Dr. SANDEEP BHARDWAJ', dept: 'General Medicine' },
  { name: 'Dr. GIRJA SHANKAR', dept: 'Cardiac Care' },
  { name: 'Dr. ANURAG SINGH', dept: 'Orthopedics' },
  { name: 'Dr. MEGHA LAD', dept: 'General Medicine' },
  { name: 'Dr. NITISH KUMAR', dept: 'Pediatrics' },
  { name: 'Dr. R.R.RAMAN', dept: 'Neurology' },
];

export const INITIAL_PATIENTS: Patient[] = [
  {
    id: 'MR-7721',
    opdNumber: 'OPD-2026-0001',
    name: 'Aman Singh',
    age: 32,
    gender: 'Male',
    mobile: '9876543210',
    address: 'Flat 402, Golden Heights, Civil Lines',
    diagnosis: 'E11 - Type 2 Diabetes',
    department: 'General Medicine',
    doctor: 'Dr. John Kapoor',
    registrationFee: 45.0,
    paymentStatus: 'UNPAID',
    createdAt: '2026-05-27T10:12:00Z',
    waitMinutes: 15,
    queuePosition: '#08 In Line',
    emergencyLevel: 'Standard',
    vitals: {
      bp: '120/80',
      pulse: 72,
      weight: 65,
      temp: 98.6,
    },
    visitHistory: [
      {
        id: 'v1',
        title: 'OPD Consultation - Dr. John Kapoor',
        doctor: 'Dr. John Kapoor',
        date: 'Oct 12, 2023',
        notes: 'Patient complained of frequent thirst and blurred vision. Sugar levels checked. Adjusted metformin dosage.',
        hasPdf: true,
        pdfName: 'Clinical Summary.pdf',
      },
      {
        id: 'v2',
        title: 'Routine General Wellness Consultation',
        doctor: 'Dr. Sarah Jenkins',
        date: 'Aug 12, 2023',
        notes: 'General checkup. Patient recommended to exercise regularly and reduce carb intake.',
        hasPdf: false,
      },
    ],
    labReports: [
      {
        id: 'r1',
        title: 'Comprehensive Lab Panel',
        date: 'Sep 05, 2023',
        results: [
          { name: 'CBC (WBC)', value: '7.2 K/uL' },
          { name: 'LFT (ALT)', value: '32 U/L' },
          { name: 'HbA1c', value: '8.4%', isHigh: true },
        ],
      },
    ],
    prescriptions: [
      {
        id: 'p1',
        date: 'Aug 12, 2023',
        medications: ['Metformin 500mg (1-0-1)', 'Atorvastatin 10mg (0-0-1)'],
      },
    ],
  },
  {
    id: 'MR-8102',
    opdNumber: 'OPD-2026-0002',
    name: 'Priya Sharma',
    age: 45,
    gender: 'Female',
    mobile: '9812345678',
    address: '15/3 Sector 4, RK Puram',
    diagnosis: 'I10 - Hypertension',
    department: 'Cardiac Care',
    doctor: 'Dr. Marcus Thorne',
    registrationFee: 45.0,
    paymentStatus: 'PAID',
    createdAt: '2026-05-27T08:30:00Z',
    waitMinutes: 10,
    queuePosition: '#03 In Line',
    emergencyLevel: 'Standard',
    vitals: {
      bp: '145/95',
      pulse: 88,
      weight: 72,
      temp: 98.4,
    },
    visitHistory: [
      {
        id: 'pv1',
        title: 'Hypertension Follow-up',
        doctor: 'Dr. Marcus Thorne',
        date: 'Sep 28, 2023',
        notes: 'Blood pressure elevated. Initiated amlodipine 5mg holding previous beta-blocker.',
        hasPdf: true,
        pdfName: 'Cardiology Report.pdf',
      },
    ],
    labReports: [
      {
        id: 'pr1',
        title: 'Lipid Profile',
        date: 'Sep 27, 2023',
        results: [
          { name: 'Total Cholesterol', value: '240 mg/dL', isHigh: true },
          { name: 'Triglycerides', value: '155 mg/dL' },
          { name: 'HDL', value: '45 mg/dL' },
        ],
      },
    ],
    prescriptions: [
      {
        id: 'pp1',
        date: 'Sep 28, 2023',
        medications: ['Amlodipine 5mg (0-1-0)', 'Aspirin 75mg (1-0-0)'],
      },
    ],
  },
  {
    id: 'MR-9004',
    opdNumber: 'OPD-2026-0003',
    name: 'Rahul Verma',
    age: 29,
    gender: 'Male',
    mobile: '9944332211',
    address: 'B-24, Green Park Extension',
    diagnosis: 'J45 - Asthma',
    department: 'General Medicine',
    doctor: 'Dr. Sarah Jenkins',
    registrationFee: 45.0,
    paymentStatus: 'PAID',
    createdAt: '2026-05-26T14:15:00Z',
    waitMinutes: 30,
    queuePosition: '#12 In Line',
    emergencyLevel: 'Urgent',
    vitals: {
      bp: '118/76',
      pulse: 82,
      weight: 70,
      temp: 99.1,
    },
    visitHistory: [
      {
        id: 'rv1',
        title: 'Acute Asthma consultation',
        doctor: 'Dr. Sarah Jenkins',
        date: 'Sep 15, 2023',
        notes: 'Complained of moderate wheezing and dry cough especially at night. Albuterol inhaler prescribed.',
        hasPdf: false,
      },
    ],
    labReports: [],
    prescriptions: [
      {
        id: 'rp1',
        date: 'Sep 15, 2023',
        medications: ['Albuterol Inhaler (As needed)', 'Montelukast 10mg (0-0-1)'],
      },
    ],
  },
  {
    id: 'MR-2231',
    opdNumber: 'OPD-2026-0004',
    name: 'Sanya Gupta',
    age: 58,
    gender: 'Female',
    mobile: '9654987321',
    address: 'C-7, Vasant Kunj',
    diagnosis: 'M17 - Osteoarthritis',
    department: 'Orthopedics',
    doctor: 'Dr. Elena Rodriguez',
    registrationFee: 45.0,
    paymentStatus: 'PAID',
    createdAt: '2026-05-25T11:45:00Z',
    waitMinutes: 5,
    queuePosition: '#01 In Line',
    emergencyLevel: 'Standard',
    vitals: {
      bp: '122/82',
      pulse: 68,
      weight: 58,
      temp: 98.2,
    },
    visitHistory: [
      {
        id: 'sv1',
        title: 'Knee Pain Consultation',
        doctor: 'Dr. Elena Rodriguez',
        date: 'Aug 30, 2023',
        notes: 'Bilateral knee pain. X-ray shows moderate joint space narrowing. Prescribed physiotherapy and NSAID.',
        hasPdf: true,
        pdfName: 'Knee_XRay_Report.pdf',
      },
    ],
    labReports: [],
    prescriptions: [
      {
        id: 'sp1',
        date: 'Aug 30, 2023',
        medications: ['Naproxen 500mg (1-0-1)', 'Glucosamine Supplement (1-0-0)'],
      },
    ],
  },
];

export const INITIAL_ACTIVITIES: RecentActivity[] = [
  {
    id: 'act1',
    type: 'opd',
    title: 'New OPD Patient: Rahul Kumar',
    subtitle: 'General Physician • 10:24 AM',
    timeAgo: '2m ago',
  },
  {
    id: 'act2',
    type: 'lab',
    title: 'Lab Report Ready: Sita Devi',
    subtitle: 'Blood Work • 09:15 AM',
    timeAgo: '1h ago',
  },
  {
    id: 'act3',
    type: 'billing',
    title: 'Billing Receipt Issued: Dev Anand',
    subtitle: 'OPD registration • $45.00 PAID',
    timeAgo: '2h ago',
  },
  {
    id: 'act4',
    type: 'opd',
    title: 'OPD Registration: Priyanka Sen',
    subtitle: 'Cardiac Care • 08:32 AM',
    timeAgo: '3h ago',
  },
];
