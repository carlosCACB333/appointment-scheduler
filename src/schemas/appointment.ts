import { z } from "zod";

export const appointmentSchema = z.object({
  id: z.string().optional(),
  createdAt: z.date().optional(),
  agendaId: z.string(),
  startTime: z.string(),
  endTime: z.string(),
  date: z.date(),

  clientName: z
    .string()
    .min(1, "El nombre del cliente es requerido")
    .max(100, "El nombre no puede exceder 100 caracteres"),
  clientEmail: z.email("Email inválido").optional().or(z.literal("")),
  clientPhone: z.string().optional().or(z.literal("")),
  description: z
    .string()
    .max(500, "La descripción no puede exceder 500 caracteres")
    .optional()
    .or(z.literal("")),
});

export type AppointFormData = z.infer<typeof appointmentSchema>;
