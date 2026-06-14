import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./contexts/AuthContext";
import { Home } from "./pages/Home";
import { Login } from "./pages/Login";
import { Register } from "./pages/Register";
import { ForgotPassword } from "./pages/ForgotPassword";
import { VerifyResetCode } from "./pages/VerifyResetCode";
import { NewPassword } from "./pages/NewPassword";
import { Dashboard } from "./pages/Dashboard";
import { ScrollToTopButton } from "./components/ScrollToTopButton";
import { FloatingButtons } from "./components/FloatingButtons";
import "./App.css";

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/connexion" element={<Login />} />
          <Route path="/inscription" element={<Register />} />
          <Route path="/mot-de-passe-oublie" element={<ForgotPassword />} />
          <Route
            path="/mot-de-passe-oublie/code"
            element={<VerifyResetCode />}
          />
          <Route
            path="/mot-de-passe-oublie/nouveau"
            element={<NewPassword />}
          />
          <Route path="/dashboard" element={<Dashboard />} />
        </Routes>
        <ScrollToTopButton />
        <FloatingButtons />
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
