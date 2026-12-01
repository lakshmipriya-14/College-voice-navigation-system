import { NEC_BRAND } from "../config/appConfig";
import {
  ArrowRightIcon,
  CompassIcon,
  InfoIcon,
  MicIcon,
  SearchIcon,
} from "../components/Icons";

export function GuidePage({ onNavigate }) {
  return (
    <div className="nec-page">
      <div className="nec-container nec-dashboard-stack">
        <div className="nec-page-banner">
          <div>
            <span className="nec-banner-kicker">Help & Instructions</span>
            <h1>How to Use the NEC Campus Voice Navigator</h1>
          </div>
          <button
            type="button"
            className="nec-btn nec-btn-primary"
            onClick={() => onNavigate("dashboard")}
          >
            <MicIcon size={16} />
            <span>Open Voice Console</span>
          </button>
        </div>

        <div className="nec-guide-grid">
          <article className="nec-guide-card">
            <div className="nec-tile-icon">
              <MicIcon size={20} />
            </div>
            <h2>1. Voice Search (Recommended in Chrome / Edge)</h2>
            <p>
              Open the <strong>Voice Navigation</strong> tab, tap{" "}
              <strong>Tap to Speak</strong>, and allow microphone access when
              prompted by your browser. Speak the name of a department, office,
              or facility clearly.
            </p>
            <ul>
              <li>“Where is the Central Library?”</li>
              <li>“Take me to Computer Science and Engineering”</li>
              <li>“Controller of Examinations office”</li>
              <li>“Mistral Technobation Center”</li>
            </ul>
          </article>

          <article className="nec-guide-card">
            <div className="nec-tile-icon">
              <SearchIcon size={20} />
            </div>
            <h2>2. Text Search & Directory Filtering</h2>
            <p>
              If you are in a quiet area or using a browser without Speech
              Recognition support, type keywords into the search bar or filter
              by building and category in the <strong>Campus Directory</strong>.
            </p>
            <button
              type="button"
              className="nec-btn nec-btn-outline"
              onClick={() => onNavigate("directory")}
            >
              <span>Go to Campus Directory</span>
              <ArrowRightIcon size={15} />
            </button>
          </article>

          <article className="nec-guide-card">
            <div className="nec-tile-icon">
              <CompassIcon size={20} />
            </div>
            <h2>3. Step-by-Step Wayfinding & Audio Readout</h2>
            <p>
              Select any destination card to view floor information, wing
              details, official contact numbers, and numbered walking directions
              from the NEC Main Gate / Administrative Block. Use{" "}
              <strong>Speak Directions</strong> to hear them read aloud.
            </p>
          </article>

          <article className="nec-guide-card">
            <div className="nec-tile-icon">
              <InfoIcon size={20} />
            </div>
            <h2>4. Troubleshooting & IMS Architecture</h2>
            <p>
              If voice recognition shows a permission or network error, ensure
              you access the app over <code>http://localhost</code> or HTTPS and
              grant microphone access. This module uses a decoupled mock-data
              service ready to connect to {NEC_BRAND.shortName}’s backend
              database and future Institute Management System (IMS).
            </p>
          </article>
        </div>
      </div>
    </div>
  );
}
