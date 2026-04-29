import React from "react";
import { cn } from "@/lib/utils";

interface StatCardProps {
  title: string;
  value: string | number;
  icon: React.ReactNode | React.ComponentType<any>;
  trend?: { value: number; label: string };
  className?: string;
}

const StatCard: React.FC<StatCardProps> = ({ title, value, icon, trend, className }) => {
  // Handle both JSX elements and component references
  const renderedIcon = React.isValidElement(icon) ? icon : React.createElement(icon as React.ComponentType<any>);

  return (
    <div className={cn("stat-card animate-fade-in", className)}>
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-muted-foreground">{title}</p>
          <p className="text-2xl font-display font-bold text-foreground mt-1">{value}</p>
          {trend && (
            <p className={cn("text-xs mt-2 font-medium", trend.value >= 0 ? "text-primary" : "text-destructive")}>
              {trend.value >= 0 ? "↑" : "↓"} {Math.abs(trend.value)}% {trend.label}
            </p>
          )}
        </div>
        <div className="w-10 h-10 rounded-xl bg-accent flex items-center justify-center text-primary">{renderedIcon}</div>
      </div>
    </div>
  );
};

export default StatCard;
