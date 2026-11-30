-- Sri Deepam store schema.
-- Money is stored in paise (BIGINT) so there are no rounding errors.
-- Personal data (phone, address) lives only in customer_order and enquiry, and is
-- anonymised by a scheduled job after the retention period.

CREATE TABLE product (
    id           BIGSERIAL PRIMARY KEY,
    slug         VARCHAR(40)  NOT NULL UNIQUE,
    name         VARCHAR(120) NOT NULL,
    name_ta      VARCHAR(120) NOT NULL,
    category     VARCHAR(20)  NOT NULL CHECK (category IN ('kuthu','bird','tall','agal','pooja')),
    art          VARCHAR(20)  NOT NULL,
    top_style    VARCHAR(20),
    tone         VARCHAR(20),
    flag         VARCHAR(30),
    description  VARCHAR(400) NOT NULL,
    popularity   INT          NOT NULL DEFAULT 100,
    active       BOOLEAN      NOT NULL DEFAULT TRUE,
    created_at   TIMESTAMPTZ  NOT NULL DEFAULT now(),
    updated_at   TIMESTAMPTZ  NOT NULL DEFAULT now()
);

CREATE TABLE product_size (
    id           BIGSERIAL PRIMARY KEY,
    product_id   BIGINT   NOT NULL REFERENCES product(id) ON DELETE RESTRICT,
    height_in    SMALLINT NOT NULL CHECK (height_in BETWEEN 1 AND 120),
    weight_g     INT      NOT NULL CHECK (weight_g > 0),
    price_paise  BIGINT   NOT NULL CHECK (price_paise > 0),
    stock        INT      NOT NULL DEFAULT 0 CHECK (stock >= 0),
    active       BOOLEAN  NOT NULL DEFAULT TRUE,
    version      BIGINT   NOT NULL DEFAULT 0,
    UNIQUE (product_id, height_in)
);
CREATE INDEX ix_product_size_product ON product_size(product_id);

-- Discount slabs on total pieces in one order. discount_bp = basis points (1500 = 15%).
CREATE TABLE pricing_slab (
    min_pieces   INT PRIMARY KEY CHECK (min_pieces >= 0),
    discount_bp  INT NOT NULL CHECK (discount_bp BETWEEN 0 AND 9000),
    label        VARCHAR(40) NOT NULL
);

CREATE TABLE customer_order (
    id               BIGSERIAL PRIMARY KEY,
    code             VARCHAR(16)  NOT NULL UNIQUE,          -- random, safe to show the customer
    idempotency_key  UUID         NOT NULL UNIQUE,
    request_hash     VARCHAR(64)     NOT NULL,
    status           VARCHAR(16)  NOT NULL CHECK (status IN ('NEW','CONFIRMED','PAID','DISPATCHED','DELIVERED','CANCELLED')),
    buyer_type       VARCHAR(16)  NOT NULL CHECK (buyer_type IN ('RETAIL','WHOLESALE')),
    customer_name    VARCHAR(80)  NOT NULL,
    phone            VARCHAR(16)  NOT NULL,
    city             VARCHAR(60)  NOT NULL,
    address          VARCHAR(300) NOT NULL,
    pincode          VARCHAR(6)     NOT NULL,
    notes            VARCHAR(500),
    pieces           INT          NOT NULL CHECK (pieces > 0),
    weight_g         BIGINT       NOT NULL,
    subtotal_paise   BIGINT       NOT NULL,
    discount_paise   BIGINT       NOT NULL,
    shipping_paise   BIGINT       NOT NULL,
    shipping_quoted  BOOLEAN      NOT NULL,                 -- false = transport priced later
    total_paise      BIGINT       NOT NULL,
    client_ip_hash   VARCHAR(64),
    anonymised       BOOLEAN      NOT NULL DEFAULT FALSE,
    created_at       TIMESTAMPTZ  NOT NULL DEFAULT now(),
    updated_at       TIMESTAMPTZ  NOT NULL DEFAULT now(),
    version          BIGINT       NOT NULL DEFAULT 0
);
CREATE INDEX ix_order_created ON customer_order(created_at DESC);
CREATE INDEX ix_order_status_created ON customer_order(status, created_at DESC);

CREATE TABLE order_line (
    id               BIGSERIAL PRIMARY KEY,
    order_id         BIGINT      NOT NULL REFERENCES customer_order(id) ON DELETE CASCADE,
    size_id          BIGINT      NOT NULL REFERENCES product_size(id),
    product_name     VARCHAR(120) NOT NULL,                 -- snapshot at order time
    height_in        SMALLINT    NOT NULL,
    weight_g         INT         NOT NULL,
    unit_price_paise BIGINT      NOT NULL,
    quantity         INT         NOT NULL CHECK (quantity BETWEEN 1 AND 5000),
    ready_quantity   INT         NOT NULL CHECK (ready_quantity >= 0),   -- taken from stock; rest is made to order
    line_total_paise BIGINT      NOT NULL
);
CREATE INDEX ix_order_line_order ON order_line(order_id);

CREATE TABLE enquiry (
    id              BIGSERIAL PRIMARY KEY,
    name            VARCHAR(80)  NOT NULL,
    business        VARCHAR(120),
    phone           VARCHAR(16)  NOT NULL,
    city            VARCHAR(60)  NOT NULL,
    buyer_type      VARCHAR(30)  NOT NULL,
    product_slug    VARCHAR(40),
    height_in       SMALLINT,
    quantity        INT          NOT NULL CHECK (quantity BETWEEN 1 AND 100000),
    notes           VARCHAR(500),
    status          VARCHAR(16)  NOT NULL DEFAULT 'NEW' CHECK (status IN ('NEW','CONTACTED','QUOTED','WON','LOST')),
    client_ip_hash  VARCHAR(64),
    anonymised      BOOLEAN      NOT NULL DEFAULT FALSE,
    created_at      TIMESTAMPTZ  NOT NULL DEFAULT now()
);
CREATE INDEX ix_enquiry_created ON enquiry(created_at DESC);

CREATE TABLE admin_user (
    id               BIGSERIAL PRIMARY KEY,
    username         VARCHAR(40)  NOT NULL UNIQUE,
    password_hash    VARCHAR(200) NOT NULL,
    totp_secret_enc  VARCHAR(200),          -- AES-GCM encrypted; NULL until 2FA is set up
    totp_enabled     BOOLEAN      NOT NULL DEFAULT FALSE,
    totp_last_step   BIGINT       NOT NULL DEFAULT 0,    -- blocks reuse of a code
    failed_attempts  INT          NOT NULL DEFAULT 0,
    locked_until     TIMESTAMPTZ,
    last_login_at    TIMESTAMPTZ,
    created_at       TIMESTAMPTZ  NOT NULL DEFAULT now()
);

CREATE TABLE audit_log (
    id              BIGSERIAL PRIMARY KEY,
    actor           VARCHAR(40)  NOT NULL,
    action          VARCHAR(40)  NOT NULL,
    target          VARCHAR(80),
    detail          VARCHAR(500),
    client_ip_hash  VARCHAR(64),
    created_at      TIMESTAMPTZ  NOT NULL DEFAULT now()
);
CREATE INDEX ix_audit_created ON audit_log(created_at DESC);
