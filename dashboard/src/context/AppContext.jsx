import { createContext, useContext, useState, useEffect, useCallback, useMemo } from 'react';
import { useAuth } from './AuthContext';
import { STORAGE_KEYS, TENANTS_CHANGED_EVENT } from '../utils/constants';

const AppContext = createContext(null);

/**
 * Application state beyond authentication: the active tenant (system administrators can switch), the tenant list
 * for the switcher, sidebar collapse, and setup wizard and tour visibility.
 */
export function AppProvider({ children }) {
  const { apiClient, principal } = useAuth();
  const [tenantOverride, setTenantOverride] = useState(() => localStorage.getItem(STORAGE_KEYS.tenant) || '');
  const [tenants, setTenants] = useState([]);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(() => localStorage.getItem(STORAGE_KEYS.sidebarCollapsed) === 'true');
  const [wizardOpen, setWizardOpen] = useState(false);
  const [tourOpen, setTourOpen] = useState(false);

  const isSystemAdmin = !!principal?.isAdmin;
  const tenantId = (isSystemAdmin && tenantOverride) || principal?.tenantId || tenantOverride || 'default';

  // The switcher's list is read on sign-in and again whenever the Tenants page adds, renames, or removes one (UXP2-128).
  useEffect(() => {
    if (!apiClient || !isSystemAdmin) return undefined;
    let live = true;
    const load = () =>
      apiClient
        .listTenants({ pageNumber: 1, pageSize: 1000 })
        .then((r) => live && setTenants(r.items || []))
        .catch(() => live && setTenants([]));
    load();
    window.addEventListener(TENANTS_CHANGED_EVENT, load);
    return () => {
      live = false;
      window.removeEventListener(TENANTS_CHANGED_EVENT, load);
    };
  }, [apiClient, isSystemAdmin]);

  const setTenantId = useCallback((id) => {
    setTenantOverride(id);
    if (id) localStorage.setItem(STORAGE_KEYS.tenant, id);
    else localStorage.removeItem(STORAGE_KEYS.tenant);
  }, []);

  const toggleSidebar = useCallback(() => {
    setSidebarCollapsed((v) => {
      localStorage.setItem(STORAGE_KEYS.sidebarCollapsed, String(!v));
      return !v;
    });
  }, []);

  const value = useMemo(
    () => ({
      tenantId,
      setTenantId,
      tenants,
      isSystemAdmin,
      sidebarCollapsed,
      toggleSidebar,
      wizardOpen,
      setWizardOpen,
      tourOpen,
      setTourOpen
    }),
    [tenantId, setTenantId, tenants, isSystemAdmin, sidebarCollapsed, toggleSidebar, wizardOpen, tourOpen]
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within an AppProvider');
  return context;
}

export default AppContext;
