import { HashRouter, useRoutes } from "react-router-dom";
import { routes } from "./routes";
import "./styles/global.css";

function AppRoutes() {
  return useRoutes(routes);
}

export default function App() {
  return (
    <HashRouter>
      <AppRoutes />
    </HashRouter>
  );
}
