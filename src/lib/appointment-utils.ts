/**
 * Utilidades para cálculos de citas y horarios
 */

import type { DaysOfWeekKey } from "@/consts";
import type { Agenda, Appointment, TimeSlot } from "@/types";

const DAY_NAMES: Record<DaysOfWeekKey, number> = {
  sunday: 0,
  monday: 1,
  tuesday: 2,
  wednesday: 3,
  thursday: 4,
  friday: 5,
  saturday: 6,
};

/**
 * Genera slots de tiempo disponibles para una agenda
 */
export function generateTimeSlots(
  agenda: Agenda,
  startDate: Date,
  endDate: Date,
  bookedAppointments: Appointment[]
): TimeSlot[] {
  const slots: TimeSlot[] = [];
  const bookedTimes = new Set(
    bookedAppointments.map((a) => `${a.date.toDateString()}-${a.startTime}`)
  );

  const currentDate = new Date(startDate);
  currentDate.setHours(0, 0, 0, 0);

  while (currentDate <= endDate) {
    const dayOfWeek = currentDate.getDay();
    const dayName = Object.entries(DAY_NAMES).find(
      ([, num]) => num === dayOfWeek
    )?.[0] as DaysOfWeekKey | undefined;

    if (dayName && agenda.activeDays.includes(dayName)) {
      const [hours, minutes] = agenda.startTime.split(":").map(Number);
      const slotDate = new Date(currentDate);
      slotDate.setHours(hours, minutes, 0, 0);

      for (let i = 0; i < agenda.appointmentsPerDay; i++) {
        const startTime = formatTime(slotDate);
        const endTime = addMinutes(slotDate, Number(agenda.duration));
        const endTimeStr = formatTime(new Date(endTime));

        const slotKey = `${currentDate.toDateString()}-${startTime}`;
        const isAvailable = !bookedTimes.has(slotKey);

        slots.push({
          id: `${currentDate.toISOString()}-${i}`,
          agendaId: agenda.id,
          date: new Date(currentDate),
          startTime,
          endTime: endTimeStr,
          isAvailable,
        });

        slotDate.setMinutes(slotDate.getMinutes() + Number(agenda.duration));
      }
    }

    currentDate.setDate(currentDate.getDate() + 1);
  }

  return slots;
}

/**
 * Formatea una fecha a HH:mm
 */
export function formatTime(date: Date): string {
  return date.toLocaleTimeString("es-ES", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  });
}

/**
 * Suma minutos a una fecha
 */
export function addMinutes(date: Date, minutes: number): Date {
  return new Date(date.getTime() + minutes * 60000);
}
