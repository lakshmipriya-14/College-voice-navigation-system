import { NEC_BRAND } from "../config/appConfig";
import { MailIcon, PhoneIcon } from "./Icons";

export function Footer({ onNavigate }) {
  return (
    <footer className="nec-footer">
      <div className="nec-container nec-footer-grid">
        <div className="nec-footer-brand">
          <div className="nec-footer-title-row">
            <img
              src={NEC_BRAND.emblemUrl}
              alt={`${NEC_BRAND.institutionName} Emblem`}
              className="nec-footer-emblem"
            />
            <div>
              <h3>
                {NEC_BRAND.institutionName} ({NEC_BRAND.statusLabel})
              </h3>
              <p className="nec-footer-motto">
                Motto: “{NEC_BRAND.motto}” ({NEC_BRAND.mottoMeaning})
              </p>
            </div>
          </div>
          <p className="nec-footer-address">
            The Principal, {NEC_BRAND.institutionName} ({NEC_BRAND.statusLabel}),
            <br />
            {NEC_BRAND.addressLine1}, {NEC_BRAND.addressLine2}
          </p>
          <div className="nec-footer-contact">
            <span>
              <PhoneIcon size={14} /> {NEC_BRAND.phone} |{" "}
              {NEC_BRAND.mobileNumbers.join(", ")}
            </span>
            <span>
              <MailIcon size={14} /> {NEC_BRAND.email}
            </span>
          </div>
        </div>

        <div className="nec-footer-col">
          <h4>Navigation Module</h4>
          <ul>
            <li>
              <button type="button" onClick={() => onNavigate("home")}>
                Home Overview
              </button>
            </li>
            <li>
              <button type="button" onClick={() => onNavigate("dashboard")}>
                Voice Navigation Hub
              </button>
            </li>
            <li>
              <button type="button" onClick={() => onNavigate("directory")}>
                Buildings & Departments
              </button>
            </li>
            <li>
              <button type="button" onClick={() => onNavigate("guide")}>
                Voice Usage Guide
              </button>
            </li>
          </ul>
        </div>

        <div className="nec-footer-col">
          <h4>Official NEC Portals</h4>
          <ul>
            {NEC_BRAND.portalLinks.map((link) => (
              <li key={link.url}>
                <a href={link.url} target="_blank" rel="noreferrer">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="nec-footer-bottom">
        <div className="nec-container nec-footer-bottom-inner">
          <span>
            © {new Date().getFullYear()} {NEC_BRAND.institutionName},{" "}
            {NEC_BRAND.addressLine1}.
          </span>
          <span>
            {NEC_BRAND.affiliation} • IMS-Ready Campus Navigation Module
          </span>
        </div>
      </div>
    </footer>
  );
}
