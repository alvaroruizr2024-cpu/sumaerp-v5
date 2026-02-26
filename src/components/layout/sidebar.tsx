"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import {
  LayoutDashboard,
  Users,
  Truck,
  Package,
  FileText,
  ShoppingCart,
  Warehouse,
  Calculator,
  Receipt,
  Settings,
  Building2,
} from "lucide-react";

const navigation = [
  {
    title: "General",
    items: [
      { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
    ],
  },
  {
    title: "Comercial",
    items: [
      { name: "Clientes", href: "/dashboard/customers", icon: Users },
      { name: "Proveedores", href: "/dashboard/suppliers", icon: Truck },
      { name: "Productos", href: "/dashboard/products", icon: Package },
    ],
  },
  {
    title: "Operaciones",
    items: [
      { name: "Facturas", href: "/dashboard/invoices", icon: FileText },
      { name: "Compras", href: "/dashboard/purchases", icon: ShoppingCart },
      { name: "Inventario", href: "/dashboard/inventory", icon: Warehouse },
    ],
  },
  {
    title: "Contabilidad",
    items: [
      { name: "Plan de Cuentas", href: "/dashboard/accounting", icon: Calculator },
      { name: "Impuestos", href: "/dashboard/taxes", icon: Receipt },
    ],
  },
  {
    title: "Sistema",
    items: [
      { name: "Empresa", href: "/dashboard/settings", icon: Building2 },
      { name: "Configuracion", href: "/dashboard/settings/general", icon: Settings },
    ],
  },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="hidden lg:flex lg:flex-col lg:w-64 lg:border-r lg:bg-card">
      <div className="flex items-center h-16 px-6 border-b">
        <Link href="/dashboard" className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground font-bold text-sm">
            S
          </div>
          <span className="text-lg font-bold">SumaERP</span>
        </Link>
      </div>
      <nav className="flex-1 overflow-y-auto py-4">
        {navigation.map((group) => (
          <div key={group.title} className="px-3 mb-4">
            <h3 className="mb-1 px-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              {group.title}
            </h3>
            {group.items.map((item) => {
              const isActive =
                pathname === item.href ||
                (item.href !== "/dashboard" &&
                  pathname.startsWith(item.href));
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className={cn(
                    "flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors",
                    isActive
                      ? "bg-primary/10 text-primary"
                      : "text-muted-foreground hover:bg-accent hover:text-accent-foreground"
                  )}
                >
                  <item.icon className="h-4 w-4" />
                  {item.name}
                </Link>
              );
            })}
          </div>
        ))}
      </nav>
    </aside>
  );
}
