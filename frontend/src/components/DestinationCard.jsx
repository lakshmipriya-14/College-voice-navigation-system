import { ArrowRightIcon, BuildingIcon, MapPinIcon } from "./Icons";

const CATEGORY_LABELS = {
  department: "Academic Department",
  office: "Administrative / Exam Office",
  center: "Technobation & Career Hub",
  facility: "Library & Campus Amenity",
};

export function DestinationCard({
  destination,
  onSelect,
  isHighlighted = false,
}) {
  return (
    <article
      className={`nec-dest-card ${isHighlighted ? "is-highlighted" : ""}`}
    >
      <div className="nec-dest-card-top">
        <span className={`nec-cat-badge nec-cat-${destination.category}`}>
          {CATEGORY_LABELS[destination.category] || "Campus Location"}
        </span>
        {isHighlighted && (
          <span className="nec-best-match-tag">Best Match</span>
        )}
      </div>

      <h3 className="nec-dest-title">{destination.name}</h3>

      <div className="nec-dest-meta">
        <span>
          <BuildingIcon size={15} />
          {destination.buildingName}
        </span>
        <span>
          <MapPinIcon size={15} />
          {destination.floor} • {destination.wingOrRoom}
        </span>
      </div>

      <p className="nec-dest-desc">{destination.description}</p>

      <div className="nec-dest-footer">
        <span className="nec-access-note">{destination.accessibility}</span>
        <button
          type="button"
          className="nec-btn nec-btn-secondary"
          onClick={() => onSelect(destination.id)}
        >
          <span>View Directions</span>
          <ArrowRightIcon size={15} />
        </button>
      </div>
    </article>
  );
}
