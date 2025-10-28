import type { AppointmentDuration, DaysOfWeekKey } from "@/consts";

export interface Agenda {
  id: string;
  name: string;
  activeDays: DaysOfWeekKey[];
  startTime: string; // HH:mm format
  appointmentsPerDay: number;
  duration: AppointmentDuration;
  createdAt: Date;
}

export interface TimeSlot {
  id: string;
  agendaId: string;
  date: Date;
  startTime: string;
  endTime: string;
  isAvailable: boolean;
}

export interface Appointment {
  id: string;
  agendaId: string;
  clientName: string;
  clientEmail?: string;
  clientPhone?: string;
  description?: string;
  date: Date;
  startTime: string;
  endTime: string;
  createdAt: Date;
}
