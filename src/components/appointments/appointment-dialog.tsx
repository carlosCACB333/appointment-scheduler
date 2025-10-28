"use client";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import type { Appointment } from "@/types";
import { AppointmentForm } from "./appointment-form";

interface Props {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  appointment: Partial<Appointment>;
  onSubmit: (data: Appointment) => void;
  onCancel: () => void;
}

export const AppointmentDialog = ({
  open,
  onOpenChange,
  appointment,
  onSubmit,
  onCancel,
}: Props) => {
  const handleCancel = () => {
    onCancel();
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-lg">
        <DialogHeader>
          <DialogTitle>
            {appointment.id ? "Editar Cita" : "Nueva Cita"}
          </DialogTitle>
          <DialogDescription>
            {appointment &&
              `${appointment.date?.toLocaleDateString("es-ES")} a las ${
                appointment.startTime
              } - ${appointment.endTime}`}
          </DialogDescription>
        </DialogHeader>

        <AppointmentForm
          onCancel={handleCancel}
          onSubmit={onSubmit}
          initialData={appointment}
        />
      </DialogContent>
    </Dialog>
  );
};
