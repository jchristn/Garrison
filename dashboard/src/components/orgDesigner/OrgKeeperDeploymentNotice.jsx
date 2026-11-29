import { useTranslation } from 'react-i18next';
import { tip } from '../Tooltip';
import { PlusIcon } from '../Icons';
import { deniedProps } from '../../utils/permissions';

/**
 * The top of the canvas keeper form (UXP2-102). When the chosen agent has no active deployment, a keeper has nothing to
 * tick on, so this says so and offers New deployment, which opens the deployment form for the agent and comes back to
 * the keeper form with what was typed and the new deployment chosen. When the form holds an earlier draft, it says so
 * and offers Start over. data: the form as typed. options: the form's pick lists ({ deployments }); before they load
 * nothing about deployments is said. createDenied: why New deployment is off ('' when it is on).
 */
export default function OrgKeeperDeploymentNotice({ agentName, data, options, restored = false, createDenied = '', onCreate, onStartOver }) {
  const { t } = useTranslation();
  const loaded = Array.isArray(options?.deployments);
  const none = loaded && !options.deployments.some((x) => x.agentId === data?.agentId);
  const reason = createDenied === 'unavailable' ? t('components.orgDesigner.keepers.noDeploymentElsewhere') : createDenied;
  if (!none && !restored) return null;
  return (
    <div className="flex-col gap-sm org-keeper-notice">
      {none && (
        <div className="warning-banner" role="status" data-testid="org-keeper-no-deployment">
          <span>{t('components.orgDesigner.keepers.noDeployment', { name: agentName })}</span>
          <button type="button" className="button-secondary button-sm" onClick={() => !reason && onCreate?.()} data-testid="org-keeper-new-deployment" {...deniedProps(reason)} {...tip(reason || t('tips.orgDesigner.keepers.newDeployment'))}>
            <PlusIcon size={14} /> {t('components.orgDesigner.keepers.newDeployment')}
          </button>
        </div>
      )}
      {none && reason && <p className="field-hint">{reason}</p>}
      {restored && (
        <div className="info-banner" role="status" data-testid="org-keeper-restored">
          <span>{t('components.orgDesigner.keepers.restored')}</span>
          <button type="button" className="button-ghost button-sm" onClick={() => onStartOver?.()} data-testid="org-keeper-start-over" {...tip(t('tips.orgDesigner.keepers.startOver'))}>
            {t('components.orgDesigner.keepers.startOver')}
          </button>
        </div>
      )}
    </div>
  );
}
