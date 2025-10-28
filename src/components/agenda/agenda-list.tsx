"use client";

import { Card, CardContent } from "@/components/ui/card";

import type { Agenda } from "@/types";
import { Calendar } from "lucide-react";
import { useNavigate } from "react-router";
import { AgendaCard } from "./agenda-card";

interface Props {
  agendas: Agenda[];
  onDelete: (id: string) => void;
  onEdit: (data: Agenda) => void;
}

export const AgendaList = ({ agendas, onDelete, onEdit }: Props) => {
  const navigate = useNavigate();

  if (agendas.length === 0) {
    return (
      <Card className="border-dashed">
        <CardContent className="p-6 flex flex-col items-center justify-center ">
          <Calendar className="text-4xl mb-4 opacity-50 " size={50} />
          <p className=" text-muted-foreground">
            No hay agendas creadas. Crea una nueva agenda para comenzar.
          </p>
        </CardContent>
      </Card>
    );
  }

  const handlePressCard = (id: string) => {
    navigate(`/agendas/${id}`);
  };

  return (
    <div className="space-y-4">
      {agendas.map((agenda) => (
        <AgendaCard
          key={agenda.id}
          agenda={agenda}
          onDelete={onDelete}
          onClick={handlePressCard}
          onEdit={onEdit}
        />
      ))}
    </div>
  );
};
