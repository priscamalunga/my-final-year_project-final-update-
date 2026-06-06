import React from "react";
import { Link } from "react-router-dom";

export const PRIMARY = "hsl(var(--primary))";
export const PRIMARY_SOFT = "hsl(var(--primary) / 0.2)";
export const CHART_HEIGHT = 120;

/** Fits below 56px header — no page scroll on dashboards */
export const dashboardPage = "h-[calc(100vh-3.5rem)] overflow-hidden flex flex-col gap-3 p-4";

/** Scrollable variant for long employee pages */
export const scrollPage = "h-[calc(100vh-3.5rem)] overflow-y-auto flex flex-col gap-3 p-4";

export const card = "bg-card rounded-xl border border-border shadow-sm";
export const cardPad = `${card} p-4`;
export const cardPadSm = `${card} p-3`;

type PageHeaderProps = {
  title: string;
  subtitle?: string;
  action?: React.ReactNode;
};

export const PageHeader: React.FC<PageHeaderProps> = ({ title, subtitle, action }) => (
  <div className="flex shrink-0 flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
    <div className="min-w-0">
      <h1 className="text-lg font-bold text-foreground">{title}</h1>
      {subtitle && <p className="text-xs text-muted-foreground mt-0.5 truncate">{subtitle}</p>}
    </div>
    {action}
  </div>
);

type KpiCardProps = {
  label: string;
  value: string;
  hint?: string;
  icon: React.ReactNode;
  color?: string;
  onClick?: () => void;
};

export const KpiCard: React.FC<KpiCardProps> = ({
  label,
  value,
  hint,
  icon,
  color = PRIMARY,
  onClick,
}) => {
  const Tag = onClick ? "button" : "div";
  return (
    <Tag
      type={onClick ? "button" : undefined}
      onClick={onClick}
      className={`${card} px-3 py-2 flex items-center gap-2.5 text-left min-h-0 ${
        onClick ? "hover:shadow-md transition-shadow cursor-pointer" : ""
      }`}
    >
      <div
        className="w-7 h-7 rounded-md flex items-center justify-center shrink-0 [&_svg]:w-3.5 [&_svg]:h-3.5"
        style={{ background: `${color}18` }}
      >
        <span style={{ color }}>{icon}</span>
      </div>
      <div className="min-w-0 flex-1">
        <p className="text-base font-bold text-foreground leading-none tabular-nums">{value}</p>
        <p className="text-[9px] font-semibold uppercase tracking-wide text-muted-foreground mt-0.5 truncate">
          {label}
        </p>
        {hint && (
          <p className="text-[9px] text-muted-foreground truncate leading-tight">{hint}</p>
        )}
      </div>
    </Tag>
  );
};

type ChartCardProps = {
  eyebrow: string;
  title: string;
  linkTo?: string;
  linkLabel?: string;
  children: React.ReactNode;
  className?: string;
};

export const ChartCard: React.FC<ChartCardProps> = ({
  eyebrow,
  title,
  linkTo,
  linkLabel = "View",
  children,
  className = "",
}) => (
  <div className={`${cardPad} flex flex-col min-h-0 ${className}`}>
    <div className="flex items-center justify-between mb-2 shrink-0">
      <div>
        <p className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">{eyebrow}</p>
        <p className="text-sm font-bold text-foreground">{title}</p>
      </div>
      {linkTo && (
        <Link
          to={linkTo}
          className="text-[10px] font-semibold px-2 py-1 rounded-md border border-border text-muted-foreground hover:bg-muted"
        >
          {linkLabel}
        </Link>
      )}
    </div>
    <div className="flex-1 min-h-0">{children}</div>
  </div>
);

export const formatEmployeeName = (first?: string, last?: string) => {
  const full = `${first ?? ""} ${last ?? ""}`.trim();
  if (!full) return "—";
  return full
    .split(/\s+/)
    .map(w => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase())
    .join(" ");
};
