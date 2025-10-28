import type { Agenda, Appointment } from "@/types";

export interface AgendaContextState {
  agendas: Agenda[];
  appointments: Appointment[];
  createAgenda: (agenda: Agenda) => void;
  deleteAgenda: (id: string) => void;
  editAgenda: (agenda: Agenda) => void;
  createAppointment: (appointment: Appointment) => void;
  deleteAppointment: (id: string) => void;
  editAppointment: (appointment: Appointment) => void;
  findAgenda: (id?: string) => Agenda | undefined;
  findAgendaAppointments: (id?: string) => Appointment[];
}
