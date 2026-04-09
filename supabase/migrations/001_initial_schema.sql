-- ============================================================
-- Sentinela Data Dops — Schema Inicial
-- Migração 001: profiles, audits, RLS e triggers
-- ============================================================

-- ------------------------------------------------------------
-- Função utilitária: atualiza updated_at automaticamente
-- ------------------------------------------------------------
CREATE OR REPLACE FUNCTION set_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- ------------------------------------------------------------
-- Tabela: profiles
-- Estende auth.users com dados de negócio
-- ------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.profiles (
  id           UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  full_name    TEXT,
  company_name TEXT,
  plan_type    TEXT NOT NULL DEFAULT 'free'
                  CHECK (plan_type IN ('free', 'report', 'pro', 'enterprise')),
  role         TEXT NOT NULL DEFAULT 'user'
                  CHECK (role IN ('user', 'admin')),
  created_at   TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at   TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TRIGGER trg_profiles_updated_at
  BEFORE UPDATE ON public.profiles
  FOR EACH ROW EXECUTE FUNCTION set_updated_at();

-- ------------------------------------------------------------
-- Tabela: audits
-- Armazena respostas e score de cada auditoria
-- ------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.audits (
  id         UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id    UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  answers    JSONB NOT NULL DEFAULT '{}',
  risk_level TEXT,
  score      INTEGER,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_audits_user_created
  ON public.audits (user_id, created_at DESC);

CREATE TRIGGER trg_audits_updated_at
  BEFORE UPDATE ON public.audits
  FOR EACH ROW EXECUTE FUNCTION set_updated_at();

-- ------------------------------------------------------------
-- Row Level Security
-- ------------------------------------------------------------
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.audits   ENABLE ROW LEVEL SECURITY;

-- profiles: usuário acessa apenas o próprio registro
CREATE POLICY "profiles_select_own"
  ON public.profiles FOR SELECT
  USING (auth.uid() = id);

CREATE POLICY "profiles_insert_own"
  ON public.profiles FOR INSERT
  WITH CHECK (auth.uid() = id);

CREATE POLICY "profiles_update_own"
  ON public.profiles FOR UPDATE
  USING (auth.uid() = id);

-- profiles: admin pode ler todos os registros
CREATE POLICY "profiles_select_admin"
  ON public.profiles FOR SELECT
  USING (
    (auth.jwt() -> 'user_metadata' ->> 'role') = 'admin'
  );

-- audits: usuário acessa apenas as próprias auditorias
CREATE POLICY "audits_select_own"
  ON public.audits FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "audits_insert_own"
  ON public.audits FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "audits_update_own"
  ON public.audits FOR UPDATE
  USING (auth.uid() = user_id);

-- audits: admin pode ler todas as auditorias
CREATE POLICY "audits_select_admin"
  ON public.audits FOR SELECT
  USING (
    (auth.jwt() -> 'user_metadata' ->> 'role') = 'admin'
  );

-- ------------------------------------------------------------
-- Trigger: auto-cria profile ao registrar usuário
-- Role é SEMPRE 'user' — nunca promover via self-registration
-- ------------------------------------------------------------
CREATE OR REPLACE FUNCTION handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (id, full_name, company_name, plan_type, role)
  VALUES (
    NEW.id,
    NEW.raw_user_meta_data ->> 'full_name',
    NEW.raw_user_meta_data ->> 'company_name',
    COALESCE(NEW.raw_user_meta_data ->> 'plan_type', 'free'),
    'user'  -- role fixo: nunca promovido por self-registration
  )
  ON CONFLICT (id) DO NOTHING;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE OR REPLACE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION handle_new_user();
