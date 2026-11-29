import { Badge } from './StatusBadge';
import { messageStatusTone, messageUrgencyTone } from '../utils/constants';
import { enumLabel } from '../utils/enums';
import { enumTip } from '../utils/tips';

/** Message status pill: Queued, Delivered, Acknowledged, Expired, or Rejected. */
export function MessageStatusBadge({ status, t }) {
  if (!status) return '-';
  return (
    <Badge tone={messageStatusTone(status)} tip={enumTip(t, 'messageStatus', status)}>
      {enumLabel(t, 'messageStatus', status)}
    </Badge>
  );
}

/** Message urgency pill: Normal or Urgent. */
export function MessageUrgencyBadge({ urgency, t }) {
  if (!urgency) return '-';
  return (
    <Badge tone={messageUrgencyTone(urgency)} tip={enumTip(t, 'messageUrgency', urgency)}>
      {enumLabel(t, 'messageUrgency', urgency)}
    </Badge>
  );
}

/** Why loop guards refused a message: HopLimit, LineRate, ThreadBudget, NoLine, or Frozen. */
export function MessageRejectionBadge({ reason, t }) {
  if (!reason) return '-';
  return (
    <Badge tone="danger" tip={enumTip(t, 'messageRejection', reason)}>
      {enumLabel(t, 'messageRejection', reason)}
    </Badge>
  );
}

/** The wait reasons the server records on a queued urgent message (UXP2-111). */
export const MESSAGE_WAIT_REASONS = ['KillSwitch', 'WakeLimit', 'KeeperInactive', 'RecipientMissing', 'CallerNotPermitted', 'Frozen', 'BudgetExhausted', 'NoActiveDeployment', 'AgentInactive', 'RunRefused', 'WakeFailed'];

/** A readable sentence for why a queued urgent message did not wake its recipient. */
export function messageWaitText(t, reason) {
  if (!reason) return '';
  return MESSAGE_WAIT_REASONS.includes(reason) ? t(`messages.wait.reasons.${reason}`) : t('messages.wait.unknown', { reason });
}

/** Why a queued urgent message waits: a short badge whose tooltip is the reason in words. Only for Queued messages. */
export function MessageWaitBadge({ message, t }) {
  if (!message || message.status !== 'Queued' || !message.waitReason) return null;
  const label = MESSAGE_WAIT_REASONS.includes(message.waitReason) ? t(`messages.wait.labels.${message.waitReason}`) : message.waitReason;
  return (
    <Badge tone="warning" tip={messageWaitText(t, message.waitReason)}>
      {t('messages.wait.badge', { reason: label })}
    </Badge>
  );
}
