import { BrowserRouter, Route, Routes } from "react-router";
import { AgendasProvider } from "./contexts/agendas";
import { AppLayut } from "./layouts/app-layout";
import { AgendaDetailPage } from "./pages/agenda-detail-page";
import { HomePage } from "./pages/home-page";

export const App = () => {
  return (
    <AgendasProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<AppLayut />}>
            <Route index element={<HomePage />} />
            <Route path="agendas/:agendaId" element={<AgendaDetailPage />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </AgendasProvider>
  );
};
