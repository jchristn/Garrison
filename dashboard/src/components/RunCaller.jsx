import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { tip } from './Tooltip';
import { pathFor } from '../config/navConfig';
import { callerOf } from '../utils/runCaller';
import { senderText, threadPath } from '../utils/messages';

/** A link that navigates in place and does not also open the table row it sits in. */
function CallerLink({ to, tipText, testId, children }) {
  const navigate = useNavigate();
  return (
    <a
      href={to}
      data-testid={testId}
      {...tip(tipText)}
      onClick={(e) => {
        e.stopPropagation();
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
        e.preventDefault();
        navigate(to);
      }}
    >
      {children}
    </a>
  );
}

/**
 * Who started a run, readable and followable (UXP1-S001, UXP1-S004, UXP2-202). Garrison names the caller of a run it
 * starts itself with a kind and an identifier (`keeper:<name>`, `eval:<evr_...>`, `shadow:<shd_...>`,
 * `trigger:<name>`, `escalation:<esc_...>`, `message:<amg_...>`); this shows "Keeper first-keeper", "Eval run
 * docs-helper-checks v1", and so on, linking to the record, with the raw caller in the tooltip. Anyone else is shown by
 * name. Optional lookups: `keeperName` (the keeper's name when the caller names it differently), `evalRunLabel` (the eval
 * run's set and version), `message` (the waking message, for its thread and sender).
 */
export default function RunCaller({ run, keeperName = null, evalRunLabel = null, message = null }) {
  const { t } = useTranslation();
  const caller = callerOf(run);
  if (!caller) return '-';
  const raw = caller.raw;
  switch (caller.kind) {
    case 'message':
      if (!message) return <span {...tip(t('tips.resources.runs.callerMessage', { id: caller.id }))}>{t('resources.runs.callerMessage')}</span>;
      return (
        <CallerLink to={threadPath(message)} testId="run-caller-message-link" tipText={t('tips.links.openThread')}>
          {senderText(message) ? t('links.messageFrom', { sender: senderText(message) }) : t('resources.runs.callerMessage')}
        </CallerLink>
      );
    case 'keeper':
      return (
        <CallerLink to={run.mandateId ? pathFor('keepers', run.mandateId) : pathFor('keepers', null, { search: caller.id })} testId="run-caller-keeper-link" tipText={t('tips.runCaller.keeper', { caller: raw })}>
          {t('runCaller.keeper', { name: keeperName || caller.id })}
        </CallerLink>
      );
    case 'eval':
      return (
        <CallerLink to={pathFor('evalRuns', run.evalRunId || caller.id)} testId="run-caller-eval-link" tipText={t('tips.runCaller.eval', { caller: raw })}>
          {evalRunLabel ? t('runCaller.evalNamed', { name: evalRunLabel }) : t('runCaller.eval')}
        </CallerLink>
      );
    case 'shadow':
      return (
        <CallerLink to={pathFor('shadowTrials', run.shadowTrialId || caller.id)} testId="run-caller-shadow-link" tipText={t('tips.runCaller.shadow', { caller: raw })}>
          {t('runCaller.shadow')}
        </CallerLink>
      );
    case 'trigger':
      return (
        <CallerLink to={pathFor('triggers', null, { search: caller.id })} testId="run-caller-trigger-link" tipText={t('tips.runCaller.trigger', { caller: raw })}>
          {t('runCaller.trigger', { name: caller.id })}
        </CallerLink>
      );
    case 'escalation':
      return (
        <CallerLink to={pathFor('escalations', caller.id)} testId="run-caller-escalation-link" tipText={t('tips.runCaller.escalation', { caller: raw })}>
          {t('runCaller.escalation')}
        </CallerLink>
      );
    default:
      return <span>{raw}</span>;
  }
}
