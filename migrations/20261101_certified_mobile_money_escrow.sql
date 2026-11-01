CREATE TABLE IF NOT EXISTS public.certified_escrow_orders (
 id text PRIMARY KEY, seller_id text NOT NULL, seller_name text NOT NULL, seller_code text NOT NULL,
 buyer_id text, buyer_name text, buyer_code text, currency_code text NOT NULL,
 app_amount_minor bigint NOT NULL CHECK (app_amount_minor > 0), app_amount numeric(20,6) NOT NULL,
 mobile_amount_xaf bigint NOT NULL CHECK (mobile_amount_xaf > 0),
 provider text NOT NULL CHECK (provider IN ('MTN_MOMO','ORANGE_MONEY')),
 seller_phone text NOT NULL, seller_account_name text NOT NULL,
 status text NOT NULL CHECK (status IN ('OPEN','MATCHED','DISPUTED','COMPLETED','CANCELLED')),
 buyer_paid_confirmed boolean NOT NULL DEFAULT false, seller_received_confirmed boolean NOT NULL DEFAULT false,
 expires_at timestamptz NOT NULL, created_at timestamptz NOT NULL DEFAULT now(),
 updated_at timestamptz NOT NULL DEFAULT now(), dispute_reason text, closed_at timestamptz
);
CREATE INDEX IF NOT EXISTS certified_escrow_orders_status_expiry_idx ON public.certified_escrow_orders(status, expires_at);

-- Dedicated technical account: never a user wallet. One balance per currency.
CREATE TABLE IF NOT EXISTS public.certified_escrow_accounts (
 account_code text NOT NULL DEFAULT 'CERTI-PAY-ESCROW',
 account_name text NOT NULL DEFAULT 'CERTI-PAY ESCROW',
 currency_code text NOT NULL,
 balance_minor bigint NOT NULL DEFAULT 0 CHECK (balance_minor >= 0),
 updated_at timestamptz NOT NULL DEFAULT now(),
 PRIMARY KEY (account_code, currency_code)
);
ALTER TABLE public.certified_escrow_accounts ADD COLUMN IF NOT EXISTS account_code text NOT NULL DEFAULT 'CERTI-PAY-ESCROW';
ALTER TABLE public.certified_escrow_accounts ADD COLUMN IF NOT EXISTS account_name text NOT NULL DEFAULT 'CERTI-PAY ESCROW';
DO $$ BEGIN
 IF EXISTS(SELECT 1 FROM pg_constraint WHERE conrelid='public.certified_escrow_accounts'::regclass AND contype='p' AND conname='certified_escrow_accounts_pkey') THEN
  ALTER TABLE public.certified_escrow_accounts DROP CONSTRAINT certified_escrow_accounts_pkey;
 END IF;
 IF NOT EXISTS(SELECT 1 FROM pg_constraint WHERE conrelid='public.certified_escrow_accounts'::regclass AND contype='p') THEN
  ALTER TABLE public.certified_escrow_accounts ADD PRIMARY KEY(account_code,currency_code);
 END IF;
END $$;

CREATE TABLE IF NOT EXISTS public.certified_escrow_ledger (
 id bigserial PRIMARY KEY, order_id text NOT NULL, entry_type text NOT NULL,
 currency_code text NOT NULL, amount_minor bigint NOT NULL, actor_user_id text,
 details jsonb NOT NULL DEFAULT '{}'::jsonb, created_at timestamptz NOT NULL DEFAULT now()
);
CREATE TABLE IF NOT EXISTS public.certified_escrow_proofs (
 id text PRIMARY KEY, order_id text NOT NULL REFERENCES public.certified_escrow_orders(id),
 uploaded_by text NOT NULL, file_name text NOT NULL, mime_type text NOT NULL, content bytea NOT NULL,
 sha256 text NOT NULL, transaction_reference text, note text, created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS certified_escrow_proofs_order_idx ON public.certified_escrow_proofs(order_id,created_at);
