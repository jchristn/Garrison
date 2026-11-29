import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import FreezeModal from './FreezeModal';
import { tip } from './Tooltip';
import useCallerPermissions from '../hooks/useCallerPermissions';
import { freezeDenied } from '../utils/freezes';

/**
 * Freeze unit, where a unit is shown next to something that went wrong (UXP2-114): the trail's step drawer. Opens the
 * freeze confirmation for the unit and its subtree (target kind OrgUnit), so an operator does not have to find the
 * organization's board first. Disabled with the reason when the caller may not create freezes; run tokens never can.
 * `unit` is { id, name }.
 */
export default function FreezeUnitButton({ unit, testId = 'freeze-unit', onDone }) {
  const { t } = useTranslation();
  const permissions = useCallerPermissions();
  const [open, setOpen] = useState(false);
  if (!unit?.id) return null;
  const denied = freezeDenied(t, permissions, 'Create');
  return (
    <>
      <button type="button" className="button-danger button-sm" aria-disabled={denied ? 'true' : undefined} onClick={() => !denied && setOpen(true)} data-testid={testId} {...tip(denied || t('tips.freezes.actions.freezeUnit'))}>
        {t('freezes.actions.freezeUnit')}
      </button>
      {open && (
        <FreezeModal
          targetKind="OrgUnit"
          targetId={unit.id}
          targetName={unit.name || unit.id}
          onClose={() => setOpen(false)}
          onDone={(freeze) => {
            setOpen(false);
            onDone?.(freeze);
          }}
        />
      )}
    </>
  );
}
