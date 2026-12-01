import { NEC_BRAND } from "../config/appConfig";
import {
  ArrowRightIcon,
  BuildingIcon,
  CompassIcon,
  MicIcon,
  SearchIcon,
} from "../components/Icons";

const QUICK_CATEGORIES = [
  {
    id: "department",
    title: "Academic Departments",
    desc: "CSE, ECE, EEE, Mechanical, Civil, IT, AI & DS, and Science & Humanities.",
  },
  {
    id: "office",
    title: "Admin & COE Offices",
    desc: "Principal's Office, Admissions, Controller of Examinations (COE), and IQAC.",
  },
  {
    id: "center",
    title: "Placement & Technobation",
    desc: "Placement Centre plus Mistral, Brimma, and Vlinder Technobation Centers.",
  },
  {
    id: "facility",
    title: "Library & Amenities",
    desc: "Central Library (Readers Park), Hostels, Canteen, Health Center, and Sports.",
  },
];

export function LandingPage({
  buildingsCount,
  destinationsCount,
  onNavigate,
  onSelectCategory,
}) {
  return (
    <div className="nec-page">
      <section className="nec-hero">
        <div className="nec-container nec-hero-grid">
          <div className="nec-hero-content">
            <span className="nec-hero-badge">
              {NEC_BRAND.institutionName} ({NEC_BRAND.statusLabel}) • Est.{" "}
              {NEC_BRAND.establishedYear}
            </span>
            <h1>
              Smart Voice Campus Navigation for{" "}
              <span className="nec-highlight">NEC, Kovilpatti</span>
            </h1>
            <p className="nec-hero-text">
              Locate academic departments, laboratories, administrative blocks,
              Controller of Examinations (COE), Central Library, and Industry
              Technobation Centers across K.R. Nagar campus using natural voice
              commands or instant search.
            </p>

            <div className="nec-hero-actions">
              <button
                type="button"
                className="nec-btn nec-btn-primary nec-btn-lg"
                onClick={() => onNavigate("dashboard")}
              >
                <MicIcon size={19} />
                <span>Launch Voice Navigation</span>
              </button>
              <button
                type="button"
                className="nec-btn nec-btn-outline nec-btn-lg"
                onClick={() => onNavigate("directory")}
              >
                <SearchIcon size={18} />
                <span>Browse Campus Directory</span>
              </button>
            </div>
          </div>

          <div className="nec-hero-card">
            <div className="nec-hero-card-header">
              <img
                src={NEC_BRAND.emblemUrl}
                alt={`${NEC_BRAND.shortName} Emblem`}
                className="nec-hero-emblem"
              />
              <div>
                <strong>{NEC_BRAND.motto}</strong>
                <span>{NEC_BRAND.addressLine2}</span>
              </div>
            </div>

            <div className="nec-stats-grid">
              <div className="nec-stat-box">
                <span className="nec-stat-num">8</span>
                <span className="nec-stat-label">Academic Departments</span>
              </div>
              <div className="nec-stat-box">
                <span className="nec-stat-num">{buildingsCount}</span>
                <span className="nec-stat-label">Campus Zones & Blocks</span>
              </div>
              <div className="nec-stat-box">
                <span className="nec-stat-num">{destinationsCount}</span>
                <span className="nec-stat-label">Mapped Destinations</span>
              </div>
              <div className="nec-stat-box">
                <span className="nec-stat-num">3</span>
                <span className="nec-stat-label">Technobation Centers</span>
              </div>
            </div>

            <button
              type="button"
              className="nec-hero-guide-link"
              onClick={() => onNavigate("guide")}
            >
              <CompassIcon size={16} />
              <span>How to use voice & text campus navigation</span>
              <ArrowRightIcon size={15} />
            </button>
          </div>
        </div>
      </section>

      <section className="nec-section">
        <div className="nec-container">
          <div className="nec-section-head">
            <h2>Explore Campus by Category</h2>
            <p>
              Select a category to jump directly to verified National
              Engineering College buildings and offices.
            </p>
          </div>

          <div className="nec-category-grid">
            {QUICK_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                className="nec-category-tile"
                onClick={() => onSelectCategory(cat.id)}
              >
                <div className="nec-tile-icon">
                  <BuildingIcon size={20} />
                </div>
                <h3>{cat.title}</h3>
                <p>{cat.desc}</p>
                <span className="nec-tile-cta">
                  Explore <ArrowRightIcon size={14} />
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
