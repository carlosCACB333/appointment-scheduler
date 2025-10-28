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
import { daysOfWeek } from "@/consts";

import type { Agenda } from "@/types";
import {
  Calendar,
  CalendarDays,
  Clock,
  Edit,
  Timer,
  Trash2,
  Users,
} from "lucide-react";
import { useState } from "react";
import { AgendaEditDialog } from "./agenda-edit-dialog";

interface Props {
  agenda: Agenda;
  onDelete: (id: string) => void;
  onClick?: (id: string) => void;
  onEdit: (data: Agenda) => void;
}

export const AgendaCard = ({ agenda, onDelete, onClick, onEdit }: Props) => {
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);

  const handlePressCard = (id: string) => {
    onClick?.(id);
  };

  return (
    <>
      <Card
        key={agenda.id}
        className="cursor-pointer transition-all duration-300 hover:shadow-xl  border-l-4 border-l-primary group"
        onClick={() => handlePressCard(agenda.id)}
      >
        <CardHeader className="pb-3">
          <div className="flex items-start justify-between gap-4">
            <div className="flex-1 min-w-0 space-y-2">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-primary/10 rounded-lg group-hover:bg-primary/20 transition-colors">
                  <Calendar className="h-5 w-5 text-primary" />
                </div>
                <CardTitle className="text-xl wrap-break-word group-hover:text-primary transition-colors">
                  {agenda.name}
                </CardTitle>
              </div>
              <CardDescription className="flex items-center gap-2 ml-11">
                <Timer className="h-4 w-4" />
                <span className="font-medium">
                  {agenda.appointmentsPerDay} citas • {agenda.duration} minutos
                  cada una
                </span>
              </CardDescription>
            </div>
            <div className="flex items-center">
              <Button
                variant="ghost"
                size="icon"
                onClick={(e) => {
                  e.stopPropagation();
                  setIsEditDialogOpen(true);
                }}
                className="mr-2 shrink-0 h-9 w-9"
              >
                <Edit className="h-4 w-4" />
              </Button>

              <Button
                variant="ghost"
                size="icon"
                onClick={(e) => {
                  e.stopPropagation();
                  onDelete(agenda.id);
                }}
                className="text-destructive hover:text-destructive hover:bg-destructive/10 shrink-0 h-9 w-9"
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
                <CalendarDays className="h-4 w-4" />
                <span>Días activos</span>
              </div>
              <div className="flex flex-wrap gap-2 pl-6">
                {agenda.activeDays.map((day) => (
                  <Badge
                    key={day}
                    variant="secondary"
                    className="capitalize text-xs px-3 py-1 hover:bg-primary hover:text-primary-foreground transition-colors"
                  >
                    {daysOfWeek[day]}
                  </Badge>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-3 p-3 bg-muted/50 rounded-lg">
              <Clock className="h-4 w-4 text-primary shrink-0" />
              <div className="flex items-center gap-2">
                <span className="text-sm text-muted-foreground">
                  Hora de inicio:
                </span>
                <span className="text-sm font-semibold">
                  {agenda.startTime}
                </span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2 pt-2">
              <div className="flex items-center gap-2 p-2 bg-primary/5 rounded-lg border border-primary/10">
                <Users className="h-4 w-4 text-primary" />
                <div className="flex flex-col">
                  <span className="text-xs text-muted-foreground">
                    Citas/día
                  </span>
                  <span className="text-sm font-bold text-primary">
                    {agenda.appointmentsPerDay}
                  </span>
                </div>
              </div>
              <div className="flex items-center gap-2 p-2 bg-primary/5 rounded-lg border border-primary/10">
                <Timer className="h-4 w-4 text-primary" />
                <div className="flex flex-col">
                  <span className="text-xs text-muted-foreground">
                    Duración
                  </span>
                  <span className="text-sm font-bold text-primary">
                    {agenda.duration} min
                  </span>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
      <AgendaEditDialog
        agenda={agenda}
        open={isEditDialogOpen}
        onOpenChange={setIsEditDialogOpen}
        onSubmit={onEdit}
      />
    </>
  );
};
