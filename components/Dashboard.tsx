"use client";

import { useState, useEffect } from "react";
import {
    Play,
    Square,
    Crosshair,
    Settings,
    Camera,
    Activity,
    History,
    Info
} from "lucide-react";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog";
import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
    CardDescription
} from "@/components/ui/card";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Measurement } from "@/lib/api";
import { SettingsMenu } from "./SettingsMenu";
interface DashboardProps {
    initialMeasurements: Measurement[];
}

export default function Dashboard({ initialMeasurements }: DashboardProps) {
    const [measurements, setMeasurements] = useState<Measurement[]>(initialMeasurements);
    const [isMeasuring, setIsMeasuring] = useState(false);
    const [alplSize, setAlplSize] = useState("3x3");
    const [view, setView] = useState("Top View");
    const [scanStatus, setScanStatus] = useState<string>("Ready");
    const [hasHydrated, setHasHydrated] = useState(false);
    const [toleranceX, setToleranceX] = useState<string>("0.02");
    const [toleranceY, setToleranceY] = useState<string>("0.01");
    const [vendor, setVendor] = useState<string>(initialMeasurements[0]?.vendor || "Acme Corp");
    const [handler, setHandler] = useState<string>(initialMeasurements[0]?.handler || "System Auto");
    const [owner, setOwner] = useState<string>(initialMeasurements[0]?.owner || "Eng-Team");
    const [title, setTitle] = useState<string>("Automated Scan");

    useEffect(() => {
        setHasHydrated(true);
    }, []);

    const latest = measurements[0] || null;
    const isFailX = latest ? Math.abs(latest.value_x - latest.nominal_x) > latest.upper_tol : false;
    const isFailY = latest ? Math.abs(latest.value_y - latest.nominal_y) > latest.lower_tol : false;

    useEffect(() => {
        let interval: NodeJS.Timeout;
        if (isMeasuring) {
            interval = setInterval(() => {
                const sizeMatch = alplSize.match(/(\d+)/);
                const nominalBase = sizeMatch ? parseFloat(sizeMatch[0]) : 3.0;

                const tolX = parseFloat(toleranceX) || 0.02;
                const tolY = parseFloat(toleranceY) || 0.01;

                // 80% pass rate
                const isFail = Math.random() > 0.8;

                const factorX = isFail ? (Math.random() > 0.5 ? 1.5 : -1.5) : (Math.random() * 0.8 - 0.4);
                const factorY = isFail ? (Math.random() > 0.5 ? 1.5 : -1.5) : (Math.random() * 0.8 - 0.4);

                const valX = nominalBase + (tolX * factorX);
                const valY = nominalBase + (tolY * factorY);

                const isPassX = Math.abs(valX - nominalBase) <= tolX;
                const isPassY = Math.abs(valY - nominalBase) <= tolY;
                const result = (isPassX && isPassY) ? "PASS" : "FAIL";

                const newMeasurement: Measurement = {
                    id: Date.now(),
                    measurement_id: `MSR-${Date.now().toString().slice(-6)}`,
                    number_alpl: nominalBase,
                    value_x: valX,
                    value_y: valY,
                    result: result,
                    image_path: "alpl.png",
                    timestamp: new Date().toISOString(),
                    part_number: `PN-${nominalBase}000`,
                    handler: handler,
                    description: title,
                    vendor: vendor,
                    nominal_x: nominalBase,
                    nominal_y: nominalBase,
                    upper_tol: tolX,
                    lower_tol: tolY,
                    po_number: 10000 + Math.floor(Math.random() * 1000),
                    owner: owner
                };

                setMeasurements(prev => [newMeasurement, ...prev].slice(0, 50));
            }, 2500);
        }
        return () => clearInterval(interval);
    }, [isMeasuring, alplSize, toleranceX, toleranceY, vendor, handler, owner]);

    const startMeasurement = () => {
        setIsMeasuring(true);
        setScanStatus("Scanning...");
    };

    const stopMeasurement = () => {
        setIsMeasuring(false);
        setScanStatus("Stopped");
    };

    return (
        <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 p-4 md:p-8 font-sans transition-colors duration-300">
            <div className="max-w-7xl mx-auto space-y-8">

                {/* Header / Control Panel */}
                <header className="flex flex-col gap-6 bg-white dark:bg-zinc-900 p-6 rounded-xl border border-zinc-200 dark:border-zinc-800 shadow-sm">
                    <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
                        <div className="space-y-1">
                            <h1 className="text-2xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50 flex items-center gap-2">
                                <Activity className="text-blue-600 w-6 h-6" />
                                TM-X Industrial Control
                            </h1>
                            <p className="text-sm text-zinc-500 dark:text-zinc-400">
                                Keyence TM-X5065 Measurement System
                            </p>
                        </div>

                        <div className="flex items-center gap-3 flex-wrap">
                            <Button
                                variant="default"
                                size="sm"
                                className="bg-green-600 hover:bg-green-700 text-white font-medium px-4 h-9 gap-2"
                                onClick={startMeasurement}
                                disabled={isMeasuring}
                            >
                                <Play className="w-4 h-4 fill-current" />
                                Start
                            </Button>
                            <Button
                                variant="destructive"
                                size="sm"
                                className="font-medium px-4 h-9 gap-2"
                                onClick={stopMeasurement}
                                disabled={!isMeasuring}
                            >
                                <Square className="w-4 h-4 fill-current" />
                                Stop
                            </Button>
                            <Button
                                variant="outline"
                                size="sm"
                                className="font-medium px-4 h-9 gap-2 border-zinc-200 dark:border-zinc-700"
                            >
                                <Crosshair className="w-4 h-4" />
                                Set Position
                            </Button>
                        </div>
                    </div>

                </header>

                <SettingsMenu
                    title={title} setTitle={setTitle}
                    alplSize={alplSize} setAlplSize={setAlplSize}
                    view={view} setView={setView}
                    toleranceX={toleranceX} setToleranceX={setToleranceX}
                    toleranceY={toleranceY} setToleranceY={setToleranceY}
                    vendor={vendor} setVendor={setVendor}
                    handler={handler} setHandler={setHandler}
                    owner={owner} setOwner={setOwner}
                />

                {/* Main Dashboard Section */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">

                    {/* Left Column: Live Data & Preview */}
                    <div className="lg:col-span-8 space-y-8">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            {/* Current Measurement Card */}
                            <Card className="border-none shadow-md overflow-hidden bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800">
                                <CardHeader className="pb-2 border-b border-zinc-100 dark:border-zinc-800 bg-zinc-50/50 dark:bg-zinc-800/20">
                                    <div className="flex items-center justify-between">
                                        <CardTitle className="text-sm font-semibold uppercase tracking-widest text-zinc-500">Live Telemetry</CardTitle>
                                        {latest && (
                                            <Badge
                                                variant={latest.result === "PASS" ? "default" : "destructive"}
                                                className={latest.result === "PASS" ? "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400 border-none px-3" : "px-3"}
                                            >
                                                {latest.result}
                                            </Badge>
                                        )}
                                    </div>
                                </CardHeader>
                                <CardContent className="pt-8">
                                    <div className="flex flex-col gap-6">
                                        <div className="space-y-2">
                                            <p className="text-xs font-bold text-zinc-400 uppercase tracking-widest px-1">Value X</p>
                                            <div className={cn("p-6 rounded-2xl border group transition-all hover:bg-white dark:hover:bg-zinc-800/50 hover:shadow-inner", isFailX ? "bg-red-50/50 dark:bg-red-900/10 border-red-200 dark:border-red-900/50" : "bg-zinc-50/50 dark:bg-zinc-800/30 border-zinc-100 dark:border-zinc-800/50")}>
                                                <div className={cn("text-6xl md:text-7xl font-mono font-black tracking-tighter transition-transform group-hover:scale-[1.01] origin-left", isFailX ? "text-red-600 dark:text-red-400" : "text-blue-600 dark:text-blue-400")}>
                                                    {latest?.value_x.toFixed(3) || "0.000"}
                                                    <span className="text-xl font-normal text-zinc-400 ml-2">mm</span>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="space-y-2">
                                            <p className="text-xs font-bold text-zinc-400 uppercase tracking-widest px-1">Value Y</p>
                                            <div className={cn("p-6 rounded-2xl border group transition-all hover:bg-white dark:hover:bg-zinc-800/50 hover:shadow-inner", isFailY ? "bg-red-50/50 dark:bg-red-900/10 border-red-200 dark:border-red-900/50" : "bg-zinc-50/50 dark:bg-zinc-800/30 border-zinc-100 dark:border-zinc-800/50")}>
                                                <div className={cn("text-6xl md:text-7xl font-mono font-black tracking-tighter transition-transform group-hover:scale-[1.01] origin-left", isFailY ? "text-red-600 dark:text-red-400" : "text-purple-600 dark:text-purple-400")}>
                                                    {latest?.value_y.toFixed(3) || "0.000"}
                                                    <span className="text-xl font-normal text-zinc-400 ml-2">mm</span>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="mt-8 flex items-center gap-2 text-xs text-zinc-400">
                                        <Info className="w-3 h-3" />
                                        <span>System Status: <span className={isMeasuring ? "text-blue-500 font-bold" : "text-green-500 font-bold"}>{scanStatus}</span></span>
                                    </div>
                                </CardContent>
                            </Card>

                            {/* Camera Preview */}
                            <Card className="border-none shadow-md overflow-hidden bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800">
                                <CardHeader className="pb-2 border-b border-zinc-100 dark:border-zinc-800 bg-zinc-50/50 dark:bg-zinc-800/20">
                                    <CardTitle className="text-sm font-semibold uppercase tracking-widest text-zinc-500 flex items-center gap-2">
                                        <Camera className="w-4 h-4 text-blue-500" />
                                        Camera Preview
                                    </CardTitle>
                                </CardHeader>
                                <CardContent className="h-[280px] p-0 flex items-center justify-center bg-zinc-100 dark:bg-zinc-900 overflow-hidden relative group">
                                    <div className="absolute inset-0 z-0">
                                        <img
                                            src="/images/alpl.png"
                                            alt="Camera Feed"
                                            className="w-full h-full object-cover opacity-80"
                                        />
                                        <div className="absolute inset-0 bg-blue-500/10 mix-blend-overlay" />
                                    </div>
                                    <div className="relative z-10 flex flex-col items-center">
                                        <div className="relative">
                                            <div className="absolute -inset-4 bg-blue-500/20 rounded-full blur-xl animate-pulse" />
                                            <Camera className="w-10 h-10 text-white relative z-10" />
                                        </div>
                                        <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/80 mt-6 drop-shadow-md">Live Feed Active</p>
                                    </div>
                                    {/* Simulated Reticle */}
                                    <div className="absolute inset-4 border border-blue-500/20 pointer-events-none z-20" />
                                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 border border-blue-500/40 rounded-full pointer-events-none z-20" />
                                </CardContent>
                            </Card>
                        </div>

                        {/* History Table */}
                        <Card className="border-none shadow-md bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800">
                            <CardHeader className="flex flex-row items-center justify-between pb-6">
                                <div className="space-y-1">
                                    <CardTitle className="text-lg font-bold flex items-center gap-2">
                                        <History className="w-5 h-5 text-zinc-400" />
                                        Measurement History
                                    </CardTitle>
                                    <CardDescription>Review the latest 10 automated measurement cycles.</CardDescription>
                                </div>
                            </CardHeader>
                            <CardContent>
                                <Table>
                                    <TableHeader>
                                        <TableRow className="border-zinc-100 dark:border-zinc-800 hover:bg-transparent">
                                            <TableHead className="text-[11px] font-bold uppercase tracking-widest text-zinc-400">ID</TableHead>
                                            <TableHead className="text-[11px] font-bold uppercase tracking-widest text-zinc-400">ALPL Size</TableHead>
                                            <TableHead className="text-[11px] font-bold uppercase tracking-widest text-zinc-400 text-right">Value X (mm)</TableHead>
                                            <TableHead className="text-[11px] font-bold uppercase tracking-widest text-zinc-400 text-right">Value Y (mm)</TableHead>
                                            <TableHead className="text-[11px] font-bold uppercase tracking-widest text-zinc-400 text-center">Result</TableHead>
                                            <TableHead className="text-[11px] font-bold uppercase tracking-widest text-zinc-400 text-right">Timestamp</TableHead>
                                            <TableHead className="text-[11px] font-bold uppercase tracking-widest text-zinc-400 text-center">Snapshot</TableHead>
                                        </TableRow>
                                    </TableHeader>
                                    <TableBody>
                                        {measurements.map((m) => (
                                            <Dialog key={m.measurement_id}>
                                                <DialogTrigger render={
                                                    <TableRow className={cn("cursor-pointer border-zinc-50 dark:border-zinc-800/50 group transition-colors hover:bg-zinc-100 dark:hover:bg-zinc-800/50", m.result === "FAIL" && "text-red-600 dark:text-red-400 bg-red-50/50 hover:bg-red-100/50 dark:bg-red-900/20 dark:hover:bg-red-900/40")} />
                                                }>
                                                    <TableCell className={cn("font-mono font-bold", m.result !== "FAIL" && "text-zinc-900 dark:text-zinc-300")}>{m.measurement_id}</TableCell>
                                                    <TableCell className={m.result !== "FAIL" ? "text-zinc-500" : ""}>{m.number_alpl}x{m.number_alpl}</TableCell>
                                                    <TableCell className={cn("text-right font-mono font-medium", m.result !== "FAIL" && "text-zinc-900 dark:text-zinc-300")}>{m.value_x.toFixed(3)}</TableCell>
                                                    <TableCell className={cn("text-right font-mono font-medium", m.result !== "FAIL" && "text-zinc-900 dark:text-zinc-300")}>{m.value_y.toFixed(3)}</TableCell>
                                                    <TableCell className="text-center">
                                                        <Badge
                                                            variant="outline"
                                                            className={cn(
                                                                "text-sm font-bold px-4 py-1.5 min-w-[72px] justify-center",
                                                                m.result === "PASS"
                                                                    ? "border-green-400 text-green-600 bg-green-50 dark:bg-green-900/20 dark:border-green-600 dark:text-green-400"
                                                                    : "border-red-400 text-red-600 bg-red-50 dark:bg-red-900/20 dark:border-red-600 dark:text-red-400"
                                                            )}
                                                        >
                                                            {m.result}
                                                        </Badge>
                                                    </TableCell>
                                                    <TableCell className="text-right text-zinc-400 text-xs tabular-nums">
                                                        {hasHydrated && new Date(m.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
                                                    </TableCell>
                                                    <TableCell className="text-center">
                                                        <div className="mx-auto w-10 h-10 rounded-md border border-zinc-200 dark:border-zinc-800 p-0.5 group-hover:border-zinc-400 dark:group-hover:border-zinc-600 transition-colors">
                                                            <img
                                                                src={m.image_path}
                                                                alt={`Measurement ${m.measurement_id}`}
                                                                className="w-full h-full object-cover rounded-sm"
                                                                onError={(e) => {
                                                                    (e.target as HTMLImageElement).src = 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyNCIgaGVpZ2h0PSIyNCIgdmlld0JveD0iMCAwIDI0IDI0IiBmaWxsPSJub25lIiBzdHJva2U9ImN1cnJlbnRDb2xvciIgc3Ryb2tlLXdpZHRoPSIyIiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiPjxyZWN0IHg9IjMiIHk9IjMiIHdpZHRoPSIxOCIgaGVpZ2h0PSIxOCIgcng9IjIiIHJ5PSIyIj48L3JlY3Q+PGNpcmNsZSBjeD0iOC41IiBjeT0iOC41IiByPSIxLjUiPjwvY2lyY2xlPjxwYXRoIGQ9Ik0yMSAxNWwtNS01TDUgMjEiPjwvcGF0aD48L3N2Zz4=';
                                                                }}
                                                            />
                                                        </div>
                                                    </TableCell>
                                                </DialogTrigger>
                                                <DialogContent className={cn("max-w-7xl w-[95vw] border-2 p-0 overflow-hidden bg-white dark:bg-zinc-950 shadow-2xl", m.result === "FAIL" ? "border-red-400/50 dark:border-red-600/40" : "border-transparent")}>
                                                    <DialogHeader className={cn("p-6 border-b", m.result === "FAIL" ? "bg-red-50 dark:bg-red-900/20 border-red-100 dark:border-red-800/40" : "bg-zinc-50 dark:bg-zinc-900 border-zinc-100 dark:border-zinc-800")}>
                                                        <div className="flex items-center justify-between md:justify-start md:gap-150">
                                                            <div>
                                                                <DialogTitle className="text-xl font-bold tracking-tight">Measurement Report: {m.measurement_id}</DialogTitle>
                                                                <p className="text-sm text-zinc-400 mt-1">{hasHydrated && new Date(m.timestamp).toLocaleString()}</p>
                                                            </div>
                                                            <div className={cn(
                                                                "flex items-center justify-center px-8 py-2 md:px-12 md:py-3 rounded-xl border-2 text-2xl md:text-3xl font-bold tracking-widest uppercase",
                                                                m.result === "PASS"
                                                                    ? "bg-green-100 text-green-700 border-green-500 dark:bg-green-900/30 dark:text-green-400 dark:border-green-600"
                                                                    : "bg-red-100 text-red-700 border-red-500 dark:bg-red-900/30 dark:text-red-400 dark:border-red-600"
                                                            )}>
                                                                {m.result}
                                                            </div>
                                                        </div>
                                                    </DialogHeader>
                                                    <div className="grid grid-cols-1 md:grid-cols-2">
                                                        {/* Image Section */}
                                                        <div className="bg-zinc-100 dark:bg-zinc-900/50 p-6 flex flex-col items-center justify-center border-r border-zinc-100 dark:border-zinc-800">
                                                            <div className="relative w-full aspect-square bg-black rounded-lg overflow-hidden border border-zinc-200 dark:border-zinc-800 shadow-inner">
                                                                <img
                                                                    src={m.image_path}
                                                                    alt={`Full measurement ${m.measurement_id}`}
                                                                    className="w-full h-full object-contain"
                                                                    onError={(e) => {
                                                                        (e.target as HTMLImageElement).src = 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyNCIgaGVpZ2h0PSIyNCIgdmlld0JveD0iMCAwIDI0IDI0IiBmaWxsPSJub25lIiBzdHJva2U9ImN1cnJlbnRDb2xvciIgc3Ryb2tlLXdpZHRoPSIyIiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiPjxyZWN0IHg9IjMiIHk9IjMiIHdpZHRoPSIxOCIgaGVpZ2h0PSIxOCIgcng9IjIiIHJ5PSIyIj48L3JlY3Q+PGNpcmNsZSBjeD0iOC41IiBjeT0iOC41IiByPSIxLjUiPjwvY2lyY2xlPjxwYXRoIGQ9Ik0yMSAxNWwtNS01TDUgMjEiPjwvcGF0aD48L3N2Zz4=';
                                                                    }}
                                                                />
                                                            </div>
                                                            <p className="text-[10px] uppercase tracking-widest text-zinc-400 mt-4 font-bold">Raw Camera Feed Analysis</p>
                                                        </div>

                                                        {/* Data Section */}
                                                        <div className="p-8 space-y-8 overflow-y-auto max-h-[80vh]">
                                                            {/* Part Info */}
                                                            <div>
                                                                <h4 className="text-xs font-bold uppercase tracking-widest text-blue-600 dark:text-blue-400 mb-4 flex items-center gap-2">
                                                                    <span className="w-4 h-px bg-current opacity-30" />
                                                                    Part Specifications
                                                                </h4>
                                                                <div className="grid grid-cols-2 gap-y-4 gap-x-8">
                                                                    <DetailItem label="Part Number" value={m.part_number} />
                                                                    <DetailItem label="Vendor" value={m.vendor} />
                                                                    <DetailItem label="Handler" value={m.handler} />
                                                                    <DetailItem label="PO Number" value={m.po_number.toString()} />
                                                                    <DetailItem label="Owner" value={m.owner} />
                                                                    <DetailItem label="ALPL #" value={m.number_alpl.toString()} />
                                                                </div>
                                                                <div className="mt-4 pt-4 border-t border-zinc-100 dark:border-zinc-800">
                                                                    <DetailItem label="Description" value={m.description} fullWidth />
                                                                </div>
                                                            </div>

                                                            {/* Measurement Info */}
                                                            <div>
                                                                <h4 className="text-xs font-bold uppercase tracking-widest text-purple-600 dark:text-purple-400 mb-6 flex items-center gap-2">
                                                                    <span className="w-4 h-px bg-current opacity-30" />
                                                                    Dimensions & Tolerances
                                                                </h4>
                                                                <div className="space-y-6">
                                                                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 items-stretch">
                                                                        <ValueItem label="Actual X" value={m.value_x} nominal={m.nominal_x} color="blue" isFail={m.result === "FAIL"} />
                                                                        <div className="sm:col-span-2 h-full"><ToleranceItem label="Tolerance X" upper={m.upper_tol} lower={m.lower_tol} isFail={m.result === "FAIL"} /></div>
                                                                    </div>
                                                                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 items-stretch">
                                                                        <ValueItem label="Actual Y" value={m.value_y} nominal={m.nominal_y} color="purple" isFail={m.result === "FAIL"} />
                                                                        <div className="sm:col-span-2 h-full"><ToleranceItem label="Tolerance Y" upper={m.upper_tol} lower={m.lower_tol} isFail={m.result === "FAIL"} /></div>
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </DialogContent>
                                            </Dialog>
                                        ))}
                                    </TableBody>
                                </Table>
                            </CardContent>
                        </Card>
                    </div>

                    {/* Right Column: Sidebar / System Status */}
                    <div className="lg:col-span-4 space-y-8">
                        <Card className="border-none shadow-md bg-zinc-900 text-zinc-50 overflow-hidden">
                            <CardHeader className="p-6 border-b border-zinc-800">
                                <CardTitle className="text-base font-bold flex items-center gap-2">
                                    <Settings className="w-4 h-4" />
                                    System Diagnostics
                                </CardTitle>
                            </CardHeader>
                            <CardContent className="p-6 space-y-6">
                                <div className="space-y-4 text-sm">
                                    <div className="flex items-center justify-between">
                                        <span className="text-zinc-400">Microcontroller</span>
                                        <span className="flex items-center gap-2 text-green-400 font-medium">
                                            <div className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
                                            CONNECTED
                                        </span>
                                    </div>
                                    <div className="flex items-center justify-between">
                                        <span className="text-zinc-400">Camera Temperature</span>
                                        <span className="font-mono text-zinc-200">32.4°C</span>
                                    </div>
                                    <div className="flex items-center justify-between">
                                        <span className="text-zinc-400">Memory usage</span>
                                        <span className="font-mono text-zinc-200">14%</span>
                                    </div>
                                </div>

                                <div className="pt-4 border-t border-zinc-800 space-y-3">
                                    <h4 className="text-xs font-bold text-zinc-500 uppercase tracking-widest">Active Configuration</h4>
                                    <div className="bg-zinc-800/50 rounded-lg p-3 space-y-2 text-xs">
                                        <div className="flex justify-between">
                                            <span>Threshold X</span>
                                            <span className="text-blue-400">±0.050mm</span>
                                        </div>
                                        <div className="flex justify-between">
                                            <span>Threshold Y</span>
                                            <span className="text-blue-400">±0.050mm</span>
                                        </div>
                                        <div className="flex justify-between">
                                            <span>Exposure time</span>
                                            <span className="text-blue-400">12ms</span>
                                        </div>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>

                        <Card className="border-dashed border-2 border-zinc-200 dark:border-zinc-800 bg-transparent flex items-center justify-center p-8 text-center">
                            <div className="space-y-2 text-zinc-400">
                                <div className="mx-auto w-10 h-10 border border-zinc-200 dark:border-zinc-800 rounded-lg flex items-center justify-center mb-4">
                                    <Info className="w-5 h-5 opacity-50" />
                                </div>
                                <p className="text-sm font-medium">New Feature: Position Preset</p>
                                <p className="text-xs opacity-70">Save and load custom camera coordinates for different parts.</p>
                                <Button variant="link" className="text-blue-500 text-xs p-0 h-auto">View Docs</Button>
                            </div>
                        </Card>
                    </div>

                </div >
            </div >
        </div >
    );
}

function DetailItem({ label, value, fullWidth = false }: { label: string; value: string; fullWidth?: boolean }) {
    return (
        <div className={fullWidth ? "col-span-2" : ""}>
            <p className="text-[10px] font-bold uppercase tracking-widest text-zinc-400 mb-1">{label}</p>
            <p className="text-sm font-medium text-zinc-900 dark:text-zinc-100">{value || "N/A"}</p>
        </div>
    );
}

function ValueItem({ label, value, nominal, color, isFail = false }: { label: string; value: number; nominal: number; color: "blue" | "purple"; isFail?: boolean }) {
    const isBlue = color === "blue";
    return (
        <div>
            <p className="text-[10px] font-bold uppercase tracking-widest text-zinc-400 mb-2">{label}</p>
            <div className="flex items-baseline gap-2">
                <span className={cn(
                    "text-2xl font-mono font-bold tracking-tight",
                    isFail
                        ? "text-red-600 dark:text-red-400"
                        : isBlue ? "text-blue-600 dark:text-blue-400" : "text-purple-600 dark:text-purple-400"
                )}>
                    {value.toFixed(3)}
                </span>
                <span className="text-xs text-zinc-400">mm</span>
            </div>
            <p className="text-[10px] text-zinc-400 mt-1">Nominal: {nominal.toFixed(3)} mm</p>
        </div>
    );
}

function ToleranceItem({ label, upper, lower, isFail = false }: { label: string; upper: number; lower: number; isFail?: boolean }) {
    return (
        <div className={cn("h-full rounded-lg p-4 border flex flex-col justify-center gap-3",
            isFail
                ? "bg-red-50 dark:bg-red-900/10 border-red-200 dark:border-red-800/40"
                : "bg-zinc-50 dark:bg-zinc-900 border-zinc-100 dark:border-zinc-800"
        )}>
            <p className="text-[9px] font-bold uppercase tracking-widest text-zinc-400">{label}</p>
            <div className="flex flex-col gap-2 font-mono text-sm">
                <div className="flex justify-between">
                    <span className="text-zinc-400 text-xs">Upper</span>
                    <span className={cn("font-semibold", isFail ? "text-red-700 dark:text-red-300" : "text-zinc-950 dark:text-zinc-200")}>{upper.toFixed(3)}</span>
                </div>
                <div className="flex justify-between">
                    <span className="text-zinc-400 text-xs">Lower</span>
                    <span className={cn("font-semibold", isFail ? "text-red-700 dark:text-red-300" : "text-zinc-950 dark:text-zinc-200")}>{lower.toFixed(3)}</span>
                </div>
            </div>
        </div>
    );
}


