import { useCallback, useEffect, useState } from "react";
import { DestinationCard } from "../components/DestinationCard";
import { BuildingIcon, CompassIcon, InfoIcon } from "../components/Icons";
import { VoiceNavigatorPanel } from "../components/VoiceNavigatorPanel";
import { useImsContext } from "../context/ImsContext";
import { useVoiceNavigation } from "../hooks/useVoiceNavigation";
import {
  getDestinations,
  searchNavigationQuery,
} from "../services/navigationService";

export function DashboardPage({ onSelectDestination, onNavigate }) {
  const { session } = useImsContext();

  const [searchInput, setSearchInput] = useState("");
  const [autoSpeak, setAutoSpeak] = useState(true);
  const [isSearching, setIsSearching] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);
  const [searchError, setSearchError] = useState("");
  const [matches, setMatches] = useState([]);
  const [featuredDestinations, setFeaturedDestinations] = useState([]);
  const [responseSummary, setResponseSummary] = useState("");
  const [dataSource, setDataSource] = useState("mock");

  useEffect(() => {
    let active = true;
    getDestinations().then((res) => {
      if (active && res.ok) {
        setFeaturedDestinations(res.data.slice(0, 6));
      }
    });
    return () => {
      active = false;
    };
  }, []);

  const voice = useVoiceNavigation({
    onTranscript: async (spokenText) => {
      setSearchInput(spokenText);
      await executeSearch(spokenText, { fromVoice: true });
    },
  });

  const executeSearch = useCallback(
    async (query, { fromVoice = false } = {}) => {
      const trimmed = query.trim();
      if (!trimmed) {
        setHasSearched(false);
        setMatches([]);
        setResponseSummary("");
        setSearchError("");
        return;
      }

      setIsSearching(true);
      setSearchError("");
      setHasSearched(true);

      const res = await searchNavigationQuery(trimmed, {
        authToken: session.authToken,
      });

      setIsSearching(false);

      if (!res.ok) {
        setSearchError(res.error || "Unable to search campus destinations.");
        setMatches([]);
        return;
      }

      setMatches(res.matches);
      setResponseSummary(res.spokenSummary);
      setDataSource(res.source);

      if (autoSpeak && (fromVoice || res.topMatch)) {
        voice.speakText(res.spokenSummary);
      }
    },
    [autoSpeak, session.authToken, voice]
  );

  const handleClearSearch = () => {
    setSearchInput("");
    setHasSearched(false);
    setMatches([]);
    setResponseSummary("");
    setSearchError("");
    voice.stopSpeaking();
  };

  return (
    <div className="nec-page">
      <div className="nec-container nec-dashboard-stack">
        <div className="nec-page-banner">
          <div>
            <span className="nec-banner-kicker">
              Navigation Hub • Profile: {session.displayName}
            </span>
            <h1>NEC Voice Navigation Console</h1>
          </div>
          <button
            type="button"
            className="nec-btn nec-btn-outline"
            onClick={() => onNavigate("directory")}
          >
            <BuildingIcon size={16} />
            <span>Full Campus Directory</span>
          </button>
        </div>

        <VoiceNavigatorPanel
          voice={voice}
          searchInput={searchInput}
          onSearchInputChange={setSearchInput}
          onSearchSubmit={(q) => executeSearch(q, { fromVoice: false })}
          onClearSearch={handleClearSearch}
          isSearching={isSearching}
          autoSpeak={autoSpeak}
          onToggleAutoSpeak={setAutoSpeak}
        />

        {searchError && (
          <div className="nec-alert nec-alert-error" role="alert">
            <InfoIcon size={18} />
            <span>{searchError}</span>
          </div>
        )}

        {hasSearched && !isSearching && (
          <section className="nec-results-section" aria-label="Search Results">
            <div className="nec-results-header">
              <div>
                <h2>
                  {matches.length > 0
                    ? `Found ${matches.length} Matching Destination${
                        matches.length > 1 ? "s" : ""
                      }`
                    : "No Exact Match Found"}
                </h2>
                {responseSummary && (
                  <p className="nec-results-summary">{responseSummary}</p>
                )}
              </div>
              <div className="nec-results-meta">
                <span className="nec-source-pill">Source: {dataSource}</span>
                <button
                  type="button"
                  className="nec-btn nec-btn-outline"
                  onClick={handleClearSearch}
                >
                  Clear Results
                </button>
              </div>
            </div>

            {matches.length > 0 ? (
              <div className="nec-card-grid">
                {matches.map((item, idx) => (
                  <DestinationCard
                    key={item.id}
                    destination={item}
                    isHighlighted={idx === 0}
                    onSelect={onSelectDestination}
                  />
                ))}
              </div>
            ) : (
              <div className="nec-empty-state">
                <CompassIcon size={28} />
                <h3>No matching location for “{searchInput}”</h3>
                <p>
                  Try searching for a department (CSE, ECE, EEE, Mechanical,
                  Civil, IT, AI & DS), COE Office, Central Library, or Placement
                  Centre, or browse all locations in the Campus Directory.
                </p>
                <div className="nec-empty-actions">
                  <button
                    type="button"
                    className="nec-btn nec-btn-primary"
                    onClick={() => onNavigate("directory")}
                  >
                    Browse All Locations
                  </button>
                  {voice.isSpeechSupported && (
                    <button
                      type="button"
                      className="nec-btn nec-btn-outline"
                      onClick={voice.retryListening}
                    >
                      Try Voice Again
                    </button>
                  )}
                </div>
              </div>
            )}
          </section>
        )}

        {!hasSearched && (
          <section className="nec-results-section">
            <div className="nec-section-head-row">
              <div>
                <h2>Popular NEC Campus Destinations</h2>
                <p>
                  Quick access to key offices, departments, and campus hubs.
                </p>
              </div>
              <button
                type="button"
                className="nec-btn nec-btn-outline"
                onClick={() => onNavigate("directory")}
              >
                View All
              </button>
            </div>

            <div className="nec-card-grid">
              {featuredDestinations.map((item) => (
                <DestinationCard
                  key={item.id}
                  destination={item}
                  onSelect={onSelectDestination}
                />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
