import React, { useEffect } from "react";
import {
  BrowserRouter,
  Route,
  Routes,
  useLocation,
} from "react-router-dom";
import { Footer } from "./components/Footer";
import { Navbar } from "./components/Navbar";
import { AboutPage } from "./pages/AboutPage";
import { HomePage } from "./pages/HomePage";
import { LegalPage } from "./pages/LegalPage";
import { mountSmoothScrollEngine, smoothScrollTo } from "./utils/scrollEngine";

const ScrollHandler: React.FC = () => {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const id = hash.replace("#", "");
      const target = document.getElementById(id);
      if (target) {
        smoothScrollTo(target);
        return;
      }
    }
    smoothScrollTo(0, true);
  }, [pathname, hash]);

  return null;
};

export const App: React.FC = () => {
  useEffect(() => {
    return mountSmoothScrollEngine();
  }, []);

  return (
    <BrowserRouter>
      <ScrollHandler />
      <div className="min-h-screen flex flex-col bg-white text-[#5C5C5C]">
        <Navbar />
        <div className="flex-1">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/privacy" element={<LegalPage docKey="privacy" />} />
            <Route path="/terms" element={<LegalPage docKey="terms" />} />
            <Route path="/privacy/faq" element={<LegalPage docKey="faq" />} />
            <Route path="*" element={<HomePage />} />
          </Routes>
        </div>
        <Footer />
      </div>
    </BrowserRouter>
  );
};

export default App;
