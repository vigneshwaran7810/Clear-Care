(function () {
      'use strict';

      /* =========================================================
       * 1. Multi-Hospital Network Registry & Per-Hospital Config
       * ======================================================= */
      const STORAGE_PREFIX = 'clearcare_tn_v7_';
      const SESSION_KEY = 'clearcare_tn_session_v7';
      const THEME_KEY = 'clearcare_theme_v5';
      const MIN_PER_TURN = 8;
      const REGISTRATION_DEPOSIT = 500;

      const HOSPITALS = {
        'gh-covai': {
          id: 'gh-covai',
          name: 'Government Hospital Covai',
          city: 'Coimbatore',
          wing: 'Coimbatore Medical College Hospital (CMCH)',
          address: 'Trichy Road, Gopalapuram, Coimbatore — 641018',
          prefix: 'CV',
          initialServing: 10,
          nextTicketSeq: 15,
          nextRegSeq: 3001,
          nextBillSeq: 2,
          mapLabels: {
            corridor: 'CMCH OP WING CORRIDOR',
            labTitle: 'CMCH Diagnostics Lab',
            labSub: 'Room 105 • Blood & ECG',
            waitTitle: 'Covai OP Waiting Zone',
            entrance: 'Trichy Rd Entrance',
            w1Title: 'General Medical Ward (Covai)',
            w2Title: 'Memory & Assisted Care',
            w3Title: 'CMCH OP Waiting & Lobby'
          },
          departments: {
            pediatrics: { label: 'Pediatrics', doctor: 'Dr. Kavitha Subramanian', room: 'Room 202', mapSlot: 'r1' },
            general: { label: 'General Medicine', doctor: 'Dr. Senthil Kumar', room: 'Room 204', mapSlot: 'r2' },
            cardiology: { label: 'Cardiology', doctor: 'Dr. Anitha Velumani', room: 'Room 208', mapSlot: 'r3' },
            orthopedics: { label: 'Orthopedics', doctor: 'Dr. Rajeshwaran N', room: 'Room 210', mapSlot: 'r4' }
          },
          initialPatients: {
            'CV-1042': {
              id: 'CV-1042',
              name: 'Karthikeyan Natarajan',
              age: 34,
              gender: 'Male',
              phone: '+91 98422 11042',
              deptKey: 'general',
              deptLabel: 'General Medicine',
              doctor: 'Dr. Senthil Kumar',
              room: 'Room 204',
              ticketNum: 14,
              isNew: false,
              safetyWatch: false,
              emergencyNotes: 'No known drug allergies',
              registeredAt: 'Nov 24, 2026',
              registrationDeposit: 500,
              depositMethod: 'UPI (GPay / PhonePe / Paytm)',
              depositTxnRef: 'DEP-CV-104201',
              checkupCompleted: false,
              bills: [],
              reports: [
                {
                  id: 'rep_cv_1',
                  title: 'Complete Blood Count (CBC)',
                  category: 'Lab',
                  date: 'Nov 24, 2026',
                  doctor: 'Dr. Senthil Kumar',
                  status: 'Normal',
                  summary: 'All hematology values are within healthy reference ranges.',
                  rows: [
                    { param: 'Hemoglobin', val: '14.2 g/dL', range: '13.5–17.5 g/dL', flag: 'Normal' },
                    { param: 'WBC Count', val: '6,800 /µL', range: '4,500–11,000 /µL', flag: 'Normal' },
                    { param: 'Platelets', val: '245,000 /µL', range: '150,000–450,000 /µL', flag: 'Normal' }
                  ],
                  notes: 'Routine blood work looks reassuring. Stay hydrated and continue regular diet.'
                }
              ]
            },
            'CV-2088': {
              id: 'CV-2088',
              name: 'Muruganandam Pillai',
              age: 58,
              gender: 'Male',
              phone: '+91 98422 82088',
              deptKey: 'cardiology',
              deptLabel: 'Cardiology',
              doctor: 'Dr. Anitha Velumani',
              room: 'Room 208',
              ticketNum: 9,
              isNew: false,
              safetyWatch: false,
              emergencyNotes: 'Contact: Lakshmi (98422 82089)',
              registeredAt: 'Nov 20, 2026',
              registrationDeposit: 500,
              depositMethod: 'UPI (GPay / PhonePe / Paytm)',
              depositTxnRef: 'DEP-CV-208802',
              checkupCompleted: true,
              checkupCompletedAt: '10:12',
              bills: [
                {
                  billNo: 'BILL-CV-2026-001',
                  date: 'Nov 25, 2026, 10:15 AM',
                  hospitalName: 'Government Hospital Covai',
                  hospitalWing: 'Coimbatore Medical College Hospital (CMCH)',
                  hospitalAddress: 'Trichy Road, Gopalapuram, Coimbatore — 641018',
                  patientId: 'CV-2088',
                  patientName: 'Muruganandam Pillai',
                  ticket: 'CV-09',
                  deptLabel: 'Cardiology',
                  doctor: 'Dr. Anitha Velumani',
                  items: [
                    { desc: 'OP Consultation Fee', note: 'Cardiology Outpatient Review', amount: 150 },
                    { desc: 'Diagnostic / Lab Tests', note: '12-Lead ECG & Lipid Profile', amount: 420 },
                    { desc: 'Pharmacy Medicines', note: '14-day cardiac care pack', amount: 200 }
                  ],
                  subtotal: 770,
                  subsidyApplied: false,
                  subsidyAmount: 0,
                  depositPaid: 500,
                  depositDeducted: 500,
                  depositTxnRef: 'DEP-CV-208802',
                  refundAmount: 0,
                  netTotal: 270,
                  status: 'Unpaid',
                  paymentMethod: '',
                  txnRef: ''
                }
              ],
              reports: [
                {
                  id: 'rep_cv_2',
                  title: '12-Lead Resting ECG & Lipid Review',
                  category: 'Imaging',
                  date: 'Nov 25, 2026',
                  doctor: 'Dr. Anitha Velumani',
                  status: 'Review Ready',
                  summary: 'Normal sinus rhythm; mild LDL elevation managed with diet and statin.',
                  rows: [
                    { param: 'Heart Rate', val: '74 bpm', range: '60–100 bpm', flag: 'Normal' },
                    { param: 'LDL Cholesterol', val: '138 mg/dL', range: '< 100 mg/dL', flag: 'Borderline' }
                  ],
                  notes: 'Continue prescribed evening medication and return in 4 weeks.'
                }
              ]
            }
          },
          initialTracked: [
            { id: 'ADM-CV-01', name: 'Meenakshi Sundaram (74F)', room: 'Bed 12 • Medical Ward', zone: 'General Medical Ward', x: 118, y: 112, status: 'Safe', alertType: null, dispatched: false, homeX: 118, homeY: 112 },
            { id: 'ADM-CV-02', name: 'Ramasamy Gounder (81M)', room: 'Bed 04 • Memory Wing', zone: 'Memory & Assisted Care', x: 458, y: 116, status: 'Safe', alertType: null, dispatched: false, homeX: 458, homeY: 116 }
          ]
        },

        'gh-madurai': {
          id: 'gh-madurai',
          name: 'Government Hospital Madurai',
          city: 'Madurai',
          wing: 'Government Rajaji Hospital (GRH)',
          address: 'Panagal Road, Alwarpuram, Madurai — 625020',
          prefix: 'MD',
          initialServing: 6,
          nextTicketSeq: 12,
          nextRegSeq: 3001,
          nextBillSeq: 2,
          mapLabels: {
            corridor: 'GRH MAIN OP CORRIDOR',
            labTitle: 'GRH Central Lab',
            labSub: 'Room 105 • Pathology',
            waitTitle: 'Madurai OP Waiting Zone',
            entrance: 'Panagal Rd Entrance',
            w1Title: 'General Ward (Madurai)',
            w2Title: 'Assisted Geriatric Wing',
            w3Title: 'GRH OP Waiting & Lobby'
          },
          departments: {
            pediatrics: { label: 'Pediatrics', doctor: 'Dr. Meenakshi Devi', room: 'Room 202', mapSlot: 'r1' },
            general: { label: 'General Medicine', doctor: 'Dr. Pandian Muthu', room: 'Room 204', mapSlot: 'r2' },
            cardiology: { label: 'Cardiology', doctor: 'Dr. Selvamani R', room: 'Room 208', mapSlot: 'r3' },
            orthopedics: { label: 'Orthopedics', doctor: 'Dr. Karthik Raja', room: 'Room 210', mapSlot: 'r4' }
          },
          initialPatients: {
            'MD-3015': {
              id: 'MD-3015',
              name: 'Anandhi Velmurugan',
              age: 29,
              gender: 'Female',
              phone: '+91 98430 33015',
              deptKey: 'orthopedics',
              deptLabel: 'Orthopedics',
              doctor: 'Dr. Karthik Raja',
              room: 'Room 210',
              ticketNum: 10,
              isNew: false,
              safetyWatch: false,
              emergencyNotes: 'Right ankle sprain follow-up',
              registeredAt: 'Nov 23, 2026',
              registrationDeposit: 500,
              depositMethod: 'UPI (GPay / PhonePe / Paytm)',
              depositTxnRef: 'DEP-MD-301501',
              checkupCompleted: false,
              bills: [],
              reports: [
                {
                  id: 'rep_md_1',
                  title: 'Right Ankle X-Ray (AP & Lateral)',
                  category: 'Imaging',
                  date: 'Nov 23, 2026',
                  doctor: 'Dr. Karthik Raja',
                  status: 'Normal',
                  summary: 'No fracture line seen; mild soft-tissue swelling around lateral malleolus.',
                  rows: [
                    { param: 'Bone Alignment', val: 'Intact', range: 'Normal', flag: 'Normal' },
                    { param: 'Soft Tissue', val: 'Mild edema', range: 'Expected post-sprain', flag: 'Healing' }
                  ],
                  notes: 'Continue crepe bandage and ice pack for 5 days.'
                }
              ]
            },
            'MD-3092': {
              id: 'MD-3092',
              name: 'Valliappan Chettiar',
              age: 62,
              gender: 'Male',
              phone: '+91 98430 93092',
              deptKey: 'general',
              deptLabel: 'General Medicine',
              doctor: 'Dr. Pandian Muthu',
              room: 'Room 204',
              ticketNum: 5,
              isNew: false,
              safetyWatch: false,
              emergencyNotes: 'Type 2 Diabetes routine check',
              registeredAt: 'Nov 19, 2026',
              registrationDeposit: 500,
              depositMethod: 'UPI (GPay / PhonePe / Paytm)',
              depositTxnRef: 'DEP-MD-309202',
              checkupCompleted: true,
              checkupCompletedAt: '09:35',
              bills: [
                {
                  billNo: 'BILL-MD-2026-001',
                  date: 'Nov 25, 2026, 09:40 AM',
                  hospitalName: 'Government Hospital Madurai',
                  hospitalWing: 'Government Rajaji Hospital',
                  hospitalAddress: 'Panagal Road, Alwarpuram, Madurai — 625020',
                  patientId: 'MD-3092',
                  patientName: 'Valliappan Chettiar',
                  ticket: 'MD-05',
                  deptLabel: 'General Medicine',
                  doctor: 'Dr. Pandian Muthu',
                  items: [
                    { desc: 'OP Consultation Fee', note: 'General Medicine Review', amount: 150 },
                    { desc: 'Diagnostic / Lab Tests', note: 'Fasting Glucose & HbA1c', amount: 280 },
                    { desc: 'Pharmacy Medicines', note: '30-day Metformin supply', amount: 170 }
                  ],
                  subtotal: 600,
                  subsidyApplied: true,
                  subsidyAmount: 600,
                  depositPaid: 500,
                  depositDeducted: 0,
                  depositTxnRef: 'DEP-MD-309202',
                  refundAmount: 500,
                  netTotal: 0,
                  status: 'Settled (Govt Scheme)',
                  paymentMethod: 'TN Govt / CMCHIS Scheme',
                  txnRef: 'CMCHIS-MD-40921'
                }
              ],
              reports: [
                {
                  id: 'rep_md_2',
                  title: 'Fasting Blood Glucose & HbA1c',
                  category: 'Lab',
                  date: 'Nov 25, 2026',
                  doctor: 'Dr. Pandian Muthu',
                  status: 'Normal',
                  summary: 'Glycemic control has improved compared to previous visit.',
                  rows: [
                    { param: 'Fasting Glucose', val: '112 mg/dL', range: '70–125 mg/dL', flag: 'Normal' },
                    { param: 'HbA1c', val: '6.6 %', range: '< 7.0 % target', flag: 'Good Control' }
                  ],
                  notes: 'Maintain morning walk and current dosage.'
                }
              ]
            }
          },
          initialTracked: [
            { id: 'ADM-MD-01', name: 'Muthulakshmi Ammal (78F)', room: 'Bed 08 • Medical Ward', zone: 'General Ward (Madurai)', x: 132, y: 120, status: 'Safe', alertType: null, dispatched: false, homeX: 132, homeY: 120 },
            { id: 'ADM-MD-02', name: 'Alagarsamy Thevar (76M)', room: 'Bed 03 • Assisted Wing', zone: 'Assisted Geriatric Wing', x: 465, y: 112, status: 'Safe', alertType: null, dispatched: false, homeX: 465, homeY: 112 }
          ]
        },

        'gh-chennai': {
          id: 'gh-chennai',
          name: 'Government Hospital Chennai',
          city: 'Chennai',
          wing: 'Rajiv Gandhi Govt General Hospital (RGGGH)',
          address: 'EVR Periyar Salai, Park Town, Chennai — 600003',
          prefix: 'CH',
          initialServing: 18,
          nextTicketSeq: 24,
          nextRegSeq: 3001,
          nextBillSeq: 2,
          mapLabels: {
            corridor: 'RGGGH TOWER CORRIDOR',
            labTitle: 'RGGGH Diagnostics Lab',
            labSub: 'Room 105 • Biochemistry',
            waitTitle: 'Chennai OP Waiting Zone',
            entrance: 'Park Town Entrance',
            w1Title: 'General Medical Ward (Chennai)',
            w2Title: 'Senior Care & Memory Wing',
            w3Title: 'RGGGH OP Waiting & Lobby'
          },
          departments: {
            pediatrics: { label: 'Pediatrics', doctor: 'Dr. Lakshmi Narayanan', room: 'Room 202', mapSlot: 'r1' },
            general: { label: 'General Medicine', doctor: 'Dr. Arvind Krishnan', room: 'Room 204', mapSlot: 'r2' },
            cardiology: { label: 'Cardiology', doctor: 'Dr. Meera Srinivasan', room: 'Room 208', mapSlot: 'r3' },
            orthopedics: { label: 'Orthopedics', doctor: 'Dr. Vigneshwar S', room: 'Room 210', mapSlot: 'r4' }
          },
          initialPatients: {
            'CH-4011': {
              id: 'CH-4011',
              name: 'Divya Bharathi S',
              age: 31,
              gender: 'Female',
              phone: '+91 98401 44011',
              deptKey: 'general',
              deptLabel: 'General Medicine',
              doctor: 'Dr. Arvind Krishnan',
              room: 'Room 204',
              ticketNum: 22,
              isNew: false,
              safetyWatch: false,
              emergencyNotes: 'Thyroid profile review',
              registeredAt: 'Nov 24, 2026',
              registrationDeposit: 500,
              depositMethod: 'Debit / Credit Card',
              depositTxnRef: 'DEP-CH-401101',
              checkupCompleted: false,
              bills: [],
              reports: [
                {
                  id: 'rep_ch_1',
                  title: 'Thyroid Function Panel (TSH, T3, T4)',
                  category: 'Lab',
                  date: 'Nov 24, 2026',
                  doctor: 'Dr. Arvind Krishnan',
                  status: 'Normal',
                  summary: 'Thyroid hormone levels are well balanced.',
                  rows: [
                    { param: 'TSH', val: '2.4 mIU/L', range: '0.4–4.0 mIU/L', flag: 'Normal' },
                    { param: 'Free T4', val: '1.2 ng/dL', range: '0.8–1.8 ng/dL', flag: 'Normal' }
                  ],
                  notes: 'Continue morning tablet on an empty stomach.'
                }
              ]
            },
            'CH-4075': {
              id: 'CH-4075',
              name: 'Balasubramanian K',
              age: 66,
              gender: 'Male',
              phone: '+91 98401 74075',
              deptKey: 'cardiology',
              deptLabel: 'Cardiology',
              doctor: 'Dr. Meera Srinivasan',
              room: 'Room 208',
              ticketNum: 17,
              isNew: false,
              safetyWatch: false,
              emergencyNotes: 'Hypertension follow-up',
              registeredAt: 'Nov 21, 2026',
              registrationDeposit: 500,
              depositMethod: 'UPI (GPay / PhonePe / Paytm)',
              depositTxnRef: 'DEP-CH-407502',
              checkupCompleted: true,
              checkupCompletedAt: '11:00',
              bills: [
                {
                  billNo: 'BILL-CH-2026-001',
                  date: 'Nov 25, 2026, 11:05 AM',
                  hospitalName: 'Government Hospital Chennai',
                  hospitalWing: 'Rajiv Gandhi Govt General Hospital',
                  hospitalAddress: 'EVR Periyar Salai, Park Town, Chennai — 600003',
                  patientId: 'CH-4075',
                  patientName: 'Balasubramanian K',
                  ticket: 'CH-17',
                  deptLabel: 'Cardiology',
                  doctor: 'Dr. Meera Srinivasan',
                  items: [
                    { desc: 'OP Consultation Fee', note: 'Cardiology OP', amount: 150 },
                    { desc: 'Diagnostic / Lab Tests', note: 'Echocardiogram Review', amount: 350 },
                    { desc: 'Pharmacy Medicines', note: 'BP maintenance pack', amount: 150 }
                  ],
                  subtotal: 650,
                  subsidyApplied: true,
                  subsidyAmount: 650,
                  depositPaid: 500,
                  depositDeducted: 0,
                  depositTxnRef: 'DEP-CH-407502',
                  refundAmount: 500,
                  netTotal: 0,
                  status: 'Settled (Govt Scheme)',
                  paymentMethod: 'TN Govt / CMCHIS Scheme',
                  txnRef: 'CMCHIS-CH-77310'
                }
              ],
              reports: [
                {
                  id: 'rep_ch_2',
                  title: 'Echocardiogram & BP Summary',
                  category: 'Imaging',
                  date: 'Nov 25, 2026',
                  doctor: 'Dr. Meera Srinivasan',
                  status: 'Normal',
                  summary: 'Preserved ejection fraction (62%) and stable blood pressure.',
                  rows: [
                    { param: 'LVEF', val: '62%', range: '55–70%', flag: 'Normal' },
                    { param: 'Blood Pressure', val: '126/78 mmHg', range: '< 130/80 mmHg', flag: 'Controlled' }
                  ],
                  notes: 'Excellent response to medication. Next check in 2 months.'
                }
              ]
            }
          },
          initialTracked: [
            { id: 'ADM-CH-01', name: 'Saraswathi Venkat (79F)', room: 'Bed 21 • Medical Ward', zone: 'General Medical Ward (Chennai)', x: 124, y: 118, status: 'Safe', alertType: null, dispatched: false, homeX: 124, homeY: 118 },
            { id: 'ADM-CH-02', name: 'Natarajan Iyer (83M)', room: 'Bed 06 • Senior Care', zone: 'Senior Care & Memory Wing', x: 452, y: 118, status: 'Safe', alertType: null, dispatched: false, homeX: 452, homeY: 118 }
          ]
        },

        'gh-trichy': {
          id: 'gh-trichy',
          name: 'Government Hospital Trichy',
          city: 'Tiruchirappalli',
          wing: 'Mahatma Gandhi Memorial Govt Hospital (MGMGH)',
          address: 'EVR Rd, Puthur, Tiruchirappalli — 620017',
          prefix: 'TR',
          initialServing: 4,
          nextTicketSeq: 9,
          nextRegSeq: 3001,
          nextBillSeq: 2,
          mapLabels: {
            corridor: 'MGMGH OP CORRIDOR',
            labTitle: 'MGMGH Diagnostics Lab',
            labSub: 'Room 105 • Clinical Lab',
            waitTitle: 'Trichy OP Waiting Zone',
            entrance: 'Puthur Main Gate',
            w1Title: 'General Ward (Trichy)',
            w2Title: 'Assisted Care Wing',
            w3Title: 'MGMGH OP Waiting & Lobby'
          },
          departments: {
            pediatrics: { label: 'Pediatrics', doctor: 'Dr. Revathi Mohan', room: 'Room 202', mapSlot: 'r1' },
            general: { label: 'General Medicine', doctor: 'Dr. Senthilnathan R', room: 'Room 204', mapSlot: 'r2' },
            cardiology: { label: 'Cardiology', doctor: 'Dr. Prabakaran V', room: 'Room 208', mapSlot: 'r3' },
            orthopedics: { label: 'Orthopedics', doctor: 'Dr. Deepa Sundar', room: 'Room 210', mapSlot: 'r4' }
          },
          initialPatients: {
            'TR-5020': {
              id: 'TR-5020',
              name: 'Sangeetha Ramesh',
              age: 28,
              gender: 'Female',
              phone: '+91 98424 55020',
              deptKey: 'pediatrics',
              deptLabel: 'Pediatrics',
              doctor: 'Dr. Revathi Mohan',
              room: 'Room 202',
              ticketNum: 7,
              isNew: false,
              safetyWatch: false,
              emergencyNotes: 'Child immunization schedule check',
              registeredAt: 'Nov 22, 2026',
              registrationDeposit: 500,
              depositMethod: 'UPI (GPay / PhonePe / Paytm)',
              depositTxnRef: 'DEP-TR-502001',
              checkupCompleted: false,
              bills: [],
              reports: [
                {
                  id: 'rep_tr_1',
                  title: 'Pediatric Growth & Immunization Record',
                  category: 'Prescription',
                  date: 'Nov 22, 2026',
                  doctor: 'Dr. Revathi Mohan',
                  status: 'Normal',
                  summary: 'All developmental milestones and vaccine doses are up to date.',
                  rows: [
                    { param: 'Weight Percentile', val: '62nd %ile', range: 'Normal growth curve', flag: 'Normal' },
                    { param: 'Immunization Status', val: 'Up to date', range: 'National Schedule', flag: 'Verified' }
                  ],
                  notes: 'Next routine wellness check scheduled in 6 months.'
                }
              ]
            },
            'TR-5064': {
              id: 'TR-5064',
              name: 'Dhanasekaran M',
              age: 54,
              gender: 'Male',
              phone: '+91 98424 65064',
              deptKey: 'general',
              deptLabel: 'General Medicine',
              doctor: 'Dr. Senthilnathan R',
              room: 'Room 204',
              ticketNum: 3,
              isNew: false,
              safetyWatch: false,
              emergencyNotes: 'Annual renal & liver panel',
              registeredAt: 'Nov 18, 2026',
              registrationDeposit: 500,
              depositMethod: 'UPI (GPay / PhonePe / Paytm)',
              depositTxnRef: 'DEP-TR-506402',
              checkupCompleted: true,
              checkupCompletedAt: '10:25',
              bills: [
                {
                  billNo: 'BILL-TR-2026-001',
                  date: 'Nov 25, 2026, 10:30 AM',
                  hospitalName: 'Government Hospital Trichy',
                  hospitalWing: 'Mahatma Gandhi Memorial Govt Hospital',
                  hospitalAddress: 'EVR Rd, Puthur, Tiruchirappalli — 620017',
                  patientId: 'TR-5064',
                  patientName: 'Dhanasekaran M',
                  ticket: 'TR-03',
                  deptLabel: 'General Medicine',
                  doctor: 'Dr. Senthilnathan R',
                  items: [
                    { desc: 'OP Consultation Fee', note: 'General Medicine OP', amount: 150 },
                    { desc: 'Diagnostic / Lab Tests', note: 'Renal & Liver Function Panel', amount: 510 }
                  ],
                  subtotal: 660,
                  subsidyApplied: false,
                  subsidyAmount: 0,
                  depositPaid: 500,
                  depositDeducted: 500,
                  depositTxnRef: 'DEP-TR-506402',
                  refundAmount: 0,
                  netTotal: 160,
                  status: 'Unpaid',
                  paymentMethod: '',
                  txnRef: ''
                }
              ],
              reports: [
                {
                  id: 'rep_tr_2',
                  title: 'Renal & Liver Function Panel',
                  category: 'Lab',
                  date: 'Nov 25, 2026',
                  doctor: 'Dr. Senthilnathan R',
                  status: 'Normal',
                  summary: 'Serum creatinine and liver enzymes are within normal limits.',
                  rows: [
                    { param: 'Serum Creatinine', val: '0.9 mg/dL', range: '0.7–1.3 mg/dL', flag: 'Normal' },
                    { param: 'ALT (SGPT)', val: '26 U/L', range: '7–56 U/L', flag: 'Normal' }
                  ],
                  notes: 'All parameters healthy. Continue regular hydration.'
                }
              ]
            }
          },
          initialTracked: [
            { id: 'ADM-TR-01', name: 'Palaniammal K (75F)', room: 'Bed 10 • Medical Ward', zone: 'General Ward (Trichy)', x: 120, y: 114, status: 'Safe', alertType: null, dispatched: false, homeX: 120, homeY: 114 },
            { id: 'ADM-TR-02', name: 'Subramanian P (80M)', room: 'Bed 02 • Assisted Wing', zone: 'Assisted Care Wing', x: 460, y: 116, status: 'Safe', alertType: null, dispatched: false, homeX: 460, homeY: 116 }
          ]
        }
      };

      /* =========================================================
       * 2. DOM Helpers, Formatting & State Persistence
       * ======================================================= */
      const $ = (id) => document.getElementById(id);

      function escapeHtml(str) {
        return String(str == null ? '' : str)
          .replace(/&/g, '&amp;')
          .replace(/</g, '&lt;')
          .replace(/>/g, '&gt;')
          .replace(/"/g, '&quot;')
          .replace(/'/g, '&#39;');
      }

      function pad2(n) {
        return n < 10 ? '0' + n : String(n);
      }

      function timeNow() {
        const d = new Date();
        return pad2(d.getHours()) + ':' + pad2(d.getMinutes());
      }

      function dateToday() {
        return new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
      }

      function formatINR(amount) {
        return '₹' + Number(amount || 0).toFixed(2);
      }

      function formatTicket(hosp, num) {
        return hosp.prefix + '-' + pad2(num);
      }

      function showInlineError(el, msg) {
        if (!el) return;
        if (!msg) {
          el.textContent = '';
          el.classList.add('hidden');
        } else {
          el.textContent = msg;
          el.classList.remove('hidden');
        }
      }

      function showToast(title, message, variant) {
        const container = $('toast-container');
        if (!container) return;
        const toast = document.createElement('div');
        const isDanger = variant === 'danger';
        toast.className = 'surface-card p-3.5 shadow-lg pointer-events-auto border-l-4 transition-all';
        toast.style.borderLeftColor = isDanger ? '#DC2626' : 'var(--accent)';
        toast.innerHTML =
          '<div class="text-xs font-extrabold" style="color:' + (isDanger ? 'var(--danger-ink)' : 'var(--accent)') + ';">' + escapeHtml(title) + '</div>' +
          '<div class="text-xs font-bold mt-0.5">' + escapeHtml(message) + '</div>';
        container.appendChild(toast);
        setTimeout(() => {
          toast.style.opacity = '0';
          toast.style.transform = 'translateY(-6px)';
          setTimeout(() => toast.remove(), 260);
        }, 3800);
      }

      function copyToClipboard(text) {
        try {
          if (navigator.clipboard && window.isSecureContext) {
            return navigator.clipboard.writeText(text).catch(() => fallbackCopy(text));
          }
        } catch (err) {
          // Fall back to execCommand when iframe clipboard permissions restrict navigator.clipboard
        }
        fallbackCopy(text);
        return Promise.resolve();
      }

      function fallbackCopy(text) {
        const temp = document.createElement('textarea');
        temp.value = text;
        temp.style.position = 'fixed';
        temp.style.opacity = '0';
        document.body.appendChild(temp);
        temp.select();
        try { document.execCommand('copy'); } catch (e) {}
        temp.remove();
      }

      function buildQrSvg(seed) {
        let hash = 0;
        for (let i = 0; i < seed.length; i++) {
          hash = ((hash << 5) - hash + seed.charCodeAt(i)) | 0;
        }
        const size = 9;
        let rects = '';
        for (let r = 0; r < size; r++) {
          for (let c = 0; c < size; c++) {
            const isFinder = (r < 3 && c < 3) || (r < 3 && c >= size - 3) || (r >= size - 3 && c < 3);
            const bit = ((hash >>> ((r * size + c) % 24)) & 1) === 1;
            if (isFinder || bit) {
              rects += '<rect x="' + (c * 10 + 5) + '" y="' + (r * 10 + 5) + '" width="8" height="8" rx="1.5" fill="#16323A"/>';
            }
          }
        }
        return '<svg viewBox="0 0 100 100" class="w-full h-full" role="img" aria-label="Digital Check-in QR Code">' + rects + '</svg>';
      }

      function buildDefaultHospitalState(hospitalId) {
        const hosp = HOSPITALS[hospitalId];
        return {
          serving: hosp.initialServing,
          nextTicketSeq: hosp.nextTicketSeq,
          nextRegSeq: hosp.nextRegSeq,
          nextBillSeq: hosp.nextBillSeq,
          patients: JSON.parse(JSON.stringify(hosp.initialPatients)),
          comfortRequests: [],
          notifications: [
            {
              id: 'noti_init_' + hospitalId,
              channel: 'App',
              text: 'Welcome to ' + hosp.name + '. Live queue updates and indoor navigation are active.',
              targetPid: 'ALL',
              time: timeNow()
            }
          ],
          trackedPatients: JSON.parse(JSON.stringify(hosp.initialTracked)),
          incidents: [
            { time: timeNow(), text: 'Safety GPS monitoring online for ' + hosp.name + '.', level: 'info' }
          ]
        };
      }

      function loadHospitalState(hospitalId) {
        const key = STORAGE_PREFIX + hospitalId;
        try {
          const raw = localStorage.getItem(key);
          if (raw) {
            const parsed = JSON.parse(raw);
            if (parsed && parsed.patients) return parsed;
          }
        } catch (err) {
          console.error('Failed to read hospital state:', err);
        }
        const fresh = buildDefaultHospitalState(hospitalId);
        saveHospitalState(hospitalId, fresh);
        return fresh;
      }

      function saveHospitalState(hospitalId, state) {
        try {
          localStorage.setItem(STORAGE_PREFIX + hospitalId, JSON.stringify(state));
        } catch (err) {
          console.error('Failed to save hospital state:', err);
        }
      }

      function loadSession() {
        try {
          const raw = localStorage.getItem(SESSION_KEY);
          return raw ? JSON.parse(raw) : null;
        } catch (err) {
          return null;
        }
      }

      function saveSession(sessionObj) {
        try {
          if (!sessionObj) localStorage.removeItem(SESSION_KEY);
          else localStorage.setItem(SESSION_KEY, JSON.stringify(sessionObj));
        } catch (err) {
          console.error('Session save error:', err);
        }
      }

      /* =========================================================
       * 3. Runtime Application State & Global Modal UX
       * ======================================================= */
      let activeHospitalId = null;
      let appState = null;
      let session = loadSession(); // { hospitalId, role: 'patient'|'staff', patientId? }
      let lastRegisteredPid = null;
      let activeReportFilter = 'ALL';
      let activeGpsDestKey = 'assigned';
      let gpsWalkTimer = null;
      let gpsWalkStepIdx = 0;
      let safetyInterval = null;
      let safetyTrackingOn = true;
      let safetySoundOn = true;
      let activeBillModalCtx = null;

      /* CareBite Express Embedded Food Mini-App Catalog & Cart State */
      const FOOD_MENU = [
        {
          id: 'fd_idli',
          name: 'Soft Idli (3 pcs) with Sambar & Chutney',
          cat: 'Tiffin',
          price: 45,
          eta: '8 mins',
          rating: '4.9',
          emoji: '🍘',
          patientSafe: true,
          tag: 'Soft Diet • Bestseller',
          desc: 'Steamed fluffy rice cakes served warm with mild lentil sambar and fresh coconut chutney.'
        },
        {
          id: 'fd_pongal',
          name: 'Ven Pongal with Mild Chutney',
          cat: 'Tiffin',
          price: 60,
          eta: '10 mins',
          rating: '4.8',
          emoji: '🍲',
          patientSafe: true,
          tag: 'Soft Diet • Warm',
          desc: 'Comforting moong dal and rice pongal tempered lightly with cumin, ginger, and curry leaves.'
        },
        {
          id: 'fd_ragi',
          name: 'Ragi Koozh / Finger Millet Porridge',
          cat: 'Meals',
          price: 40,
          eta: '6 mins',
          rating: '4.8',
          emoji: '🥣',
          patientSafe: true,
          tag: 'Diabetic Friendly',
          desc: 'Cooling, iron-rich traditional Tamil Nadu millet porridge lightly seasoned with buttermilk.'
        },
        {
          id: 'fd_curdrice',
          name: 'Curd Rice Bowl with Pomegranate',
          cat: 'Meals',
          price: 55,
          eta: '8 mins',
          rating: '4.9',
          emoji: '🍚',
          patientSafe: true,
          tag: 'Soft Diet • Cooling',
          desc: 'Creamy mashed curd rice topped with fresh pomegranate pearls and gentle ginger tempering.'
        },
        {
          id: 'fd_sambarrice',
          name: 'Mini Sambar Sadam Bowl',
          cat: 'Meals',
          price: 65,
          eta: '10 mins',
          rating: '4.7',
          emoji: '🍛',
          patientSafe: false,
          tag: 'Filling Meal',
          desc: 'Wholesome rice simmered with drumstick, carrot, and home-style arachuvitta sambar.'
        },
        {
          id: 'fd_soup',
          name: 'Clear Vegetable & Pepper Soup',
          cat: 'Meals',
          price: 50,
          eta: '7 mins',
          rating: '4.8',
          emoji: '🍵',
          patientSafe: true,
          tag: 'Patient-Safe • Low Oil',
          desc: 'Light, soothing vegetable broth with crushed black pepper—ideal before or after consultation.'
        },
        {
          id: 'fd_elaneer',
          name: 'Fresh Tender Coconut Water',
          cat: 'Drinks',
          price: 45,
          eta: '5 mins',
          rating: '4.9',
          emoji: '🥥',
          patientSafe: true,
          tag: 'Natural Hydration',
          desc: 'Chilled, freshly opened Pollachi tender coconut served hygienically with straw.'
        },
        {
          id: 'fd_pomjuice',
          name: 'Fresh Pomegranate Juice (No Sugar)',
          cat: 'Drinks',
          price: 70,
          eta: '8 mins',
          rating: '4.8',
          emoji: '🧃',
          patientSafe: true,
          tag: 'Diabetic Friendly',
          desc: 'Cold-pressed 100% pure pomegranate juice with zero added sugar or preservatives.'
        },
        {
          id: 'fd_coffee',
          name: 'Madras Filter Coffee (Low Sugar)',
          cat: 'Drinks',
          price: 30,
          eta: '5 mins',
          rating: '4.9',
          emoji: '☕',
          patientSafe: false,
          tag: 'Bestseller',
          desc: 'Freshly brewed brass-filter decoction coffee served piping hot in a spill-proof cup.'
        },
        {
          id: 'fd_sundal',
          name: 'Steamed Chickpea Sundal Cup',
          cat: 'Snacks',
          price: 35,
          eta: '6 mins',
          rating: '4.7',
          emoji: '🥗',
          patientSafe: true,
          tag: 'High Protein • Low Oil',
          desc: 'Protein-rich steamed sundal tossed lightly with grated coconut and mustard seeds.'
        }
      ];

      let foodCart = {}; // { itemId: qty }
      let activeFoodCat = 'ALL';
      let foodSearchQuery = '';
      let foodPatientSafeOnly = false;

      // Close any open modal on Escape key or backdrop click
      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
          document.querySelectorAll('.app-modal:not(.hidden)').forEach((m) => m.classList.add('hidden'));
        }
      });

      document.querySelectorAll('.app-modal').forEach((modal) => {
        modal.addEventListener('click', (e) => {
          if (e.target === modal) {
            modal.classList.add('hidden');
          }
        });
      });

      /* =========================================================
       * 4. Startup Splash & Theme Toggle
       * ======================================================= */
      function dismissSplash() {
        const splash = $('startup-splash');
        if (splash && !splash.classList.contains('splash-fade-out')) {
          splash.classList.add('splash-fade-out');
          setTimeout(() => splash.classList.add('hidden'), 460);
        }
      }
      $('splash-skip-btn').addEventListener('click', dismissSplash);
      setTimeout(dismissSplash, 1900);

      function applyTheme(theme) {
        if (theme === 'dark' || theme === 'light') {
          document.documentElement.setAttribute('data-theme', theme);
          try { localStorage.setItem(THEME_KEY, theme); } catch (e) {}
        }
      }
      (function initTheme() {
        try {
          const saved = localStorage.getItem(THEME_KEY);
          if (saved) document.documentElement.setAttribute('data-theme', saved);
        } catch (e) {}
      })();

      function toggleTheme() {
        const cur = document.documentElement.getAttribute('data-theme');
        const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
        const isDark = cur ? cur === 'dark' : prefersDark;
        applyTheme(isDark ? 'light' : 'dark');
      }
      ['theme-toggle-dir', 'theme-toggle-auth', 'theme-toggle-app'].forEach((id) => {
        const btn = $(id);
        if (btn) btn.addEventListener('click', toggleTheme);
      });

      /* =========================================================
       * 5. Hash Routing & View Switching
       * ======================================================= */
      function hideAllViews() {
        $('view-directory').classList.add('hidden');
        $('view-auth').classList.add('hidden');
        $('view-patient').classList.add('hidden');
        $('view-staff').classList.add('hidden');
        $('app-header').classList.add('hidden');
        stopSafetyLoop();
        stopGpsWalk();
      }

      function navigateTo(hashPath) {
        if (window.location.hash !== hashPath) {
          window.location.hash = hashPath;
        } else {
          handleRoute();
        }
      }

      function handleRoute() {
        const rawHash = (window.location.hash || '#/').replace(/^#\/?/, '').trim();
        if (!rawHash || !HOSPITALS[rawHash]) {
          activeHospitalId = null;
          appState = null;
          hideAllViews();
          $('view-directory').classList.remove('hidden');
          renderDirectory();
          return;
        }

        activeHospitalId = rawHash;
        appState = loadHospitalState(activeHospitalId);

        if (session && session.hospitalId === activeHospitalId) {
          if (session.role === 'staff') {
            enterStaffPortal();
            return;
          }
          if (session.role === 'patient' && appState.patients[session.patientId]) {
            enterPatientPortal(session.patientId);
            return;
          }
        }

        showAuthView();
      }

      window.addEventListener('hashchange', handleRoute);

      /* =========================================================
       * 6. View 0: Tamil Nadu Hospital Directory
       * ======================================================= */
      function renderDirectory() {
        const q = ($('dir-search').value || '').trim().toLowerCase();
        const grid = $('dir-hospital-grid');
        grid.innerHTML = '';

        const list = Object.values(HOSPITALS).filter((h) => {
          if (!q) return true;
          return (
            h.name.toLowerCase().includes(q) ||
            h.city.toLowerCase().includes(q) ||
            h.wing.toLowerCase().includes(q) ||
            h.prefix.toLowerCase().includes(q)
          );
        });

        if (list.length === 0) {
          grid.innerHTML = '<div class="surface-card p-6 text-center text-sm font-bold text-sub col-span-full">No hospitals matched your search.</div>';
          return;
        }

        list.forEach((h) => {
          const st = loadHospitalState(h.id);
          const patients = Object.values(st.patients);
          const waitingCount = patients.filter((p) => !p.checkupCompleted && p.ticketNum > st.serving).length;
          const estWait = waitingCount * MIN_PER_TURN;

          const card = document.createElement('article');
          card.className = 'surface-card p-5 flex flex-col justify-between gap-4';
          card.innerHTML =
            '<div class="space-y-2.5">' +
            '<div class="flex items-center justify-between gap-2">' +
            '<span class="px-2.5 py-0.5 rounded-full text-[11px] font-extrabold surface-soft" style="color: var(--accent);">' + escapeHtml(h.city) + '</span>' +
            '<span class="px-2 py-0.5 rounded-full text-[11px] font-extrabold surface-info">' + escapeHtml(h.prefix) + ' Queue</span>' +
            '</div>' +
            '<div>' +
            '<h2 class="text-lg font-extrabold m-0">' + escapeHtml(h.name) + '</h2>' +
            '<p class="text-xs text-sub font-bold m-0 mt-0.5">' + escapeHtml(h.wing) + '</p>' +
            '<p class="text-[11px] text-sub m-0 mt-0.5">' + escapeHtml(h.address) + '</p>' +
            '</div>' +
            '<div class="grid grid-cols-3 gap-2 pt-1">' +
            '<div class="surface-soft rounded-xl p-2.5 text-center"><div class="text-[10px] font-extrabold uppercase text-sub">Now Serving</div><div class="text-base font-extrabold" style="color: var(--accent);">' + escapeHtml(formatTicket(h, st.serving)) + '</div></div>' +
            '<div class="surface-soft rounded-xl p-2.5 text-center"><div class="text-[10px] font-extrabold uppercase text-sub">Est. Wait</div><div class="text-base font-extrabold">~' + estWait + ' min</div></div>' +
            '<div class="surface-soft rounded-xl p-2.5 text-center"><div class="text-[10px] font-extrabold uppercase text-sub">Patients</div><div class="text-base font-extrabold">' + patients.length + '</div></div>' +
            '</div>' +
            '</div>' +
            '<button type="button" class="btn-primary w-full px-4 py-2.5 text-sm">Open Hospital Portal &rarr;</button>';

          card.querySelector('button').addEventListener('click', () => navigateTo('#/' + h.id));
          grid.appendChild(card);
        });
      }

      $('dir-search').addEventListener('input', renderDirectory);

      /* =========================================================
       * 7. View 1: Hospital Auth & Walk-in Registration
       * ======================================================= */
      function showAuthView() {
        hideAllViews();
        const hosp = HOSPITALS[activeHospitalId];
        appState = loadHospitalState(activeHospitalId);

        $('view-auth').classList.remove('hidden');
        $('auth-city-badge').textContent = hosp.city;
        $('auth-prefix-badge').textContent = hosp.prefix + ' Portal';
        $('auth-hospital-name').textContent = hosp.name;
        $('auth-hospital-wing').textContent = hosp.wing + ' • ' + hosp.address;
        $('auth-live-serving').textContent = formatTicket(hosp, appState.serving);
        const waiting = Object.values(appState.patients).filter((p) => !p.checkupCompleted && p.ticketNum > appState.serving).length;
        $('auth-live-wait').textContent = waiting === 0 ? 'No wait right now' : waiting + ' waiting • ~' + (waiting * MIN_PER_TURN) + ' min';

        // Populate department select for registration
        const deptSel = $('reg-dept');
        deptSel.innerHTML = '';
        Object.entries(hosp.departments).forEach(([k, d]) => {
          const opt = document.createElement('option');
          opt.value = k;
          opt.textContent = d.label + ' — ' + d.doctor + ' (' + d.room + ')';
          deptSel.appendChild(opt);
        });

        $('register-form').classList.remove('hidden');
        $('reg-pass-card').classList.add('hidden');
        showInlineError($('login-patient-error'), '');
        showInlineError($('reg-error'), '');
        showInlineError($('login-staff-error'), '');

        renderLoginQuickChips();
        selectAuthTab('login');
      }

      function renderLoginQuickChips() {
        if (!activeHospitalId || !appState) return;
        const wrap = $('login-quick-chips');
        wrap.innerHTML = '';
        Object.values(appState.patients).forEach((p) => {
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'btn-subtle px-2.5 py-1 text-[11px]';
          btn.style.minHeight = '30px';
          btn.textContent = p.id + ' • ' + p.name.split(' ')[0] + (p.checkupCompleted ? ' ✓' : '');
          btn.addEventListener('click', () => {
            $('login-patient-id').value = p.id;
            $('login-patient-phone').value = p.phone || '';
            showInlineError($('login-patient-error'), '');
          });
          wrap.appendChild(btn);
        });
      }

      const authTabMap = {
        login: { btn: $('auth-tab-login'), panel: $('auth-panel-login') },
        register: { btn: $('auth-tab-register'), panel: $('auth-panel-register') },
        staff: { btn: $('auth-tab-staff'), panel: $('auth-panel-staff') }
      };

      function selectAuthTab(key) {
        Object.entries(authTabMap).forEach(([k, pair]) => {
          const active = k === key;
          pair.btn.setAttribute('aria-selected', String(active));
          pair.panel.classList.toggle('hidden', !active);
        });
      }

      $('auth-tab-login').addEventListener('click', () => selectAuthTab('login'));
      $('auth-tab-register').addEventListener('click', () => selectAuthTab('register'));
      $('auth-tab-staff').addEventListener('click', () => selectAuthTab('staff'));
      $('auth-switch-hospital').addEventListener('click', () => navigateTo('#/'));

      // Patient Login Submit
      $('auth-panel-login').addEventListener('submit', (e) => {
        e.preventDefault();
        if (!activeHospitalId) return;
        appState = loadHospitalState(activeHospitalId);
        const pid = ($('login-patient-id').value || '').trim().toUpperCase();
        const phone = ($('login-patient-phone').value || '').trim();
        const errEl = $('login-patient-error');

        if (!pid) {
          showInlineError(errEl, 'Please enter your Patient ID or tap a quick-fill chip.');
          return;
        }
        const pt = appState.patients[pid];
        if (!pt) {
          errEl.innerHTML = 'Patient ID <strong>' + escapeHtml(pid) + '</strong> was not found at this hospital. <button type="button" id="err-goto-reg" class="underline font-extrabold ml-1">Register as New Patient &rarr;</button>';
          errEl.classList.remove('hidden');
          const linkBtn = $('err-goto-reg');
          if (linkBtn) linkBtn.addEventListener('click', () => selectAuthTab('register'));
          return;
        }
        showInlineError(errEl, '');

        if (phone && phone !== pt.phone) {
          pt.phone = phone;
          saveHospitalState(activeHospitalId, appState);
        }

        session = { hospitalId: activeHospitalId, role: 'patient', patientId: pt.id };
        saveSession(session);
        enterPatientPortal(pt.id);
      });

      // QR Code Scanner Modal
      $('login-open-qr').addEventListener('click', () => $('qr-modal').classList.remove('hidden'));
      $('qr-close-btn').addEventListener('click', () => $('qr-modal').classList.add('hidden'));
      $('qr-sim-badge').addEventListener('click', () => {
        if (!activeHospitalId) return;
        appState = loadHospitalState(activeHospitalId);
        const firstPid = Object.keys(appState.patients)[0];
        if (firstPid) {
          const pt = appState.patients[firstPid];
          $('login-patient-id').value = pt.id;
          $('login-patient-phone').value = pt.phone || '';
          $('login-qr-status').textContent = 'QR Verified: ' + pt.name + ' (' + pt.id + ')';
          showToast('QR Check-In Verified', 'Loaded badge for ' + pt.name + '.');
        }
        $('qr-modal').classList.add('hidden');
      });
      $('qr-sim-kiosk').addEventListener('click', () => {
        $('qr-modal').classList.add('hidden');
        selectAuthTab('register');
        showToast('Walk-In Kiosk QR Scanned', 'Complete the registration form & ₹500 visit deposit.');
      });

      // New Patient Walk-In Registration (with Mandatory ₹500 Visit Deposit)
      $('register-form').addEventListener('submit', (e) => {
        e.preventDefault();
        if (!activeHospitalId) return;
        const hosp = HOSPITALS[activeHospitalId];
        appState = loadHospitalState(activeHospitalId);

        const name = $('reg-name').value.trim();
        const ageVal = $('reg-age').value.trim();
        const gender = $('reg-gender').value;
        const phone = $('reg-phone').value.trim();
        const deptKey = $('reg-dept').value;
        const notes = $('reg-notes').value.trim();
        const safetyWatch = $('reg-safety').checked;
        const payMethod = $('reg-pay-method').value;
        const payConfirmed = $('reg-pay-confirm').checked;
        const errEl = $('reg-error');

        if (!name || !ageVal || !phone) {
          showInlineError(errEl, 'Please fill in Full Name, Age, and Mobile Number to register.');
          return;
        }
        const ageNum = parseInt(ageVal, 10);
        if (isNaN(ageNum) || ageNum < 0 || ageNum > 120) {
          showInlineError(errEl, 'Please enter a valid age between 0 and 120.');
          return;
        }
        if (!payConfirmed) {
          showInlineError(errEl, 'Please authorize the ₹500.00 visit deposit to confirm your registration (automatically reduced in your post-checkup bill).');
          return;
        }
        showInlineError(errEl, '');

        const dept = hosp.departments[deptKey] || hosp.departments.general;
        const newPid = 'PT-' + hosp.prefix + '-' + appState.nextRegSeq;
        const newTicket = appState.nextTicketSeq;
        const depositTxnRef = 'DEP-' + hosp.prefix + '-' + Math.floor(100000 + Math.random() * 900000);
        appState.nextRegSeq += 1;
        appState.nextTicketSeq += 1;

        const today = dateToday();
        const intakeReport = {
          id: 'rep_intake_' + Date.now(),
          title: 'Registration & Triage Intake Summary',
          category: 'Intake',
          date: today,
          doctor: dept.doctor,
          status: 'Normal',
          summary: 'Walk-in registration & ₹500.00 visit deposit completed at ' + hosp.name + ' for ' + dept.label + ' (' + dept.room + ').',
          rows: [
            { param: 'Hospital & Wing', val: hosp.name, range: hosp.wing, flag: 'Verified' },
            { param: 'Patient Name', val: name, range: ageNum + ' yrs • ' + gender, flag: 'Verified' },
            { param: 'Assigned Queue Ticket', val: formatTicket(hosp, newTicket), range: dept.room, flag: 'Active' },
            { param: 'Department & Physician', val: dept.label, range: dept.doctor, flag: 'Scheduled' },
            { param: 'Visit Deposit Paid', val: formatINR(REGISTRATION_DEPOSIT), range: payMethod + ' • ' + depositTxnRef, flag: 'Deductible' },
            { param: 'Emergency / Allergies', val: notes || 'None reported', range: 'Patient supplied', flag: 'Noted' },
            { param: 'Priority Safety Watch', val: safetyWatch ? 'Enabled' : 'Standard', range: 'Indoor GPS', flag: safetyWatch ? 'Monitored' : 'Standard' }
          ],
          notes: 'Welcome to ' + hosp.name + '. Your ₹500.00 visit deposit (' + depositTxnRef + ') is credited to your account and will be automatically reduced from your final bill after check-up with ' + dept.doctor + '.'
        };

        appState.patients[newPid] = {
          id: newPid,
          name: name,
          age: ageNum,
          gender: gender,
          phone: phone,
          deptKey: deptKey,
          deptLabel: dept.label,
          doctor: dept.doctor,
          room: dept.room,
          ticketNum: newTicket,
          isNew: true,
          safetyWatch: safetyWatch,
          emergencyNotes: notes || 'None reported',
          registeredAt: today,
          registrationDeposit: REGISTRATION_DEPOSIT,
          depositMethod: payMethod,
          depositTxnRef: depositTxnRef,
          checkupCompleted: false,
          bills: [],
          reports: [intakeReport]
        };

        if (safetyWatch) {
          appState.trackedPatients.push({
            id: newPid,
            name: name + ' (' + ageNum + gender.charAt(0) + ')',
            room: 'OP Waiting • ' + formatTicket(hosp, newTicket),
            zone: hosp.mapLabels.w3Title,
            x: 138,
            y: 288,
            status: 'Safe',
            alertType: null,
            dispatched: false,
            homeX: 138,
            homeY: 288
          });
          appState.incidents.unshift({
            time: timeNow(),
            text: 'Added priority patient ' + name + ' (' + newPid + ') to live Safety GPS watch.',
            level: 'info'
          });
        }

        const ahead = Math.max(0, newTicket - appState.serving);
        pushNotification(
          'SMS',
          'Welcome to ' + hosp.name + ', ' + name + '! ₹500 visit deposit paid (Ref: ' + depositTxnRef + '; deductible after check-up). ID: ' + newPid + ', Ticket: ' + formatTicket(hosp, newTicket) + ' (' + dept.doctor + '). ' + ahead + ' ahead (~' + (ahead * MIN_PER_TURN) + ' min).',
          newPid
        );

        saveHospitalState(activeHospitalId, appState);
        lastRegisteredPid = newPid;

        $('pass-patient-name').textContent = name + ' • ' + hosp.name;
        $('pass-pid').textContent = newPid;
        $('pass-ticket').textContent = formatTicket(hosp, newTicket);
        $('pass-doctor').textContent = dept.doctor;
        $('pass-dept-room').textContent = dept.label + ' • ' + dept.room;
        $('pass-deposit-info').textContent = '₹500.00 Visit Deposit Paid (' + depositTxnRef + ') • Deducted from Post-Checkup Bill';
        $('pass-safety-badge').classList.toggle('hidden', !safetyWatch);
        $('pass-qr-box').innerHTML = buildQrSvg(hosp.id + '-' + newPid + '-' + formatTicket(hosp, newTicket));

        $('register-form').reset();
        $('register-form').classList.add('hidden');
        $('reg-pass-card').classList.remove('hidden');
        renderLoginQuickChips();
        showToast('Deposit Paid & Registered', '₹500.00 paid (' + depositTxnRef + '). Ticket ' + formatTicket(hosp, newTicket) + ' issued.');
      });

      $('pass-copy-pid').addEventListener('click', () => {
        if (!lastRegisteredPid) return;
        copyToClipboard(lastRegisteredPid).then(() => {
          showToast('Copied Patient ID', lastRegisteredPid + ' copied to clipboard.');
        });
      });

      $('pass-open-portal').addEventListener('click', () => {
        if (!lastRegisteredPid || !activeHospitalId) return;
        session = { hospitalId: activeHospitalId, role: 'patient', patientId: lastRegisteredPid };
        saveSession(session);
        enterPatientPortal(lastRegisteredPid);
      });

      $('pass-register-another').addEventListener('click', () => {
        $('reg-pass-card').classList.add('hidden');
        $('register-form').classList.remove('hidden');
      });

      // Staff Login Submit
      $('auth-panel-staff').addEventListener('submit', (e) => {
        e.preventDefault();
        const u = ($('login-staff-user').value || '').trim().toLowerCase();
        const p = ($('login-staff-pass').value || '').trim();
        const errEl = $('login-staff-error');
        if (u !== 'staff' || p !== '1234') {
          showInlineError(errEl, 'Invalid credentials. Please use staff / 1234.');
          return;
        }
        showInlineError(errEl, '');
        session = { hospitalId: activeHospitalId, role: 'staff' };
        saveSession(session);
        enterStaffPortal();
      });

      /* =========================================================
       * 8. Persistent Header Actions & Notification Helper
       * ======================================================= */
      $('header-all-hospitals').addEventListener('click', () => navigateTo('#/'));
      $('global-signout').addEventListener('click', () => {
        session = null;
        saveSession(null);
        showAuthView();
      });

      function pushNotification(channel, text, targetPid) {
        if (!appState) return;
        appState.notifications.unshift({
          id: 'n_' + Date.now() + '_' + Math.floor(Math.random() * 999),
          channel: channel || 'App',
          text: text,
          targetPid: targetPid || 'ALL',
          time: timeNow()
        });
        if (appState.notifications.length > 40) {
          appState.notifications = appState.notifications.slice(0, 40);
        }
      }

      /* =========================================================
       * 9. View 2: Patient Portal
       * ======================================================= */
      const ptTabs = {
        queue: { btn: $('pt-tab-queue'), panel: $('pt-panel-queue') },
        food: { btn: $('pt-tab-food'), panel: $('pt-panel-food') },
        reports: { btn: $('pt-tab-reports'), panel: $('pt-panel-reports') },
        bills: { btn: $('pt-tab-bills'), panel: $('pt-panel-bills') },
        gps: { btn: $('pt-tab-gps'), panel: $('pt-panel-gps') }
      };

      function selectPatientTab(key) {
        Object.entries(ptTabs).forEach(([k, pair]) => {
          const active = k === key;
          pair.btn.setAttribute('aria-selected', String(active));
          pair.panel.classList.toggle('hidden', !active);
        });
        if (key === 'gps') {
          renderIndoorGps();
        } else if (key === 'food') {
          const pt = getActivePatient();
          if (pt) renderPatientFoodTab(pt);
        }
      }

      $('pt-tab-queue').addEventListener('click', () => selectPatientTab('queue'));
      $('pt-tab-food').addEventListener('click', () => selectPatientTab('food'));
      $('pt-tab-reports').addEventListener('click', () => selectPatientTab('reports'));
      $('pt-tab-bills').addEventListener('click', () => selectPatientTab('bills'));
      $('pt-tab-gps').addEventListener('click', () => selectPatientTab('gps'));
      $('food-pip-back-queue').addEventListener('click', () => selectPatientTab('queue'));
      $('pt-goto-bill-btn').addEventListener('click', () => selectPatientTab('bills'));
      $('pt-book-return-btn').addEventListener('click', () => {
        const pt = getActivePatient();
        if (pt) openReturnVisitModal(pt.id);
      });

      function openReturnVisitModal(patientId) {
        if (!activeHospitalId) return;
        const hosp = HOSPITALS[activeHospitalId];
        appState = loadHospitalState(activeHospitalId);
        const pt = appState.patients[patientId];
        if (!pt) return;

        $('ret-pid').value = pt.id;
        $('ret-patient-label').textContent = pt.name + ' (' + pt.id + ') • ' + hosp.name;
        const deptSel = $('ret-dept');
        deptSel.innerHTML = '';
        Object.entries(hosp.departments).forEach(([k, d]) => {
          const opt = document.createElement('option');
          opt.value = k;
          opt.textContent = d.label + ' — ' + d.doctor + ' (' + d.room + ')';
          if (k === pt.deptKey) opt.selected = true;
          deptSel.appendChild(opt);
        });

        $('ret-reason').value = '';
        $('ret-pay-confirm').checked = false;
        showInlineError($('ret-error'), '');
        $('return-visit-modal').classList.remove('hidden');
      }

      $('ret-close-btn').addEventListener('click', () => $('return-visit-modal').classList.add('hidden'));

      $('return-visit-form').addEventListener('submit', (e) => {
        e.preventDefault();
        if (!activeHospitalId) return;
        const hosp = HOSPITALS[activeHospitalId];
        const pid = $('ret-pid').value;
        const deptKey = $('ret-dept').value;
        const reason = $('ret-reason').value.trim();
        const payMethod = $('ret-pay-method').value;
        const payConfirmed = $('ret-pay-confirm').checked;

        if (!payConfirmed) {
          showInlineError($('ret-error'), 'Please authorize the ₹500.00 return check-up deposit to book your new visit.');
          return;
        }
        showInlineError($('ret-error'), '');

        appState = loadHospitalState(activeHospitalId);
        const pt = appState.patients[pid];
        if (!pt) return;

        const dept = hosp.departments[deptKey] || hosp.departments.general;
        const newTicket = appState.nextTicketSeq;
        appState.nextTicketSeq += 1;
        const visitNum = (pt.visitCount || 1) + 1;
        const depositTxnRef = 'DEP-RET-' + hosp.prefix + '-' + Math.floor(100000 + Math.random() * 900000);

        pt.deptKey = deptKey;
        pt.deptLabel = dept.label;
        pt.doctor = dept.doctor;
        pt.room = dept.room;
        pt.ticketNum = newTicket;
        pt.visitCount = visitNum;
        pt.checkupCompleted = false;
        pt.checkupCompletedAt = '';
        pt.registrationDeposit = REGISTRATION_DEPOSIT;
        pt.depositMethod = payMethod;
        pt.depositTxnRef = depositTxnRef;

        pt.reports = pt.reports || [];
        pt.reports.unshift({
          id: 'rep_ret_' + Date.now(),
          title: 'Return Check-up #' + visitNum + ' Intake Summary',
          category: 'Intake',
          date: dateToday(),
          doctor: dept.doctor,
          status: 'Normal',
          summary: 'Returning patient check-in & ₹500.00 visit deposit completed at ' + hosp.name + ' for ' + dept.label + ' (' + dept.room + ').',
          rows: [
            { param: 'Visit Number', val: 'Visit #' + visitNum, range: 'Returning Patient', flag: 'Verified' },
            { param: 'New Queue Ticket', val: formatTicket(hosp, newTicket), range: dept.room, flag: 'Active' },
            { param: 'Department & Doctor', val: dept.label, range: dept.doctor, flag: 'Scheduled' },
            { param: 'Return Visit Deposit', val: formatINR(REGISTRATION_DEPOSIT), range: payMethod + ' • ' + depositTxnRef, flag: 'Deductible' },
            { param: 'Visit Reason', val: reason || 'Follow-up consultation', range: 'Patient supplied', flag: 'Noted' }
          ],
          notes: 'Welcome back to ' + hosp.name + '. Your ₹500.00 return check-up deposit (' + depositTxnRef + ') will be automatically reduced from your new bill once your check-up with ' + dept.doctor + ' is complete.'
        });

        const ahead = Math.max(0, newTicket - appState.serving);
        pushNotification(
          'SMS',
          'Return check-up #' + visitNum + ' confirmed at ' + hosp.name + '! ₹500 deposit paid (Ref: ' + depositTxnRef + '; deductible after check-up). New Ticket: ' + formatTicket(hosp, newTicket) + ' (' + dept.doctor + ', ' + dept.room + '). ' + ahead + ' ahead (~' + (ahead * MIN_PER_TURN) + ' min).',
          pt.id
        );

        saveHospitalState(activeHospitalId, appState);
        $('return-visit-modal').classList.add('hidden');

        if (session && session.role === 'patient' && session.patientId === pt.id) {
          $('header-badge-secondary').textContent = formatTicket(hosp, pt.ticketNum);
          $('header-subline').textContent = pt.name + ' • ' + pt.deptLabel + ' (' + pt.room + ')';
          renderPatientAll();
        } else if (session && session.role === 'staff') {
          renderStaffAll();
        }

        showToast('Return Check-up Booked', '₹500.00 paid (' + depositTxnRef + '). New ticket ' + formatTicket(hosp, newTicket) + ' issued.');
      });

      function getActivePatient() {
        if (!appState || !session || session.role !== 'patient') return null;
        return appState.patients[session.patientId] || null;
      }

      function enterPatientPortal(patientId) {
        hideAllViews();
        appState = loadHospitalState(activeHospitalId);
        const hosp = HOSPITALS[activeHospitalId];
        const pt = appState.patients[patientId];
        if (!pt) {
          showAuthView();
          return;
        }

        $('app-header').classList.remove('hidden');
        $('view-patient').classList.remove('hidden');
        $('header-hospital-name').textContent = hosp.name;
        $('header-badge-primary').textContent = pt.id;
        $('header-badge-secondary').textContent = formatTicket(hosp, pt.ticketNum);
        $('header-subline').textContent = pt.name + ' • ' + pt.deptLabel + ' (' + pt.room + ')';

        activeGpsDestKey = 'assigned';
        selectPatientTab('queue');
        renderPatientAll();
      }

      function renderPatientAll() {
        const pt = getActivePatient();
        if (!pt) return;
        renderPatientQueueTab(pt);
        renderPatientFoodTab(pt);
        renderPatientReportsTab(pt);
        renderPatientBillsTab(pt);
        applyHospitalGpsMapLabels();
        renderIndoorGps();
      }

      /* =========================================================
       * 9B. Patient Portal — Embedded Food Mini-App (CareBite)
       * ======================================================= */
      function getFoodCartSummary() {
        let count = 0;
        let total = 0;
        const lines = [];
        Object.entries(foodCart).forEach(([itemId, qty]) => {
          if (qty > 0) {
            const dish = FOOD_MENU.find((d) => d.id === itemId);
            if (dish) {
              count += qty;
              total += dish.price * qty;
              lines.push({ dish, qty, lineTotal: dish.price * qty });
            }
          }
        });
        return { count, total, lines };
      }

      function updateFoodCartBadges() {
        const { count, total } = getFoodCartSummary();
        const tabBadge = $('pt-food-cart-badge');
        const topCount = $('food-top-cart-count');
        const floatBar = $('food-floating-cart');
        const floatSummary = $('food-float-summary');

        if (tabBadge) {
          tabBadge.textContent = String(count);
          tabBadge.classList.toggle('hidden', count === 0);
        }
        if (topCount) topCount.textContent = String(count);
        if (floatBar) floatBar.classList.toggle('hidden', count === 0);
        if (floatSummary) {
          floatSummary.textContent = count + (count === 1 ? ' Item' : ' Items') + ' • ' + formatINR(total);
        }
      }

      function renderPatientFoodTab(pt) {
        if (!activeHospitalId || !pt) return;
        const hosp = HOSPITALS[activeHospitalId];
        const serving = appState.serving;
        const ahead = Math.max(0, pt.ticketNum - serving);

        // Update Hotstar-style Live Queue PiP Strip
        $('food-pip-serving').textContent = formatTicket(hosp, serving);
        $('food-pip-ticket').textContent = formatTicket(hosp, pt.ticketNum);
        $('food-pip-eta').textContent = pt.checkupCompleted
          ? 'Check-up Done'
          : ahead === 0
            ? 'Your turn now!'
            : ahead + ' ahead • ~' + (ahead * MIN_PER_TURN) + ' min';

        $('food-delivery-loc').textContent =
          'Delivering to ' + hosp.mapLabels.waitTitle + ' • Ticket ' + formatTicket(hosp, pt.ticketNum) + ' • 8–12 mins';

        // Render Live Food Orders Tracker
        const myFoodOrders = (appState.comfortRequests || []).filter((r) => r.patientId === pt.id && r.isFoodOrder);
        const ordersWrap = $('food-active-orders-wrap');
        const ordersList = $('food-active-orders-list');
        if (myFoodOrders.length > 0) {
          ordersWrap.classList.remove('hidden');
          ordersList.innerHTML = myFoodOrders.slice(0, 3).map((ord) => {
            const stageLabel = ord.fulfilled ? 'Delivered to Seat' : 'Kitchen Preparing & Staff On Way';
            const progressPct = ord.fulfilled ? 100 : 62;
            return (
              '<div class="surface-soft rounded-2xl p-3.5 space-y-2 border border-theme">' +
              '<div class="flex flex-wrap items-center justify-between gap-2 text-xs">' +
              '<div class="font-extrabold">' + escapeHtml(ord.item) + '</div>' +
              '<span class="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold ' + (ord.fulfilled ? 'badge-delivered' : 'badge-review') + '">' +
              escapeHtml(stageLabel) + '</span>' +
              '</div>' +
              '<div class="h-1.5 w-full rounded-full overflow-hidden" style="background-color: var(--line);">' +
              '<div class="h-full rounded-full transition-all" style="width:' + progressPct + '%; background-color:' + (ord.fulfilled ? '#16A34A' : '#EA580C') + ';"></div>' +
              '</div>' +
              '<div class="flex flex-wrap items-center justify-between gap-2 text-[11px] text-sub font-bold">' +
              '<span>' + formatINR(ord.amount) + ' • ' + escapeHtml(ord.paymentStatus === 'Cash on Delivery' ? 'Cash on Delivery' : 'Paid via ' + ord.paymentMethod) + (ord.txnRef ? ' (' + escapeHtml(ord.txnRef) + ')' : '') + '</span>' +
              '<span>Ordered at ' + escapeHtml(ord.time) + '</span>' +
              '</div>' +
              '</div>'
            );
          }).join('');
        } else {
          ordersWrap.classList.add('hidden');
        }

        // Filter & Render Menu Grid
        const q = (foodSearchQuery || '').trim().toLowerCase();
        const filtered = FOOD_MENU.filter((dish) => {
          const catOk = activeFoodCat === 'ALL' || dish.cat === activeFoodCat;
          const safeOk = !foodPatientSafeOnly || dish.patientSafe;
          const qOk = !q || dish.name.toLowerCase().includes(q) || dish.desc.toLowerCase().includes(q) || dish.tag.toLowerCase().includes(q);
          return catOk && safeOk && qOk;
        });

        const grid = $('food-menu-grid');
        grid.innerHTML = '';
        if (filtered.length === 0) {
          grid.innerHTML = '<div class="surface-soft rounded-2xl p-6 text-center text-sm font-bold text-sub col-span-full">No menu items matched your filter. Try clearing the search or diet toggle.</div>';
          updateFoodCartBadges();
          return;
        }

        filtered.forEach((dish) => {
          const qty = foodCart[dish.id] || 0;
          const card = document.createElement('article');
          card.className = 'surface-soft rounded-2xl p-3.5 flex items-start justify-between gap-3 border border-theme';
          card.innerHTML =
            '<div class="flex-1 min-w-0 space-y-1">' +
            '<div class="flex items-center gap-1.5 flex-wrap">' +
            '<span class="veg-icon" title="Pure Veg"></span>' +
            '<span class="text-[10px] font-extrabold px-2 py-0.5 rounded-full" style="background-color: rgba(234, 88, 12, 0.14); color: #EA580C;">' + escapeHtml(dish.tag) + '</span>' +
            '<span class="text-[10px] font-extrabold text-sub">★ ' + escapeHtml(dish.rating) + ' &bull; ' + escapeHtml(dish.eta) + '</span>' +
            '</div>' +
            '<h4 class="text-sm font-extrabold m-0 leading-snug">' + escapeHtml(dish.name) + '</h4>' +
            '<p class="text-[11px] text-sub font-semibold m-0 leading-snug">' + escapeHtml(dish.desc) + '</p>' +
            '<div class="text-sm font-extrabold pt-0.5">' + formatINR(dish.price) + '</div>' +
            '</div>' +
            '<div class="flex flex-col items-center gap-2 shrink-0">' +
            '<div class="w-16 h-16 rounded-2xl surface-card flex items-center justify-center text-3xl shadow-sm" aria-hidden="true">' + dish.emoji + '</div>' +
            (qty === 0
              ? '<button type="button" data-food-add="' + dish.id + '" class="btn-food-outline px-4 py-1 text-xs" style="min-height: 32px;">+ ADD</button>'
              : '<div class="inline-flex items-center rounded-xl overflow-hidden text-white font-extrabold text-xs" style="background-color: #EA580C;">' +
                '<button type="button" data-food-dec="' + dish.id + '" class="px-2.5 py-1 hover:bg-black/15 cursor-pointer" aria-label="Decrease quantity">&minus;</button>' +
                '<span class="px-2 py-1 min-w-[24px] text-center">' + qty + '</span>' +
                '<button type="button" data-food-inc="' + dish.id + '" class="px-2.5 py-1 hover:bg-black/15 cursor-pointer" aria-label="Increase quantity">+</button>' +
                '</div>') +
            '</div>';
          grid.appendChild(card);
        });

        updateFoodCartBadges();
      }

      function renderFoodCartModal() {
        const pt = getActivePatient();
        if (!pt || !activeHospitalId) return;
        const hosp = HOSPITALS[activeHospitalId];
        const { count, total, lines } = getFoodCartSummary();
        $('fcart-dest-sub').textContent = hosp.mapLabels.waitTitle + ' • ' + pt.name + ' (' + formatTicket(hosp, pt.ticketNum) + ')';

        const listEl = $('fcart-items-list');
        if (lines.length === 0) {
          listEl.innerHTML = '<div class="surface-soft rounded-xl p-4 text-center text-xs font-bold text-sub">Your cart is empty. Add items from the CareBite menu to order.</div>';
        } else {
          listEl.innerHTML = lines.map(({ dish, qty, lineTotal }) =>
            '<div class="surface-soft rounded-xl p-3 flex items-center justify-between gap-2 text-xs">' +
            '<div class="min-w-0">' +
            '<div class="font-extrabold truncate">' + dish.emoji + ' ' + escapeHtml(dish.name) + '</div>' +
            '<div class="text-sub font-bold">' + formatINR(dish.price) + ' &times; ' + qty + ' = <strong>' + formatINR(lineTotal) + '</strong></div>' +
            '</div>' +
            '<div class="inline-flex items-center rounded-lg overflow-hidden text-white font-extrabold shrink-0" style="background-color: #EA580C;">' +
            '<button type="button" data-cart-dec="' + dish.id + '" class="px-2.5 py-1 hover:bg-black/15 cursor-pointer">&minus;</button>' +
            '<span class="px-2 py-1">' + qty + '</span>' +
            '<button type="button" data-cart-inc="' + dish.id + '" class="px-2.5 py-1 hover:bg-black/15 cursor-pointer">+</button>' +
            '</div>' +
            '</div>'
          ).join('');
        }

        const isCod = $('fcart-pay-method').value === 'Cash on Delivery';
        $('fcart-subtotal').textContent = formatINR(total);
        $('fcart-grand-total').textContent = formatINR(total);
        $('fcart-place-btn').disabled = count === 0;
        $('fcart-place-btn').textContent = count === 0
          ? 'Add Items to Order'
          : isCod
            ? 'Confirm Order (' + formatINR(total) + ' Cash on Delivery)'
            : 'Pay ' + formatINR(total) + ' & Place Order';
      }

      function openFoodCartModal() {
        showInlineError($('fcart-error'), '');
        renderFoodCartModal();
        $('food-cart-modal').classList.remove('hidden');
      }

      $('food-search').addEventListener('input', (e) => {
        foodSearchQuery = e.target.value || '';
        const pt = getActivePatient();
        if (pt) renderPatientFoodTab(pt);
      });

      $('food-safe-toggle').addEventListener('change', (e) => {
        foodPatientSafeOnly = e.target.checked;
        const pt = getActivePatient();
        if (pt) renderPatientFoodTab(pt);
      });

      $('food-cat-pills').addEventListener('click', (e) => {
        const btn = e.target.closest('button[data-food-cat]');
        if (!btn) return;
        activeFoodCat = btn.getAttribute('data-food-cat');
        $('food-cat-pills').querySelectorAll('button').forEach((b) => b.classList.toggle('is-active', b === btn));
        const pt = getActivePatient();
        if (pt) renderPatientFoodTab(pt);
      });

      $('food-menu-grid').addEventListener('click', (e) => {
        const addBtn = e.target.closest('button[data-food-add]');
        const incBtn = e.target.closest('button[data-food-inc]');
        const decBtn = e.target.closest('button[data-food-dec]');
        if (addBtn) {
          const id = addBtn.getAttribute('data-food-add');
          foodCart[id] = 1;
        } else if (incBtn) {
          const id = incBtn.getAttribute('data-food-inc');
          foodCart[id] = Math.min(8, (foodCart[id] || 0) + 1);
        } else if (decBtn) {
          const id = decBtn.getAttribute('data-food-dec');
          const next = (foodCart[id] || 0) - 1;
          if (next <= 0) delete foodCart[id];
          else foodCart[id] = next;
        } else {
          return;
        }
        const pt = getActivePatient();
        if (pt) renderPatientFoodTab(pt);
      });

      $('food-open-cart-top').addEventListener('click', openFoodCartModal);
      $('food-float-checkout-btn').addEventListener('click', openFoodCartModal);
      $('fcart-close-btn').addEventListener('click', () => $('food-cart-modal').classList.add('hidden'));
      $('fcart-pay-method').addEventListener('change', renderFoodCartModal);

      $('fcart-items-list').addEventListener('click', (e) => {
        const incBtn = e.target.closest('button[data-cart-inc]');
        const decBtn = e.target.closest('button[data-cart-dec]');
        if (incBtn) {
          const id = incBtn.getAttribute('data-cart-inc');
          foodCart[id] = Math.min(8, (foodCart[id] || 0) + 1);
        } else if (decBtn) {
          const id = decBtn.getAttribute('data-cart-dec');
          const next = (foodCart[id] || 0) - 1;
          if (next <= 0) delete foodCart[id];
          else foodCart[id] = next;
        } else {
          return;
        }
        renderFoodCartModal();
        const pt = getActivePatient();
        if (pt) renderPatientFoodTab(pt);
      });

      $('fcart-clear-btn').addEventListener('click', () => {
        foodCart = {};
        renderFoodCartModal();
        const pt = getActivePatient();
        if (pt) renderPatientFoodTab(pt);
      });

      $('fcart-form').addEventListener('submit', (e) => {
        e.preventDefault();
        const pt = getActivePatient();
        if (!pt || !activeHospitalId) return;
        const { count, total, lines } = getFoodCartSummary();
        if (count === 0) {
          showInlineError($('fcart-error'), 'Please add at least one item before placing your order.');
          return;
        }
        showInlineError($('fcart-error'), '');

        const hosp = HOSPITALS[activeHospitalId];
        const note = ($('fcart-note').value || '').trim();
        const method = $('fcart-pay-method').value;
        const isCod = method === 'Cash on Delivery';
        const txnRef = (isCod ? 'FCOD-' : 'BITE-') + hosp.prefix + '-' + Math.floor(100000 + Math.random() * 900000);
        const itemSummary = lines.map(({ dish, qty }) => dish.name + (qty > 1 ? ' ×' + qty : '')).join(', ');
        const displayTitle = 'Food Order: ' + itemSummary + (note ? ' [Note: ' + note + ']' : '');

        appState = loadHospitalState(activeHospitalId);
        appState.comfortRequests.unshift({
          id: 'food_' + Date.now(),
          isFoodOrder: true,
          patientId: pt.id,
          patientName: pt.name,
          ticket: formatTicket(hosp, pt.ticketNum),
          item: displayTitle,
          qty: 1,
          unitPrice: total,
          amount: total,
          paymentMethod: method,
          paymentStatus: isCod ? 'Cash on Delivery' : 'Paid',
          txnRef: txnRef,
          time: timeNow(),
          fulfilled: false
        });

        pushNotification(
          'App',
          (isCod
            ? 'CareBite Express order confirmed (' + formatINR(total) + ' Cash on Delivery, Ref: ' + txnRef + '): '
            : 'CareBite Express payment of ' + formatINR(total) + ' received (Ref: ' + txnRef + '): ') +
          itemSummary + '. Kitchen is preparing your food now.',
          pt.id
        );

        saveHospitalState(activeHospitalId, appState);
        foodCart = {};
        $('fcart-note').value = '';
        $('food-cart-modal').classList.add('hidden');
        renderPatientAll();
        showToast('Food Order Placed!', 'CareBite Express is preparing your order (' + txnRef + ').');
      });

      function renderPatientQueueTab(pt) {
        const hosp = HOSPITALS[activeHospitalId];
        const serving = appState.serving;
        const ahead = Math.max(0, pt.ticketNum - serving);
        const totalWindow = Math.max(1, pt.ticketNum - hosp.initialServing);
        const pct = pt.checkupCompleted || ahead === 0 ? 100 : Math.max(8, Math.min(95, Math.round(((totalWindow - ahead) / totalWindow) * 100)));

        $('pt-doctor-room').textContent = pt.doctor + ' • ' + pt.deptLabel + ' (' + pt.room + ')';
        $('pt-serving').textContent = formatTicket(hosp, serving);
        $('pt-ticket').textContent = formatTicket(hosp, pt.ticketNum);
        $('pt-progress-bar').style.width = pct + '%';
        $('pt-progress-wrap').setAttribute('aria-valuenow', String(pct));

        const banner = $('pt-checkup-banner');
        if (pt.checkupCompleted) {
          banner.classList.remove('hidden');
          const billCount = (pt.bills || []).length;
          $('pt-checkup-banner-text').textContent = billCount > 0
            ? 'Your consultation with ' + pt.doctor + ' is complete. Your official post-checkup bill (with ₹' + (pt.registrationDeposit || 0) + ' visit deposit credit) is ready.'
            : 'Your consultation with ' + pt.doctor + ' is complete. Staff are preparing your post-checkup bill.';
          $('pt-ahead').textContent = 'Check-up Completed';
          $('pt-wait').textContent = 'Done';
          $('pt-status-msg').textContent = 'Thank you for visiting ' + hosp.name + '. You can view your reports and post-checkup bill in the tabs above.';
        } else {
          banner.classList.add('hidden');
          $('pt-ahead').textContent = ahead === 0 ? 'It is your turn now' : ahead + (ahead === 1 ? ' patient ahead' : ' patients ahead');
          $('pt-wait').textContent = ahead === 0 ? 'Proceed to ' + pt.room : 'About ' + (ahead * MIN_PER_TURN) + ' min';
          $('pt-status-msg').textContent = ahead === 0
            ? pt.doctor + ' is ready for you in ' + pt.room + '. Use Indoor GPS if you need step-by-step directions.'
            : ahead <= 2
              ? 'You are almost next. Please remain comfortably seated near the ' + pt.deptLabel + ' corridor.'
              : 'You are checked in and your turn is moving smoothly. We will update you here and via SMS.';
        }

        // SMS & App Feed
        $('pt-sms-sub').textContent = 'Live updates for ' + (pt.phone || 'your mobile device');
        const feed = $('pt-sms-feed');
        const myNotes = (appState.notifications || []).filter((n) => n.targetPid === 'ALL' || n.targetPid === pt.id);
        feed.innerHTML = myNotes.length
          ? myNotes.map((n) =>
              '<li class="surface-soft rounded-xl p-3 text-xs space-y-1">' +
              '<div class="flex items-center justify-between font-extrabold">' +
              '<span style="color: var(--accent);">' + escapeHtml(n.channel) + ' Update</span>' +
              '<span class="text-sub">' + escapeHtml(n.time) + '</span>' +
              '</div>' +
              '<div class="font-semibold">' + escapeHtml(n.text) + '</div>' +
              '</li>'
            ).join('')
          : '<li class="text-xs text-sub font-semibold">No updates yet.</li>';

        // Comfort Log
        const myReqs = (appState.comfortRequests || []).filter((r) => r.patientId === pt.id);
        const log = $('pt-comfort-log');
        log.innerHTML = myReqs.length
          ? myReqs.map((r) => {
              const qtyLabel = r.qty && r.qty > 1 ? ' ×' + r.qty : '';
              const payBadge = r.amount > 0
                ? '<div class="text-[11px] font-bold mt-0.5" style="color: var(--success-ink);">' +
                  (r.paymentStatus === 'Cash on Delivery'
                    ? 'Pay ' + formatINR(r.amount) + ' on Delivery'
                    : 'Paid ' + formatINR(r.amount) + ' • ' + escapeHtml(r.paymentMethod || 'UPI')) +
                  (r.txnRef ? ' (' + escapeHtml(r.txnRef) + ')' : '') +
                  '</div>'
                : '';
              return (
                '<li class="py-2.5 flex items-center justify-between gap-2 text-xs">' +
                '<div>' +
                '<div><strong>' + escapeHtml(r.item + qtyLabel) + '</strong> <span class="text-sub">• ' + escapeHtml(r.time) + '</span></div>' +
                payBadge +
                '</div>' +
                '<span class="px-2.5 py-0.5 rounded-full font-extrabold shrink-0 ' + (r.fulfilled ? 'badge-delivered' : 'badge-pending') + '">' +
                (r.fulfilled ? 'Delivered' : 'Staff On Way') +
                '</span>' +
                '</li>'
              );
            }).join('')
          : '<li class="py-2 text-xs text-sub font-semibold">Tap any comfort item above to request assistance.</li>';
      }

      // Comfort Corner Clicks (Paid Refreshments vs Free Assistance)
      let cfrQty = 1;

      function updateComfortPayModalTotal() {
        const unit = Number($('cfr-unit-price').value) || 0;
        const total = unit * cfrQty;
        const isCod = $('cfr-pay-method').value === 'Cash on Delivery';
        $('cfr-qty-val').textContent = String(cfrQty);
        $('cfr-total-display').textContent = formatINR(total);
        $('cfr-submit-btn').textContent = isCod
          ? 'Confirm Order (' + formatINR(total) + ' Cash on Delivery)'
          : 'Pay ' + formatINR(total) + ' & Place Order';
      }

      function openComfortPayModal(item, unitPrice) {
        cfrQty = 1;
        $('cfr-item-name').value = item;
        $('cfr-unit-price').value = String(unitPrice);
        $('cfr-display-item').textContent = item;
        $('cfr-display-unit').textContent = formatINR(unitPrice) + ' per item';
        $('cfr-pay-method').value = 'UPI (GPay / PhonePe / Paytm)';
        $('cfr-pay-confirm').checked = true;
        showInlineError($('cfr-error'), '');
        updateComfortPayModalTotal();
        $('comfort-pay-modal').classList.remove('hidden');
      }

      $('cfr-close-btn').addEventListener('click', () => $('comfort-pay-modal').classList.add('hidden'));
      $('cfr-qty-minus').addEventListener('click', () => {
        if (cfrQty > 1) { cfrQty -= 1; updateComfortPayModalTotal(); }
      });
      $('cfr-qty-plus').addEventListener('click', () => {
        if (cfrQty < 5) { cfrQty += 1; updateComfortPayModalTotal(); }
      });
      $('cfr-pay-method').addEventListener('change', updateComfortPayModalTotal);

      $('comfort-pay-form').addEventListener('submit', (e) => {
        e.preventDefault();
        const pt = getActivePatient();
        if (!pt || !activeHospitalId) return;
        if (!$('cfr-pay-confirm').checked) {
          showInlineError($('cfr-error'), 'Please confirm your payment to place this refreshment order.');
          return;
        }
        showInlineError($('cfr-error'), '');

        const hosp = HOSPITALS[activeHospitalId];
        const item = $('cfr-item-name').value;
        const unitPrice = Number($('cfr-unit-price').value) || 0;
        const total = unitPrice * cfrQty;
        const method = $('cfr-pay-method').value;
        const isCod = method === 'Cash on Delivery';
        const txnRef = (isCod ? 'COD-' : 'CFR-') + hosp.prefix + '-' + Math.floor(100000 + Math.random() * 900000);

        appState = loadHospitalState(activeHospitalId);
        appState.comfortRequests.unshift({
          id: 'req_' + Date.now(),
          patientId: pt.id,
          patientName: pt.name,
          ticket: formatTicket(hosp, pt.ticketNum),
          item: item,
          qty: cfrQty,
          unitPrice: unitPrice,
          amount: total,
          paymentMethod: method,
          paymentStatus: isCod ? 'Cash on Delivery' : 'Paid',
          txnRef: txnRef,
          time: timeNow(),
          fulfilled: false
        });

        const orderLabel = item + (cfrQty > 1 ? ' ×' + cfrQty : '');
        pushNotification(
          'App',
          isCod
            ? 'Refreshment order confirmed: ' + orderLabel + ' (' + formatINR(total) + ' Cash on Delivery, Ref: ' + txnRef + '). Staff are on the way.'
            : 'Payment of ' + formatINR(total) + ' received for ' + orderLabel + ' (Ref: ' + txnRef + '). A staff member is bringing it to you.',
          pt.id
        );
        saveHospitalState(activeHospitalId, appState);
        $('comfort-pay-modal').classList.add('hidden');
        renderPatientQueueTab(appState.patients[pt.id]);
        showToast(isCod ? 'Order Confirmed' : 'Payment Successful', orderLabel + ' (' + formatINR(total) + ') — staff are on the way.');
      });

      $('pt-comfort-grid').addEventListener('click', (e) => {
        const foodBtn = e.target.closest('button[data-open-food="true"]');
        if (foodBtn) {
          selectPatientTab('food');
          return;
        }
        const btn = e.target.closest('button[data-item]');
        if (!btn) return;
        const pt = getActivePatient();
        if (!pt || !activeHospitalId) return;
        const hosp = HOSPITALS[activeHospitalId];
        const item = btn.getAttribute('data-item');
        const price = Number(btn.getAttribute('data-price')) || 0;

        if (price > 0) {
          openComfortPayModal(item, price);
          return;
        }

        appState = loadHospitalState(activeHospitalId);
        appState.comfortRequests.unshift({
          id: 'req_' + Date.now(),
          patientId: pt.id,
          patientName: pt.name,
          ticket: formatTicket(hosp, pt.ticketNum),
          item: item,
          qty: 1,
          unitPrice: 0,
          amount: 0,
          paymentMethod: 'Complimentary',
          paymentStatus: 'Free',
          txnRef: '',
          time: timeNow(),
          fulfilled: false
        });
        pushNotification('App', 'Comfort request sent: ' + item + '. A staff member at ' + hosp.name + ' has been notified.', pt.id);
        saveHospitalState(activeHospitalId, appState);
        renderPatientQueueTab(appState.patients[pt.id]);
        showToast('Request Sent', item + ' requested. Staff are on the way.');
      });

      /* =========================================================
       * 10. Patient Portal — Tab B: My Reports
       * ======================================================= */
      function renderPatientReportsTab(pt) {
        const initials = pt.name.split(' ').map((w) => w.charAt(0)).join('').slice(0, 2).toUpperCase();
        $('rep-avatar').textContent = initials || 'PT';
        $('rep-patient-name').textContent = pt.name;
        $('rep-patient-meta').textContent = pt.id + ' • ' + pt.age + ' yrs • ' + pt.gender + ' • ' + pt.deptLabel;

        const q = ($('rep-search').value || '').trim().toLowerCase();
        const reports = (pt.reports || []).filter((r) => {
          const catOk = activeReportFilter === 'ALL' || r.category === activeReportFilter;
          const qOk = !q || r.title.toLowerCase().includes(q) || r.doctor.toLowerCase().includes(q) || (r.summary || '').toLowerCase().includes(q);
          return catOk && qOk;
        });

        const list = $('rep-list');
        list.innerHTML = '';
        if (reports.length === 0) {
          list.innerHTML = '<div class="surface-card p-6 text-center text-sm font-bold text-sub col-span-full">No matching medical reports found.</div>';
          return;
        }

        reports.forEach((rep) => {
          const badgeCls = rep.status === 'Action Needed' ? 'badge-action' : rep.status === 'Review Ready' ? 'badge-review' : 'badge-normal';
          const card = document.createElement('article');
          card.className = 'surface-card p-5 flex flex-col justify-between gap-3';
          card.innerHTML =
            '<div class="space-y-2">' +
            '<div class="flex items-center justify-between gap-2">' +
            '<span class="px-2.5 py-0.5 rounded-full text-xs font-extrabold surface-soft">' + escapeHtml(rep.category) + '</span>' +
            '<span class="px-2.5 py-0.5 rounded-full text-xs font-extrabold ' + badgeCls + '">' + escapeHtml(rep.status) + '</span>' +
            '</div>' +
            '<h3 class="text-base font-extrabold m-0">' + escapeHtml(rep.title) + '</h3>' +
            '<p class="text-xs text-sub font-bold m-0">' + escapeHtml(rep.date) + ' &bull; ' + escapeHtml(rep.doctor) + '</p>' +
            '<p class="text-xs text-sub m-0">' + escapeHtml(rep.summary) + '</p>' +
            '</div>' +
            '<button type="button" class="btn-outline w-full px-3 py-2 text-xs" style="min-height: 38px;">Open Full Report</button>';

          card.querySelector('button').addEventListener('click', () => openReportModal(pt, rep));
          list.appendChild(card);
        });
      }

      $('rep-search').addEventListener('input', () => {
        const pt = getActivePatient();
        if (pt) renderPatientReportsTab(pt);
      });

      $('rep-filter-pills').addEventListener('click', (e) => {
        const btn = e.target.closest('button[data-cat]');
        if (!btn) return;
        activeReportFilter = btn.getAttribute('data-cat');
        $('rep-filter-pills').querySelectorAll('button').forEach((b) => b.classList.toggle('is-active', b === btn));
        const pt = getActivePatient();
        if (pt) renderPatientReportsTab(pt);
      });

      function openReportModal(pt, rep) {
        const hosp = HOSPITALS[activeHospitalId];
        $('rep-modal-cat').textContent = rep.category + ' Report • ' + hosp.name;
        $('rep-modal-title').textContent = rep.title;
        $('rep-modal-sub').textContent = pt.name + ' (' + pt.id + ') • ' + rep.date + ' • ' + rep.doctor;
        const badge = $('rep-modal-status');
        badge.textContent = rep.status;
        badge.className = 'px-3 py-1 rounded-full text-xs font-extrabold shrink-0 ' + (rep.status === 'Action Needed' ? 'badge-action' : rep.status === 'Review Ready' ? 'badge-review' : 'badge-normal');

        $('rep-modal-rows').innerHTML = (rep.rows || []).map((row) =>
          '<tr>' +
          '<td class="p-3 font-bold">' + escapeHtml(row.param) + '</td>' +
          '<td class="p-3 font-extrabold">' + escapeHtml(row.val) + '</td>' +
          '<td class="p-3 text-sub text-xs font-semibold">' + escapeHtml(row.range) + '</td>' +
          '<td class="p-3"><span class="px-2 py-0.5 rounded-full text-[11px] font-extrabold surface-soft">' + escapeHtml(row.flag) + '</span></td>' +
          '</tr>'
        ).join('');

        $('rep-modal-notes').textContent = rep.notes || 'No additional notes.';
        $('report-modal').classList.remove('hidden');
      }

      $('rep-close-btn').addEventListener('click', () => $('report-modal').classList.add('hidden'));
      $('rep-print-btn').addEventListener('click', () => {
        $('report-modal').classList.add('print-target');
        window.print();
        $('report-modal').classList.remove('print-target');
      });

      /* =========================================================
       * 11. Patient Portal — Tab C: My Bills (Post-Checkup Only)
       * ======================================================= */
      function renderPatientBillsTab(pt) {
        const hosp = HOSPITALS[activeHospitalId];
        const currentTicket = formatTicket(hosp, pt.ticketNum);
        const bills = pt.bills || [];
        const badge = $('pt-bills-badge');
        badge.textContent = String(bills.length);
        badge.classList.toggle('hidden', bills.length === 0);

        $('bills-header-sub').textContent = pt.name + ' (' + pt.id + ') • ' + hosp.name;
        $('bills-summary-pill').textContent = bills.length + (bills.length === 1 ? ' Bill' : ' Bills');

        const listEl = $('pt-bills-list');
        listEl.innerHTML = '';

        if (!pt.checkupCompleted) {
          const ahead = Math.max(0, pt.ticketNum - appState.serving);
          const depAmt = Number(pt.registrationDeposit) || 0;
          const lockNotice = document.createElement('div');
          lockNotice.className = 'surface-card p-6 text-center space-y-2 col-span-full';
          lockNotice.innerHTML =
            '<span class="inline-block px-3 py-1 rounded-full text-xs font-extrabold surface-soft" style="color: var(--accent);">Current Visit (' + escapeHtml(currentTicket) + ') — Billing Locked Until Check-up Ends</span>' +
            '<div class="text-base font-extrabold">No Bill Before Check-up</div>' +
            '<p class="text-sm text-sub m-0">' +
            (ahead > 0
              ? 'You are currently in the queue (' + ahead + ' ahead). Your official hospital bill for this visit will only be generated after ' + escapeHtml(pt.doctor) + ' completes your check-up.'
              : 'Your consultation with ' + escapeHtml(pt.doctor) + ' is currently underway. Once your check-up is marked complete, your itemized bill will appear here.') +
            '</p>' +
            (depAmt > 0
              ? '<div class="inline-block mt-2 px-3 py-1.5 rounded-xl text-xs font-extrabold badge-normal">Visit Deposit Credit: ' + formatINR(depAmt) + ' Paid (' + escapeHtml(pt.depositTxnRef || 'Verified') + ') &mdash; Will be deducted automatically after check-up</div>'
              : '');
          listEl.appendChild(lockNotice);
        } else if (bills.length === 0) {
          listEl.innerHTML =
            '<div class="surface-card p-6 text-center space-y-2 col-span-full">' +
            '<div class="text-base font-extrabold">Check-up Completed — Preparing Bill</div>' +
            '<p class="text-sm text-sub m-0">Your doctor has completed your consultation. Billing staff will issue your itemized receipt shortly.</p>' +
            '</div>';
          return;
        }

        bills.forEach((bill) => {
          const isUnpaid = bill.status === 'Unpaid';
          const statusClass = isUnpaid ? 'badge-review' : 'badge-normal';
          const isPastVisit = !pt.checkupCompleted && bill.ticket !== currentTicket;
          const depText = bill.depositPaid > 0
            ? (bill.refundAmount > 0
              ? '₹' + bill.depositPaid + ' visit deposit applied • ' + formatINR(bill.refundAmount) + ' refundable'
              : '₹' + bill.depositDeducted + ' visit deposit deducted from subtotal')
            : (bill.items.length + ' itemized service(s)');
          const card = document.createElement('article');
          card.className = 'surface-card p-5 flex flex-col justify-between gap-3';
          card.innerHTML =
            '<div class="space-y-2">' +
            '<div class="flex items-center justify-between gap-2">' +
            '<span class="px-2.5 py-0.5 rounded-full text-xs font-extrabold surface-soft">' + escapeHtml(bill.billNo) + (isPastVisit ? ' • Past Visit' : '') + '</span>' +
            '<span class="px-2.5 py-0.5 rounded-full text-xs font-extrabold ' + statusClass + '">' + escapeHtml(bill.status) + '</span>' +
            '</div>' +
            '<div class="flex items-baseline justify-between gap-2">' +
            '<h3 class="text-base font-extrabold m-0">' + escapeHtml(bill.deptLabel) + ' Check-up</h3>' +
            '<span class="text-lg font-extrabold" style="color: var(--accent);">' + formatINR(bill.netTotal) + '</span>' +
            '</div>' +
            '<p class="text-xs text-sub font-bold m-0">' + escapeHtml(bill.date) + ' &bull; ' + escapeHtml(bill.doctor) + '</p>' +
            '<p class="text-xs text-sub m-0">' + escapeHtml(bill.subsidyApplied ? 'TN Govt / CMCHIS 100% Subsidy • ' + depText : depText) + '</p>' +
            '</div>' +
            '<button type="button" class="btn-primary w-full px-3 py-2 text-xs" style="min-height: 40px;">' +
            (isUnpaid ? 'View Bill &amp; Settle Balance' : 'View / Print Official Receipt') +
            '</button>';

          card.querySelector('button').addEventListener('click', () => openBillModal(pt.id, bill.billNo));
          listEl.appendChild(card);
        });
      }

      function openBillModal(patientId, billNo) {
        appState = loadHospitalState(activeHospitalId);
        const pt = appState.patients[patientId];
        if (!pt || !pt.bills) return;
        const bill = pt.bills.find((b) => b.billNo === billNo);
        if (!bill) return;

        activeBillModalCtx = { patientId, billNo };
        $('bill-modal-hosp').textContent = bill.hospitalName;
        $('bill-modal-addr').textContent = bill.hospitalWing + ' • ' + bill.hospitalAddress;
        const badge = $('bill-modal-status-badge');
        badge.textContent = bill.status;
        badge.className = 'px-3 py-1 rounded-full text-xs font-extrabold shrink-0 ' + (bill.status === 'Unpaid' ? 'badge-review' : 'badge-normal');

        $('bill-m-no').textContent = bill.billNo;
        $('bill-m-date').textContent = bill.date;
        $('bill-m-patient').textContent = bill.patientName + ' (' + bill.patientId + ')';
        $('bill-m-doc').textContent = bill.doctor + ' • ' + bill.ticket;

        $('bill-m-rows').innerHTML = (bill.items || []).map((it) =>
          '<tr>' +
          '<td class="p-3 font-extrabold">' + escapeHtml(it.desc) + '</td>' +
          '<td class="p-3 text-xs text-sub font-semibold">' + escapeHtml(it.note || '—') + '</td>' +
          '<td class="p-3 text-right font-extrabold">' + formatINR(it.amount) + '</td>' +
          '</tr>'
        ).join('');

        $('bill-m-subtotal').textContent = formatINR(bill.subtotal);
        $('bill-m-subsidy-row').classList.toggle('hidden', !bill.subsidyApplied);
        $('bill-m-subsidy').textContent = '-' + formatINR(bill.subsidyAmount);

        const depPaid = Number(bill.depositPaid) || 0;
        const depDeducted = Number(bill.depositDeducted) || 0;
        const refundAmt = Number(bill.refundAmount) || 0;
        $('bill-m-deposit-row').classList.toggle('hidden', depPaid <= 0);
        $('bill-m-deposit-label').textContent = 'Less: Registration Visit Deposit Paid' + (bill.depositTxnRef ? ' (' + bill.depositTxnRef + ')' : '');
        $('bill-m-deposit').textContent = '-' + formatINR(bill.subsidyApplied ? 0 : depDeducted);

        $('bill-m-net').textContent = bill.subsidyApplied ? '₹0.00 (Subsidized)' : formatINR(bill.netTotal);

        $('bill-m-refund-row').classList.toggle('hidden', refundAmt <= 0);
        $('bill-m-refund').textContent = formatINR(refundAmt);

        const txnRow = $('bill-m-txn-row');
        if (bill.txnRef) {
          txnRow.classList.remove('hidden');
          $('bill-m-txn').textContent = bill.txnRef + (bill.paymentMethod ? ' (' + bill.paymentMethod + ')' : '');
        } else {
          txnRow.classList.add('hidden');
        }

        $('bill-m-pay-box').classList.toggle('hidden', bill.status !== 'Unpaid');
        $('bill-modal').classList.remove('hidden');
      }

      function settleActiveBill(mode) {
        if (!activeBillModalCtx || !activeHospitalId) return;
        const hosp = HOSPITALS[activeHospitalId];
        appState = loadHospitalState(activeHospitalId);
        const pt = appState.patients[activeBillModalCtx.patientId];
        if (!pt || !pt.bills) return;
        const bill = pt.bills.find((b) => b.billNo === activeBillModalCtx.billNo);
        if (!bill || bill.status !== 'Unpaid') return;

        if (mode === 'upi') {
          bill.status = 'Paid (UPI / Online)';
          bill.paymentMethod = 'UPI / Online';
          bill.txnRef = 'UPI-' + hosp.prefix + '-' + Math.floor(100000 + Math.random() * 900000);
        } else {
          bill.status = 'Paid (Billing Counter)';
          bill.paymentMethod = 'Hospital Billing Counter';
          bill.txnRef = 'CNT-' + hosp.prefix + '-' + Math.floor(100000 + Math.random() * 900000);
        }

        pushNotification('SMS', 'Payment received for bill #' + bill.billNo + ' (' + formatINR(bill.netTotal) + '). Ref: ' + bill.txnRef + '.', pt.id);
        saveHospitalState(activeHospitalId, appState);
        openBillModal(pt.id, bill.billNo);
        if (session && session.role === 'patient') renderPatientBillsTab(pt);
        if (session && session.role === 'staff') renderStaffPatientsTab();
        showToast('Bill Settled', 'Receipt #' + bill.billNo + ' marked as ' + bill.status + '.');
      }

      $('bill-pay-upi-btn').addEventListener('click', () => settleActiveBill('upi'));
      $('bill-pay-counter-btn').addEventListener('click', () => settleActiveBill('counter'));
      $('bill-close-btn').addEventListener('click', () => $('bill-modal').classList.add('hidden'));
      $('bill-print-btn').addEventListener('click', () => {
        $('bill-modal').classList.add('print-target');
        window.print();
        $('bill-modal').classList.remove('print-target');
      });

      /* =========================================================
       * 12. Patient Portal — Tab D: Indoor GPS Navigation
       * ======================================================= */
      const GPS_ROUTES = {
        r1: {
          title: 'Room 202 • Pediatrics',
          eta: '2 min walk',
          points: [[137, 310], [298, 310], [298, 60], [411, 60]],
          steps: [
            'Exit the OP Waiting Zone into the main corridor.',
            'Turn left and walk straight north past the Restricted Area.',
            'Turn right at the top consultation wing.',
            'Arrive at Room 202 on your right.'
          ]
        },
        r2: {
          title: 'Room 204 • General Medicine',
          eta: '2.5 min walk',
          points: [[137, 310], [298, 310], [298, 60], [556, 60]],
          steps: [
            'Exit the OP Waiting Zone into the main corridor.',
            'Walk straight north to the end of the main corridor.',
            'Turn right and pass Room 202.',
            'Arrive at Room 204 at the end of the hall.'
          ]
        },
        r3: {
          title: 'Room 208 • Cardiology',
          eta: '2 min walk',
          points: [[137, 310], [298, 310], [298, 144], [411, 144]],
          steps: [
            'Exit the OP Waiting Zone into the main corridor.',
            'Walk north halfway up the corridor.',
            'Turn right into the specialty consultation bay.',
            'Arrive at Room 208 immediately ahead.'
          ]
        },
        r4: {
          title: 'Room 210 • Orthopedics',
          eta: '2.5 min walk',
          points: [[137, 310], [298, 310], [298, 144], [556, 144]],
          steps: [
            'Exit the OP Waiting Zone into the main corridor.',
            'Walk north halfway up the corridor.',
            'Turn right and continue past Room 208.',
            'Arrive at Room 210 on your right.'
          ]
        },
        lab: {
          title: 'Diagnostics Lab (Room 105)',
          eta: '2 min walk',
          points: [[137, 310], [298, 310], [298, 70], [137, 70]],
          steps: [
            'Exit the OP Waiting Zone into the main corridor.',
            'Walk straight north past the Restricted Staff Area.',
            'Turn left at the Diagnostics Lab sign.',
            'Check in at the sample collection desk.'
          ]
        },
        pharmacy: {
          title: 'OP Pharmacy Counter',
          eta: '1 min walk',
          points: [[137, 310], [298, 310], [298, 210], [411, 210], [411, 270]],
          steps: [
            'Exit the OP Waiting Zone into the main corridor.',
            'Walk slightly north and turn right into the east wing.',
            'Take the first right into the OP Pharmacy.',
            'Present your digital prescription at the counter.'
          ]
        },
        billing: {
          title: 'Registration & Billing Counter',
          eta: '30 sec walk',
          points: [[137, 310], [137, 275]],
          steps: [
            'Walk 15 steps forward inside the OP Waiting Zone.',
            'Proceed to the Registration & Billing Counter directly ahead.'
          ]
        },
        cafeteria: {
          title: 'Hospital Cafeteria',
          eta: '2 min walk',
          points: [[137, 310], [298, 310], [298, 210], [556, 210], [556, 270]],
          steps: [
            'Exit the OP Waiting Zone into the main corridor.',
            'Turn right into the east corridor past the Pharmacy.',
            'Continue straight to the Cafeteria entrance.',
            'Drinking water and light refreshments are available inside.'
          ]
        }
      };

      function applyHospitalGpsMapLabels() {
        if (!activeHospitalId) return;
        const hosp = HOSPITALS[activeHospitalId];
        const m = hosp.mapLabels;
        $('gps-map-corridor').textContent = m.corridor;
        $('gps-map-lab-title').textContent = m.labTitle;
        $('gps-map-lab-sub').textContent = m.labSub;
        $('gps-map-wait-title').textContent = m.waitTitle;
        $('gps-map-entrance').textContent = m.entrance;

        $('gps-map-r1-sub').textContent = hosp.departments.pediatrics.label;
        $('gps-map-r2-sub').textContent = hosp.departments.general.label;
        $('gps-map-r3-sub').textContent = hosp.departments.cardiology.label;
        $('gps-map-r4-sub').textContent = hosp.departments.orthopedics.label;
      }

      function getCurrentGpsRoute() {
        const pt = getActivePatient();
        const hosp = HOSPITALS[activeHospitalId];
        if (activeGpsDestKey === 'assigned' && pt && hosp) {
          const dept = hosp.departments[pt.deptKey] || hosp.departments.general;
          const slot = dept.mapSlot || 'r2';
          const base = GPS_ROUTES[slot];
          return {
            title: pt.room + ' • ' + pt.doctor + ' (' + pt.deptLabel + ')',
            eta: base.eta,
            points: base.points,
            steps: base.steps
          };
        }
        return GPS_ROUTES[activeGpsDestKey] || GPS_ROUTES.r2;
      }

      function stopGpsWalk() {
        if (gpsWalkTimer) {
          clearInterval(gpsWalkTimer);
          gpsWalkTimer = null;
        }
      }

      function setGpsMarkerPosition(x, y) {
        const marker = $('gps-user-marker');
        if (marker) {
          marker.style.transform = 'translate(' + x + 'px, ' + y + 'px)';
          marker.setAttribute('transform', 'translate(' + x + ', ' + y + ')');
        }
      }

      function renderIndoorGps() {
        const pt = getActivePatient();
        if (pt) {
          $('gps-btn-doctor').textContent = pt.room + ' (' + pt.deptLabel + ')';
        }
        const route = getCurrentGpsRoute();
        $('gps-dest-title').textContent = route.title;
        $('gps-eta-badge').textContent = route.eta;

        const ptsStr = route.points.map((p) => p[0] + ',' + p[1]).join(' ');
        $('gps-route-line').setAttribute('points', ptsStr);

        const lastPt = route.points[route.points.length - 1];
        $('gps-dest-marker').setAttribute('transform', 'translate(' + lastPt[0] + ', ' + lastPt[1] + ')');

        const startPt = route.points[0];
        if (!gpsWalkTimer) {
          setGpsMarkerPosition(startPt[0], startPt[1]);
        }

        const stepsEl = $('gps-steps-list');
        stepsEl.innerHTML = route.steps.map((s, idx) =>
          '<li class="p-2.5 rounded-xl text-xs font-bold flex items-start gap-2.5 ' + (idx === gpsWalkStepIdx ? 'surface-accent' : 'surface-soft') + '">' +
          '<span class="w-5 h-5 rounded-full flex items-center justify-center text-[11px] font-extrabold shrink-0" style="background-color: rgba(0,0,0,0.12);">' + (idx + 1) + '</span>' +
          '<span>' + escapeHtml(s) + '</span>' +
          '</li>'
        ).join('');
      }

      $('gps-dest-pills').addEventListener('click', (e) => {
        const btn = e.target.closest('button[data-dest]');
        if (!btn) return;
        stopGpsWalk();
        gpsWalkStepIdx = 0;
        activeGpsDestKey = btn.getAttribute('data-dest');
        $('gps-dest-pills').querySelectorAll('button').forEach((b) => b.classList.toggle('is-active', b === btn));
        renderIndoorGps();
      });

      $('gps-simulate-btn').addEventListener('click', () => {
        stopGpsWalk();
        const route = getCurrentGpsRoute();
        let idx = 0;
        gpsWalkStepIdx = 0;
        setGpsMarkerPosition(route.points[0][0], route.points[0][1]);
        renderIndoorGps();

        gpsWalkTimer = setInterval(() => {
          idx += 1;
          if (idx >= route.points.length) {
            stopGpsWalk();
            gpsWalkStepIdx = route.steps.length - 1;
            renderIndoorGps();
            showToast('Arrived at Destination', 'You have reached ' + route.title + '.');
            return;
          }
          const ptCoord = route.points[idx];
          setGpsMarkerPosition(ptCoord[0], ptCoord[1]);
          gpsWalkStepIdx = Math.min(route.steps.length - 1, idx);
          renderIndoorGps();
        }, 900);
      });

      $('gps-reset-btn').addEventListener('click', () => {
        stopGpsWalk();
        gpsWalkStepIdx = 0;
        renderIndoorGps();
      });

      /* =========================================================
       * 13. View 3: Staff Portal (Queue, Patients & Billing, Safety)
       * ======================================================= */
      const stTabs = {
        queue: { btn: $('st-tab-queue'), panel: $('st-panel-queue') },
        patients: { btn: $('st-tab-patients'), panel: $('st-panel-patients') },
        safety: { btn: $('st-tab-safety'), panel: $('st-panel-safety') }
      };

      function selectStaffTab(key) {
        Object.entries(stTabs).forEach(([k, pair]) => {
          const active = k === key;
          pair.btn.setAttribute('aria-selected', String(active));
          pair.panel.classList.toggle('hidden', !active);
        });
        if (key === 'patients') renderStaffPatientsTab();
        if (key === 'safety') renderStaffSafetyTab();
      }

      $('st-tab-queue').addEventListener('click', () => selectStaffTab('queue'));
      $('st-tab-patients').addEventListener('click', () => selectStaffTab('patients'));
      $('st-tab-safety').addEventListener('click', () => selectStaffTab('safety'));

      function enterStaffPortal() {
        hideAllViews();
        appState = loadHospitalState(activeHospitalId);
        const hosp = HOSPITALS[activeHospitalId];

        $('app-header').classList.remove('hidden');
        $('view-staff').classList.remove('hidden');
        $('header-hospital-name').textContent = hosp.name;
        $('header-badge-primary').textContent = 'STAFF';
        $('header-badge-secondary').textContent = hosp.prefix + ' Desk';
        $('header-subline').textContent = hosp.wing + ' • Operations & Safety Console';

        applySafetyMapLabels();
        selectStaffTab('queue');
        renderStaffAll();
        startSafetyLoop();
      }

      function renderStaffAll() {
        if (!activeHospitalId || !appState) return;
        renderStaffQueueTab();
        renderStaffPatientsTab();
        renderStaffSafetyTab();
      }

      /* ---- Staff Tab A: Queue & Comfort ---- */
      function renderStaffQueueTab() {
        const hosp = HOSPITALS[activeHospitalId];
        const patients = Object.values(appState.patients);
        const waiting = patients.filter((p) => !p.checkupCompleted && p.ticketNum > appState.serving);
        const inConsult = patients.filter((p) => !p.checkupCompleted && p.ticketNum <= appState.serving);

        $('st-serving').textContent = formatTicket(hosp, appState.serving);
        $('st-waiting-count').textContent = String(waiting.length);
        $('st-queue-meta').textContent = inConsult.length + ' in check-up • ' + waiting.length + ' waiting • ' + patients.filter((p) => p.checkupCompleted).length + ' completed';

        const list = $('st-comfort-list');
        const reqs = appState.comfortRequests || [];
        const hasDone = reqs.some((r) => r.fulfilled);
        $('st-clear-completed').classList.toggle('hidden', !hasDone);

        if (reqs.length === 0) {
          list.innerHTML = '<li class="surface-soft rounded-xl p-4 text-xs font-bold text-sub text-center">No comfort requests right now.</li>';
          return;
        }

        list.innerHTML = '';
        reqs.forEach((r) => {
          const qtyLabel = r.qty && r.qty > 1 ? ' ×' + r.qty : '';
          const payChip = r.amount > 0
            ? (r.paymentStatus === 'Cash on Delivery'
                ? '<span class="px-2 py-0.5 rounded-full text-[10px] font-extrabold badge-review ml-1">Collect ' + formatINR(r.amount) + ' Cash</span>'
                : '<span class="px-2 py-0.5 rounded-full text-[10px] font-extrabold badge-normal ml-1">Paid ' + formatINR(r.amount) + ' (' + escapeHtml(r.txnRef || 'UPI') + ')</span>')
            : '<span class="px-2 py-0.5 rounded-full text-[10px] font-extrabold surface-card text-sub ml-1">Free</span>';
          const li = document.createElement('li');
          li.className = 'surface-soft rounded-xl p-3 flex flex-wrap items-center justify-between gap-2';
          li.innerHTML =
            '<div class="text-xs">' +
            '<div class="font-extrabold flex items-center flex-wrap gap-1">' + escapeHtml(r.item + qtyLabel) + ' <span class="text-sub font-bold">• ' + escapeHtml(r.ticket) + '</span>' + payChip + '</div>' +
            '<div class="text-sub font-semibold">' + escapeHtml(r.patientName) + ' (' + escapeHtml(r.patientId) + ') • ' + escapeHtml(r.time) + '</div>' +
            '</div>' +
            (r.fulfilled
              ? '<span class="px-2.5 py-1 rounded-full text-[11px] font-extrabold badge-delivered">Fulfilled</span>'
              : '<button type="button" class="btn-primary px-3 py-1.5 text-xs" style="min-height: 34px;">Mark Fulfilled</button>');

          const btn = li.querySelector('button');
          if (btn) {
            btn.addEventListener('click', () => {
              appState = loadHospitalState(activeHospitalId);
              const target = appState.comfortRequests.find((x) => x.id === r.id);
              if (target) {
                target.fulfilled = true;
                pushNotification('App', 'Your comfort request (' + target.item + ') has been delivered.', target.patientId);
                saveHospitalState(activeHospitalId, appState);
                renderStaffQueueTab();
                showToast('Comfort Fulfilled', target.item + ' marked delivered for ' + target.patientName + '.');
              }
            });
          }
          list.appendChild(li);
        });
      }

      $('st-next-btn').addEventListener('click', () => {
        if (!activeHospitalId) return;
        const hosp = HOSPITALS[activeHospitalId];
        appState = loadHospitalState(activeHospitalId);
        appState.serving += 1;
        pushNotification('SMS', 'Queue update at ' + hosp.name + ': Now serving ticket ' + formatTicket(hosp, appState.serving) + '.', 'ALL');
        saveHospitalState(activeHospitalId, appState);
        renderStaffAll();
        showToast('Next Ticket Called', 'Now serving ' + formatTicket(hosp, appState.serving) + '.');
      });

      $('st-prev-btn').addEventListener('click', () => {
        if (!activeHospitalId) return;
        appState = loadHospitalState(activeHospitalId);
        if (appState.serving > 1) {
          appState.serving -= 1;
          saveHospitalState(activeHospitalId, appState);
          renderStaffAll();
        }
      });

      $('st-reset-btn').addEventListener('click', () => {
        if (!activeHospitalId) return;
        const hosp = HOSPITALS[activeHospitalId];
        appState = loadHospitalState(activeHospitalId);
        appState.serving = hosp.initialServing;
        saveHospitalState(activeHospitalId, appState);
        renderStaffAll();
        showToast('Queue Reset', 'Now serving reset to ' + formatTicket(hosp, appState.serving) + '.');
      });

      $('st-sms-form').addEventListener('submit', (e) => {
        e.preventDefault();
        const msg = ($('st-sms-input').value || '').trim();
        if (!msg || !activeHospitalId) return;
        appState = loadHospitalState(activeHospitalId);
        pushNotification('SMS', msg, 'ALL');
        saveHospitalState(activeHospitalId, appState);
        $('st-sms-input').value = '';
        showToast('Broadcast Sent', 'Live SMS update delivered to waiting patients.');
      });

      $('st-clear-completed').addEventListener('click', () => {
        if (!activeHospitalId) return;
        appState = loadHospitalState(activeHospitalId);
        appState.comfortRequests = appState.comfortRequests.filter((r) => !r.fulfilled);
        saveHospitalState(activeHospitalId, appState);
        renderStaffQueueTab();
      });

      /* ---- Staff Tab B: Registered Patients & Post-Checkup Billing ---- */
      function renderStaffPatientsTab() {
        const hosp = HOSPITALS[activeHospitalId];
        const q = ($('st-patient-search').value || '').trim().toLowerCase();
        const grid = $('st-patients-grid');
        grid.innerHTML = '';

        const list = Object.values(appState.patients).filter((pt) => {
          if (!q) return true;
          return (
            pt.name.toLowerCase().includes(q) ||
            pt.id.toLowerCase().includes(q) ||
            formatTicket(hosp, pt.ticketNum).toLowerCase().includes(q) ||
            pt.deptLabel.toLowerCase().includes(q)
          );
        });

        if (list.length === 0) {
          grid.innerHTML = '<div class="surface-card p-6 text-center text-sm font-bold text-sub col-span-full">No registered patients match your search.</div>';
          return;
        }

        list.forEach((pt) => {
          const isCalled = pt.ticketNum <= appState.serving;
          const currentTicketStr = formatTicket(hosp, pt.ticketNum);
          const currentVisitBill = (pt.bills || []).find((b) => b.ticket === currentTicketStr) || null;
          let stageBadge = '';
          if (pt.checkupCompleted) {
            stageBadge = '<span class="px-2.5 py-0.5 rounded-full text-[11px] font-extrabold badge-normal">Check-up Completed</span>';
          } else if (isCalled) {
            stageBadge = '<span class="px-2.5 py-0.5 rounded-full text-[11px] font-extrabold badge-review">In Check-up</span>';
          } else {
            stageBadge = '<span class="px-2.5 py-0.5 rounded-full text-[11px] font-extrabold surface-soft text-sub">Waiting (' + (pt.ticketNum - appState.serving) + ' ahead)</span>';
          }

          let actionHtml = '';
          if (!pt.checkupCompleted && !isCalled) {
            actionHtml = '<button type="button" disabled class="btn-subtle flex-1 px-3 py-2 text-xs">Bill Locked (Pre-Checkup)</button>';
          } else if (!pt.checkupCompleted && isCalled) {
            actionHtml = '<button type="button" data-action="complete" class="btn-primary flex-1 px-3 py-2 text-xs">Mark Check-up Complete</button>';
          } else if (currentVisitBill) {
            actionHtml =
              '<button type="button" data-action="view-bill" class="btn-primary flex-1 px-3 py-2 text-xs">View / Print Bill (' + escapeHtml(currentVisitBill.status) + ')</button>' +
              '<button type="button" data-action="return-visit" class="btn-outline px-3 py-2 text-xs">Return Visit (₹500)</button>';
          } else {
            actionHtml =
              '<button type="button" data-action="gen-bill" class="btn-primary flex-1 px-3 py-2 text-xs">Generate Post-Checkup Bill</button>' +
              '<button type="button" data-action="return-visit" class="btn-outline px-3 py-2 text-xs">Return Visit (₹500)</button>';
          }

          const card = document.createElement('article');
          card.className = 'surface-card p-4 flex flex-col justify-between gap-3';
          card.innerHTML =
            '<div class="space-y-2">' +
            '<div class="flex items-start justify-between gap-2">' +
            '<div>' +
            '<div class="flex items-center gap-1.5 flex-wrap">' +
            '<h3 class="text-base font-extrabold m-0">' + escapeHtml(pt.name) + '</h3>' +
            (pt.isNew ? '<span class="px-2 py-0.5 rounded-full text-[10px] font-extrabold badge-new">New</span>' : '') +
            ((pt.visitCount || 1) > 1 ? '<span class="px-2 py-0.5 rounded-full text-[10px] font-extrabold surface-info">Visit #' + pt.visitCount + '</span>' : '') +
            '</div>' +
            '<div class="text-xs text-sub font-bold">' + escapeHtml(pt.id) + ' &bull; Ticket ' + escapeHtml(currentTicketStr) + ' &bull; ' + pt.age + ' yrs ' + escapeHtml(pt.gender) + '</div>' +
            '</div>' +
            stageBadge +
            '</div>' +
            '<div class="surface-soft rounded-xl p-2.5 text-xs space-y-1 font-semibold">' +
            '<div><strong>Dept:</strong> ' + escapeHtml(pt.deptLabel) + ' — ' + escapeHtml(pt.doctor) + ' (' + escapeHtml(pt.room) + ')</div>' +
            '<div><strong>Mobile:</strong> ' + escapeHtml(pt.phone) + '</div>' +
            '<div><strong>Visit Deposit:</strong> ' + (pt.registrationDeposit > 0 ? '<span style="color: var(--success-ink);">' + formatINR(pt.registrationDeposit) + ' Paid (' + escapeHtml(pt.depositTxnRef || 'Verified') + ')</span>' : 'None') + '</div>' +
            '<div><strong>Records:</strong> ' + (pt.reports ? pt.reports.length : 0) + ' report(s) &bull; ' + (pt.bills ? pt.bills.length : 0) + ' bill(s)' +
            (pt.checkupCompletedAt ? ' &bull; Checked out at ' + escapeHtml(pt.checkupCompletedAt) : '') + '</div>' +
            '</div>' +
            '</div>' +
            '<div class="flex flex-wrap gap-2">' +
            actionHtml +
            '<button type="button" data-action="add-report" class="btn-outline px-3 py-2 text-xs">Add Report</button>' +
            '</div>';

          const completeBtn = card.querySelector('[data-action="complete"]');
          if (completeBtn) {
            completeBtn.addEventListener('click', () => {
              appState = loadHospitalState(activeHospitalId);
              const target = appState.patients[pt.id];
              if (target) {
                target.checkupCompleted = true;
                target.checkupCompletedAt = timeNow();
                pushNotification('SMS', 'Your check-up with ' + target.doctor + ' at ' + hosp.name + ' is now complete. Your post-checkup bill is being finalized.', target.id);
                saveHospitalState(activeHospitalId, appState);
                renderStaffAll();
                showToast('Check-up Completed', target.name + ' marked complete. Post-checkup billing is now unlocked.');
              }
            });
          }

          const genBillBtn = card.querySelector('[data-action="gen-bill"]');
          if (genBillBtn) genBillBtn.addEventListener('click', () => openGenerateBillModal(pt));

          const viewBillBtn = card.querySelector('[data-action="view-bill"]');
          if (viewBillBtn && currentVisitBill) viewBillBtn.addEventListener('click', () => openBillModal(pt.id, currentVisitBill.billNo));

          const returnVisitBtn = card.querySelector('[data-action="return-visit"]');
          if (returnVisitBtn) returnVisitBtn.addEventListener('click', () => openReturnVisitModal(pt.id));

          const addRepBtn = card.querySelector('[data-action="add-report"]');
          if (addRepBtn) addRepBtn.addEventListener('click', () => openAddReportModal(pt));

          grid.appendChild(card);
        });
      }

      $('st-patient-search').addEventListener('input', renderStaffPatientsTab);

      /* ---- Staff Modal: Add Medical Report ---- */
      function openAddReportModal(pt) {
        $('add-rep-pid').value = pt.id;
        $('add-rep-patient-label').textContent = pt.name + ' (' + pt.id + ') • ' + pt.doctor;
        $('add-rep-form').reset();
        $('add-rep-pid').value = pt.id;
        showInlineError($('add-rep-error'), '');
        $('add-report-modal').classList.remove('hidden');
      }

      $('add-rep-close').addEventListener('click', () => $('add-report-modal').classList.add('hidden'));

      $('add-rep-form').addEventListener('submit', (e) => {
        e.preventDefault();
        const pid = $('add-rep-pid').value;
        const title = $('add-rep-name').value.trim();
        const cat = $('add-rep-cat').value;
        const status = $('add-rep-status').value;
        const param = $('add-rep-param').value.trim();
        const val = $('add-rep-val').value.trim();
        const notes = $('add-rep-notes').value.trim();

        if (!title || !param || !val) {
          showInlineError($('add-rep-error'), 'Please fill in Report Title, Key Parameter, and Measured Value.');
          return;
        }
        showInlineError($('add-rep-error'), '');

        appState = loadHospitalState(activeHospitalId);
        const pt = appState.patients[pid];
        if (!pt) return;

        pt.reports = pt.reports || [];
        pt.reports.unshift({
          id: 'rep_' + Date.now(),
          title: title,
          category: cat,
          date: dateToday(),
          doctor: pt.doctor,
          status: status,
          summary: param + ': ' + val + (notes ? ' — ' + notes : ''),
          rows: [{ param: param, val: val, range: 'Clinician reviewed', flag: status }],
          notes: notes || 'Published by hospital staff.'
        });

        pushNotification('App', 'New medical report published: ' + title + '. View it under My Reports.', pt.id);
        saveHospitalState(activeHospitalId, appState);
        $('add-report-modal').classList.add('hidden');
        renderStaffPatientsTab();
        showToast('Report Published', title + ' added to ' + pt.name + '’s portal.');
      });

      /* ---- Staff Modal: Generate Post-Checkup Bill (with ₹500 Deposit Deduction) ---- */
      let activeBillModalDeposit = 0;

      function updateGenerateBillPreview() {
        const op = Math.max(0, Number($('bill-in-op').value) || 0);
        const lab = Math.max(0, Number($('bill-in-lab').value) || 0);
        const pharm = Math.max(0, Number($('bill-in-pharm').value) || 0);
        const misc = Math.max(0, Number($('bill-in-misc').value) || 0);
        const sub = op + lab + pharm + misc;
        const subsidy = $('bill-in-subsidy').checked;
        const dep = activeBillModalDeposit;

        const afterSubsidy = subsidy ? 0 : sub;
        const depDeducted = Math.min(dep, afterSubsidy);
        const net = Math.max(0, afterSubsidy - depDeducted);
        const refund = Math.max(0, dep - depDeducted);

        $('gen-bill-preview-sub').textContent = formatINR(sub);
        $('gen-bill-preview-sub-row').classList.toggle('hidden', !subsidy);
        $('gen-bill-preview-deduct').textContent = '-' + formatINR(sub);

        $('gen-bill-preview-dep-row').classList.toggle('hidden', dep <= 0);
        $('gen-bill-preview-dep').textContent = '-' + formatINR(depDeducted);

        $('gen-bill-preview-net').textContent = subsidy ? '₹0.00 (Subsidized)' : formatINR(net);

        $('gen-bill-preview-refund-row').classList.toggle('hidden', refund <= 0);
        $('gen-bill-preview-refund').textContent = formatINR(refund);
      }

      ['bill-in-op', 'bill-in-lab', 'bill-in-pharm', 'bill-in-misc', 'bill-in-subsidy'].forEach((id) => {
        $(id).addEventListener('input', updateGenerateBillPreview);
        $(id).addEventListener('change', updateGenerateBillPreview);
      });

      function openGenerateBillModal(pt) {
        if (!pt.checkupCompleted) {
          showToast('Check-up Required First', 'A bill can only be produced after the patient’s check-up is completed.', 'danger');
          return;
        }
        const hosp = HOSPITALS[activeHospitalId];
        activeBillModalDeposit = Number(pt.registrationDeposit) || 0;
        $('gen-bill-pid').value = pt.id;
        $('gen-bill-patient-label').textContent = pt.name + ' (' + pt.id + ') • ' + hosp.name + ' • ' + pt.doctor;
        $('bill-in-op').value = '150';
        $('bill-in-op-note').value = pt.deptLabel + ' Outpatient Consultation';
        $('bill-in-lab').value = '250';
        $('bill-in-lab-note').value = 'Diagnostic / Lab Tests';
        $('bill-in-pharm').value = '200';
        $('bill-in-pharm-note').value = 'Prescribed Pharmacy Medicines';
        $('bill-in-misc').value = '0';
        $('bill-in-misc-note').value = 'Procedure / Dressing / Misc';
        $('bill-in-subsidy').checked = false;
        updateGenerateBillPreview();
        $('generate-bill-modal').classList.remove('hidden');
      }

      $('gen-bill-close').addEventListener('click', () => $('generate-bill-modal').classList.add('hidden'));

      $('gen-bill-form').addEventListener('submit', (e) => {
        e.preventDefault();
        if (!activeHospitalId) return;
        const hosp = HOSPITALS[activeHospitalId];
        const pid = $('gen-bill-pid').value;
        appState = loadHospitalState(activeHospitalId);
        const pt = appState.patients[pid];
        if (!pt) return;

        if (!pt.checkupCompleted) {
          showToast('Check-up Required First', 'Bills cannot be issued before check-up completion.', 'danger');
          $('generate-bill-modal').classList.add('hidden');
          return;
        }

        const rawItems = [
          { desc: 'OP Consultation Fee', note: $('bill-in-op-note').value.trim(), amount: Math.max(0, Number($('bill-in-op').value) || 0) },
          { desc: 'Diagnostic / Lab Tests', note: $('bill-in-lab-note').value.trim(), amount: Math.max(0, Number($('bill-in-lab').value) || 0) },
          { desc: 'Pharmacy Medicines', note: $('bill-in-pharm-note').value.trim(), amount: Math.max(0, Number($('bill-in-pharm').value) || 0) },
          { desc: 'Procedure / Dressing / Misc', note: $('bill-in-misc-note').value.trim(), amount: Math.max(0, Number($('bill-in-misc').value) || 0) }
        ];
        const items = rawItems.filter((it) => it.amount > 0 || it.desc === 'OP Consultation Fee');
        const subtotal = items.reduce((acc, it) => acc + it.amount, 0);
        const subsidyApplied = $('bill-in-subsidy').checked;
        const subsidyAmount = subsidyApplied ? subtotal : 0;
        const depositPaid = Number(pt.registrationDeposit) || 0;
        const afterSubsidy = subsidyApplied ? 0 : subtotal;
        const depositDeducted = Math.min(depositPaid, afterSubsidy);
        const netTotal = Math.max(0, afterSubsidy - depositDeducted);
        const refundAmount = Math.max(0, depositPaid - depositDeducted);

        const seq = appState.nextBillSeq || 2;
        appState.nextBillSeq = seq + 1;
        const billNo = 'BILL-' + hosp.prefix + '-2026-' + String(seq).padStart(3, '0');

        let billStatus = 'Unpaid';
        let payMethod = '';
        let txnRef = '';
        if (subsidyApplied) {
          billStatus = 'Settled (Govt Scheme)';
          payMethod = 'TN Govt / CMCHIS Scheme';
          txnRef = 'CMCHIS-' + hosp.prefix + '-' + Math.floor(10000 + Math.random() * 90000);
        } else if (netTotal === 0) {
          billStatus = depositPaid > 0 ? 'Paid (Deposit Covered)' : 'Paid';
          payMethod = depositPaid > 0 ? 'Registration Visit Deposit (₹500)' : 'Zero Balance';
          txnRef = pt.depositTxnRef || ('DEP-' + hosp.prefix + '-PAID');
        }

        const billObj = {
          billNo: billNo,
          date: dateToday() + ', ' + timeNow(),
          hospitalName: hosp.name,
          hospitalWing: hosp.wing,
          hospitalAddress: hosp.address,
          patientId: pt.id,
          patientName: pt.name,
          ticket: formatTicket(hosp, pt.ticketNum),
          deptLabel: pt.deptLabel,
          doctor: pt.doctor,
          items: items,
          subtotal: subtotal,
          subsidyApplied: subsidyApplied,
          subsidyAmount: subsidyAmount,
          depositPaid: depositPaid,
          depositDeducted: depositDeducted,
          depositTxnRef: pt.depositTxnRef || '',
          refundAmount: refundAmount,
          netTotal: netTotal,
          status: billStatus,
          paymentMethod: payMethod,
          txnRef: txnRef
        };

        if (!pt.bills) pt.bills = [];
        pt.bills.unshift(billObj);

        const smsMsg = refundAmount > 0
          ? 'Your post-checkup bill #' + billNo + ' is ready. Net payable: ₹0.00 (Refundable deposit credit: ' + formatINR(refundAmount) + ').'
          : 'Your post-checkup bill #' + billNo + ' from ' + hosp.name + ' is ready. ₹' + depositDeducted + ' visit deposit deducted; Balance payable: ' + formatINR(netTotal) + '.';

        pushNotification('SMS', smsMsg, pt.id);
        saveHospitalState(activeHospitalId, appState);

        $('generate-bill-modal').classList.add('hidden');
        renderStaffPatientsTab();
        showToast('Post-Checkup Bill Issued', 'Bill #' + billNo + ' issued (₹' + depositDeducted + ' deposit deducted).');
        openBillModal(pt.id, billNo);
      });

      /* ---- Staff Tab C: Patient Safety & Live GPS ---- */
      function applySafetyMapLabels() {
        if (!activeHospitalId) return;
        const m = HOSPITALS[activeHospitalId].mapLabels;
        $('safety-map-corridor').textContent = m.corridor;
        $('safety-map-w1-title').textContent = m.w1Title;
        $('safety-map-w2-title').textContent = m.w2Title;
        $('safety-map-w3-title').textContent = m.w3Title;
      }

      function playAlertChime() {
        if (!safetySoundOn) return;
        try {
          const AudioCtx = window.AudioContext || window.webkitAudioContext;
          if (!AudioCtx) return;
          const ctx = new AudioCtx();
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(880, ctx.currentTime);
          osc.frequency.setValueAtTime(660, ctx.currentTime + 0.14);
          gain.gain.setValueAtTime(0.08, ctx.currentTime);
          gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.35);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start();
          osc.stop(ctx.currentTime + 0.36);
        } catch (e) {}
      }

      function renderStaffSafetyTab() {
        if (!appState) return;
        const tracked = appState.trackedPatients || [];
        const activeAlert = tracked.find((t) => t.alertType);

        $('st-safety-alert-dot').classList.toggle('hidden', !activeAlert);
        const banner = $('staff-emergency-banner');
        if (activeAlert) {
          banner.classList.remove('hidden');
          $('emg-title').textContent = activeAlert.alertType === 'fall' ? 'URGENT: FALL DETECTED' : 'URGENT: RESTRICTED AREA BREACH';
          $('emg-desc').textContent = activeAlert.name + ' — ' + activeAlert.zone;
          $('emg-meta').textContent = activeAlert.dispatched ? 'Response team dispatched • Monitoring live coordinates' : 'Immediate nurse/security response required';
        } else {
          banner.classList.add('hidden');
        }

        // Render SVG markers
        const layer = $('safety-markers-layer');
        layer.innerHTML = tracked.map((t) => {
          const isAlert = Boolean(t.alertType);
          const color = isAlert ? '#DC2626' : '#1B8A8F';
          return (
            '<g transform="translate(' + t.x + ',' + t.y + ')">' +
            (isAlert ? '<circle r="15" fill="#DC2626" class="gps-ring"/>' : '') +
            '<circle r="8.5" fill="' + color + '" stroke="#FFFFFF" stroke-width="2.5"/>' +
            '<text y="-13" text-anchor="middle" fill="var(--ink)" font-size="10" font-weight="800">' + escapeHtml(t.name.split(' ')[0]) + '</text>' +
            '</g>'
          );
        }).join('');

        // Render Roster
        const roster = $('st-roster-list');
        roster.innerHTML = '';
        tracked.forEach((t) => {
          const row = document.createElement('div');
          row.className = 'surface-soft rounded-xl p-2.5 flex items-center justify-between gap-2 text-xs';
          row.innerHTML =
            '<div>' +
            '<div class="font-extrabold">' + escapeHtml(t.name) + '</div>' +
            '<div class="text-sub font-semibold">' + escapeHtml(t.zone) + ' &bull; ' + escapeHtml(t.room) + '</div>' +
            '</div>' +
            '<span class="px-2.5 py-0.5 rounded-full text-[11px] font-extrabold ' + (t.alertType ? 'badge-alert' : 'badge-safe') + '">' +
            escapeHtml(t.alertType ? (t.alertType === 'fall' ? 'Fall Alert' : 'Restricted') : 'Safe') +
            '</span>';
          row.style.cursor = 'pointer';
          row.addEventListener('click', () => focusSafetyMarker(t));
          roster.appendChild(row);
        });

        // Render Incident Log
        const logEl = $('st-incident-log');
        logEl.innerHTML = (appState.incidents || []).map((inc) =>
          '<li class="p-2 rounded-lg surface-soft font-semibold">' +
          '<span class="text-sub font-extrabold mr-1.5">[' + escapeHtml(inc.time) + ']</span>' +
          escapeHtml(inc.text) +
          '</li>'
        ).join('');
      }

      function focusSafetyMarker(t) {
        const ring = $('safety-focus-ring');
        ring.setAttribute('cx', t.x);
        ring.setAttribute('cy', t.y);
        ring.setAttribute('opacity', '1');
        setTimeout(() => ring.setAttribute('opacity', '0'), 1800);
      }

      function startSafetyLoop() {
        stopSafetyLoop();
        safetyInterval = setInterval(() => {
          if (!safetyTrackingOn || !activeHospitalId || !session || session.role !== 'staff') return;
          appState = loadHospitalState(activeHospitalId);
          appState.trackedPatients.forEach((t) => {
            if (!t.alertType) {
              t.x = Math.max(46, Math.min(554, t.homeX + Math.round((Math.random() - 0.5) * 28)));
              t.y = Math.max(84, Math.min(340, t.homeY + Math.round((Math.random() - 0.5) * 24)));
            }
          });
          saveHospitalState(activeHospitalId, appState);
          renderStaffSafetyTab();
        }, 3200);
      }

      function stopSafetyLoop() {
        if (safetyInterval) {
          clearInterval(safetyInterval);
          safetyInterval = null;
        }
      }

      $('st-tracking-toggle').addEventListener('click', () => {
        safetyTrackingOn = !safetyTrackingOn;
        $('st-tracking-dot').style.backgroundColor = safetyTrackingOn ? '#16A34A' : '#94A3B8';
        $('st-tracking-label').textContent = safetyTrackingOn ? 'Live GPS: Active' : 'Live GPS: Paused';
      });

      $('st-sound-toggle').addEventListener('click', () => {
        safetySoundOn = !safetySoundOn;
        $('st-sound-toggle').textContent = safetySoundOn ? 'Alert Chime: On' : 'Alert Chime: Off';
      });

      $('sim-fall-btn').addEventListener('click', () => {
        if (!activeHospitalId) return;
        appState = loadHospitalState(activeHospitalId);
        const t = appState.trackedPatients[0];
        if (!t) return;
        t.alertType = 'fall';
        t.status = 'Fall Detected';
        t.dispatched = false;
        t.x = 300;
        t.y = 148;
        t.zone = 'Main Corridor (Fall Sensor Triggered)';
        appState.incidents.unshift({ time: timeNow(), text: 'FALL ALERT: ' + t.name + ' near Main Corridor.', level: 'danger' });
        saveHospitalState(activeHospitalId, appState);
        playAlertChime();
        renderStaffSafetyTab();
        focusSafetyMarker(t);
        showToast('Fall Alert Triggered', t.name + ' needs immediate assistance.', 'danger');
      });

      $('sim-wander-btn').addEventListener('click', () => {
        if (!activeHospitalId) return;
        appState = loadHospitalState(activeHospitalId);
        const t = appState.trackedPatients[1] || appState.trackedPatients[0];
        if (!t) return;
        t.alertType = 'wander';
        t.status = 'Restricted Breach';
        t.dispatched = false;
        t.x = 458;
        t.y = 290;
        t.zone = 'RESTRICTED AREA (Surgical Sterile)';
        appState.incidents.unshift({ time: timeNow(), text: 'RESTRICTED BREACH: ' + t.name + ' entered Surgical Sterile zone.', level: 'danger' });
        saveHospitalState(activeHospitalId, appState);
        playAlertChime();
        renderStaffSafetyTab();
        focusSafetyMarker(t);
        showToast('Restricted Area Breach', t.name + ' entered restricted zone.', 'danger');
      });

      $('emg-locate-btn').addEventListener('click', () => {
        const activeAlert = (appState.trackedPatients || []).find((t) => t.alertType);
        if (activeAlert) focusSafetyMarker(activeAlert);
      });

      $('emg-dispatch-btn').addEventListener('click', () => {
        appState = loadHospitalState(activeHospitalId);
        const activeAlert = (appState.trackedPatients || []).find((t) => t.alertType);
        if (!activeAlert) return;
        activeAlert.dispatched = true;
        appState.incidents.unshift({ time: timeNow(), text: 'Staff response team dispatched to ' + activeAlert.name + ' (' + activeAlert.zone + ').', level: 'info' });
        saveHospitalState(activeHospitalId, appState);
        renderStaffSafetyTab();
        showToast('Staff Dispatched', 'Nearest nurse & security team en route.');
      });

      $('emg-resolve-btn').addEventListener('click', () => {
        appState = loadHospitalState(activeHospitalId);
        const hosp = HOSPITALS[activeHospitalId];
        appState.trackedPatients.forEach((t) => {
          if (t.alertType) {
            t.alertType = null;
            t.status = 'Safe';
            t.dispatched = false;
            t.x = t.homeX;
            t.y = t.homeY;
            t.zone = hosp.mapLabels.w1Title;
            appState.incidents.unshift({ time: timeNow(), text: 'Resolved Safe: ' + t.name + ' escorted back safely.', level: 'info' });
          }
        });
        saveHospitalState(activeHospitalId, appState);
        renderStaffSafetyTab();
        showToast('Alert Resolved', 'Patient safely returned to supervised ward.');
      });

      /* =========================================================
       * 14. Cross-Tab LocalStorage Live Sync & Initial Boot
       * ======================================================= */
      window.addEventListener('storage', (e) => {
        if (!activeHospitalId) {
          renderDirectory();
          return;
        }
        if (e.key === STORAGE_PREFIX + activeHospitalId) {
          appState = loadHospitalState(activeHospitalId);
          if (session && session.hospitalId === activeHospitalId) {
            if (session.role === 'patient') renderPatientAll();
            else if (session.role === 'staff') renderStaffAll();
          } else {
            showAuthView();
          }
        }
      });

      // Initialize application on load
      try {
        handleRoute();
      } catch (err) {
        console.error('Initialization error:', err);
      }
    })();
