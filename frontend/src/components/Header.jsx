import { useState } from "react";
import { NEC_BRAND } from "../config/appConfig";
import { useImsContext } from "../context/ImsContext";
import { CloseIcon, MenuIcon, PhoneIcon } from "./Icons";

const NAV_ITEMS = [
  { id: "home", label: "Home" },
  { id: "dashboard", label: "Voice Navigation" },
  { id: "directory", label: "Campus Directory" },
  { id: "guide", label: "User Guide" },
];

export function Header({ currentPage, onNavigate }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { session, updateRole, supportedRoles } = useImsContext();

  const handleNavClick = (pageId) => {
    onNavigate(pageId);
    setMobileMenuOpen(false);
  };

  return (
    <header className="nec-header">
      <div className="nec-topbar">
        <div className="nec-container nec-topbar-inner">
          <div className="nec-topbar-meta">
            <span>Est. {NEC_BRAND.establishedYear}</span>
            <span className="nec-sep">•</span>
            <span>{NEC_BRAND.statusLabel}</span>
            <span className="nec-sep">•</span>
            <span>{NEC_BRAND.approvals}</span>
          </div>
          <div className="nec-topbar-actions">
            <span className="nec-topbar-phone">
              <PhoneIcon size={13} />
              {NEC_BRAND.phone}
            </span>
            <label className="nec-role-select-wrap">
              <span className="sr-only">Campus Role</span>
              <select
                className="nec-role-select"
                value={session.role}
                onChange={(e) => updateRole(e.target.value)}
                aria-label="Select IMS profile role"
                title="Configurable role for future NEC IMS integration"
              >
                {supportedRoles.map((role) => (
                  <option key={role} value={role}>
                    Role: {role.charAt(0).toUpperCase() + role.slice(1)}
                  </option>
                ))}
              </select>
            </label>
          </div>
        </div>
      </div>

      <div className="nec-navbar-wrap">
        <div className="nec-container nec-navbar">
          <button
            type="button"
            className="nec-brand-btn"
            onClick={() => handleNavClick("home")}
            aria-label="Go to NEC Voice Navigation Home"
          >
            <img
              src={NEC_BRAND.logoUrl}
              alt={`${NEC_BRAND.institutionName} official logo`}
              className="nec-brand-logo"
            />
            <div className="nec-brand-divider" aria-hidden="true" />
            <div className="nec-brand-sub">
              <span className="nec-brand-module">Campus Voice Navigator</span>
              <span className="nec-brand-loc">{NEC_BRAND.addressLine1}</span>
            </div>
          </button>

          <nav className="nec-nav-desktop" aria-label="Main Navigation">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                className={`nec-nav-link ${
                  currentPage === item.id ? "active" : ""
                }`}
                onClick={() => handleNavClick(item.id)}
                aria-current={currentPage === item.id ? "page" : undefined}
              >
                {item.label}
              </button>
            ))}
          </nav>

          <button
            type="button"
            className="nec-mobile-toggle"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
          >
            {mobileMenuOpen ? <CloseIcon size={22} /> : <MenuIcon size={22} />}
          </button>
        </div>

        {mobileMenuOpen && (
          <nav className="nec-nav-mobile" aria-label="Mobile Navigation">
            <div className="nec-container nec-nav-mobile-inner">
              {NAV_ITEMS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  className={`nec-nav-mobile-link ${
                    currentPage === item.id ? "active" : ""
                  }`}
                  onClick={() => handleNavClick(item.id)}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}
