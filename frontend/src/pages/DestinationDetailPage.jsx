import { useEffect, useState } from "react";
import { NavigationResultView } from "../components/NavigationResultView";
import { useVoiceNavigation } from "../hooks/useVoiceNavigation";
import { getDestinationById } from "../services/navigationService";

export function DestinationDetailPage({
  destinationId,
  onBack,
  onSelectDestination,
}) {
  const [detail, setDetail] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  const voice = useVoiceNavigation();

  useEffect(() => {
    let active = true;
    setIsLoading(true);
    setError("");
    voice.stopSpeaking();

    getDestinationById(destinationId)
      .then((res) => {
        if (!active) return;
        if (res.ok && res.data) {
          setDetail(res.data);
        } else {
          setError(res.error || "Destination could not be loaded.");
        }
        setIsLoading(false);
      })
      .catch(() => {
        if (active) {
          setError("Error loading destination details.");
          setIsLoading(false);
        }
      });

    return () => {
      active = false;
      voice.stopSpeaking();
    };
  }, [destinationId]); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <div className="nec-page">
      <div className="nec-container">
        {isLoading ? (
          <div className="nec-loading-state">
            Loading navigation instructions...
          </div>
        ) : error || !detail ? (
          <div className="nec-empty-state">
            <h3>Destination Unavailable</h3>
            <p>{error || "Please choose another destination from the directory."}</p>
            <button
              type="button"
              className="nec-btn nec-btn-primary"
              onClick={onBack}
            >
              Return to Directory
            </button>
          </div>
        ) : (
          <NavigationResultView
            destination={detail.destination}
            building={detail.building}
            nearby={detail.nearby}
            onBack={onBack}
            onSelectDestination={onSelectDestination}
            onSpeakDirections={voice.speakText}
            onStopSpeaking={voice.stopSpeaking}
            isSpeaking={voice.isSpeaking}
            isSynthesisSupported={voice.isSynthesisSupported}
          />
        )}
      </div>
    </div>
  );
}
