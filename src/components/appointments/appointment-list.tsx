"use client";

import { Card, CardContent } from "@/components/ui/card";
import type { Appointment } from "@/types";
import { AppointmentCard } from "./appointment-card";

interface Props {
  appointments: Appointment[];
  onDelete: (id: string) => void;
}

export const AppointmentList = ({ appointments, onDelete }: Props) => {
  const sortedAppointments = [...appointments].sort((a, b) => {
    const dateA = new Date(a.date).getTime();
    const dateB = new Date(b.date).getTime();
    if (dateA !== dateB) return dateA - dateB;
    return a.startTime.localeCompare(b.startTime);
  });

  const now = new Date();

  const getAppointmentDateTime = (appointment: Appointment, time: string) => {
    const [hours, minutes] = time.split(":").map(Number);
    const date = new Date(appointment.date);
    date.setHours(hours, minutes, 0, 0);
    return date;
  };

  const currentAppointments = sortedAppointments.filter((a) => {
    const startDateTime = getAppointmentDateTime(a, a.startTime);
    const endDateTime = getAppointmentDateTime(a, a.endTime);
    return startDateTime <= now && now <= endDateTime;
  });

  const upcomingAppointments = sortedAppointments.filter((a) => {
    const startDateTime = getAppointmentDateTime(a, a.startTime);
    return startDateTime > now;
  });

  const pastAppointments = sortedAppointments.filter((a) => {
    const endDateTime = getAppointmentDateTime(a, a.endTime);
    return endDateTime < now;
  });

  if (appointments.length === 0) {
    return (
      <Card>
        <CardContent className="pt-6">
          <p className="text-center text-muted-foreground py-8">
            No hay citas asignadas aún.
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-6">
      {currentAppointments.length > 0 && (
        <div className="space-y-4">
          <div>
            <h3 className="text-lg font-semibold text-foreground mb-2">
              En Curso
            </h3>
            <p className="text-sm text-muted-foreground mb-4">
              {currentAppointments.length} cita(s) ocurriendo ahora
            </p>
          </div>
          {currentAppointments.map((appointment) => (
            <AppointmentCard
              key={appointment.id}
              appointment={appointment}
              onDelete={onDelete}
            />
          ))}
        </div>
      )}

      {upcomingAppointments.length > 0 && (
        <div className="space-y-4">
          <div>
            <h3 className="text-lg font-semibold text-foreground mb-2">
              Próximas Citas
            </h3>
            <p className="text-sm text-muted-foreground mb-4">
              {upcomingAppointments.length} cita(s)
            </p>
          </div>
          {upcomingAppointments.map((appointment) => (
            <AppointmentCard
              key={appointment.id}
              appointment={appointment}
              onDelete={onDelete}
            />
          ))}
        </div>
      )}

      {pastAppointments.length > 0 && (
        <div className="space-y-4">
          <div>
            <h3 className="text-lg font-semibold text-foreground mb-2">
              Citas Pasadas
            </h3>
            <p className="text-sm text-muted-foreground mb-4">
              {pastAppointments.length} cita(s)
            </p>
          </div>
          {pastAppointments.map((appointment) => (
            <AppointmentCard
              key={appointment.id}
              appointment={appointment}
              onDelete={onDelete}
              isPast
            />
          ))}
        </div>
      )}
    </div>
  );
};
