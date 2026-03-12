import { Routes, Route, Navigate } from "react-router-dom";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import About from "./pages/About";
import Services from "./pages/Service";
import Blog from "./pages/Blog";
import Volunteer from "./pages/Volunteer";
import Contact from "./pages/Contact";

export default function App() {
  return (
    <div className="min-h-screen bg-white font-sans">
      <Routes>
        <Route path="/"          element={<Navigate to="/home" replace />} />
        <Route path="/home"      element={<Home />} />
        <Route path="/about"     element={<About />} />
        <Route path="/services"  element={<Services />} />
        <Route path="/blog"      element={<Blog />} />
        <Route path="/volunteer" element={<Volunteer />} />
        <Route path="/contact"   element={<Contact />} />
      </Routes>

      <Footer />
    </div>
  );
}