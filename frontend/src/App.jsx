import { useEffect, useState } from "react";
import { Footer } from "./components/Footer";
import { Header } from "./components/Header";
import { CAMPUS_BUILDINGS, CAMPUS_DESTINATIONS } from "./data/necMockData";
import { DashboardPage } from "./pages/DashboardPage";
import { DestinationDetailPage } from "./pages/DestinationDetailPage";
import { DirectoryPage } from "./pages/DirectoryPage";
import { GuidePage } from "./pages/GuidePage";
import { LandingPage } from "./pages/LandingPage";

const VALID_PAGES = new Set([
  "home",
  "dashboard",
  "directory",
  "detail",
  "guide",
]);

function parseHashRoute() {
  if (typeof window === "undefined") {
    return { page: "home", destinationId: null };
  }
  const raw = window.location.hash.replace(/^#\/?/, "");
  if (!raw) {
    return { page: "home", destinationId: null };
  }
  const [pagePart, paramPart] = raw.split("/");
  if (pagePart === "destination" && paramPart) {
    return { page: "detail", destinationId: paramPart };
  }
  if (VALID_PAGES.has(pagePart) && pagePart !== "detail") {
    return { page: pagePart, destinationId: null };
  }
  return { page: "home", destinationId: null };
}

function App() {
  const initial = parseHashRoute();
  const [currentPage, setCurrentPage] = useState(initial.page);
  const [previousPage, setPreviousPage] = useState("directory");
  const [selectedDestinationId, setSelectedDestinationId] = useState(
    initial.destinationId
  );
  const [directoryCategory, setDirectoryCategory] = useState("all");

  useEffect(() => {
    const handleHashChange = () => {
      const next = parseHashRoute();
      setCurrentPage(next.page);
      setSelectedDestinationId(next.destinationId);
    };
    window.addEventListener("hashchange", handleHashChange);
    return () => window.removeEventListener("hashchange", handleHashChange);
  }, []);

  const navigateTo = (page) => {
    setCurrentPage(page);
    if (page !== "detail") {
      setSelectedDestinationId(null);
      window.location.hash = page === "home" ? "" : `#/${page}`;
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSelectCategory = (categoryId) => {
    setDirectoryCategory(categoryId);
    navigateTo("directory");
  };

  const handleSelectDestination = (destinationId) => {
    if (currentPage !== "detail") {
      setPreviousPage(currentPage);
    }
    setSelectedDestinationId(destinationId);
    setCurrentPage("detail");
    window.location.hash = `#/destination/${destinationId}`;
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleBackFromDetail = () => {
    navigateTo(previousPage === "detail" ? "directory" : previousPage);
  };

  const activeNavPage = currentPage === "detail" ? "directory" : currentPage;

  return (
    <div className="nec-app-shell">
      <Header currentPage={activeNavPage} onNavigate={navigateTo} />

      <main className="nec-main">
        {currentPage === "home" && (
          <LandingPage
            buildingsCount={CAMPUS_BUILDINGS.length}
            destinationsCount={CAMPUS_DESTINATIONS.length}
            onNavigate={navigateTo}
            onSelectCategory={handleSelectCategory}
          />
        )}

        {currentPage === "dashboard" && (
          <DashboardPage
            onSelectDestination={handleSelectDestination}
            onNavigate={navigateTo}
          />
        )}

        {currentPage === "directory" && (
          <DirectoryPage
            initialCategory={directoryCategory}
            onSelectDestination={handleSelectDestination}
          />
        )}

        {currentPage === "detail" && selectedDestinationId && (
          <DestinationDetailPage
            destinationId={selectedDestinationId}
            onBack={handleBackFromDetail}
            onSelectDestination={handleSelectDestination}
          />
        )}

        {currentPage === "guide" && <GuidePage onNavigate={navigateTo} />}
      </main>

      <Footer onNavigate={navigateTo} />
    </div>
  );
}

export default App;
