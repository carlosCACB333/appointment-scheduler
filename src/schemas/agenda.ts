import { appointmentDurations, daysOfWeek, type DaysOfWeekKey } from "@/consts";

import { z } from "zod";

export const agendaSchema = z.object({
  id: z.string().optional(),
  createdAt: z.date().optional(),
  name: z.string().min(1, "El nombre de la agenda es requerido"),
  activeDays: z
    .array(z.enum(Object.keys(daysOfWeek) as DaysOfWeekKey[]))
    .min(1, "Se requiere al menos un día activo"),
  startTime: z
    .string()
    .regex(
      /^([0-1]\d|2[0-3]):([0-5]\d)$/,
      "La hora de inicio debe tener el formato HH:mm"
    ),
  appointmentsPerDay: z.number().min(1, "Debe tener al menos 1 cita por día"),
  duration: z.enum(appointmentDurations, "La duración de la cita es requerida"),
});

export type AgendaFormData = z.infer<typeof agendaSchema>;
