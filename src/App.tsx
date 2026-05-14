import { Routes, Route } from "react-router-dom";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";

import HomePage from "@/pages/page";
import OfficerPage from "@/pages/officer/page";
import ReportPage from "@/pages/report/page";
import ReportsPage from "@/pages/reports/page";
import MapPage from "@/pages/map/page";

function App() {
  return (
    <div className="font-sans antialiased min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/officer" element={<OfficerPage />} />
          <Route path="/report" element={<ReportPage />} />
          <Route path="/reports" element={<ReportsPage />} />
          <Route path="/map" element={<MapPage />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default App;
