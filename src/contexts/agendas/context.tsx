import { createContext } from "react";
import type { AgendaContextState } from "./types";

export const AgendasContext = createContext<AgendaContextState>(
  {} as AgendaContextState
);
