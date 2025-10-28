"use client";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import type { TimeSlot } from "@/types";
import { Clock } from "lucide-react";

interface Props {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  selectedDate: Date | null;
  availableSlots: TimeSlot[];
  duration: string;
  onSlotSelect: (slot: TimeSlot) => void;
}

export const AppointmentTimeSlotsDialog = ({
  open,
  onOpenChange,
  selectedDate,
  availableSlots,
  duration,
  onSlotSelect,
}: Props) => {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>Horarios Disponibles</DialogTitle>
          <DialogDescription>
            {selectedDate?.toLocaleDateString("es-ES", {
              weekday: "long",
              year: "numeric",
              month: "long",
              day: "numeric",
            })}
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-2 max-h-[400px] overflow-y-auto">
          {availableSlots.length === 0 ? (
            <p className="text-center text-muted-foreground py-4">
              No hay horarios disponibles para esta fecha
            </p>
          ) : (
            availableSlots.map((slot) => (
              <Button
                key={slot.id}
                variant="outline"
                className="w-full justify-start gap-2 h-auto py-3"
                onClick={() => onSlotSelect(slot)}
              >
                <Clock className="h-4 w-4" />
                <span className="font-medium">
                  {slot.startTime} - {slot.endTime}
                </span>
                <span className="ml-auto text-xs text-muted-foreground">
                  {duration} min
                </span>
              </Button>
            ))
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
};
