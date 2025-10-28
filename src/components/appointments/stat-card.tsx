"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { LucideIcon } from "lucide-react";

interface Props {
  title: string;
  value: string | number;
  description: string;
  icon: LucideIcon;
  trend?: {
    value: number;
    label: string;
  };
  variant?: "default" | "primary" | "success" | "warning";
}

export const StatCard = ({
  title,
  value,
  description,
  icon: Icon,
  trend,
  variant = "default",
}: Props) => {
  const variantStyles = {
    default: {
      iconBg: "bg-muted",
      iconColor: "text-muted-foreground",
      value: "text-foreground",
    },
    primary: {
      iconBg: "bg-primary/10",
      iconColor: "text-primary",
      value: "text-primary",
    },
    success: {
      iconBg: "bg-green-500/10",
      iconColor: "text-green-600",
      value: "text-green-600",
    },
    warning: {
      iconBg: "bg-amber-500/10",
      iconColor: "text-amber-600",
      value: "text-amber-600",
    },
  };

  const styles = variantStyles[variant];

  return (
    <Card>
      <CardHeader className="pb-2">
        <div className="flex items-center justify-between">
          <CardTitle className="text-sm font-medium text-muted-foreground">
            {title}
          </CardTitle>
          <div className={`p-2 rounded-lg ${styles.iconBg}`}>
            <Icon className={`h-4 w-4 ${styles.iconColor}`} />
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-1">
          <div className={`text-3xl font-bold ${styles.value}`}>{value}</div>
          <p className="text-xs text-muted-foreground">{description}</p>
          {trend && (
            <div className="flex items-center gap-1 pt-1">
              <span
                className={`text-xs font-medium ${
                  trend.value > 0
                    ? "text-green-600"
                    : trend.value < 0
                    ? "text-red-600"
                    : "text-muted-foreground"
                }`}
              >
                {trend.value > 0 ? "+" : ""}
                {trend.value}%
              </span>
              <span className="text-xs text-muted-foreground">
                {trend.label}
              </span>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
};
