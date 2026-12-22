import { Route, Routes, useLocation } from "react-router-dom";
// import AdminHomePage from "./Components/Admin/AdminHomePage";
import { useCallback, useEffect, useState } from "react";
import "./App.css";
import SplashScreen from "./Components/SplashScreen";
import AdminHomePage from "./Components/Admin/AdminHomePage";
import HomePage from "./Components/HomePage";
import { LanguagesProvider } from "./context/LanguageContext";
import { LoadingProvider } from "./context/LoadingContext";
import VersionHistory from "./Components/VersionHistory";

import { ToastContainer } from "react-toastify";

const App = () => {
  const { pathname, hash } = useLocation();
  const [showSplash, setShowSplash] = useState(true);
  const handleSplashComplete = useCallback(() => setShowSplash(false), []);
  useEffect(() => {
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    if (!hash) {
      window.scrollTo(0, 0);
    }
  }, [pathname, hash]);
  return (
    <div className="">
      {showSplash && <SplashScreen onComplete={handleSplashComplete} />}
      <LoadingProvider>
        <LanguagesProvider>
          <Routes>
            <Route path="/version-history" element={<VersionHistory />} />
            <Route path="/*" element={<HomePage />} />
            <Route path="/Admin/*" element={<AdminHomePage />} />
          </Routes>
        </LanguagesProvider>
      </LoadingProvider>
      <ToastContainer />
    </div>
  );
};

export default App;
