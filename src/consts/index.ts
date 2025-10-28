export const daysOfWeek = {
  monday: "Lunes",
  tuesday: "Martes",
  wednesday: "Miércoles",
  thursday: "Jueves",
  friday: "Viernes",
  saturday: "Sábado",
  sunday: "Domingo",
};

export type DaysOfWeekKey = keyof typeof daysOfWeek;

export const appointmentDurations = ["15", "30", "45", "60"] as const;

export type AppointmentDuration = (typeof appointmentDurations)[number];
