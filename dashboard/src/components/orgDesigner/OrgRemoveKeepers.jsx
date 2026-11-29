import { useId } from 'react';
import { useTranslation } from 'react-i18next';
import { tip } from '../Tooltip';
import { MandateStatusBadge } from '../KeeperBadges';

/**
 * What a Remove unit confirmation says about keepers (UXP2-123): the keepers the unit's people carry, that an active
 * one keeps waking after the unit is gone, outside the organization's budgets, freezes, and chain of command, and a
 * checkbox to pause the active ones along with the removal. keepers: [{ id, name, status }]. pause and
 * onPauseChange(bool) hold the choice. pauseDenied: why pausing is not possible (the box is then off and says why),
 * or ''.
 */
export default function OrgRemoveKeepers({ keepers = [], pause = true, onPauseChange, pauseDenied = '' }) {
  const { t } = useTranslation();
  const id = useId();
  const active = keepers.filter((k) => k.status === 'Active');
  const reason = pauseDenied === 'unavailable' ? t('components.orgDesigner.removeKeepers.cannotPause') : pauseDenied;
  if (!keepers.length) return null;
  return (
    <div className="org-remove-keepers" data-testid="org-remove-keepers">
      <div className={active.length ? 'warning-banner' : 'info-banner'} role="status">
        {active.length ? t('components.orgDesigner.removeKeepers.warning', { count: active.length }) : t('components.orgDesigner.removeKeepers.inactive', { count: keepers.length })}
      </div>
      <ul className="org-keeper-names">
        {keepers.map((k) => (
          <li key={k.id} data-remove-keeper={k.id}>
            <strong>{k.name}</strong> {k.status ? <MandateStatusBadge status={k.status} t={t} /> : null}
          </li>
        ))}
      </ul>
      {active.length > 0 && (
        <div className="field field-checkbox">
          <input id={id} type="checkbox" checked={!pauseDenied && pause} disabled={!!pauseDenied} onChange={(e) => onPauseChange?.(e.target.checked)} data-testid="org-remove-pause-keepers" {...tip(reason || t('tips.orgDesigner.removeKeepers.pause'))} />
          <label htmlFor={id} {...tip(reason || t('tips.orgDesigner.removeKeepers.pause'))}>
            {t('components.orgDesigner.removeKeepers.pause', { count: active.length })}
          </label>
        </div>
      )}
      {active.length > 0 && reason && <p className="field-hint" data-testid="org-remove-pause-denied">{reason}</p>}
    </div>
  );
}
