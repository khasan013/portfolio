import { BrowserRouter as Router } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import AppRoutes from "./routes";
import ScrollProgress from "./components/ScrollProgress";
import ParticlesBackground from "./components/ParticlesBackground";

import "./App.css";

function App() {
  return (
    <Router>

      {/* Animated Particles Background */}
      <ParticlesBackground />

      {/* Scroll Progress Bar */}
      <ScrollProgress />

      {/* Navbar */}
      <Navbar />

      {/* Main Pages */}
      <AppRoutes />

      {/* Footer */}
      <Footer />

    </Router>
  );
}

export default App;