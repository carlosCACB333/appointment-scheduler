"use client";

import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import type { Agenda } from "@/types";
import { AgendaForm } from "./agenda-form";

interface Props {
  agenda: Agenda;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSubmit: (data: Agenda) => void;
}

export const AgendaEditDialog = ({
  open,
  onOpenChange,
  agenda,
  onSubmit,
}: Props) => {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md">
        <DialogTitle>Editar</DialogTitle>
        <AgendaForm
          formTitle="Editar Agenda"
          formDescription="Modifica los detalles de la agenda"
          initialData={agenda}
          onSubmit={(newData) => {
            onSubmit(newData);
            onOpenChange(false);
          }}
        />
      </DialogContent>
    </Dialog>
  );
};
