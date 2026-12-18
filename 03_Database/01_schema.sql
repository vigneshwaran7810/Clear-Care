-- ClearCare — Tamil Nadu Smart Hospital Network
-- Supabase / PostgreSQL Schema (01_schema.sql)

CREATE EXTENSION IF NOT EXISTS "pgcrypto";

CREATE TABLE IF NOT EXISTS hospitals (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    city TEXT NOT NULL,
    wing TEXT NOT NULL,
    address TEXT NOT NULL,
    prefix TEXT NOT NULL,
    current_serving INT NOT NULL DEFAULT 1,
    next_ticket_seq INT NOT NULL DEFAULT 10,
    next_reg_seq INT NOT NULL DEFAULT 3001,
    next_bill_seq INT NOT NULL DEFAULT 1,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS departments (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    hospital_id TEXT NOT NULL REFERENCES hospitals(id) ON DELETE CASCADE,
    dept_key TEXT NOT NULL,
    label TEXT NOT NULL,
    doctor_name TEXT NOT NULL,
    room TEXT NOT NULL,
    map_slot TEXT NOT NULL,
    UNIQUE(hospital_id, dept_key)
);

CREATE TABLE IF NOT EXISTS patients (
    id TEXT PRIMARY KEY,
    hospital_id TEXT NOT NULL REFERENCES hospitals(id) ON DELETE CASCADE,
    full_name TEXT NOT NULL,
    age INT NOT NULL CHECK (age >= 0 AND age <= 120),
    gender TEXT NOT NULL,
    phone TEXT NOT NULL,
    dept_key TEXT NOT NULL,
    ticket_num INT NOT NULL,
    safety_watch BOOLEAN DEFAULT FALSE,
    emergency_notes TEXT,
    registration_deposit NUMERIC(10,2) DEFAULT 500.00,
    deposit_method TEXT,
    deposit_txn_ref TEXT,
    checkup_completed BOOLEAN DEFAULT FALSE,
    visit_count INT DEFAULT 1,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS medical_reports (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    patient_id TEXT NOT NULL REFERENCES patients(id) ON DELETE CASCADE,
    hospital_id TEXT NOT NULL REFERENCES hospitals(id) ON DELETE CASCADE,
    title TEXT NOT NULL,
    category TEXT NOT NULL,
    doctor_name TEXT NOT NULL,
    status TEXT NOT NULL DEFAULT 'Normal',
    summary TEXT,
    notes TEXT,
    rows_json JSONB DEFAULT '[]'::jsonb,
    report_date DATE DEFAULT CURRENT_DATE,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS bills (
    bill_no TEXT PRIMARY KEY,
    patient_id TEXT NOT NULL REFERENCES patients(id) ON DELETE CASCADE,
    hospital_id TEXT NOT NULL REFERENCES hospitals(id) ON DELETE CASCADE,
    ticket_label TEXT NOT NULL,
    subtotal NUMERIC(10,2) NOT NULL DEFAULT 0,
    subsidy_applied BOOLEAN DEFAULT FALSE,
    subsidy_amount NUMERIC(10,2) DEFAULT 0,
    deposit_paid NUMERIC(10,2) DEFAULT 0,
    deposit_deducted NUMERIC(10,2) DEFAULT 0,
    refund_amount NUMERIC(10,2) DEFAULT 0,
    net_total NUMERIC(10,2) NOT NULL DEFAULT 0,
    status TEXT NOT NULL DEFAULT 'Unpaid',
    payment_method TEXT,
    txn_ref TEXT,
    items_json JSONB DEFAULT '[]'::jsonb,
    issued_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS comfort_and_food_requests (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    hospital_id TEXT NOT NULL REFERENCES hospitals(id) ON DELETE CASCADE,
    patient_id TEXT NOT NULL REFERENCES patients(id) ON DELETE CASCADE,
    is_food_order BOOLEAN DEFAULT FALSE,
    item_summary TEXT NOT NULL,
    qty INT DEFAULT 1,
    amount NUMERIC(10,2) DEFAULT 0,
    payment_method TEXT,
    payment_status TEXT DEFAULT 'Free',
    txn_ref TEXT,
    fulfilled BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS notifications (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    hospital_id TEXT NOT NULL REFERENCES hospitals(id) ON DELETE CASCADE,
    target_patient_id TEXT, -- NULL means broadcast to ALL
    channel TEXT NOT NULL DEFAULT 'App',
    message TEXT NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS safety_incidents (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    hospital_id TEXT NOT NULL REFERENCES hospitals(id) ON DELETE CASCADE,
    patient_id TEXT,
    patient_name TEXT NOT NULL,
    alert_type TEXT NOT NULL,
    zone TEXT NOT NULL,
    dispatched BOOLEAN DEFAULT FALSE,
    resolved BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMPTZ DEFAULT NOW()
);
