"use client";

import { useState, useEffect } from "react";
import { createClient } from "@/lib/supabase/client";
import { PageHeader } from "@/components/shared/page-header";
import { EmptyState } from "@/components/shared/empty-state";
import { Badge } from "@/components/ui/badge";
import { StatsCard } from "@/components/shared/stats-card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Warehouse, Search, Package, AlertTriangle, ArrowUpDown } from "lucide-react";
import { formatCurrency, formatDate } from "@/lib/utils";
import type { Database } from "@/lib/types/database.types";

type InventoryMovement = Database["public"]["Tables"]["inventory_movements"]["Row"];

const movTypeMap: Record<string, string> = {
  purchase: "Compra",
  sale: "Venta",
  adjustment: "Ajuste",
  transfer: "Transferencia",
  return: "Devolucion",
};

export default function InventoryPage() {
  const [movements, setMovements] = useState<InventoryMovement[]>([]);
  const [loading, setLoading] = useState(true);
  const supabase = createClient();

  useEffect(() => {
    async function fetchMovements() {
      const { data } = await supabase
        .from("inventory_movements")
        .select("*")
        .order("created_at", { ascending: false })
        .limit(50);
      setMovements(data || []);
      setLoading(false);
    }
    fetchMovements();
  }, []);

  return (
    <div className="space-y-6">
      <PageHeader
        title="Inventario"
        description="Control de stock y movimientos de inventario"
        actionLabel="Nuevo Movimiento"
        onAction={() => {}}
      />

      <div className="grid gap-4 md:grid-cols-3">
        <StatsCard
          title="Total Productos"
          value="0"
          description="en catalogo"
          icon={Package}
        />
        <StatsCard
          title="Bajo Stock Minimo"
          value="0"
          description="requieren reposicion"
          icon={AlertTriangle}
        />
        <StatsCard
          title="Movimientos Hoy"
          value="0"
          description="entradas y salidas"
          icon={ArrowUpDown}
        />
      </div>

      <Tabs defaultValue="movements">
        <TabsList>
          <TabsTrigger value="movements">Movimientos</TabsTrigger>
          <TabsTrigger value="stock">Stock Actual</TabsTrigger>
        </TabsList>

        <TabsContent value="movements">
          <Card>
            <CardContent className="pt-6">
              {loading ? (
                <div className="text-center py-8 text-muted-foreground">
                  Cargando movimientos...
                </div>
              ) : movements.length === 0 ? (
                <EmptyState
                  icon={Warehouse}
                  title="Sin movimientos"
                  description="No hay movimientos de inventario registrados."
                  actionLabel="Nuevo Movimiento"
                  onAction={() => {}}
                />
              ) : (
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Fecha</TableHead>
                      <TableHead>Tipo</TableHead>
                      <TableHead className="text-right">Cantidad</TableHead>
                      <TableHead className="text-right">Costo Unit.</TableHead>
                      <TableHead>Referencia</TableHead>
                      <TableHead>Notas</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {movements.map((mov) => (
                      <TableRow key={mov.id}>
                        <TableCell>{formatDate(mov.created_at)}</TableCell>
                        <TableCell>
                          <Badge variant="outline">
                            {movTypeMap[mov.type] || mov.type}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-right">{mov.quantity}</TableCell>
                        <TableCell className="text-right">
                          {formatCurrency(mov.unit_cost)}
                        </TableCell>
                        <TableCell>{mov.reference_type || "-"}</TableCell>
                        <TableCell>{mov.notes || "-"}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="stock">
          <Card>
            <CardContent className="pt-6">
              <EmptyState
                icon={Package}
                title="Stock por producto"
                description="Agrega productos para ver el stock actual."
              />
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
