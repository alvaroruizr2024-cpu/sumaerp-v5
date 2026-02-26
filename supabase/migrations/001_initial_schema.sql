-- ============================================================
-- SumaERP v5 — Initial Database Schema
-- Multi-tenant ERP: companies, users, customers, suppliers,
-- products, invoices, purchases, inventory, accounting, taxes
-- ============================================================

-- Enable UUID generation
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ============================================================
-- 1. COMPANIES (multi-tenant root)
-- ============================================================
CREATE TABLE public.companies (
    id          UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name        TEXT NOT NULL,
    tax_id      TEXT NOT NULL UNIQUE,
    address     TEXT,
    city        TEXT,
    country     TEXT NOT NULL DEFAULT 'CO',
    phone       TEXT,
    email       TEXT,
    website     TEXT,
    logo_url    TEXT,
    currency    TEXT NOT NULL DEFAULT 'COP',
    fiscal_year_start INT NOT NULL DEFAULT 1,
    is_active   BOOLEAN NOT NULL DEFAULT true,
    created_at  TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at  TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- ============================================================
-- 2. PROFILES (linked to auth.users)
-- ============================================================
CREATE TYPE public.user_role AS ENUM ('admin', 'manager', 'accountant', 'sales', 'viewer');

CREATE TABLE public.profiles (
    id          UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    email       TEXT NOT NULL,
    full_name   TEXT NOT NULL,
    avatar_url  TEXT,
    company_id  UUID REFERENCES public.companies(id),
    role        public.user_role NOT NULL DEFAULT 'viewer',
    is_active   BOOLEAN NOT NULL DEFAULT true,
    created_at  TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at  TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Auto-create profile on signup
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
    INSERT INTO public.profiles (id, email, full_name)
    VALUES (
        NEW.id,
        NEW.email,
        COALESCE(NEW.raw_user_meta_data->>'full_name', NEW.email)
    );
    RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE TRIGGER on_auth_user_created
    AFTER INSERT ON auth.users
    FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- ============================================================
-- 3. CUSTOMERS
-- ============================================================
CREATE TABLE public.customers (
    id              UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    company_id      UUID NOT NULL REFERENCES public.companies(id) ON DELETE CASCADE,
    code            TEXT NOT NULL,
    name            TEXT NOT NULL,
    tax_id          TEXT,
    email           TEXT,
    phone           TEXT,
    address         TEXT,
    city            TEXT,
    country         TEXT NOT NULL DEFAULT 'CO',
    contact_person  TEXT,
    credit_limit    NUMERIC(15,2) NOT NULL DEFAULT 0,
    balance         NUMERIC(15,2) NOT NULL DEFAULT 0,
    is_active       BOOLEAN NOT NULL DEFAULT true,
    created_at      TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at      TIMESTAMPTZ NOT NULL DEFAULT now(),
    UNIQUE(company_id, code)
);

CREATE INDEX idx_customers_company ON public.customers(company_id);

-- ============================================================
-- 4. SUPPLIERS
-- ============================================================
CREATE TABLE public.suppliers (
    id              UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    company_id      UUID NOT NULL REFERENCES public.companies(id) ON DELETE CASCADE,
    code            TEXT NOT NULL,
    name            TEXT NOT NULL,
    tax_id          TEXT,
    email           TEXT,
    phone           TEXT,
    address         TEXT,
    city            TEXT,
    country         TEXT NOT NULL DEFAULT 'CO',
    contact_person  TEXT,
    payment_terms   INT NOT NULL DEFAULT 30,
    balance         NUMERIC(15,2) NOT NULL DEFAULT 0,
    is_active       BOOLEAN NOT NULL DEFAULT true,
    created_at      TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at      TIMESTAMPTZ NOT NULL DEFAULT now(),
    UNIQUE(company_id, code)
);

CREATE INDEX idx_suppliers_company ON public.suppliers(company_id);

-- ============================================================
-- 5. PRODUCT CATEGORIES
-- ============================================================
CREATE TABLE public.product_categories (
    id          UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    company_id  UUID NOT NULL REFERENCES public.companies(id) ON DELETE CASCADE,
    name        TEXT NOT NULL,
    parent_id   UUID REFERENCES public.product_categories(id),
    created_at  TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- ============================================================
-- 6. PRODUCTS
-- ============================================================
CREATE TABLE public.products (
    id              UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    company_id      UUID NOT NULL REFERENCES public.companies(id) ON DELETE CASCADE,
    code            TEXT NOT NULL,
    name            TEXT NOT NULL,
    description     TEXT,
    category_id     UUID REFERENCES public.product_categories(id),
    unit_of_measure TEXT NOT NULL DEFAULT 'UND',
    cost_price      NUMERIC(15,2) NOT NULL DEFAULT 0,
    sale_price      NUMERIC(15,2) NOT NULL DEFAULT 0,
    tax_rate        NUMERIC(5,2) NOT NULL DEFAULT 19.00,
    stock_quantity  NUMERIC(15,2) NOT NULL DEFAULT 0,
    min_stock       NUMERIC(15,2) NOT NULL DEFAULT 0,
    is_service      BOOLEAN NOT NULL DEFAULT false,
    is_active       BOOLEAN NOT NULL DEFAULT true,
    created_at      TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at      TIMESTAMPTZ NOT NULL DEFAULT now(),
    UNIQUE(company_id, code)
);

CREATE INDEX idx_products_company ON public.products(company_id);
CREATE INDEX idx_products_category ON public.products(category_id);

-- ============================================================
-- 7. WAREHOUSES
-- ============================================================
CREATE TABLE public.warehouses (
    id          UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    company_id  UUID NOT NULL REFERENCES public.companies(id) ON DELETE CASCADE,
    code        TEXT NOT NULL,
    name        TEXT NOT NULL,
    address     TEXT,
    is_active   BOOLEAN NOT NULL DEFAULT true,
    created_at  TIMESTAMPTZ NOT NULL DEFAULT now(),
    UNIQUE(company_id, code)
);

-- ============================================================
-- 8. INVOICES (ventas)
-- ============================================================
CREATE TYPE public.invoice_type AS ENUM ('standard', 'credit_note', 'debit_note', 'export');
CREATE TYPE public.invoice_status AS ENUM ('draft', 'sent', 'paid', 'partial', 'overdue', 'cancelled');

CREATE TABLE public.invoices (
    id              UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    company_id      UUID NOT NULL REFERENCES public.companies(id) ON DELETE CASCADE,
    customer_id     UUID NOT NULL REFERENCES public.customers(id),
    invoice_number  TEXT NOT NULL,
    type            public.invoice_type NOT NULL DEFAULT 'standard',
    status          public.invoice_status NOT NULL DEFAULT 'draft',
    issue_date      DATE NOT NULL,
    due_date        DATE NOT NULL,
    subtotal        NUMERIC(15,2) NOT NULL DEFAULT 0,
    tax_amount      NUMERIC(15,2) NOT NULL DEFAULT 0,
    discount_amount NUMERIC(15,2) NOT NULL DEFAULT 0,
    total           NUMERIC(15,2) NOT NULL DEFAULT 0,
    amount_paid     NUMERIC(15,2) NOT NULL DEFAULT 0,
    currency        TEXT NOT NULL DEFAULT 'COP',
    notes           TEXT,
    created_by      UUID NOT NULL REFERENCES public.profiles(id),
    created_at      TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at      TIMESTAMPTZ NOT NULL DEFAULT now(),
    UNIQUE(company_id, invoice_number)
);

CREATE INDEX idx_invoices_company ON public.invoices(company_id);
CREATE INDEX idx_invoices_customer ON public.invoices(customer_id);
CREATE INDEX idx_invoices_status ON public.invoices(status);

-- ============================================================
-- 9. INVOICE ITEMS
-- ============================================================
CREATE TABLE public.invoice_items (
    id              UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    invoice_id      UUID NOT NULL REFERENCES public.invoices(id) ON DELETE CASCADE,
    product_id      UUID REFERENCES public.products(id),
    description     TEXT NOT NULL,
    quantity        NUMERIC(15,2) NOT NULL,
    unit_price      NUMERIC(15,2) NOT NULL,
    tax_rate        NUMERIC(5,2) NOT NULL DEFAULT 0,
    tax_amount      NUMERIC(15,2) NOT NULL DEFAULT 0,
    discount_percent NUMERIC(5,2) NOT NULL DEFAULT 0,
    line_total      NUMERIC(15,2) NOT NULL DEFAULT 0,
    sort_order      INT NOT NULL DEFAULT 0
);

CREATE INDEX idx_invoice_items_invoice ON public.invoice_items(invoice_id);

-- ============================================================
-- 10. PURCHASE ORDERS (compras)
-- ============================================================
CREATE TYPE public.po_status AS ENUM ('draft', 'sent', 'confirmed', 'received', 'partial', 'cancelled');

CREATE TABLE public.purchase_orders (
    id              UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    company_id      UUID NOT NULL REFERENCES public.companies(id) ON DELETE CASCADE,
    supplier_id     UUID NOT NULL REFERENCES public.suppliers(id),
    order_number    TEXT NOT NULL,
    status          public.po_status NOT NULL DEFAULT 'draft',
    order_date      DATE NOT NULL,
    expected_date   DATE,
    subtotal        NUMERIC(15,2) NOT NULL DEFAULT 0,
    tax_amount      NUMERIC(15,2) NOT NULL DEFAULT 0,
    total           NUMERIC(15,2) NOT NULL DEFAULT 0,
    currency        TEXT NOT NULL DEFAULT 'COP',
    notes           TEXT,
    created_by      UUID NOT NULL REFERENCES public.profiles(id),
    created_at      TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at      TIMESTAMPTZ NOT NULL DEFAULT now(),
    UNIQUE(company_id, order_number)
);

CREATE INDEX idx_po_company ON public.purchase_orders(company_id);
CREATE INDEX idx_po_supplier ON public.purchase_orders(supplier_id);

-- ============================================================
-- 11. PURCHASE ORDER ITEMS
-- ============================================================
CREATE TABLE public.purchase_order_items (
    id                  UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    purchase_order_id   UUID NOT NULL REFERENCES public.purchase_orders(id) ON DELETE CASCADE,
    product_id          UUID REFERENCES public.products(id),
    description         TEXT NOT NULL,
    quantity            NUMERIC(15,2) NOT NULL,
    unit_price          NUMERIC(15,2) NOT NULL,
    tax_rate            NUMERIC(5,2) NOT NULL DEFAULT 0,
    tax_amount          NUMERIC(15,2) NOT NULL DEFAULT 0,
    line_total          NUMERIC(15,2) NOT NULL DEFAULT 0,
    quantity_received   NUMERIC(15,2) NOT NULL DEFAULT 0,
    sort_order          INT NOT NULL DEFAULT 0
);

CREATE INDEX idx_po_items_po ON public.purchase_order_items(purchase_order_id);

-- ============================================================
-- 12. CHART OF ACCOUNTS (contabilidad)
-- ============================================================
CREATE TYPE public.account_type AS ENUM ('asset', 'liability', 'equity', 'revenue', 'expense');

CREATE TABLE public.accounts (
    id          UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    company_id  UUID NOT NULL REFERENCES public.companies(id) ON DELETE CASCADE,
    code        TEXT NOT NULL,
    name        TEXT NOT NULL,
    type        public.account_type NOT NULL,
    parent_id   UUID REFERENCES public.accounts(id),
    is_active   BOOLEAN NOT NULL DEFAULT true,
    balance     NUMERIC(15,2) NOT NULL DEFAULT 0,
    created_at  TIMESTAMPTZ NOT NULL DEFAULT now(),
    UNIQUE(company_id, code)
);

CREATE INDEX idx_accounts_company ON public.accounts(company_id);
CREATE INDEX idx_accounts_type ON public.accounts(type);

-- ============================================================
-- 13. JOURNAL ENTRIES (asientos contables)
-- ============================================================
CREATE TYPE public.journal_status AS ENUM ('draft', 'posted', 'cancelled');

CREATE TABLE public.journal_entries (
    id              UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    company_id      UUID NOT NULL REFERENCES public.companies(id) ON DELETE CASCADE,
    entry_number    TEXT NOT NULL,
    date            DATE NOT NULL,
    description     TEXT NOT NULL,
    reference       TEXT,
    status          public.journal_status NOT NULL DEFAULT 'draft',
    created_by      UUID NOT NULL REFERENCES public.profiles(id),
    created_at      TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at      TIMESTAMPTZ NOT NULL DEFAULT now(),
    UNIQUE(company_id, entry_number)
);

CREATE INDEX idx_journal_company ON public.journal_entries(company_id);

-- ============================================================
-- 14. JOURNAL ENTRY LINES
-- ============================================================
CREATE TABLE public.journal_entry_lines (
    id                  UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    journal_entry_id    UUID NOT NULL REFERENCES public.journal_entries(id) ON DELETE CASCADE,
    account_id          UUID NOT NULL REFERENCES public.accounts(id),
    description         TEXT,
    debit               NUMERIC(15,2) NOT NULL DEFAULT 0,
    credit              NUMERIC(15,2) NOT NULL DEFAULT 0,
    sort_order          INT NOT NULL DEFAULT 0,
    CONSTRAINT check_debit_credit CHECK (debit >= 0 AND credit >= 0)
);

CREATE INDEX idx_jel_entry ON public.journal_entry_lines(journal_entry_id);
CREATE INDEX idx_jel_account ON public.journal_entry_lines(account_id);

-- ============================================================
-- 15. INVENTORY MOVEMENTS
-- ============================================================
CREATE TYPE public.movement_type AS ENUM ('purchase', 'sale', 'adjustment', 'transfer', 'return');

CREATE TABLE public.inventory_movements (
    id              UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    company_id      UUID NOT NULL REFERENCES public.companies(id) ON DELETE CASCADE,
    product_id      UUID NOT NULL REFERENCES public.products(id),
    warehouse_id    UUID NOT NULL REFERENCES public.warehouses(id),
    type            public.movement_type NOT NULL,
    quantity        NUMERIC(15,2) NOT NULL,
    unit_cost       NUMERIC(15,2) NOT NULL DEFAULT 0,
    reference_type  TEXT,
    reference_id    UUID,
    notes           TEXT,
    created_by      UUID NOT NULL REFERENCES public.profiles(id),
    created_at      TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX idx_inv_mov_company ON public.inventory_movements(company_id);
CREATE INDEX idx_inv_mov_product ON public.inventory_movements(product_id);
CREATE INDEX idx_inv_mov_warehouse ON public.inventory_movements(warehouse_id);

-- ============================================================
-- 16. TAX RATES (configuración tributaria)
-- ============================================================
CREATE TYPE public.tax_type AS ENUM ('iva', 'retention', 'ica', 'customs', 'other');

CREATE TABLE public.tax_rates (
    id          UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    company_id  UUID NOT NULL REFERENCES public.companies(id) ON DELETE CASCADE,
    name        TEXT NOT NULL,
    rate        NUMERIC(5,2) NOT NULL,
    type        public.tax_type NOT NULL,
    is_active   BOOLEAN NOT NULL DEFAULT true,
    created_at  TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX idx_tax_rates_company ON public.tax_rates(company_id);

-- ============================================================
-- ROW LEVEL SECURITY (RLS)
-- ============================================================

ALTER TABLE public.companies ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.customers ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.suppliers ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.products ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.product_categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.warehouses ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.invoices ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.invoice_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.purchase_orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.purchase_order_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.accounts ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.journal_entries ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.journal_entry_lines ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.inventory_movements ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.tax_rates ENABLE ROW LEVEL SECURITY;

-- Profiles: users can read/update their own profile
CREATE POLICY "Users can view own profile"
    ON public.profiles FOR SELECT
    USING (auth.uid() = id);

CREATE POLICY "Users can update own profile"
    ON public.profiles FOR UPDATE
    USING (auth.uid() = id);

-- Company-scoped policies: users can only access data from their company
CREATE POLICY "Company members can view company"
    ON public.companies FOR SELECT
    USING (id IN (SELECT company_id FROM public.profiles WHERE id = auth.uid()));

-- Reusable function for company-scoped access
CREATE OR REPLACE FUNCTION public.get_user_company_id()
RETURNS UUID AS $$
    SELECT company_id FROM public.profiles WHERE id = auth.uid()
$$ LANGUAGE SQL SECURITY DEFINER STABLE;

-- Apply company-scoped policies to all tenant tables
DO $$
DECLARE
    tbl TEXT;
BEGIN
    FOR tbl IN
        SELECT unnest(ARRAY[
            'customers', 'suppliers', 'products', 'product_categories',
            'warehouses', 'invoices', 'purchase_orders', 'accounts',
            'journal_entries', 'inventory_movements', 'tax_rates'
        ])
    LOOP
        EXECUTE format(
            'CREATE POLICY "Company access for %1$s" ON public.%1$s FOR ALL USING (company_id = public.get_user_company_id())',
            tbl
        );
    END LOOP;
END;
$$;

-- Child tables: access through parent
CREATE POLICY "Access invoice items through invoice"
    ON public.invoice_items FOR ALL
    USING (invoice_id IN (
        SELECT id FROM public.invoices WHERE company_id = public.get_user_company_id()
    ));

CREATE POLICY "Access PO items through PO"
    ON public.purchase_order_items FOR ALL
    USING (purchase_order_id IN (
        SELECT id FROM public.purchase_orders WHERE company_id = public.get_user_company_id()
    ));

CREATE POLICY "Access journal lines through entry"
    ON public.journal_entry_lines FOR ALL
    USING (journal_entry_id IN (
        SELECT id FROM public.journal_entries WHERE company_id = public.get_user_company_id()
    ));

-- ============================================================
-- UPDATED_AT TRIGGER
-- ============================================================
CREATE OR REPLACE FUNCTION public.update_updated_at()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = now();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DO $$
DECLARE
    tbl TEXT;
BEGIN
    FOR tbl IN
        SELECT unnest(ARRAY[
            'companies', 'profiles', 'customers', 'suppliers', 'products',
            'invoices', 'purchase_orders', 'journal_entries'
        ])
    LOOP
        EXECUTE format(
            'CREATE TRIGGER update_%1$s_updated_at BEFORE UPDATE ON public.%1$s FOR EACH ROW EXECUTE FUNCTION public.update_updated_at()',
            tbl
        );
    END LOOP;
END;
$$;
