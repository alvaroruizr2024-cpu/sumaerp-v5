"use client";

import { useState, useEffect } from "react";
import { createClient } from "@/lib/supabase/client";
import { PageHeader } from "@/components/shared/page-header";
import { EmptyState } from "@/components/shared/empty-state";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Receipt, MoreHorizontal } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import type { Database } from "@/lib/types/database.types";

type TaxRate = Database["public"]["Tables"]["tax_rates"]["Row"];

const taxTypeMap: Record<string, string> = {
  iva: "IVA",
  retention: "Retencion",
  ica: "ICA",
  customs: "Arancel",
  other: "Otro",
};

export default function TaxesPage() {
  const [taxes, setTaxes] = useState<TaxRate[]>([]);
  const [loading, setLoading] = useState(true);
  const supabase = createClient();

  useEffect(() => {
    async function fetchTaxes() {
      const { data } = await supabase
        .from("tax_rates")
        .select("*")
        .order("type");
      setTaxes(data || []);
      setLoading(false);
    }
    fetchTaxes();
  }, []);

  return (
    <div className="space-y-6">
      <PageHeader
        title="Impuestos"
        description="Configuracion de tasas impositivas (IVA, retenciones, ICA)"
        actionLabel="Nueva Tasa"
        onAction={() => {}}
      />

      <Card>
        <CardContent className="pt-6">
          {loading ? (
            <div className="text-center py-8 text-muted-foreground">
              Cargando tasas de impuestos...
            </div>
          ) : taxes.length === 0 ? (
            <EmptyState
              icon={Receipt}
              title="Sin tasas configuradas"
              description="Configura las tasas de impuestos para tu empresa (IVA 19%, retenciones, etc)."
              actionLabel="Nueva Tasa"
              onAction={() => {}}
            />
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Nombre</TableHead>
                  <TableHead>Tipo</TableHead>
                  <TableHead className="text-right">Tasa (%)</TableHead>
                  <TableHead>Estado</TableHead>
                  <TableHead className="w-10" />
                </TableRow>
              </TableHeader>
              <TableBody>
                {taxes.map((tax) => (
                  <TableRow key={tax.id}>
                    <TableCell className="font-medium">{tax.name}</TableCell>
                    <TableCell>
                      <Badge variant="outline">
                        {taxTypeMap[tax.type] || tax.type}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">{tax.rate}%</TableCell>
                    <TableCell>
                      <Badge variant={tax.is_active ? "success" : "secondary"}>
                        {tax.is_active ? "Activa" : "Inactiva"}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon">
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem>Editar</DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
