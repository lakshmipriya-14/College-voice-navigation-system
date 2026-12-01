import {
  ArrowLeftIcon,
  BuildingIcon,
  MailIcon,
  MapPinIcon,
  PhoneIcon,
  StopIcon,
  VolumeIcon,
} from "./Icons";

export function NavigationResultView({
  destination,
  building,
  nearby = [],
  onBack,
  onSelectDestination,
  onSpeakDirections,
  onStopSpeaking,
  isSpeaking,
  isSynthesisSupported,
}) {
  const fullDirectionsText = `${destination.name}. Located in ${
    destination.buildingName
  }, ${destination.floor}, ${destination.wingOrRoom}. Directions: ${destination.stepsToReach
    .map((step, idx) => `Step ${idx + 1}: ${step}`)
    .join(" ")}`;

  return (
    <div className="nec-detail-view">
      <div className="nec-detail-toolbar">
        <button
          type="button"
          className="nec-btn nec-btn-outline"
          onClick={onBack}
        >
          <ArrowLeftIcon size={16} />
          <span>Back to Search & Directory</span>
        </button>

        {isSynthesisSupported && (
          <button
            type="button"
            className="nec-btn nec-btn-primary"
            onClick={() =>
              isSpeaking
                ? onStopSpeaking()
                : onSpeakDirections(fullDirectionsText)
            }
          >
            {isSpeaking ? <StopIcon size={16} /> : <VolumeIcon size={16} />}
            <span>{isSpeaking ? "Stop Voice Guide" : "Speak Directions"}</span>
          </button>
        )}
      </div>

      <div className="nec-detail-card">
        <div className="nec-detail-header">
          <div className="nec-detail-badges">
            <span className={`nec-cat-badge nec-cat-${destination.category}`}>
              {destination.category.toUpperCase()}
            </span>
            <span className="nec-pill nec-pill-subtle">
              {destination.floor}
            </span>
          </div>
          <h1>{destination.name}</h1>
          <p className="nec-detail-lead">{destination.description}</p>
        </div>

        <div className="nec-detail-grid">
          <div className="nec-steps-panel">
            <h2>Step-by-Step Campus Directions</h2>
            <p className="nec-steps-subtitle">
              Starting from NEC Main Gate / Administrative Block Courtyard:
            </p>
            <ol className="nec-steps-list">
              {destination.stepsToReach.map((step, index) => (
                <li key={index} className="nec-step-item">
                  <span className="nec-step-num">{index + 1}</span>
                  <span className="nec-step-text">{step}</span>
                </li>
              ))}
            </ol>

            {destination.services?.length > 0 && (
              <div className="nec-services-box">
                <h3>Key Facilities & Services</h3>
                <ul>
                  {destination.services.map((service) => (
                    <li key={service}>{service}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          <aside className="nec-info-sidebar">
            <div className="nec-info-box">
              <h3>Location Summary</h3>
              <dl className="nec-dl">
                <div>
                  <dt>
                    <BuildingIcon size={15} /> Building
                  </dt>
                  <dd>{destination.buildingName}</dd>
                </div>
                <div>
                  <dt>
                    <MapPinIcon size={15} /> Floor / Wing
                  </dt>
                  <dd>
                    {destination.floor} — {destination.wingOrRoom}
                  </dd>
                </div>
                {building && (
                  <div>
                    <dt>Campus Zone</dt>
                    <dd>{building.zone}</dd>
                  </div>
                )}
                <div>
                  <dt>Hours</dt>
                  <dd>{destination.openingHours}</dd>
                </div>
                <div>
                  <dt>Accessibility</dt>
                  <dd>{destination.accessibility}</dd>
                </div>
              </dl>
            </div>

            <div className="nec-info-box">
              <h3>Official Contact</h3>
              <div className="nec-contact-list">
                <span>
                  <PhoneIcon size={15} /> {destination.contactPhone}
                </span>
                <span>
                  <MailIcon size={15} /> {destination.contactEmail}
                </span>
              </div>
            </div>

            {nearby.length > 0 && (
              <div className="nec-info-box">
                <h3>Nearby in This Building</h3>
                <div className="nec-nearby-list">
                  {nearby.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      className="nec-nearby-btn"
                      onClick={() => onSelectDestination(item.id)}
                    >
                      <strong>{item.shortName}</strong>
                      <span>{item.floor}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </aside>
        </div>
      </div>
    </div>
  );
}
