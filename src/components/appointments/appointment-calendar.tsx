"use client";

import type { Appointment } from "@/types";
import type { EventClickArg } from "@fullcalendar/core";
import dayGridPlugin from "@fullcalendar/daygrid";
import interactionPlugin, {
  type DateClickArg,
} from "@fullcalendar/interaction";
import FullCalendar from "@fullcalendar/react";
import timeGridPlugin from "@fullcalendar/timegrid";
import { useMemo } from "react";

interface Props {
  appointments: Appointment[];
  daysWithAvailability: Set<string>;
  onDateClick: (date: Date) => void;
  onEventClick: (appointmentId: string) => void;
}

export const AppointmentCalendar = ({
  appointments,
  daysWithAvailability,
  onDateClick,
  onEventClick,
}: Props) => {
  // Generar eventos para el calendario basados en las citas
  const calendarEvents = useMemo(() => {
    return appointments.map((appointment) => ({
      id: appointment.id,
      title: appointment.clientName,
      start: new Date(
        `${appointment.date.toDateString()} ${appointment.startTime}`
      ),
      end: new Date(
        `${appointment.date.toDateString()} ${appointment.endTime}`
      ),
      backgroundColor: "#3b82f6",
      borderColor: "#2563eb",
    }));
  }, [appointments]);

  // Manejar clic en una fecha
  const handleDateClick = (arg: DateClickArg) => {
    const clickedDate = new Date(arg.date);
    clickedDate.setHours(0, 0, 0, 0);
    onDateClick(clickedDate);
  };

  // Manejar clic en un evento existente
  const handleEventClick = (arg: EventClickArg) => {
    onEventClick(arg.event.id);
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border p-4">
      <FullCalendar
        plugins={[dayGridPlugin, interactionPlugin, timeGridPlugin]}
        initialView="dayGridMonth"
        headerToolbar={{
          left: "prev,next today",
          center: "title",
          right: "dayGridMonth,timeGridWeek",
        }}
        locale="es"
        events={calendarEvents}
        dateClick={handleDateClick}
        eventClick={handleEventClick}
        selectable={true}
        selectMirror={true}
        dayMaxEvents={true}
        weekends={true}
        height="auto"
        buttonText={{
          today: "Hoy",
          month: "Mes",
          week: "Semana",
        }}
        dayCellClassNames={(arg) => {
          const cellDate = new Date(arg.date);
          cellDate.setHours(0, 0, 0, 0);
          const hasAvailability = daysWithAvailability.has(
            cellDate.toDateString()
          );
          return hasAvailability ? "" : "fc-day-disabled";
        }}
      />
      <style>{`
        .fc-day-disabled {
          background-color: #f3f4f6 !important;
          opacity: 0.6;
          cursor: not-allowed !important;
        }
        .fc-day-disabled .fc-daygrid-day-number {
          color: #9ca3af !important;
        }
        .fc-day-disabled:hover {
          background-color: #f3f4f6 !important;
        }
      `}</style>
    </div>
  );
};
