import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import PageHeader from './PageHeader';
import Explainer from './Explainer';
import StudioLink from './studio/StudioLink';
import { OrganizationStatusBadge } from './OrganizationBadges';
import { EmptyState, ErrorBanner, LoadingState } from './States';
import { useAuth } from '../context/AuthContext';
import { useApp } from '../context/AppContext';
import { pathFor } from '../config/navConfig';
import { errorMessage } from '../utils/errors';

/**
 * The organization picker of the Board and Performance tabs (UXP2-217): one way to choose an organization on both, a
 * list of the tenant's organizations, each a link with its status. `page` is the page each link opens ('board' or
 * 'performance'); `prefix` is the catalog prefix of the page's own title, subtitle, and empty state ('board' or
 * 'performance', with picker.title, picker.emptyTitle, and picker.emptyBody under it); `explainer` is the page's
 * explainer topic. Test IDs start with `<page>-picker`. A refused list shows only the error (UT-05).
 */
export default function OrganizationPicker({ page, prefix, explainer }) {
  const { t } = useTranslation();
  const { apiClient } = useAuth();
  const { tenantId } = useApp();
  const [orgs, setOrgs] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!apiClient?.listOrganizations) return undefined;
    let active = true;
    apiClient
      .listOrganizations(tenantId, { pageNumber: 1, pageSize: 1000 })
      .then((r) => active && setOrgs(r?.items || []))
      .catch((e) => {
        if (!active) return;
        setError(e);
        setOrgs([]);
      });
    return () => {
      active = false;
    };
  }, [apiClient, tenantId]);

  const id = `${page}-picker`;
  return (
    <div data-testid={id}>
      <PageHeader title={t(`${prefix}.title`)} subtitle={t(`${prefix}.subtitle`)} />
      {explainer && <Explainer topic={explainer} />}
      {error && <ErrorBanner message={errorMessage(t, error)} />}
      {error ? null : orgs === null ? (
        <LoadingState />
      ) : orgs.length === 0 ? (
        <EmptyState
          title={t(`${prefix}.picker.emptyTitle`)}
          body={t(`${prefix}.picker.emptyBody`)}
          action={
            <StudioLink to={pathFor('organizations')} className="button button-primary" testId={`${id}-organizations`} tipText={t('tips.board.picker.organizations')}>
              {t('board.picker.organizations')}
            </StudioLink>
          }
        />
      ) : (
        <section className="panel" aria-labelledby={`${id}-title`}>
          <h2 id={`${id}-title`} className="form-section-title">
            {t(`${prefix}.picker.title`)}
          </h2>
          <p className="field-hint">{t('components.organizationPicker.hint')}</p>
          <ul className="plain-list board-picker-list">
            {orgs.map((o) => (
              <li key={o.id}>
                <StudioLink to={pathFor(page, o.id)} testId={`${id}-link-${o.id}`} tipText={t(`tips.${prefix}.picker.open`)}>
                  {o.name}
                </StudioLink>{' '}
                <OrganizationStatusBadge status={o.status} t={t} />
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
