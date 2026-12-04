"use client";

import React, { useState, useMemo } from "react";
import {
  Bell,
  Package,
  Search,
  Plus,
  ArrowLeft,
  MessageCircle,
  Printer,
  Wrench,
  CheckCircle2,
  AlertTriangle,
  ShieldCheck,
  XCircle,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";

import { ORDENES_EJEMPLO, type EstadoOrden, type OrdenServicio } from "@/lib/ordenes";
import { generarCodigoSeguimiento } from "@/lib/codigoSeguimiento";
import BotonesCuenta from "@/components/admin/BotonesCuenta";
import SolicitudesWeb from "@/components/admin/SolicitudesWeb";

const BADGE_ESTADO: Record<EstadoOrden, string> = {
  Ingresado: "bg-blue-100 text-blue-800 hover:bg-blue-100 border-blue-200",
  "En reparación": "bg-amber-100 text-amber-800 hover:bg-amber-100 border-amber-200",
  Arreglado: "bg-purple-100 text-purple-800 hover:bg-purple-100 border-purple-200",
  "Sin reparación": "bg-rose-100 text-rose-800 hover:bg-rose-100 border-rose-200",
  Entregado: "bg-emerald-100 text-emerald-800 hover:bg-emerald-100 border-emerald-200",
  Garantía: "bg-indigo-100 text-indigo-800 hover:bg-indigo-100 border-indigo-200",
  Finalizado: "bg-slate-200 text-slate-800 hover:bg-slate-200 border-slate-300",
};

export default function AdminPanelPage() {
  const [ordenes, setOrdenes] = useState<OrdenServicio[]>(ORDENES_EJEMPLO);
  const [tabActiva, setTabActiva] = useState<"Panel" | "Presupuestos" | "Ventas" | "Finalizadas">("Panel");
  const [filtroEstado, setFiltroEstado] = useState<EstadoOrden | "Total">("Total");
  const [busqueda, setBusqueda] = useState("");
  const [ordenSeleccionadaId, setOrdenSeleccionadaId] = useState<string | null>(null);
  const [modalIngresoAbierto, setModalIngresoAbierto] = useState(false);

  // Estado Wizard Nueva Orden
  const [pasoWizard, setPasoWizard] = useState(1);
  const [nuevaOrden, setNuevaOrden] = useState({
    cliente: "",
    rut: "",
    whatsapp: "",
    tipoEquipo: "Notebook",
    marcaModelo: "",
    razonIngreso: "",
    claveEquipo: "",
    tecnico: "",
  });

  const conteos = useMemo(() => {
    return {
      Total: ordenes.filter((o) => o.estado !== "Finalizado").length,
      Ingresado: ordenes.filter((o) => o.estado === "Ingresado").length,
      "En reparación": ordenes.filter((o) => o.estado === "En reparación").length,
      Arreglado: ordenes.filter((o) => o.estado === "Arreglado").length,
      "Sin reparación": ordenes.filter((o) => o.estado === "Sin reparación").length,
      Entregado: ordenes.filter((o) => o.estado === "Entregado").length,
      Garantía: ordenes.filter((o) => o.estado === "Garantía").length,
    };
  }, [ordenes]);

  const ordenesFiltradas = useMemo(() => {
    return ordenes.filter((o) => {
      if (tabActiva === "Finalizadas") return o.estado === "Finalizado";
      if (o.estado === "Finalizado") return false;
      if (filtroEstado !== "Total" && o.estado !== filtroEstado) return false;
      const q = busqueda.toLowerCase();
      return (
        o.id.toLowerCase().includes(q) ||
        o.codigo.toLowerCase().includes(q) ||
        o.cliente.toLowerCase().includes(q) ||
        o.rut.toLowerCase().includes(q) ||
        o.marcaModelo.toLowerCase().includes(q) ||
        o.razonIngreso.toLowerCase().includes(q)
      );
    });
  }, [ordenes, tabActiva, filtroEstado, busqueda]);

  const ordenActual = ordenes.find((o) => o.id === ordenSeleccionadaId);

  const actualizarOrden = (id: string, cambios: Partial<OrdenServicio>) => {
    setOrdenes((prev) => prev.map((o) => (o.id === id ? { ...o, ...cambios } : o)));
  };

  const handleCrearOrden = () => {
    // Número interno correlativo para el panel y código aleatorio para el cliente.
    const siguiente = Math.max(0, ...ordenes.map((o) => Number(o.id.replace(/\D/g, "")) || 0)) + 1;
    const creada: OrdenServicio = {
      id: `#${String(siguiente).padStart(4, "0")}`,
      codigo: generarCodigoSeguimiento(),
      cliente: nuevaOrden.cliente || "Sin nombre",
      rut: nuevaOrden.rut || "Sin registrar",
      whatsapp: nuevaOrden.whatsapp,
      fechaIngreso: new Date().toISOString().split("T")[0],
      tipoEquipo: nuevaOrden.tipoEquipo,
      marcaModelo: nuevaOrden.marcaModelo || "Genérico",
      razonIngreso: nuevaOrden.razonIngreso || "Revisión general",
      diagnostico: "Pendiente de diagnóstico",
      claveEquipo: nuevaOrden.claveEquipo || "Sin clave",
      tecnico: nuevaOrden.tecnico || "Sin asignar",
      estado: "Ingresado",
      presupuesto: {
        descripcion: "Por definir",
        monto: 0,
        estado: "Esperando respuesta",
      },
    };
    setOrdenes([creada, ...ordenes]);
    setModalIngresoAbierto(false);
    setPasoWizard(1);
    setNuevaOrden({
      cliente: "",
      rut: "",
      whatsapp: "",
      tipoEquipo: "Notebook",
      marcaModelo: "",
      razonIngreso: "",
      claveEquipo: "",
      tecnico: "",
    });
  };

  const enviarWhatsApp = (orden: OrdenServicio) => {
    const telefonoLimpio = orden.whatsapp.replace(/[^0-9]/g, "");
    if (!telefonoLimpio) {
      alert("Agrega un número de WhatsApp válido en la ficha del cliente (ej: +56 9 1234 5678).");
      return;
    }
    const urlSeguimiento = `${window.location.origin}/seguimiento/${orden.codigo}`;
    const mensaje = encodeURIComponent(
      `Hola ${orden.cliente}, te escribimos del Servicio Técnico. Puedes consultar el estado de tu ${orden.marcaModelo} con el código ${orden.codigo} aquí: ${urlSeguimiento}`
    );
    window.open(`https://wa.me/${telefonoLimpio}?text=${mensaje}`, "_blank");
  };

  return (
    <div className="min-h-screen bg-muted/30 p-4 md:p-8">
      <div className="max-w-5xl mx-auto space-y-6">
        {/* Header */}
        <Card>
          <CardContent className="p-4 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-primary text-primary-foreground flex items-center justify-center font-bold">
                <Wrench className="w-5 h-5" />
              </div>
              <div>
                <h1 className="font-bold text-lg leading-tight">Panel Servicio Técnico</h1>
                <p className="text-xs text-muted-foreground">Gestión de órdenes y reparaciones</p>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <Button variant="outline" size="sm" className="gap-2">
                <Bell className="w-4 h-4 text-amber-600" />
                Alarmas
                <Badge variant="secondary" className="bg-amber-100 text-amber-800 ml-1">
                  2
                </Badge>
              </Button>
              <Button variant="outline" size="sm" className="gap-2">
                <Package className="w-4 h-4" />
                Inventario
              </Button>
              <Separator orientation="vertical" className="mx-1 hidden h-6 sm:block" />
              <BotonesCuenta />
            </div>
          </CardContent>
        </Card>

        {/* Solicitudes del formulario del inicio */}
        {!ordenActual && <SolicitudesWeb />}

        {/* Tarjetas KPI */}
        {!ordenActual && (
          <section className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-7 gap-3">
            {(
              [
                { label: "Total", color: "text-foreground" },
                { label: "Ingresado", color: "text-blue-600" },
                { label: "En reparación", color: "text-amber-600" },
                { label: "Arreglado", color: "text-purple-600" },
                { label: "Sin reparación", color: "text-rose-600" },
                { label: "Entregado", color: "text-emerald-600" },
                { label: "Garantía", color: "text-indigo-600" },
              ] as const
            ).map((kpi) => {
              const activo = filtroEstado === kpi.label && tabActiva === "Panel";
              return (
                <Card
                  key={kpi.label}
                  onClick={() => {
                    setTabActiva("Panel");
                    setFiltroEstado(kpi.label);
                  }}
                  className={`cursor-pointer transition hover:border-primary/50 ${
                    activo ? "border-primary ring-2 ring-primary/15" : ""
                  }`}
                >
                  <CardContent className="p-3">
                    <div className="text-xs text-muted-foreground truncate">{kpi.label}</div>
                    <div className={`text-2xl font-bold mt-1 ${kpi.color}`}>{conteos[kpi.label]}</div>
                  </CardContent>
                </Card>
              );
            })}
          </section>
        )}

        {/* Tabs de navegación */}
        <Tabs
          value={tabActiva}
          onValueChange={(val) => {
            setTabActiva(val as typeof tabActiva);
            setOrdenSeleccionadaId(null);
          }}
        >
          <TabsList>
            <TabsTrigger value="Panel">Panel</TabsTrigger>
            <TabsTrigger value="Presupuestos">Presupuestos</TabsTrigger>
            <TabsTrigger value="Ventas">Ventas</TabsTrigger>
            <TabsTrigger value="Finalizadas">Finalizadas</TabsTrigger>
          </TabsList>
        </Tabs>

        {/* VISTA 1: DETALLE DE FICHA */}
        {ordenActual ? (
          <Card>
            <CardHeader className="pb-4">
              <div className="mb-2">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setOrdenSeleccionadaId(null)}
                  className="gap-1.5 -ml-2 text-muted-foreground"
                >
                  <ArrowLeft className="w-4 h-4" /> Volver al panel
                </Button>
              </div>
              <div className="flex flex-wrap justify-between items-start gap-4">
                <div>
                  <div className="flex flex-wrap items-center gap-2 mb-1">
                    <Badge variant="outline" className="font-mono">
                      Orden {ordenActual.id}
                    </Badge>
                    <Badge
                      variant="secondary"
                      className="font-mono"
                      title="Código que recibe el cliente para revisar su orden en /seguimiento"
                    >
                      Seguimiento: {ordenActual.codigo}
                    </Badge>
                  </div>
                  <CardTitle className="text-2xl">{ordenActual.cliente}</CardTitle>
                  <CardDescription>
                    RUT: {ordenActual.rut} · Ingreso: {ordenActual.fechaIngreso}
                  </CardDescription>
                </div>
                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => actualizarOrden(ordenActual.id, { estado: "Sin reparación" })}
                    className="text-rose-700 border-rose-200 hover:bg-rose-50 gap-1.5"
                  >
                    <XCircle className="w-4 h-4" /> Sin reparación
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => actualizarOrden(ordenActual.id, { estado: "Garantía" })}
                    className="text-indigo-700 border-indigo-200 hover:bg-indigo-50 gap-1.5"
                  >
                    <ShieldCheck className="w-4 h-4" /> Garantía
                  </Button>
                </div>
              </div>
            </CardHeader>

            <CardContent className="space-y-6">
              <Separator />

              {/* Datos Equipo y WhatsApp */}
              <div className="grid md:grid-cols-3 gap-4 bg-muted/50 p-4 rounded-lg border text-sm">
                <div>
                  <span className="text-xs text-muted-foreground block">EQUIPO / MODELO</span>
                  <strong className="font-semibold">
                    {ordenActual.tipoEquipo} · {ordenActual.marcaModelo}
                  </strong>
                </div>
                <div>
                  <span className="text-xs text-muted-foreground block">CLAVE / PIN</span>
                  <strong className="font-semibold">{ordenActual.claveEquipo}</strong>
                </div>
                <div className="space-y-1">
                  <Label htmlFor="whatsapp-cliente" className="text-xs text-muted-foreground">
                    WHATSAPP CLIENTE
                  </Label>
                  <Input
                    id="whatsapp-cliente"
                    placeholder="+56912345678"
                    value={ordenActual.whatsapp}
                    onChange={(e) => actualizarOrden(ordenActual.id, { whatsapp: e.target.value })}
                    className="h-8 bg-background"
                  />
                </div>
              </div>

              {/* Progreso */}
              <div className="space-y-3">
                <Label className="text-sm font-semibold">Progreso de la orden</Label>
                <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
                  {(["Ingresado", "En reparación", "Arreglado", "Entregado", "Finalizado"] as EstadoOrden[]).map(
                    (est) => (
                      <Button
                        key={est}
                        variant={ordenActual.estado === est ? "default" : "outline"}
                        size="sm"
                        onClick={() => actualizarOrden(ordenActual.id, { estado: est })}
                        className="text-xs"
                      >
                        {est}
                      </Button>
                    )
                  )}
                </div>
              </div>

              {/* Presupuesto */}
              <Card className="bg-muted/20">
                <CardContent className="p-4 space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="font-semibold text-sm">Presupuesto vinculado</span>
                    <span className="text-lg font-bold text-emerald-600">
                      ${ordenActual.presupuesto.monto.toLocaleString("es-CL")}
                    </span>
                  </div>
                  <div className="grid sm:grid-cols-3 gap-3">
                    <div className="sm:col-span-2">
                      <Input
                        value={ordenActual.presupuesto.descripcion}
                        onChange={(e) =>
                          actualizarOrden(ordenActual.id, {
                            presupuesto: { ...ordenActual.presupuesto, descripcion: e.target.value },
                          })
                        }
                        placeholder="Detalle del trabajo..."
                        className="bg-background"
                      />
                    </div>
                    <div>
                      <Input
                        type="number"
                        value={ordenActual.presupuesto.monto}
                        onChange={(e) =>
                          actualizarOrden(ordenActual.id, {
                            presupuesto: { ...ordenActual.presupuesto, monto: Number(e.target.value) || 0 },
                          })
                        }
                        placeholder="Monto CLP"
                        className="bg-background"
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-3 gap-2">
                    {(["Esperando respuesta", "Aprobado", "Pagado"] as const).map((stPres) => (
                      <Button
                        key={stPres}
                        variant={ordenActual.presupuesto.estado === stPres ? "secondary" : "outline"}
                        size="sm"
                        onClick={() =>
                          actualizarOrden(ordenActual.id, {
                            presupuesto: { ...ordenActual.presupuesto, estado: stPres },
                          })
                        }
                        className={`text-xs ${
                          ordenActual.presupuesto.estado === stPres
                            ? "border-emerald-600 bg-emerald-50 text-emerald-800 hover:bg-emerald-100"
                            : ""
                        }`}
                      >
                        {stPres}
                      </Button>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Acciones */}
              <div className="flex flex-wrap gap-3 pt-2">
                <Button
                  onClick={() => enviarWhatsApp(ordenActual)}
                  className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white gap-2"
                >
                  <MessageCircle className="w-4 h-4" />
                  Avisar por WhatsApp
                </Button>
                <Button variant="default" onClick={() => window.print()} className="gap-2">
                  <Printer className="w-4 h-4" />
                  Imprimir ticket
                </Button>
              </div>
            </CardContent>
          </Card>
        ) : tabActiva === "Ventas" ? (
          /* VISTA 2: VENTAS Y MÉTRICAS */
          <div className="grid md:grid-cols-3 gap-4">
            <Card>
              <CardHeader className="pb-2">
                <CardDescription>Reparaciones pagadas</CardDescription>
                <CardTitle className="text-3xl flex items-center gap-2">
                  <CheckCircle2 className="w-6 h-6 text-emerald-600" />
                  {ordenes.filter((o) => o.presupuesto.estado === "Pagado").length}
                </CardTitle>
              </CardHeader>
            </Card>
            <Card>
              <CardHeader className="pb-2">
                <CardDescription>Total cobrado</CardDescription>
                <CardTitle className="text-3xl text-emerald-600">
                  $
                  {ordenes
                    .filter((o) => o.presupuesto.estado === "Pagado")
                    .reduce((acc, o) => acc + o.presupuesto.monto, 0)
                    .toLocaleString("es-CL")}
                </CardTitle>
              </CardHeader>
            </Card>
            <Card>
              <CardHeader className="pb-2">
                <CardDescription>Cobro promedio</CardDescription>
                <CardTitle className="text-3xl text-blue-600">
                  $
                  {Math.round(
                    ordenes
                      .filter((o) => o.presupuesto.estado === "Pagado")
                      .reduce((acc, o) => acc + o.presupuesto.monto, 0) /
                      Math.max(1, ordenes.filter((o) => o.presupuesto.estado === "Pagado").length)
                  ).toLocaleString("es-CL")}
                </CardTitle>
              </CardHeader>
            </Card>
          </div>
        ) : (
          /* VISTA 3: TABLA DE ÓRDENES */
          <Card>
            <CardHeader className="p-4 border-b flex flex-col sm:flex-row sm:items-center justify-between gap-3 space-y-0">
              <CardTitle className="text-lg">
                Órdenes de servicio {filtroEstado !== "Total" && `· ${filtroEstado}`}
              </CardTitle>
              <div className="flex gap-2 w-full sm:w-auto">
                <div className="relative flex-1 sm:w-64">
                  <Search className="w-4 h-4 absolute left-2.5 top-2.5 text-muted-foreground" />
                  <Input
                    placeholder="Buscar cliente, RUT, marca..."
                    value={busqueda}
                    onChange={(e) => setBusqueda(e.target.value)}
                    className="pl-8"
                  />
                </div>
                <Button onClick={() => setModalIngresoAbierto(true)} className="gap-1.5 whitespace-nowrap">
                  <Plus className="w-4 h-4" /> Ingreso
                </Button>
              </div>
            </CardHeader>

            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Orden</TableHead>
                    <TableHead>Cliente</TableHead>
                    <TableHead>Equipo</TableHead>
                    <TableHead>Razón de ingreso</TableHead>
                    <TableHead>Estado</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {ordenesFiltradas.map((orden) => (
                    <TableRow
                      key={orden.id}
                      onClick={() => setOrdenSeleccionadaId(orden.id)}
                      className="cursor-pointer"
                    >
                      <TableCell className="font-mono">
                        <div className="text-primary font-semibold">{orden.id}</div>
                        <div className="text-xs text-muted-foreground">{orden.codigo}</div>
                      </TableCell>
                      <TableCell className="font-medium">{orden.cliente}</TableCell>
                      <TableCell>
                        <div className="text-xs text-muted-foreground">{orden.tipoEquipo}</div>
                        <div className="font-medium">{orden.marcaModelo}</div>
                      </TableCell>
                      {/* El motivo no tiene límite de largo: máximo 2 líneas en la tabla, completo al pasar el mouse. */}
                      <TableCell className="max-w-[360px] min-w-[220px] whitespace-normal text-muted-foreground">
                        <span className="line-clamp-2" title={orden.razonIngreso}>
                          {orden.razonIngreso}
                        </span>
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline" className={BADGE_ESTADO[orden.estado]}>
                          {orden.estado}
                        </Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                  {ordenesFiltradas.length === 0 && (
                    <TableRow>
                      <TableCell colSpan={5} className="h-24 text-center text-muted-foreground">
                        <div className="flex flex-col items-center justify-center gap-1">
                          <AlertTriangle className="w-5 h-5 text-muted-foreground/60" />
                          <span>No hay órdenes que coincidan con el filtro actual.</span>
                        </div>
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        )}

        {/* MODAL WIZARD NUEVO INGRESO */}
        <Dialog open={modalIngresoAbierto} onOpenChange={setModalIngresoAbierto}>
          <DialogContent className="sm:max-w-lg">
            <DialogHeader>
              <DialogTitle>Nuevo Ingreso de Equipo</DialogTitle>
              <DialogDescription>Paso {pasoWizard} de 3 — Completa los datos de recepción</DialogDescription>
            </DialogHeader>

            {pasoWizard === 1 && (
              <div className="space-y-4 py-2">
                <div className="space-y-1.5">
                  <Label>Nombre del cliente *</Label>
                  <Input
                    placeholder="Ej: María González"
                    value={nuevaOrden.cliente}
                    onChange={(e) => setNuevaOrden({ ...nuevaOrden, cliente: e.target.value })}
                  />
                </div>
                <div className="space-y-1.5">
                  <Label>RUT</Label>
                  <Input
                    placeholder="12.345.678-9"
                    value={nuevaOrden.rut}
                    onChange={(e) => setNuevaOrden({ ...nuevaOrden, rut: e.target.value })}
                  />
                </div>
                <div className="space-y-1.5">
                  <Label>WhatsApp</Label>
                  <Input
                    placeholder="+56 9 1234 5678"
                    value={nuevaOrden.whatsapp}
                    onChange={(e) => setNuevaOrden({ ...nuevaOrden, whatsapp: e.target.value })}
                  />
                </div>
              </div>
            )}

            {pasoWizard === 2 && (
              <div className="space-y-4 py-2">
                <Label>Tipo de Equipo</Label>
                <div className="grid grid-cols-2 gap-2">
                  {["Celular / Smartphone", "Notebook", "PC", "Consola", "Handheld", "Otros"].map((tipo) => (
                    <Button
                      key={tipo}
                      type="button"
                      variant={nuevaOrden.tipoEquipo === tipo ? "default" : "outline"}
                      onClick={() => setNuevaOrden({ ...nuevaOrden, tipoEquipo: tipo })}
                      className="justify-start"
                    >
                      {tipo}
                    </Button>
                  ))}
                </div>
                <div className="space-y-1.5">
                  <Label>Marca y Modelo</Label>
                  <Input
                    placeholder="Ej: iPhone 13, Lenovo Legion 5"
                    value={nuevaOrden.marcaModelo}
                    onChange={(e) => setNuevaOrden({ ...nuevaOrden, marcaModelo: e.target.value })}
                  />
                </div>
              </div>
            )}

            {pasoWizard === 3 && (
              <div className="space-y-4 py-2">
                <div className="space-y-1.5">
                  <Label>Razón de ingreso / Falla reportada *</Label>
                  <Textarea
                    placeholder="Describe el problema del equipo..."
                    value={nuevaOrden.razonIngreso}
                    onChange={(e) => setNuevaOrden({ ...nuevaOrden, razonIngreso: e.target.value })}
                    rows={3}
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1.5">
                    <Label>Clave o PIN</Label>
                    <Input
                      placeholder="Opcional"
                      value={nuevaOrden.claveEquipo}
                      onChange={(e) => setNuevaOrden({ ...nuevaOrden, claveEquipo: e.target.value })}
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label>Técnico a cargo</Label>
                    <Input
                      placeholder="Opcional"
                      value={nuevaOrden.tecnico}
                      onChange={(e) => setNuevaOrden({ ...nuevaOrden, tecnico: e.target.value })}
                    />
                  </div>
                </div>
              </div>
            )}

            <DialogFooter className="flex justify-between sm:justify-between gap-2">
              {pasoWizard > 1 ? (
                <Button variant="outline" onClick={() => setPasoWizard(pasoWizard - 1)}>
                  ← Atrás
                </Button>
              ) : (
                <div />
              )}

              {pasoWizard < 3 ? (
                <Button onClick={() => setPasoWizard(pasoWizard + 1)}>Siguiente →</Button>
              ) : (
                <Button onClick={handleCrearOrden} className="bg-emerald-600 hover:bg-emerald-700 text-white">
                  Crear Ficha
                </Button>
              )}
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
}