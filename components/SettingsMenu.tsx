import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Settings } from "lucide-react";

export interface SettingsMenuProps {
    title: string;
    setTitle: (val: string) => void;
    alplSize: string;
    setAlplSize: (val: string) => void;
    view: string;
    setView: (val: string) => void;
    toleranceX: string;
    setToleranceX: (val: string) => void;
    toleranceY: string;
    setToleranceY: (val: string) => void;
    vendor: string;
    setVendor: (val: string) => void;
    handler: string;
    setHandler: (val: string) => void;
    owner: string;
    setOwner: (val: string) => void;
}

export function SettingsMenu({
    title, setTitle,
    alplSize, setAlplSize,
    view, setView,
    toleranceX, setToleranceX,
    toleranceY, setToleranceY,
    vendor, setVendor,
    handler, setHandler,
    owner, setOwner
}: SettingsMenuProps) {
    return (
        <Card className="border-none shadow-sm bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 mb-8 mt-4">
            <CardHeader className="pb-4">
                <CardTitle className="text-sm font-semibold uppercase tracking-widest text-zinc-500 flex items-center gap-2">
                    <Settings className="w-4 h-4 text-blue-500" />
                    Measurement Configuration
                </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
                <div className="w-full">
                    <SettingField label="Title">
                        <Input value={title} onChange={(e) => setTitle(e.target.value)} className="h-9" />
                    </SettingField>
                </div>
                
                <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4 w-full">
                    <SettingField label="ALPL Size">
                <Select value={alplSize} onValueChange={(val) => val && setAlplSize(val)}>
                    <SelectTrigger className="h-9">
                        <SelectValue placeholder="Size" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="3x3">3x3</SelectItem>
                        <SelectItem value="4x4">4x4</SelectItem>
                        <SelectItem value="5x5">5x5</SelectItem>
                        <SelectItem value="5x6">5x6</SelectItem>
                    </SelectContent>
                </Select>
            </SettingField>

            <SettingField label="View">
                <Select value={view} onValueChange={(val) => val && setView(val)}>
                    <SelectTrigger className="h-9">
                        <SelectValue placeholder="View" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="Side View">Side View</SelectItem>
                        <SelectItem value="Top View">Top View</SelectItem>
                    </SelectContent>
                </Select>
            </SettingField>

            <SettingField label="Tol X">
                <Input type="number" value={toleranceX} onChange={(e) => setToleranceX(e.target.value)} className="h-9" step="0.01" />
            </SettingField>

            <SettingField label="Tol Y">
                <Input type="number" value={toleranceY} onChange={(e) => setToleranceY(e.target.value)} className="h-9" step="0.01" />
            </SettingField>

            <SettingField label="Vendor">
                <Input value={vendor} onChange={(e) => setVendor(e.target.value)} className="h-9" />
            </SettingField>

            <SettingField label="Handler">
                <Input value={handler} onChange={(e) => setHandler(e.target.value)} className="h-9" />
            </SettingField>

            <SettingField label="Owner">
                <Input value={owner} onChange={(e) => setOwner(e.target.value)} className="h-9" />
            </SettingField>
                </div>
            </CardContent>
        </Card>
    );
}

export function SettingField({ label, children }: { label: string; children: React.ReactNode }) {
    return (
        <div className="flex flex-col gap-1.5">
            <span className="text-[10px] font-bold uppercase tracking-widest text-zinc-400">{label}</span>
            {children}
        </div>
    );
}
