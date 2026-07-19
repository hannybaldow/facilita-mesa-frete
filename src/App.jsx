import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import MainLayout from "./layouts/MainLayout";

import Inicio from "./pages/Inicio";
import DemandaDia from "./pages/DemandaDia";
import DemandaSemana from "./pages/DemandaSemana";
import CadastroDia from "./pages/CadastroDia";

// Novas páginas
import Historico from "./pages/Historico";


function App() {
  return (
    <BrowserRouter>
      <MainLayout>

        <Routes>

          {/* Home */}
          <Route path="/" element={<Inicio />} />

          {/* Demandas */}
          <Route
            path="/demanda-dia"
            element={<DemandaDia />}
          />

          <Route
            path="/demanda-semana"
            element={<DemandaSemana />}
          />

          {/* Cadastro */}
          <Route
            path="/cadastro-dia"
            element={<CadastroDia />}
          />

          {/* Histórico */}
          <Route
            path="/historico"
            element={<Historico />}
          />

         

          {/* Qualquer rota inválida */}
          <Route
            path="*"
            element={<Navigate to="/" replace />}
          />

        </Routes>

      </MainLayout>
    </BrowserRouter>
  );
}

export default App;