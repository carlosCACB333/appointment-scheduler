"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { appointmentSchema } from "@/schemas/appointment";
import type { Appointment } from "@/types";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";

interface Props {
  onSubmit: (data: Appointment) => void;
  onCancel: () => void;
  initialData?: Partial<Appointment>;
}

export const AppointmentForm = ({
  onSubmit,
  onCancel,
  initialData = {},
}: Props) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm({
    resolver: zodResolver(appointmentSchema),
    defaultValues: {
      id: initialData.id,
      agendaId: initialData.agendaId,
      startTime: initialData.startTime,
      endTime: initialData.endTime,
      date: initialData.date,
      clientEmail: initialData.clientEmail,
      clientName: initialData.clientName,
      clientPhone: initialData.clientPhone,
      createdAt: initialData.createdAt,
      description: initialData.description,
    },
  });

  const onSubmitForm = handleSubmit((data) => {
    onSubmit({
      ...data,
      id: data.id || crypto.randomUUID(),
      createdAt: data.createdAt || new Date(),
    });
    reset();
  });

  const handleCancel = () => {
    reset();
    onCancel();
  };

  return (
    <form onSubmit={onSubmitForm} className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="clientName">Nombre del Cliente *</Label>
        <Input
          id="clientName"
          placeholder="Juan Pérez"
          {...register("clientName")}
        />
        {errors.clientName && (
          <p className="text-sm text-red-500">{errors.clientName.message}</p>
        )}
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="clientEmail">Email</Label>
          <Input
            id="clientEmail"
            type="email"
            placeholder="juan@example.com"
            {...register("clientEmail")}
          />
          {errors.clientEmail && (
            <p className="text-sm text-red-500">{errors.clientEmail.message}</p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="clientPhone">Teléfono</Label>
          <Input
            id="clientPhone"
            placeholder="+51 929 564 481"
            {...register("clientPhone")}
          />
          {errors.clientPhone && (
            <p className="text-sm text-red-500">{errors.clientPhone.message}</p>
          )}
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="description">Descripción</Label>
        <Textarea
          id="description"
          placeholder="Notas adicionales..."
          {...register("description")}
          rows={3}
        />
        {errors.description && (
          <p className="text-sm text-red-500">{errors.description.message}</p>
        )}
      </div>

      <div className="flex gap-2 pt-4 justify-end">
        <Button type="button" variant="outline" onClick={handleCancel}>
          Cancelar
        </Button>
        <Button type="submit" className="">
          {initialData.id ? "Editar Cita" : "Crear Cita"}
        </Button>
      </div>
    </form>
  );
};
