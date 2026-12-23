CREATE TABLE email_verifications (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  code_hash TEXT NOT NULL,
  user_id UUID UNIQUE REFERENCES users(id) ON DELETE CASCADE,
  attempts INTEGER DEFAULT 0 CHECK (attempts >= 0), 
  expires_in TIMESTAMPTZ DEFAULT NOW(),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
)