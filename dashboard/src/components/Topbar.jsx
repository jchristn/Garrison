import { useTranslation } from 'react-i18next';
import { useAuth } from '../context/AuthContext';
import { useApp } from '../context/AppContext';
import { GITHUB_URL } from '../utils/constants';
import { roleText } from '../utils/principal';
import LanguageSelector from './LanguageSelector';
import CopyButton from './CopyButton';
import { tip } from './Tooltip';
import { MenuIcon, SunIcon, MoonIcon, GithubIcon, LogoutIcon, RefreshIcon } from './Icons';

/** Top bar: server, tenant, principal, role, health, and live status on the left; utilities on the right. */
export default function Topbar({ onToggleSidebar, health, live }) {
  const { t } = useTranslation();
  const { serverUrl, principal, theme, toggleTheme, logout } = useAuth();
  const { tenantId, setTenantId, tenants, isSystemAdmin } = useApp();
  const tenantName = principal?.tenantName && principal.tenantId === tenantId ? principal.tenantName : '';
  const healthState = health === true ? 'healthy' : health === false ? 'unhealthy' : 'unknown';

  return (
    <header className="dashboard-header" data-tour="topbar">
      <div className="topbar">
        <div className="topbar-left">
          <button type="button" className="icon-button" onClick={onToggleSidebar} aria-label={t('nav.collapseSidebar')} {...tip(t('tips.topbar.toggleSidebar'))}>
            <MenuIcon />
          </button>
          <span className="topbar-chip topbar-server" {...tip(t('tips.topbar.server', { url: serverUrl }))}>
            <span className={`health-dot ${healthState}`} role="img" aria-label={t(`topbar.health.${healthState}`)} {...tip(t(`tips.topbar.health.${healthState}`))} />
            <code className="topbar-truncate" dir="auto">{serverUrl}</code>
            <CopyButton value={serverUrl} title={t('topbar.copyServer')} tipText={t('tips.topbar.copyServer')} />
          </span>
          {isSystemAdmin && tenants.length > 0 ? (
            <label className="topbar-chip topbar-tenant" {...tip(t('tips.topbar.switchTenant'))}>
              <span className="text-muted">{t('topbar.tenant')}</span>
              <select dir="auto" value={tenantId} onChange={(e) => setTenantId(e.target.value)} aria-label={t('topbar.switchTenant')} {...tip(t('tips.topbar.switchTenant'))}>
                {tenants.map((tn) => (
                  <option key={tn.id} value={tn.id}>
                    {tn.name}
                  </option>
                ))}
              </select>
            </label>
          ) : (
            // UXP2-127: the tenant's name from the token details, with its ID in the tooltip.
            <span className="topbar-chip topbar-tenant-name" {...tip(tenantName ? t('tips.topbar.tenantNamed', { name: tenantName, tenant: tenantId }) : t('tips.topbar.tenant', { tenant: tenantId }))}>
              <span className="text-muted">{t('topbar.tenant')}</span>
              {tenantName ? <span className="topbar-truncate" dir="auto">{tenantName}</span> : <code className="topbar-truncate" dir="auto">{tenantId}</code>}
            </span>
          )}
          {principal?.principalName && (
            <span className="topbar-chip topbar-hide-narrow" {...tip(t('tips.topbar.principal', { name: principal.principalName }))}>
              <code className="topbar-truncate" dir="auto">{principal.principalName}</code>
            </span>
          )}
          <span className="topbar-chip role topbar-hide-mobile" {...tip(t('tips.topbar.role'))}>{roleText(t, principal)}</span>
          <span className={`topbar-chip live-chip ${live ? 'on' : ''}`} {...tip(t(live ? 'tips.topbar.liveOn' : 'tips.topbar.liveOff'))}>
            <RefreshIcon size={12} />
            <span className="topbar-hide-narrow">{live ? t('topbar.live') : t('topbar.polling')}</span>
          </span>
        </div>

        <div className="topbar-right">
          <LanguageSelector compact />
          <a className="icon-button topbar-hide-mobile" href={GITHUB_URL} target="_blank" rel="noopener noreferrer" aria-label={t('common.actions.openGithub')} {...tip(t('tips.topbar.github'))}>
            <GithubIcon />
          </a>
          <button
            type="button"
            className="icon-button"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? t('common.theme.switchToLight') : t('common.theme.switchToDark')}
            {...tip(t(theme === 'dark' ? 'tips.topbar.themeLight' : 'tips.topbar.themeDark'))}
            data-testid="theme-toggle"
          >
            {theme === 'dark' ? <SunIcon /> : <MoonIcon />}
          </button>
          <button type="button" className="icon-button" onClick={logout} aria-label={t('common.actions.logout')} {...tip(t('tips.topbar.logout'))} data-testid="logout">
            <LogoutIcon />
          </button>
        </div>
      </div>
    </header>
  );
}
