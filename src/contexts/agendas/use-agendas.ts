import { useContext } from "react";
import { AgendasContext } from "./context";

export const useAgendas = () => {
  const context = useContext(AgendasContext);
  if (!context) {
    throw new Error("useAgendas must be used within an AgendasProvider");
  }
  return context;
};
