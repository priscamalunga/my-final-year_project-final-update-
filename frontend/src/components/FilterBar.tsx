import React from "react";
import { Input } from "@/components/ui/input";
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Filter } from "lucide-react";

type Props = {
  departments?: string[];
  yearOptions?: number[];
  value?: { search?: string; dept?: string; year?: number };
  onChange?: (v: { search?: string; dept?: string; year?: number }) => void;
  onGenerateReport?: (opts: { year?: number; dept?: string }) => void;
};

export const FilterBar: React.FC<Props> = ({ departments = [], yearOptions = [new Date().getFullYear()], value = {}, onChange, onGenerateReport }) => {
  const { search = "", dept = "all", year = new Date().getFullYear() } = value;

  return (
    <div className="flex items-center gap-2 w-full">
      <div className="relative flex-1">
        <Input
          placeholder="Search..."
          value={search}
          onChange={e => onChange?.({ search: e.target.value, dept, year })}
          className="pl-9"
        />
        <div className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">
          <Filter className="w-4 h-4 text-muted-foreground" />
        </div>
      </div>

      {departments.length > 0 && (
        <div className="w-44">
          <Select value={dept} onValueChange={(v: string) => onChange?.({ search, dept: v, year })}>
            <SelectTrigger className="h-9 text-sm"><SelectValue /></SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Departments</SelectItem>
              {departments.map(d => <SelectItem key={d} value={d}>{d}</SelectItem>)}
            </SelectContent>
          </Select>
        </div>
      )}

      {yearOptions.length > 0 && (
        <div className="w-36">
          <Select value={String(year)} onValueChange={v => onChange?.({ search, dept, year: Number(v) })}>
            <SelectTrigger className="h-9 text-sm"><SelectValue /></SelectTrigger>
            <SelectContent>
              {yearOptions.map(y => <SelectItem key={y} value={String(y)}>{y}</SelectItem>)}
            </SelectContent>
          </Select>
        </div>
      )}

      <Button size="sm" onClick={() => onGenerateReport?.({ year, dept })} className="whitespace-nowrap">
        Generate Report
      </Button>
    </div>
  );
};

export default FilterBar;
