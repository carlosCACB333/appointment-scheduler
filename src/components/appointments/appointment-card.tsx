"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import type { Appointment } from "@/types";
import {
  Calendar,
  Clock,
  FileText,
  Mail,
  Phone,
  Trash2,
  User,
} from "lucide-react";

interface Props {
  appointment: Appointment;
  onDelete?: (id: string) => void;
  isPast?: boolean;
}

export const AppointmentCard = ({ appointment, onDelete, isPast }: Props) => {
  return (
    <Card
      className={`transition-all hover:shadow-lg ${
        isPast ? "opacity-60 bg-muted/30" : "border-l-4 border-l-primary"
      }`}
    >
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1 min-w-0 space-y-2">
            <div className="flex items-center gap-2">
              <div className="p-2 bg-primary/10 rounded-full">
                <User className="h-4 w-4 text-primary" />
              </div>
              <CardTitle className="text-lg wrap-break-words">
                {appointment.clientName}
              </CardTitle>
            </div>
            <CardDescription className="flex items-center gap-2 ml-10">
              <Calendar className="h-4 w-4" />
              <span className="font-medium">
                {appointment.date.toLocaleDateString("es-ES", {
                  weekday: "long",
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
              </span>
            </CardDescription>
          </div>
          {onDelete && (
            <Button
              variant="ghost"
              size="icon"
              onClick={() => onDelete(appointment.id)}
              className="text-destructive hover:text-destructive hover:bg-destructive/10 shrink-0 h-9 w-9"
            >
              <Trash2 className="h-4 w-4" />
            </Button>
          )}
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          <div className="flex items-center gap-3 p-3 bg-muted/50 rounded-lg">
            <Clock className="h-4 w-4 text-primary shrink-0" />
            <div className="flex items-center gap-2">
              <span className="text-sm font-semibold">
                {appointment.startTime}
              </span>
              <span className="text-sm text-muted-foreground">-</span>
              <span className="text-sm font-semibold">
                {appointment.endTime}
              </span>
            </div>
          </div>

          {(appointment.clientEmail || appointment.clientPhone) && (
            <div className="space-y-2 pt-2">
              {appointment.clientEmail && (
                <div className="flex items-center gap-3">
                  <Mail className="h-4 w-4 text-muted-foreground shrink-0" />
                  <a
                    href={`mailto:${appointment.clientEmail}`}
                    className="text-sm text-primary hover:underline break-all transition-colors"
                  >
                    {appointment.clientEmail}
                  </a>
                </div>
              )}

              {appointment.clientPhone && (
                <div className="flex items-center gap-3">
                  <Phone className="h-4 w-4 text-muted-foreground shrink-0" />
                  <a
                    href={`tel:${appointment.clientPhone}`}
                    className="text-sm text-primary hover:underline transition-colors"
                  >
                    {appointment.clientPhone}
                  </a>
                </div>
              )}
            </div>
          )}

          {appointment.description && (
            <div className="flex gap-3 pt-2 p-3 bg-muted/30 rounded-lg border border-border/50">
              <FileText className="h-4 w-4 text-muted-foreground shrink-0 mt-0.5" />
              <p className="text-sm text-muted-foreground leading-relaxed">
                {appointment.description}
              </p>
            </div>
          )}

          {isPast && (
            <div className="pt-2">
              <Badge variant="secondary" className="text-xs">
                Cita finalizada
              </Badge>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
};
