import type { Agenda } from "@/types";

const AGENDAS_KEY = "agendas";

export function saveAgendas(agendas: Agenda[]): void {
  try {
    localStorage.setItem(AGENDAS_KEY, JSON.stringify(agendas));
  } catch (error) {
    console.error("Error saving agendas:", error);
  }
}

export function loadAgendas(): Agenda[] {
  try {
    const data = localStorage.getItem(AGENDAS_KEY);
    const json = data ? JSON.parse(data) : [];

    return json.map(
      (item: Agenda) =>
        ({
          ...item,
          createdAt: new Date(item.createdAt),
        } as Agenda)
    );
  } catch (error) {
    console.error("Error loading agendas:", error);
    return [];
  }
}
