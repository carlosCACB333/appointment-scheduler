import { loadAgendas, saveAgendas } from "@/services/agendas";
import { loadAppointments, saveAppointments } from "@/services/ppointments";
import type { Agenda, Appointment } from "@/types";
import { useEffect, useState, type ReactNode } from "react";
import { AgendasContext } from "./context";

export const AgendasProvider = ({ children }: { children: ReactNode }) => {
  const [agendas, setAgendas] = useState<Agenda[]>(() => loadAgendas());
  const [appointments, setAppointments] = useState<Appointment[]>(() =>
    loadAppointments()
  );

  useEffect(() => {
    saveAgendas(agendas);
  }, [agendas]);

  useEffect(() => {
    saveAppointments(appointments);
  }, [appointments]);

  const createAgenda = (agenda: Agenda) => {
    setAgendas([...agendas, agenda]);
  };

  const deleteAgenda = (id: string) => {
    setAgendas(agendas.filter((a) => a.id !== id));
    setAppointments(appointments.filter((a) => a.agendaId !== id));
  };

  const editAgenda = (agenda: Agenda) => {
    setAgendas(
      agendas.map((a) => (a.id === agenda.id ? { ...a, ...agenda } : a))
    );
  };

  const createAppointment = (appointment: Appointment) => {
    setAppointments([...appointments, appointment]);
  };

  const editAppointment = (appointment: Appointment) => {
    setAppointments(
      appointments.map((a) =>
        a.id === appointment.id ? { ...a, ...appointment } : a
      )
    );
  };

  const deleteAppointment = (id: string) => {
    setAppointments(appointments.filter((a) => a.id !== id));
  };

  const findAgenda = (id?: string) => {
    return agendas.find((a) => a.id === id);
  };

  const findAgendaAppointments = (id?: string) => {
    const agendaAppointments = id
      ? appointments.filter((a) => a.agendaId === id)
      : [];
    return agendaAppointments;
  };

  return (
    <AgendasContext
      value={{
        agendas,
        editAgenda,
        appointments,
        createAgenda,
        findAgenda,
        deleteAgenda,
        createAppointment,
        deleteAppointment,
        findAgendaAppointments,
        editAppointment,
      }}
    >
      {children}
    </AgendasContext>
  );
};
