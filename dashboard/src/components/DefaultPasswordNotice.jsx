import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { pathFor } from '../config/navConfig';
import { STORAGE_KEYS } from '../utils/constants';
import { readUserFlag, writeUserFlag } from '../utils/tours';
import { tip } from './Tooltip';

/**
 * UXP2-016: while the signed-in user's password is still the default the documentation publishes, Home asks them to
 * change it. The server says so in `GET /v1.0/token/details` (`passwordIsDefault`), never with the password or its hash.
 * "Not now" hides the notice for this person in this browser; it does not come back once the password is changed,
 * since the server then answers false. An administrator gets a link to their own row on Users; anyone else is told to
 * ask one.
 */
export default function DefaultPasswordNotice() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { principal } = useAuth();
  const ownTenant = principal?.tenantId || '';
  const [dismissed, setDismissed] = useState(() => readUserFlag(STORAGE_KEYS.defaultPasswordDismissed, principal, ownTenant));
  if (!principal?.passwordIsDefault || dismissed) return null;
  const canChange = !!(principal.isAdmin || principal.isTenantAdmin);

  const dismiss = () => {
    writeUserFlag(STORAGE_KEYS.defaultPasswordDismissed, principal, ownTenant, true);
    setDismissed(true);
  };

  return (
    <section className="callout warning-callout" role="status" aria-labelledby="default-password-title" data-testid="default-password-notice">
      <div>
        <strong id="default-password-title">{t('views.home.defaultPassword.title')}</strong>
        <p className="text-muted">{canChange ? t('views.home.defaultPassword.body') : t('views.home.defaultPassword.bodyAsk')}</p>
      </div>
      <div className="flex gap-sm flex-wrap">
        <button type="button" className="button-ghost" onClick={dismiss} data-testid="default-password-dismiss" {...tip(t('tips.views.home.defaultPassword.dismiss'))}>
          {t('views.home.defaultPassword.dismiss')}
        </button>
        {canChange && (
          <button type="button" className="button-primary" onClick={() => navigate(pathFor('users', null, { search: principal.email || principal.principalName || '' }))} data-testid="default-password-change" {...tip(t('tips.views.home.defaultPassword.change'))}>
            {t('views.home.defaultPassword.change')}
          </button>
        )}
      </div>
    </section>
  );
}
