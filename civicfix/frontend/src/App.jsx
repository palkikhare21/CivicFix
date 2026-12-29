import { Route, Routes } from "react-router-dom";
import { MotionConfig } from "motion/react";
import Navbar from "./components/Navbar";
import Home from "./pages/public/Home";
import Footer from "./components/Footer";
import Login from "./pages/auth/Login";
import Register from "./pages/auth/Register";
import ReportIssue from "./pages/citizen/ReportIssue";
import About from "./pages/public/About";
import Contact from "./pages/public/Contact";
import CitizenDashboard from "./pages/citizen/CitizenDashboard";

function App() {
  return (
    <MotionConfig reducedMotion="user">
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/report" element={<ReportIssue />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Register />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="*" element={<Home />} />
        <Route path="/dashboard" element={<CitizenDashboard />} />
      </Routes>
      <Footer />
    </MotionConfig>
  );
}

export default App;
