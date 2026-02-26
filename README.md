# SumaERP v5

Sistema ERP multi-empresa escalable para gestion integral de operaciones comerciales, financieras, tributarias y de comercio exterior.

## Stack Tecnologico

- **Framework:** Next.js 14 (App Router)
- **Lenguaje:** TypeScript
- **Base de Datos:** Supabase (PostgreSQL + Auth + RLS)
- **Estilos:** Tailwind CSS
- **Componentes UI:** shadcn/ui (Radix UI)
- **Graficos:** Recharts
- **Formularios:** React Hook Form + Zod
- **Tablas:** TanStack Table

## Modulos

| Modulo | Descripcion |
|---|---|
| **Dashboard** | Resumen general, KPIs, graficos de ventas/compras y flujo de caja |
| **Clientes** | Gestion de cartera de clientes, limites de credito, saldos |
| **Proveedores** | Gestion de proveedores, plazos de pago |
| **Productos** | Catalogo de productos y servicios, precios, stock |
| **Facturas** | Facturacion de venta (estandar, notas credito/debito, exportacion) |
| **Compras** | Ordenes de compra, recepcion de mercancia |
| **Inventario** | Movimientos de inventario, stock por bodega |
| **Contabilidad** | Plan de cuentas (PUC), asientos contables |
| **Impuestos** | Configuracion de IVA, retenciones, ICA, aranceles |
| **Configuracion** | Empresa, facturacion, gestion de usuarios y roles |

## Base de Datos (16 tablas)

```
companies          - Multi-tenant root
profiles           - Usuarios (vinculados a auth.users)
customers          - Clientes
suppliers          - Proveedores
product_categories - Categorias de productos
products           - Productos y servicios
warehouses         - Bodegas
invoices           - Facturas de venta
invoice_items      - Items de facturas
purchase_orders    - Ordenes de compra
purchase_order_items - Items de ordenes de compra
accounts           - Plan de cuentas (PUC)
journal_entries    - Asientos contables
journal_entry_lines - Lineas de asientos
inventory_movements - Movimientos de inventario
tax_rates          - Tasas de impuestos
```

**Seguridad:** Row Level Security (RLS) activado en todas las tablas. Los usuarios solo ven datos de su empresa.

## Inicio Rapido

```bash
# 1. Clonar e instalar
git clone <repo-url>
cd sumaerp-v5
npm install

# 2. Configurar variables de entorno
cp .env.local.example .env.local
# Editar .env.local con tus credenciales de Supabase

# 3. Ejecutar migraciones en Supabase
# Sube el archivo supabase/migrations/001_initial_schema.sql
# a tu proyecto de Supabase (SQL Editor)

# 4. Iniciar en desarrollo
npm run dev
```

## Estructura del Proyecto

```
src/
├── app/
│   ├── (auth)/           # Login y registro
│   ├── (dashboard)/      # Layout del dashboard
│   │   └── dashboard/
│   │       ├── customers/
│   │       ├── suppliers/
│   │       ├── products/
│   │       ├── invoices/
│   │       ├── purchases/
│   │       ├── inventory/
│   │       ├── accounting/
│   │       ├── taxes/
│   │       └── settings/
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── layout/           # Sidebar, Header
│   ├── shared/           # Componentes reutilizables
│   └── ui/               # shadcn/ui components
├── lib/
│   ├── supabase/         # Client, Server, Middleware
│   ├── types/            # TypeScript types (DB)
│   └── utils.ts          # Utilidades
├── middleware.ts          # Auth middleware
supabase/
└── migrations/            # SQL migrations
```

## Licencia

MIT
