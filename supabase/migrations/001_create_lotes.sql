-- MangoChain AI: tabla de lotes
CREATE TABLE IF NOT EXISTS lotes (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  variedad TEXT NOT NULL,
  ubicacion TEXT NOT NULL,
  calidad INTEGER NOT NULL,
  precio NUMERIC(10,2) NOT NULL,
  tendencia TEXT,
  explicacion TEXT,
  foto_url TEXT,
  qr_data TEXT,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- RLS: permitir lecturas públicas y escrituras anónimas
ALTER TABLE lotes ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Allow public read" ON lotes;
DROP POLICY IF EXISTS "Allow public insert" ON lotes;

CREATE POLICY "Allow public read" ON lotes FOR SELECT USING (true);
CREATE POLICY "Allow public insert" ON lotes FOR INSERT WITH CHECK (true);
