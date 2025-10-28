import { AgendaForm } from "@/components/agenda/agenda-form";
import { AgendaList } from "@/components/agenda/agenda-list";
import { useAgendas } from "@/contexts/agendas";
import type { Agenda } from "@/types";

export const HomePage = () => {
  const { agendas, createAgenda, deleteAgenda, editAgenda } = useAgendas();

  const handleCreateAgenda = (agenda: Agenda) => {
    createAgenda(agenda);
  };

  const handleDeleteAgenda = (id: string) => {
    deleteAgenda(id);
  };

  const handleEditAgenda = (agenda: Agenda) => {
    editAgenda(agenda);
  };

  return (
    <main className="min-h-screen bg-background">
      <div className="container mx-auto py-6 sm:py-8 px-4 max-w-7xl">
        <div className="mb-8 sm:mb-12">
          <div className="space-y-2">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground">
              Gestor de Citas
            </h1>
            <p className="text-base sm:text-lg text-muted-foreground">
              Crea y gestiona tus agendas de citas de forma sencilla y
              profesional
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-1">
            <AgendaForm
              onSubmit={handleCreateAgenda}
              formTitle="Crear Agenda"
              formDescription="Completa los campos para crear una nueva agenda."
            />
          </div>
          <div className="lg:col-span-2">
            <AgendaList
              agendas={agendas}
              onDelete={handleDeleteAgenda}
              onEdit={handleEditAgenda}
            />
          </div>
        </div>
      </div>
    </main>
  );
};
