import { useEffect, useState } from "react";
import { DestinationCard } from "../components/DestinationCard";
import {
  BuildingIcon,
  CloseIcon,
  CompassIcon,
  SearchIcon,
} from "../components/Icons";
import {
  getBuildings,
  getCategories,
  getDestinations,
} from "../services/navigationService";

export function DirectoryPage({
  initialCategory = "all",
  onSelectDestination,
}) {
  const [categories, setCategories] = useState([]);
  const [buildings, setBuildings] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [selectedBuilding, setSelectedBuilding] = useState("all");
  const [query, setQuery] = useState("");
  const [destinations, setDestinations] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    setSelectedCategory(initialCategory);
  }, [initialCategory]);

  useEffect(() => {
    let active = true;
    Promise.all([getCategories(), getBuildings()])
      .then(([catRes, bldRes]) => {
        if (!active) return;
        if (catRes.ok) setCategories(catRes.data);
        if (bldRes.ok) setBuildings(bldRes.data);
      })
      .catch(() => {
        if (active) setError("Failed to load campus buildings.");
      });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    let active = true;
    setIsLoading(true);
    setError("");

    getDestinations({
      category: selectedCategory,
      buildingId: selectedBuilding,
      query,
    })
      .then((res) => {
        if (!active) return;
        if (res.ok) {
          setDestinations(res.data);
        } else {
          setError("Could not filter destinations.");
        }
        setIsLoading(false);
      })
      .catch(() => {
        if (active) {
          setError("Error retrieving campus directory.");
          setIsLoading(false);
        }
      });

    return () => {
      active = false;
    };
  }, [selectedCategory, selectedBuilding, query]);

  const resetFilters = () => {
    setSelectedCategory("all");
    setSelectedBuilding("all");
    setQuery("");
  };

  return (
    <div className="nec-page">
      <div className="nec-container nec-dashboard-stack">
        <div className="nec-page-banner">
          <div>
            <span className="nec-banner-kicker">
              National Engineering College • K.R. Nagar Campus
            </span>
            <h1>Campus Buildings & Destination Directory</h1>
          </div>
          {(selectedCategory !== "all" ||
            selectedBuilding !== "all" ||
            query) && (
            <button
              type="button"
              className="nec-btn nec-btn-outline"
              onClick={resetFilters}
            >
              Reset All Filters
            </button>
          )}
        </div>

        <section className="nec-filter-panel" aria-label="Directory Filters">
          <div className="nec-search-input-wrap">
            <SearchIcon size={18} />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter by department, building, lab, or service..."
              aria-label="Filter campus destinations"
            />
            {query && (
              <button
                type="button"
                className="nec-clear-input-btn"
                onClick={() => setQuery("")}
                aria-label="Clear filter text"
              >
                <CloseIcon size={16} />
              </button>
            )}
          </div>

          <div className="nec-filter-group">
            <span className="nec-filter-label">Category:</span>
            <div className="nec-chip-row">
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  className={`nec-chip ${
                    selectedCategory === cat.id ? "active" : ""
                  }`}
                  onClick={() => setSelectedCategory(cat.id)}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>

          <div className="nec-filter-group">
            <span className="nec-filter-label">Building / Campus Zone:</span>
            <div className="nec-building-pills">
              <button
                type="button"
                className={`nec-chip ${
                  selectedBuilding === "all" ? "active" : ""
                }`}
                onClick={() => setSelectedBuilding("all")}
              >
                All Buildings
              </button>
              {buildings.map((bld) => (
                <button
                  key={bld.id}
                  type="button"
                  className={`nec-chip ${
                    selectedBuilding === bld.id ? "active" : ""
                  }`}
                  onClick={() => setSelectedBuilding(bld.id)}
                >
                  <BuildingIcon size={13} />
                  <span>{bld.name}</span>
                </button>
              ))}
            </div>
          </div>
        </section>

        {error && (
          <div className="nec-alert nec-alert-error" role="alert">
            <span>{error}</span>
          </div>
        )}

        {isLoading ? (
          <div className="nec-loading-state">Loading campus locations...</div>
        ) : destinations.length > 0 ? (
          <div className="nec-card-grid">
            {destinations.map((item) => (
              <DestinationCard
                key={item.id}
                destination={item}
                onSelect={onSelectDestination}
              />
            ))}
          </div>
        ) : (
          <div className="nec-empty-state">
            <CompassIcon size={28} />
            <h3>No destinations match the selected filters</h3>
            <p>
              Try clearing your search text or selecting “All Buildings” and
              “All Locations”.
            </p>
            <button
              type="button"
              className="nec-btn nec-btn-primary"
              onClick={resetFilters}
            >
              Show All Destinations
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
