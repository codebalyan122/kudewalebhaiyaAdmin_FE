import { Route, Routes } from "react-router-dom";
import "./App.css";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Plan from "./pages/Plan";
import Collectors from "./pages/Collectors";
import "react-country-state-city/dist/react-country-state-city.css";

function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/plans" element={<Plan />} />
        <Route path="/collectors" element={<Collectors />} />
      </Routes>
    </>
  );
}

export default App;
