"use client";

import { generateTimeSlots } from "@/lib/appointment-utils";
import type { Agenda, Appointment } from "@/types";
import {
  CalendarCheck,
  CalendarClock,
  CalendarDays,
  TrendingUp,
} from "lucide-react";
import { StatCard } from "./stat-card";

interface Props {
  agenda: Agenda;
  appointments: Appointment[];
}

export const AppointmentStats = ({ agenda, appointments }: Props) => {
  const today = new Date();
  const startOfMonth = new Date(today.getFullYear(), today.getMonth(), 1);
  const endOfMonth = new Date(today.getFullYear(), today.getMonth() + 1, 0);

  const totalSlots = generateTimeSlots(
    agenda,
    startOfMonth,
    endOfMonth,
    appointments
  ).length;
  const bookedAppointments = appointments.filter(
    (a) => new Date(a.date) >= startOfMonth && new Date(a.date) <= endOfMonth
  );
  const occupancyRate =
    totalSlots > 0
      ? Math.round((bookedAppointments.length / totalSlots) * 100)
      : 0;

  const upcomingAppointments = appointments.filter(
    (a) => new Date(a.date) >= today
  );
  const todayAppointments = appointments.filter(
    (a) => a.date.toDateString() === today.toDateString()
  );

  // Calcular tendencia del mes anterior para ocupación
  const lastMonthStart = new Date(today.getFullYear(), today.getMonth() - 1, 1);
  const lastMonthEnd = new Date(today.getFullYear(), today.getMonth(), 0);
  const lastMonthSlots = generateTimeSlots(
    agenda,
    lastMonthStart,
    lastMonthEnd,
    appointments
  ).length;
  const lastMonthBooked = appointments.filter(
    (a) =>
      new Date(a.date) >= lastMonthStart && new Date(a.date) <= lastMonthEnd
  ).length;
  const lastMonthRate =
    lastMonthSlots > 0 ? (lastMonthBooked / lastMonthSlots) * 100 : 0;
  const occupancyTrend = Math.round(occupancyRate - lastMonthRate);

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      <StatCard
        title="Total de Citas"
        value={appointments.length}
        description="Todas las citas registradas"
        icon={CalendarDays}
        variant="default"
      />

      <StatCard
        title="Próximas Citas"
        value={upcomingAppointments.length}
        description="A partir de hoy"
        icon={CalendarClock}
        variant="primary"
      />

      <StatCard
        title="Citas Hoy"
        value={todayAppointments.length}
        description={today.toLocaleDateString("es-ES", {
          weekday: "long",
          month: "short",
          day: "numeric",
        })}
        icon={CalendarCheck}
        variant={todayAppointments.length > 0 ? "success" : "default"}
      />

      <StatCard
        title="Ocupación"
        value={`${occupancyRate}%`}
        description="Este mes"
        icon={TrendingUp}
        variant={
          occupancyRate > 70
            ? "success"
            : occupancyRate > 40
            ? "warning"
            : "default"
        }
        trend={
          lastMonthSlots > 0
            ? {
                value: occupancyTrend,
                label: "vs mes anterior",
              }
            : undefined
        }
      />
    </div>
  );
};
