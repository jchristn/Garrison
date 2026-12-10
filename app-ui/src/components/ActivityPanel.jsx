import { useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { tip } from './Tooltip.jsx';
import { CloseIcon } from './Icons.jsx';
import CopyButton from './CopyButton.jsx';
import { actionLabel } from './ActivityLog.jsx';
import { readable } from '../utils/activity.js';
import { CATEGORIES, formatDuration, hostOf, touched, turnTimeline } from '../utils/timeline.js';
import { errorText } from '../utils/errors.js';

// The Activity panel: everything the agent did in this conversation, turn by turn, laid out in time. The summary at
// the top counts the steps by kind and lists what the agent touched (web hosts, MCP servers, other agents, files).
// Each turn has a strip showing tool time against model time, then one row per step with a bar placed where the step
// ran in the turn; a row opens to show the request and the response, each with a copy button. The newest turn comes
// first and starts open. Needs the app's operator detail (showOperatorDetail), which is what sends the tool events.

function percent(part, whole) {
  if (!whole || part === null || part === undefined) return 0;
  return Math.min(100, Math.max(0, (part / whole) * 100));
}

function Bar({ step, total }) {
  const left = percent(step.offsetMs, total);
  const width = step.durationMs ? Math.max(percent(step.durationMs, total), 0.6) : 0;
  if (step.offsetMs === null || step.offsetMs === undefined) return <span className="act-track" aria-hidden="true" />;
  return (
    <span className="act-track" aria-hidden="true">
      {width ? <span className={`act-bar cat-${step.category || step.kind}${step.status === 'running' ? ' is-running' : ''}`} style={{ insetInlineStart: `${left}%`, width: `${Math.min(width, 100 - left)}%` }} /> : <span className={`act-tick cat-${step.category || step.kind}`} style={{ insetInlineStart: `${left}%` }} />}
    </span>
  );
}

function Strip({ timeline }) {
  const total = timeline.durationMs;
  return (
    <span className="act-strip" aria-hidden="true">
      {timeline.steps
        .filter((s) => s.kind === 'tool' && s.offsetMs !== null)
        .map((s) => (
          <span key={s.key} className={`act-seg cat-${s.category}`} style={{ insetInlineStart: `${percent(s.offsetMs, total)}%`, width: `${Math.max(percent(s.durationMs || 0, total), 0.5)}%` }} />
        ))}
    </span>
  );
}

function IoBlock({ label, text, empty, copyLabel, copyTip, testId }) {
  const shown = text ? readable(text) : '';
  return (
    <div className="act-io">
      <div className="act-io-head">
        <span className="act-io-label">{label}</span>
        {shown ? <CopyButton text={shown} label={copyLabel} tipText={copyTip} testId={testId} /> : null}
      </div>
      {shown ? <pre className="act-pre">{shown}</pre> : <p className="act-empty">{empty}</p>}
    </div>
  );
}

function StepRow({ step, total, lng }) {
  const { t } = useTranslation();
  if (step.kind === 'thinking') {
    return (
      <li className="act-step act-thinking">
        <details>
          <summary {...tip(t('tips.activityThinking'))}>
            <span className="act-dot cat-thinking" aria-hidden="true" />
            <span className="act-main">
              <span className="act-label">{t('activityPanel.categories.thinking')}</span>
              <span className="act-target act-muted">{step.text.split('\n').find((l) => l.trim()) || ''}</span>
            </span>
            <span className="act-time act-muted">{step.offsetMs !== null ? `+${formatDuration(step.offsetMs, lng)}` : ''}</span>
            <Bar step={step} total={total} />
          </summary>
          <p className="act-thinking-text">{step.text}</p>
        </details>
      </li>
    );
  }
  if (step.kind === 'note') {
    return (
      <li className={`act-step act-note note-${step.eventType}`}>
        <span className="act-note-text">
          <strong>{t(`detailTypes.${step.eventType}`, { defaultValue: step.eventType })}</strong> {step.text}
        </span>
      </li>
    );
  }
  const statusText = step.status === 'running' ? t('activityPanel.running') : step.status === 'failed' ? t('activityPanel.failed') : t('activityPanel.ok');
  const label = step.category === 'agent' ? actionLabel(t, step.action) : t(`activityPanel.categories.${step.category}`);
  const host = step.category === 'web' && step.target && /^https?:/i.test(step.target) ? hostOf(step.target) : null;
  return (
    <li className={`act-step act-tool cat-${step.category} status-${step.status}`} data-testid="activity-panel-step" data-category={step.category} data-status={step.status}>
      <details>
        <summary {...tip(t('tips.activityPanelStep'))}>
          <span className={`act-dot cat-${step.category}${step.status === 'running' ? ' is-running' : ''}${step.status === 'failed' ? ' is-failed' : ''}`} role="img" aria-label={statusText} />
          <span className="act-main">
            <span className="act-label">
              {label}
              {step.category !== 'agent' ? <span className="act-tool-name">{step.tool}</span> : null}
              {host ? <span className="act-chip">{host}</span> : null}
            </span>
            {step.target && step.category !== 'agent' ? <span className={`act-target${step.category === 'shell' || step.category === 'file' ? ' is-mono' : ''}`}>{step.target}</span> : null}
          </span>
          <span className="act-time">{step.durationMs !== null ? formatDuration(step.durationMs, lng) : <span className="act-muted">{t('activityPanel.untimed')}</span>}</span>
          <Bar step={step} total={total} />
        </summary>
        <div className="act-detail">
          <dl className="act-facts">
            <div>
              <dt>{t('activityPanel.status')}</dt>
              <dd className={`act-status status-${step.status}`}>{statusText}</dd>
            </div>
            <div>
              <dt>{t('activityPanel.started')}</dt>
              <dd>{step.offsetMs !== null ? `+${formatDuration(step.offsetMs, lng)}` : '-'}</dd>
            </div>
            <div>
              <dt>{t('activityPanel.duration')}</dt>
              <dd>{step.durationMs !== null ? formatDuration(step.durationMs, lng) : t('activityPanel.untimed')}</dd>
            </div>
            <div>
              <dt>{t('activityPanel.tool')}</dt>
              <dd className="is-mono">{step.name}</dd>
            </div>
          </dl>
          <IoBlock label={t('activityPanel.request')} text={step.input} empty={t('activityPanel.noRequest')} copyLabel={t('activityPanel.copyRequest')} copyTip={t('tips.copyRequest')} testId="activity-copy-request" />
          <IoBlock label={t('activityPanel.response')} text={step.output} empty={step.status === 'running' ? t('activity.waiting') : t('activityPanel.noResponse')} copyLabel={t('activityPanel.copyResponse')} copyTip={t('tips.copyResponse')} testId="activity-copy-response" />
        </div>
      </details>
    </li>
  );
}

function Axis({ total, lng }) {
  if (!total) return null;
  return (
    <div className="act-axis" aria-hidden="true">
      {[0, 0.25, 0.5, 0.75, 1].map((f) => (
        <span key={f} style={{ insetInlineStart: `${f * 100}%` }}>
          {f === 0 ? '0' : formatDuration(total * f, lng)}
        </span>
      ))}
    </div>
  );
}

function TurnSection({ entry, number, open, lng }) {
  const { t } = useTranslation();
  const { turn, timeline, loading, error } = entry;
  const tools = timeline.steps.filter((s) => s.kind === 'tool').length;
  const total = timeline.durationMs;
  return (
    <li className="act-turn" data-testid="activity-turn" data-run-id={turn.runId}>
      <details open={open}>
        <summary className="act-turn-summary" {...tip(t('tips.activityTurn'))}>
          <span className="act-turn-head">
            <span className="act-turn-number">{t('activityPanel.turn', { number })}</span>
            <span className="act-turn-message" dir="auto">
              {String(turn.message || '').split('\n').find((l) => l.trim()) || ''}
            </span>
            <span className="act-turn-meta">
              {timeline.running ? <span className="act-live">{t('activityPanel.running')}</span> : null}
              <span>{t('activityPanel.toolCount', { count: tools })}</span>
              {total !== null ? <span>{formatDuration(total, lng)}</span> : null}
            </span>
          </span>
          {total ? <Strip timeline={timeline} /> : null}
        </summary>
        {loading ? <p className="act-empty">{t('activityPanel.loading')}</p> : null}
        {error ? (
          <p className="notice notice-error small" role="alert">
            {t('activityPanel.loadError')} {errorText(t, error)}
          </p>
        ) : null}
        {!loading && !timeline.steps.length ? <p className="act-empty">{t('activityPanel.noSteps')}</p> : null}
        {timeline.steps.length ? (
          <div className="act-turn-body">
            <div className="act-split">
              <span>
                <span className="act-swatch is-tool" aria-hidden="true" />
                {t('activityPanel.toolTime', { duration: formatDuration(timeline.toolMs, lng) })}
              </span>
              {timeline.modelMs !== null ? (
                <span>
                  <span className="act-swatch is-model" aria-hidden="true" />
                  {t('activityPanel.modelTime', { duration: formatDuration(timeline.modelMs, lng) })}
                </span>
              ) : null}
            </div>
            <Axis total={total} lng={lng} />
            <ol className="act-steps">
              {timeline.steps.map((s) => (
                <StepRow key={s.key} step={s} total={total} lng={lng} />
              ))}
            </ol>
          </div>
        ) : null}
      </details>
    </li>
  );
}

export default function ActivityPanel({ conversationId, entries, onClose, now }) {
  const { t, i18n } = useTranslation();
  const lng = i18n.language;
  const built = useMemo(() => entries.map((e) => ({ ...e, timeline: turnTimeline(e.turn, e.details, now) })), [entries, now]);
  const timelines = built.map((e) => e.timeline);
  const seen = touched(timelines);
  const counts = Object.fromEntries(CATEGORIES.map((c) => [c, timelines.reduce((n, tl) => n + tl.counts[c], 0)]));
  const steps = CATEGORIES.reduce((n, c) => n + counts[c], 0);
  const toolMs = timelines.reduce((n, tl) => n + tl.toolMs, 0);
  const totalMs = timelines.reduce((n, tl) => n + (tl.durationMs || 0), 0);
  const chips = [
    ...seen.hosts.map((h) => ['web', h]),
    ...seen.servers.map((s) => ['mcp', s]),
    ...seen.agents.map((a) => ['agent', a])
  ];

  return (
    <aside className="activity-panel" aria-labelledby="activity-panel-title" data-testid="activity-panel">
      <div className="file-panel-header">
        <h2 id="activity-panel-title">{t('activityPanel.title')}</h2>
        <button type="button" className="icon-button small" onClick={onClose} aria-label={t('activityPanel.close')} {...tip(t('tips.closeActivity'))}>
          <CloseIcon />
        </button>
      </div>
      {!conversationId ? <p className="empty-text">{t('activityPanel.noConversation')}</p> : null}
      {conversationId && built.length ? (
        <section className="act-summary" aria-label={t('activityPanel.summary')}>
          <dl className="act-stats">
            <div>
              <dt>{t('activityPanel.turns')}</dt>
              <dd>{new Intl.NumberFormat(lng).format(built.length)}</dd>
            </div>
            <div>
              <dt>{t('activityPanel.steps')}</dt>
              <dd>{new Intl.NumberFormat(lng).format(steps)}</dd>
            </div>
            <div>
              <dt>{t('activityPanel.inTools')}</dt>
              <dd>{formatDuration(toolMs, lng) || '0'}</dd>
            </div>
            <div>
              <dt>{t('activityPanel.total')}</dt>
              <dd>{formatDuration(totalMs, lng) || '0'}</dd>
            </div>
          </dl>
          {steps ? (
            <ul className="act-cats">
              {CATEGORIES.filter((c) => counts[c]).map((c) => (
                <li key={c} className="act-cat">
                  <span className={`act-dot cat-${c}`} aria-hidden="true" />
                  {t(`activityPanel.categories.${c}`)}
                  <span className="act-cat-count">{counts[c]}</span>
                </li>
              ))}
            </ul>
          ) : null}
          {chips.length || seen.commands || seen.files.length ? (
            <div className="act-touched">
              <span className="act-touched-label">{t('activityPanel.touched')}</span>
              <ul className="act-chips">
                {chips.map(([c, v]) => (
                  <li key={`${c}-${v}`} className={`act-chip cat-${c}`}>
                    {v}
                  </li>
                ))}
                {seen.files.length ? <li className="act-chip cat-file">{t('activityPanel.fileCount', { count: seen.files.length })}</li> : null}
                {seen.commands ? <li className="act-chip cat-shell">{t('activityPanel.commandCount', { count: seen.commands })}</li> : null}
              </ul>
            </div>
          ) : null}
        </section>
      ) : null}
      {conversationId && !built.length ? <p className="empty-text">{t('activityPanel.empty')}</p> : null}
      <ol className="act-turns">
        {built
          .map((e, i) => ({ e, number: i + 1 }))
          .reverse()
          .map(({ e, number }, i) => (
            <TurnSection key={e.turn.runId || number} entry={e} number={number} open={i === 0} lng={lng} />
          ))}
      </ol>
    </aside>
  );
}
