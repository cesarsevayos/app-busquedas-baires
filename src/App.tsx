import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useEffect, useRef } from "react";
import { AppContextProvider } from "./context/context";
import { GoogleMapsProvider } from "./context/GoogleMapsProvider";
import Page1 from "./Pages/Page1";
import Page2 from "./Pages/Page2";
import Page3 from "./Pages/Page3";

function App() {
  const ran = useRef(false);

  useEffect(() => {
    if (ran.current) return;
    ran.current = true;

    const nav = performance.getEntriesByType("navigation")[0] as PerformanceNavigationTiming | undefined;
    const isReload = nav?.type === "reload" || (performance as any)?.navigation?.type === 1;

    if (isReload && window.location.pathname !== "/") {
      window.location.replace("/");
    }
  }, []);

  return (
    <GoogleMapsProvider>
      <AppContextProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Page1 />} />
            <Route path="/page2" element={<Page2 />} />
            <Route path="/page3" element={<Page3 />} />
          </Routes>
        </BrowserRouter>
      </AppContextProvider>
    </GoogleMapsProvider>
  );
}

export default App;
