import { createContext, useContext, useMemo, useState } from "react";
import { IMS_CONFIG } from "../config/appConfig";

/**
 * Decoupled context prepared for future integration into the
 * National Engineering College Institute Management System (IMS).
 * Navigation logic remains independent of authentication state.
 */
const ImsContext = createContext(null);

export function ImsProvider({ children, initialSession = null }) {
  const [session, setSession] = useState(
    initialSession || {
      mode: IMS_CONFIG.defaultMode,
      role: "visitor",
      displayName: "Campus Guest",
      isAuthenticated: false,
      authToken: null,
    }
  );

  const updateRole = (role) => {
    if (!IMS_CONFIG.supportedRoles.includes(role)) {
      return;
    }
    const labelMap = {
      visitor: "Campus Guest",
      student: "NEC Student",
      faculty: "NEC Faculty",
      staff: "NEC Staff",
    };
    setSession((prev) => ({
      ...prev,
      role,
      displayName: labelMap[role] || "Campus User",
    }));
  };

  const value = useMemo(
    () => ({
      session,
      setSession,
      updateRole,
      supportedRoles: IMS_CONFIG.supportedRoles,
      moduleId: IMS_CONFIG.moduleId,
    }),
    [session]
  );

  return <ImsContext.Provider value={value}>{children}</ImsContext.Provider>;
}

export function useImsContext() {
  const ctx = useContext(ImsContext);
  if (!ctx) {
    throw new Error("useImsContext must be used inside an ImsProvider");
  }
  return ctx;
}
