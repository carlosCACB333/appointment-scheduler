import type { Appointment } from "@/types";

const APPOINTMENTS_KEY = "appointments";

export function saveAppointments(appointments: Appointment[]): void {
  try {
    localStorage.setItem(APPOINTMENTS_KEY, JSON.stringify(appointments));
  } catch (error) {
    console.error("Error saving appointments:", error);
  }
}

export function loadAppointments(): Appointment[] {
  try {
    const data = localStorage.getItem(APPOINTMENTS_KEY);
    const json = data ? JSON.parse(data) : [];
    return json.map((a: Appointment) => {
      return {
        ...a,
        date: new Date(a.date),
        createdAt: new Date(a.createdAt),
      } as Appointment;
    });
  } catch (error) {
    console.error("Error loading appointments:", error);
    return [];
  }
}
