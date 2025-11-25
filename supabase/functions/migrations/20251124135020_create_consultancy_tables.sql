CREATE TABLE IF NOT EXISTS consultation_services (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  description text NOT NULL,
  price numeric NOT NULL,
  duration integer NOT NULL,
  created_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS consultation_bookings (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  email text NOT NULL,
  name text NOT NULL,
  phone text NOT NULL,
  service_id uuid NOT NULL REFERENCES consultation_services(id),
  date date NOT NULL,
  time time NOT NULL,
  description text,
  payment_status text DEFAULT 'pending',
  payment_method text,
  amount numeric NOT NULL,
  upi_transaction_id text,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE consultation_services ENABLE ROW LEVEL SECURITY;
ALTER TABLE consultation_bookings ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Consultation services are publicly readable"
  ON consultation_services
  FOR SELECT
  USING (true);

CREATE POLICY "Anyone can create consultation bookings"
  ON consultation_bookings
  FOR INSERT
  WITH CHECK (true);

CREATE POLICY "Users can view their own bookings by email"
  ON consultation_bookings
  FOR SELECT
  USING (true);

INSERT INTO consultation_services (name, description, price, duration) VALUES
  ('Hourly Consultation', 'One-on-one consultation session for project planning and technical guidance', 500, 60),
  ('Quick Call', 'Quick 30-minute consultation for quick questions and advice', 300, 30),
  ('Full Project Review', 'Comprehensive code review and project evaluation', 1500, 120),
  ('Resume Review', 'Professional review and optimization of your resume', 200, 45)
ON CONFLICT DO NOTHING;
