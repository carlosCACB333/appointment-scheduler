"use client";

import { generateTimeSlots } from "@/lib/appointment-utils";
import type { Agenda, Appointment, TimeSlot } from "@/types";
import { useMemo, useState } from "react";
import { AppointmentCalendar } from "./appointment-calendar";
import { AppointmentDialog } from "./appointment-dialog";
import { AppointmentTimeSlotsDialog } from "./appointment-time-slots-dialog";

interface Props {
  agenda: Agenda;
  appointments: Appointment[];
  onCreateAppointment: (appointment: Appointment) => void;
  onEditAppointment: (appointment: Appointment) => void;
}

export const AppointmentCalendarManager = ({
  agenda,
  appointments,
  onCreateAppointment,
  onEditAppointment,
}: Props) => {
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [selectedSlot, setSelectedSlot] = useState<TimeSlot | null>(null);
  const [selectedAppointment, setSelectedAppointment] =
    useState<Appointment | null>(null);
  const [showTimeSlotsDialog, setShowTimeSlotsDialog] = useState(false);
  const [showAppointmentForm, setShowAppointmentForm] = useState(false);
  const [showAppointmentEdit, setShowAppointmentEdit] = useState(false);

  // Calcular qué días tienen slots disponibles (para los próximos 3 meses)
  const daysWithAvailability = useMemo(() => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const threeMonthsLater = new Date(today);
    threeMonthsLater.setMonth(threeMonthsLater.getMonth() + 3);

    const slots = generateTimeSlots(
      agenda,
      today,
      threeMonthsLater,
      appointments
    );

    const availableDays = new Set<string>();
    slots.forEach((slot) => {
      if (slot.isAvailable) {
        availableDays.add(slot.date.toDateString());
      }
    });

    return availableDays;
  }, [agenda, appointments]);

  // Obtener slots disponibles para la fecha seleccionada
  const availableSlots = useMemo(() => {
    if (!selectedDate) return [];

    const endDate = new Date(selectedDate);
    endDate.setDate(endDate.getDate() + 1);

    const slots = generateTimeSlots(
      agenda,
      selectedDate,
      endDate,
      appointments
    );
    return slots.filter((slot) => slot.isAvailable);
  }, [selectedDate, agenda, appointments]);

  // Manejar clic en una fecha
  const handleDateClick = (clickedDate: Date) => {
    // Verificar si el día tiene slots disponibles
    if (!daysWithAvailability.has(clickedDate.toDateString())) {
      return; // No hacer nada si no hay disponibilidad
    }

    setSelectedDate(clickedDate);
    setShowTimeSlotsDialog(true);
  };

  // Manejar clic en un evento existente
  const handleEventClick = (appointmentId: string) => {
    const appointment = appointments.find((a) => a.id === appointmentId);
    if (appointment) {
      setSelectedAppointment(appointment);
      setShowAppointmentEdit(true);
    }
  };

  // Manejar selección de hora
  const handleTimeSlotClick = (slot: TimeSlot) => {
    setSelectedSlot(slot);
    setShowTimeSlotsDialog(false);
    setShowAppointmentForm(true);
  };

  // Manejar envío del formulario
  const handleFormSubmit = (appointment: Appointment) => {
    onCreateAppointment(appointment);
    resetState();
  };
  const handleFormEdit = (appointment: Appointment) => {
    onEditAppointment(appointment);
    resetState();
  };

  // Resetear estado
  const resetState = () => {
    setSelectedDate(null);
    setSelectedSlot(null);
    setSelectedAppointment(null);
    setShowTimeSlotsDialog(false);
    setShowAppointmentForm(false);
    setShowAppointmentEdit(false);
  };

  console.log(selectedAppointment);

  return (
    <>
      <AppointmentCalendar
        appointments={appointments}
        daysWithAvailability={daysWithAvailability}
        onDateClick={handleDateClick}
        onEventClick={handleEventClick}
      />

      <AppointmentTimeSlotsDialog
        open={showTimeSlotsDialog}
        onOpenChange={setShowTimeSlotsDialog}
        selectedDate={selectedDate}
        availableSlots={availableSlots}
        duration={agenda.duration}
        onSlotSelect={handleTimeSlotClick}
      />

      {selectedSlot && (
        <AppointmentDialog
          open={showAppointmentForm}
          onOpenChange={setShowAppointmentForm}
          appointment={{
            agendaId: selectedSlot?.agendaId,
            startTime: selectedSlot?.startTime,
            endTime: selectedSlot?.endTime,
            date: selectedSlot?.date,
          }}
          onSubmit={handleFormSubmit}
          onCancel={resetState}
        />
      )}

      {selectedAppointment && (
        <AppointmentDialog
          open={showAppointmentEdit}
          onOpenChange={setShowAppointmentEdit}
          appointment={selectedAppointment}
          onSubmit={handleFormEdit}
          onCancel={resetState}
        />
      )}
    </>
  );
};
