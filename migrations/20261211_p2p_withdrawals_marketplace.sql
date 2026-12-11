-- CERTI-PAY P2P marketplace, long-term offers and Web Push subscriptions.
-- Financial reservations continue to use certified_financial_state and CERTI-PAY ESCROW.
CREATE TABLE IF NOT EXISTS public.certified_p2p_offers (
  id text PRIMARY KEY,
  owner_id text NOT NULL,
  owner_name text NOT NULL,
  owner_code text NOT NULL,
  direction text NOT NULL CHECK(direction IN ('SELL_CERTI','BUY_CERTI')),
  offer_format text NOT NULL CHECK(offer_format IN ('SINGLE','LONG_TERM')),
  currency_code text NOT NULL,
  currency_decimals integer NOT NULL DEFAULT 0,
  total_minor bigint NOT NULL CHECK(total_minor > 0),
  total_amount numeric(20,6) NOT NULL,
  remaining_minor bigint NOT NULL CHECK(remaining_minor >= 0),
  reserved_remaining_minor bigint NOT NULL DEFAULT 0 CHECK(reserved_remaining_minor >= 0),
  mobile_total_xaf bigint NOT NULL CHECK(mobile_total_xaf > 0),
  min_tranche_minor bigint NOT NULL CHECK(min_tranche_minor > 0),
  max_tranche_minor bigint NOT NULL CHECK(max_tranche_minor >= min_tranche_minor),
  providers text[] NOT NULL,
  mobile_phone text NOT NULL DEFAULT '',
  mobile_account_name text NOT NULL DEFAULT '',
  duration_minutes integer NOT NULL DEFAULT 30,
  reserve_mode text NOT NULL CHECK(reserve_mode IN ('ADVANCE','PER_REQUEST')),
  status text NOT NULL DEFAULT 'OPEN' CHECK(status IN ('OPEN','CLOSED')),
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS certified_p2p_offers_open_idx
  ON public.certified_p2p_offers(status, created_at DESC);

CREATE TABLE IF NOT EXISTS public.certified_p2p_offer_requests (
  id text PRIMARY KEY,
  offer_id text NOT NULL REFERENCES public.certified_p2p_offers(id),
  requester_id text NOT NULL,
  requester_name text NOT NULL,
  requester_code text NOT NULL,
  amount_minor bigint NOT NULL CHECK(amount_minor > 0),
  app_amount numeric(20,6) NOT NULL,
  mobile_amount_xaf bigint NOT NULL CHECK(mobile_amount_xaf > 0),
  provider text NOT NULL CHECK(provider IN ('MTN_MOMO','ORANGE_MONEY')),
  mobile_phone text,
  mobile_account_name text,
  status text NOT NULL DEFAULT 'PENDING' CHECK(status IN ('PENDING','ACCEPTED','DECLINED','CANCELLED')),
  order_id text,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS certified_p2p_requests_offer_idx
  ON public.certified_p2p_offer_requests(offer_id,status,created_at DESC);

-- A Mobile Money SMS reference can only support one Certi-Pay P2P exchange.
CREATE TABLE IF NOT EXISTS public.certified_escrow_sms_references (
  reference text PRIMARY KEY,
  order_id text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

-- VAPID keys are generated once and stored in Neon; only the public key is exposed to devices.
CREATE TABLE IF NOT EXISTS public.certified_p2p_push_config (
  singleton_id integer PRIMARY KEY DEFAULT 1 CHECK(singleton_id=1),
  public_key text NOT NULL,
  private_key text NOT NULL,
  subject text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE TABLE IF NOT EXISTS public.certified_p2p_push_subscriptions (
  id bigserial PRIMARY KEY,
  user_id text NOT NULL,
  endpoint text NOT NULL UNIQUE,
  p256dh text NOT NULL,
  auth text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS certified_p2p_push_user_idx
  ON public.certified_p2p_push_subscriptions(user_id);

CREATE TABLE IF NOT EXISTS public.certified_p2p_offer_allocations (
  order_id text PRIMARY KEY,
  offer_id text NOT NULL,
  request_id text NOT NULL,
  amount_minor bigint NOT NULL CHECK(amount_minor > 0),
  created_at timestamptz NOT NULL DEFAULT now()
);
