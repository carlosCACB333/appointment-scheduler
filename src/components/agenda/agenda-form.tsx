"use client";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { appointmentDurations, daysOfWeek, type DaysOfWeekKey } from "@/consts";
import { agendaSchema } from "@/schemas/agenda";
import type { Agenda } from "@/types";
import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";

interface Props {
  onSubmit: (agenda: Agenda) => void;
  initialData?: Agenda;
  formTitle?: React.ReactNode;
  formDescription?: React.ReactNode;
}

export const AgendaForm = ({
  onSubmit: _submitForm,
  initialData,
  formTitle,
  formDescription,
}: Props) => {
  const { handleSubmit, formState, register, control, reset } = useForm({
    resolver: zodResolver(agendaSchema),
    defaultValues: {
      id: initialData?.id || "",
      appointmentsPerDay: initialData?.appointmentsPerDay || 10,
      duration: initialData?.duration || "30",
      createdAt: initialData?.createdAt || new Date(),
      name: initialData?.name || "",
      activeDays: initialData?.activeDays || [],
      startTime: initialData?.startTime || "08:00",
    },
  });

  const { errors, isSubmitting } = formState;

  const onSubmit = handleSubmit((data) => {
    _submitForm({
      ...data,
      id: data.id || crypto.randomUUID(),
      createdAt: data.createdAt || new Date(),
    });
    reset();
  });

  return (
    <Card className="h-fit sticky top-4">
      <CardHeader>
        {formTitle && <CardTitle>{formTitle}</CardTitle>}
        {formDescription && (
          <CardDescription>{formDescription}</CardDescription>
        )}
      </CardHeader>
      <CardContent>
        <form onSubmit={onSubmit} className="space-y-4">
          {Object.keys(errors).length > 0 && (
            <div className="bg-destructive/10 border border-destructive/20 rounded-md p-3">
              <ul className="text-sm text-destructive space-y-1">
                {Object.values(errors).map((error, i) => (
                  <li key={i}>• {error?.message}</li>
                ))}
              </ul>
            </div>
          )}

          <div className="space-y-2">
            <Label htmlFor="name">Nombre de la Agenda</Label>
            <Input
              {...register("name")}
              placeholder="Ej: Agenda de instalaciones"
              disabled={isSubmitting}
            />
          </div>

          <div className="space-y-3">
            <Label>Días Activos</Label>
            <Controller
              name="activeDays"
              control={control}
              render={({ field }) => {
                const { value, onChange } = field;

                const toggleOption = (id: string) => {
                  if (value.includes(id as DaysOfWeekKey)) {
                    onChange(value.filter((v) => v !== id));
                  } else {
                    onChange([...value, id]);
                  }
                };

                return (
                  <div className="grid grid-cols-2 gap-2">
                    {Object.entries(daysOfWeek).map(([dayValue, dayLabel]) => (
                      <div
                        key={dayValue}
                        className="flex items-center space-x-2"
                      >
                        <Checkbox
                          checked={value.includes(dayValue as DaysOfWeekKey)}
                          onCheckedChange={() => toggleOption(dayValue)}
                          id={dayValue}
                        />
                        <Label htmlFor={dayValue}>{dayLabel}</Label>
                      </div>
                    ))}
                  </div>
                );
              }}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="startTime">Hora de Inicio</Label>
            <Input
              id="startTime"
              type="time"
              {...register("startTime")}
              disabled={isSubmitting}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="appointmentsPerDay">Citas por Día</Label>
            <Input
              id="appointmentsPerDay"
              type="number"
              min="1"
              max="50"
              {...register("appointmentsPerDay", { valueAsNumber: true })}
              disabled={isSubmitting}
            />
          </div>

          <div className="space-y-2 ">
            <Label htmlFor="duration">Duración de Cita</Label>
            <div>
              <Controller
                name="duration"
                control={control}
                render={({ field }) => (
                  <Select
                    onValueChange={field.onChange}
                    value={field.value}
                    disabled={isSubmitting}
                  >
                    <SelectTrigger id="duration" className="w-full">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {appointmentDurations.map((dur) => (
                        <SelectItem key={dur} value={dur.toString()}>
                          {dur} minutos
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                )}
              />
            </div>
          </div>

          <Button type="submit" className="w-full" disabled={isSubmitting}>
            {initialData ? "Actualizar Agenda" : "Crear Agenda"}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
};
