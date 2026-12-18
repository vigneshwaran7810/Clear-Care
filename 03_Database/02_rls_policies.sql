-- ClearCare — Row Level Security Policies (02_rls_policies.sql)
-- Enable RLS on all tables for Supabase security

ALTER TABLE hospitals ENABLE ROW LEVEL SECURITY;
ALTER TABLE departments ENABLE ROW LEVEL SECURITY;
ALTER TABLE patients ENABLE ROW LEVEL SECURITY;
ALTER TABLE medical_reports ENABLE ROW LEVEL SECURITY;
ALTER TABLE bills ENABLE ROW LEVEL SECURITY;
ALTER TABLE comfort_and_food_requests ENABLE ROW LEVEL SECURITY;
ALTER TABLE notifications ENABLE ROW LEVEL SECURITY;
ALTER TABLE safety_incidents ENABLE ROW LEVEL SECURITY;

-- Public read access for hospital directory & departments
CREATE POLICY "Public read hospitals" ON hospitals FOR SELECT USING (true);
CREATE POLICY "Public read departments" ON departments FOR SELECT USING (true);

-- Patients can read/update their own records (replace with auth.uid() mapping in production)
CREATE POLICY "Allow read patients" ON patients FOR SELECT USING (true);
CREATE POLICY "Allow insert patients" ON patients FOR INSERT WITH CHECK (true);
CREATE POLICY "Allow read reports" ON medical_reports FOR SELECT USING (true);
CREATE POLICY "Allow read bills" ON bills FOR SELECT USING (true);
CREATE POLICY "Allow read notifications" ON notifications FOR SELECT USING (true);
CREATE POLICY "Allow insert comfort requests" ON comfort_and_food_requests FOR INSERT WITH CHECK (true);
CREATE POLICY "Allow read comfort requests" ON comfort_and_food_requests FOR SELECT USING (true);
CREATE POLICY "Allow read safety incidents" ON safety_incidents FOR SELECT USING (true);
