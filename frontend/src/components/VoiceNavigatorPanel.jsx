import { QUICK_VOICE_PROMPTS } from "../data/necMockData";
import {
  CloseIcon,
  InfoIcon,
  MicIcon,
  RefreshIcon,
  SearchIcon,
  StopIcon,
  VolumeIcon,
} from "./Icons";

const STATUS_LABELS = {
  idle: "Ready for voice or text query",
  listening: "Listening... Speak a building, department, or office name",
  processing: "Processing campus navigation query...",
  speaking: "Speaking navigation instructions...",
  error: "Voice input issue detected",
  unsupported: "Browser voice recognition unavailable — text search active",
};

export function VoiceNavigatorPanel({
  voice,
  searchInput,
  onSearchInputChange,
  onSearchSubmit,
  onClearSearch,
  isSearching,
  autoSpeak,
  onToggleAutoSpeak,
}) {
  const statusText = STATUS_LABELS[voice.voiceStatus] || STATUS_LABELS.idle;

  return (
    <section className="nec-voice-panel" aria-label="Voice Navigation Interface">
      <div className="nec-voice-header">
        <div>
          <span className="nec-pill nec-pill-navy">Voice-Enabled Wayfinding</span>
          <h2>Ask for Any NEC Campus Destination</h2>
          <p>
            Speak naturally (for example, “Where is the Central Library?”) or
            search by department, building, lab, or office.
          </p>
        </div>

        <label className="nec-toggle-audio">
          <input
            type="checkbox"
            checked={autoSpeak}
            onChange={(e) => onToggleAutoSpeak(e.target.checked)}
          />
          <span>
            <VolumeIcon size={15} /> Voice Feedback {autoSpeak ? "On" : "Off"}
          </span>
        </label>
      </div>

      <div className="nec-voice-controls">
        <div className="nec-mic-stage">
          <button
            type="button"
            className={`nec-mic-btn ${voice.isListening ? "is-listening" : ""} ${
              !voice.isSpeechSupported ? "is-disabled-style" : ""
            }`}
            onClick={
              voice.isListening ? voice.stopListening : voice.startListening
            }
            disabled={!voice.isSpeechSupported}
            aria-pressed={voice.isListening}
          >
            {voice.isListening ? (
              <>
                <StopIcon size={22} />
                <span>Stop Listening</span>
              </>
            ) : (
              <>
                <MicIcon size={22} />
                <span>Tap to Speak</span>
              </>
            )}
          </button>

          {voice.voiceStatus === "error" && (
            <button
              type="button"
              className="nec-btn nec-btn-outline"
              onClick={voice.retryListening}
            >
              <RefreshIcon size={15} />
              <span>Retry Voice</span>
            </button>
          )}

          {voice.isSpeaking && (
            <button
              type="button"
              className="nec-btn nec-btn-outline"
              onClick={voice.stopSpeaking}
            >
              <StopIcon size={14} />
              <span>Stop Audio</span>
            </button>
          )}
        </div>

        <div
          className={`nec-voice-status nec-status-${voice.voiceStatus}`}
          role="status"
          aria-live="polite"
        >
          <span className="nec-status-dot" aria-hidden="true" />
          <span>{isSearching ? "Searching NEC campus directory..." : statusText}</span>
        </div>

        {voice.transcript && (
          <div className="nec-transcript-box">
            <span className="nec-transcript-label">Recognized Speech:</span>
            <span className="nec-transcript-text">“{voice.transcript}”</span>
          </div>
        )}

        {voice.errorMessage && (
          <div className="nec-alert nec-alert-error" role="alert">
            <InfoIcon size={18} />
            <div>
              <strong>Voice Notice:</strong> {voice.errorMessage}
            </div>
          </div>
        )}

        {!voice.isSpeechSupported && (
          <div className="nec-alert nec-alert-info" role="note">
            <InfoIcon size={18} />
            <div>
              Web Speech Recognition is not supported in this browser. Use{" "}
              <strong>Google Chrome</strong> or <strong>Microsoft Edge</strong>{" "}
              for microphone input, or use the text search bar below.
            </div>
          </div>
        )}
      </div>

      <form
        className="nec-search-bar"
        onSubmit={(e) => {
          e.preventDefault();
          onSearchSubmit(searchInput);
        }}
      >
        <div className="nec-search-input-wrap">
          <SearchIcon size={18} />
          <input
            type="text"
            value={searchInput}
            onChange={(e) => onSearchInputChange(e.target.value)}
            placeholder="Search buildings, departments, labs, COE, library, placement..."
            aria-label="Search NEC campus destinations"
          />
          {searchInput && (
            <button
              type="button"
              className="nec-clear-input-btn"
              onClick={onClearSearch}
              aria-label="Clear search query"
            >
              <CloseIcon size={16} />
            </button>
          )}
        </div>
        <button type="submit" className="nec-btn nec-btn-primary">
          Find Destination
        </button>
      </form>

      <div className="nec-sample-prompts">
        <span className="nec-sample-label">Sample queries:</span>
        <div className="nec-chip-row">
          {QUICK_VOICE_PROMPTS.map((prompt) => (
            <button
              key={prompt}
              type="button"
              className="nec-chip"
              onClick={() => {
                onSearchInputChange(prompt);
                onSearchSubmit(prompt);
              }}
            >
              {prompt}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
