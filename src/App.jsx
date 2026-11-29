import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Footer from "./pages/Footer";

function App() {
  return (
    <Router>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/projects" element={<Navigate to="/#projects" replace />} />
        <Route path="/web-development" element={<Navigate to="/#web-development" replace />} />
        <Route path="/intelligence" element={<Navigate to="/#intelligence" replace />} />
        <Route path="/experience" element={<Navigate to="/#experience" replace />} />
        <Route path="/contact" element={<Navigate to="/#contact" replace />} />
        <Route path="/about" element={<Navigate to="/#about" replace />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <Footer />
    </Router>
  );
}

export default App;
