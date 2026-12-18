-- ClearCare — Demonstration Seed Data (03_seed_demo_data.sql)

INSERT INTO hospitals (id, name, city, wing, address, prefix, current_serving, next_ticket_seq, next_reg_seq, next_bill_seq)
VALUES
  ('gh-covai', 'Government Hospital Covai', 'Coimbatore', 'Coimbatore Medical College Hospital (CMCH)', 'Trichy Road, Gopalapuram, Coimbatore — 641018', 'CV', 10, 15, 3001, 2),
  ('gh-madurai', 'Government Hospital Madurai', 'Madurai', 'Government Rajaji Hospital (GRH)', 'Panagal Road, Alwarpuram, Madurai — 625020', 'MD', 6, 12, 3001, 2),
  ('gh-chennai', 'Government Hospital Chennai', 'Chennai', 'Rajiv Gandhi Govt General Hospital (RGGGH)', 'EVR Periyar Salai, Park Town, Chennai — 600003', 'CH', 18, 24, 3001, 2),
  ('gh-trichy', 'Government Hospital Trichy', 'Tiruchirappalli', 'Mahatma Gandhi Memorial Govt Hospital (MGMGH)', 'EVR Rd, Puthur, Tiruchirappalli — 620017', 'TR', 4, 9, 3001, 2)
ON CONFLICT (id) DO NOTHING;

INSERT INTO patients (id, hospital_id, full_name, age, gender, phone, dept_key, ticket_num, registration_deposit, deposit_method, deposit_txn_ref, checkup_completed)
VALUES
  ('CV-1042', 'gh-covai', 'Karthikeyan Natarajan', 34, 'Male', '+91 98422 11042', 'general', 14, 500.00, 'UPI (GPay / PhonePe / Paytm)', 'DEP-CV-104201', FALSE),
  ('CV-2088', 'gh-covai', 'Muruganandam Pillai', 58, 'Male', '+91 98422 82088', 'cardiology', 9, 500.00, 'UPI (GPay / PhonePe / Paytm)', 'DEP-CV-208802', TRUE),
  ('MD-3015', 'gh-madurai', 'Anandhi Velmurugan', 29, 'Female', '+91 98430 33015', 'orthopedics', 10, 500.00, 'UPI (GPay / PhonePe / Paytm)', 'DEP-MD-301501', FALSE),
  ('CH-4011', 'gh-chennai', 'Divya Bharathi S', 31, 'Female', '+91 98401 44011', 'general', 22, 500.00, 'Debit / Credit Card', 'DEP-CH-401101', FALSE),
  ('TR-5020', 'gh-trichy', 'Sangeetha Ramesh', 28, 'Female', '+91 98424 55020', 'pediatrics', 7, 500.00, 'UPI (GPay / PhonePe / Paytm)', 'DEP-TR-502001', FALSE)
ON CONFLICT (id) DO NOTHING;
