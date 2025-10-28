import { AppointmentCalendarManager } from "@/components/appointments/appointment-calendar-manager";
import { AppointmentList } from "@/components/appointments/appointment-list";
import { AppointmentStats } from "@/components/appointments/appointment-stats";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useAgendas } from "@/contexts/agendas";
import type { Appointment } from "@/types";
import { ChevronLeft } from "lucide-react";
import { useNavigate, useParams } from "react-router";

export const AgendaDetailPage = () => {
  const {
    findAgenda,
    findAgendaAppointments,
    createAppointment,
    deleteAppointment,
    editAppointment,
  } = useAgendas();
  const params = useParams();
  const selectedAgendaId = params.agendaId;
  const navigate = useNavigate();
  const agenda = findAgenda(selectedAgendaId);
  const agendaAppointments = findAgendaAppointments(selectedAgendaId);

  if (!agenda) return <p>Agenda no encontrada</p>;

  const handleCreateAppointment = (appointment: Appointment) => {
    createAppointment(appointment);
  };
  const handleEditAppointment = (appointment: Appointment) => {
    editAppointment(appointment);
  };

  const handleDeleteAppointment = (id: string) => {
    deleteAppointment(id);
  };

  return (
    <main className="min-h-screen bg-background mt-8">
      <Button onClick={() => navigate("/")} variant="outline">
        <ChevronLeft /> Volver
      </Button>

      <div className="space-y-6">
        <div>
          <h2 className="text-2xl font-bold mb-2">{agenda.name}</h2>
          <p className="text-muted-foreground">
            Gestiona las citas para esta agenda
          </p>
        </div>

        <AppointmentStats agenda={agenda} appointments={agendaAppointments} />

        <Tabs defaultValue="calendar" className="w-full">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="calendar">Calendario</TabsTrigger>
            <TabsTrigger value="lista">Listado</TabsTrigger>
          </TabsList>

          <TabsContent value="calendar" className="space-y-4">
            <AppointmentCalendarManager
              agenda={agenda}
              appointments={agendaAppointments}
              onCreateAppointment={handleCreateAppointment}
              onEditAppointment={handleEditAppointment}
            />
          </TabsContent>

          <TabsContent value="lista" className="space-y-4">
            <AppointmentList
              appointments={agendaAppointments}
              onDelete={handleDeleteAppointment}
            />
          </TabsContent>
        </Tabs>
      </div>
    </main>
  );
};
