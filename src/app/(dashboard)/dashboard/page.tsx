"use client";

import { StatsCard } from "@/components/shared/stats-card";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  DollarSign,
  Users,
  FileText,
  ShoppingCart,
  TrendingUp,
  Package,
} from "lucide-react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
} from "recharts";

const revenueData = [
  { month: "Ene", ventas: 4200000, compras: 2800000 },
  { month: "Feb", ventas: 3800000, compras: 2400000 },
  { month: "Mar", ventas: 5100000, compras: 3200000 },
  { month: "Abr", ventas: 4700000, compras: 2900000 },
  { month: "May", ventas: 5500000, compras: 3500000 },
  { month: "Jun", ventas: 6200000, compras: 3800000 },
];

const cashFlowData = [
  { month: "Ene", ingresos: 3900000, egresos: 3100000 },
  { month: "Feb", ingresos: 4100000, egresos: 2800000 },
  { month: "Mar", ingresos: 4800000, egresos: 3400000 },
  { month: "Abr", ingresos: 4500000, egresos: 3200000 },
  { month: "May", ingresos: 5200000, egresos: 3700000 },
  { month: "Jun", ingresos: 5900000, egresos: 4000000 },
];

const recentInvoices = [
  { id: "FAC-000124", customer: "ABC Corp", amount: "$2,340,000", status: "Pagada" },
  { id: "FAC-000123", customer: "XYZ Ltda", amount: "$1,890,000", status: "Pendiente" },
  { id: "FAC-000122", customer: "Tech Solutions", amount: "$3,450,000", status: "Vencida" },
  { id: "FAC-000121", customer: "Comercial SAS", amount: "$890,000", status: "Pagada" },
  { id: "FAC-000120", customer: "Industrial SA", amount: "$4,200,000", status: "Pendiente" },
];

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
        <p className="text-muted-foreground">
          Resumen general de tu empresa
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatsCard
          title="Ventas del Mes"
          value="$6,200,000"
          description="vs. mes anterior"
          icon={DollarSign}
          trend={{ value: 12.5, isPositive: true }}
        />
        <StatsCard
          title="Facturas Pendientes"
          value="23"
          description="por $18,450,000"
          icon={FileText}
        />
        <StatsCard
          title="Clientes Activos"
          value="156"
          description="8 nuevos este mes"
          icon={Users}
          trend={{ value: 5.2, isPositive: true }}
        />
        <StatsCard
          title="Productos Bajo Stock"
          value="12"
          description="requieren reposicion"
          icon={Package}
        />
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5" />
              Ventas vs Compras
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={revenueData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip
                  formatter={(value: number) =>
                    new Intl.NumberFormat("es-CO", {
                      style: "currency",
                      currency: "COP",
                      minimumFractionDigits: 0,
                    }).format(value)
                  }
                />
                <Bar dataKey="ventas" fill="hsl(221.2, 83.2%, 53.3%)" name="Ventas" />
                <Bar dataKey="compras" fill="hsl(215, 20.2%, 65.1%)" name="Compras" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <ShoppingCart className="h-5 w-5" />
              Flujo de Caja
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={cashFlowData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip
                  formatter={(value: number) =>
                    new Intl.NumberFormat("es-CO", {
                      style: "currency",
                      currency: "COP",
                      minimumFractionDigits: 0,
                    }).format(value)
                  }
                />
                <Line
                  type="monotone"
                  dataKey="ingresos"
                  stroke="hsl(142, 71%, 45%)"
                  name="Ingresos"
                  strokeWidth={2}
                />
                <Line
                  type="monotone"
                  dataKey="egresos"
                  stroke="hsl(0, 84.2%, 60.2%)"
                  name="Egresos"
                  strokeWidth={2}
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Facturas Recientes</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {recentInvoices.map((invoice) => (
              <div
                key={invoice.id}
                className="flex items-center justify-between border-b pb-4 last:border-0 last:pb-0"
              >
                <div className="flex items-center gap-4">
                  <div>
                    <p className="font-medium">{invoice.id}</p>
                    <p className="text-sm text-muted-foreground">
                      {invoice.customer}
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-medium">{invoice.amount}</p>
                  <p
                    className={`text-sm ${
                      invoice.status === "Pagada"
                        ? "text-green-600"
                        : invoice.status === "Vencida"
                        ? "text-red-600"
                        : "text-yellow-600"
                    }`}
                  >
                    {invoice.status}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
