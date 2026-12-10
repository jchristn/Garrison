import { useEffect, useMemo, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { tip } from './Tooltip.jsx';
import { CloseIcon } from './Icons.jsx';
import CopyButton from './CopyButton.jsx';
import { actionLabel } from './ActivityLog.jsx';
import { readable } from '../utils/activity.js';
import { CATEGORIES, connections, formatDuration, hostOf, timeByCategory, touched, turnTimeline } from '../utils/timeline.js';
import { errorText } from '../utils/errors.js';

// The Activity panel: what the agent did in this conversation, drawn rather than listed.
//
//   Overview     a ring of where the time went (model time and each kind of tool), the headline numbers, and a map
//                of everything the agent reached: web hosts, MCP servers, other agents, files, and the shell, each
//                joined to the agent by a line as thick as its use.
//   Turns        a strip of turns to pick from, each with a bar scaled to its length.
//   Timeline     the picked turn as swimlanes, one lane per kind of tool, every call a bar where it ran.
//   Steps        the same calls in order along a rail, with the model's time between them marked on the rail. A step
//                opens to show its timing and the request and response, each with a copy button. Clicking a bar in
//                the timeline opens its step.
//
// Needs the app's operator detail (showOperatorDetail), which is what sends the tool events.

const RING_ORDER = ['model', ...CATEGORIES];
const MAX_NODES = 9;

function percent(part, whole) {
  if (!whole || part === null || part === undefined) return 0;
  return Math.min(100, Math.max(0, (part / whole) * 100));
}

function short(text, max) {
  const s = String(text || '');
  return s.length > max ? `${s.slice(0, max - 1)}…` : s;
}

function firstLine(text) {
  return String(text || '').split('\n').find((l) => l.trim()) || '';
}

/** A small icon for each kind of step. */
export function CatIcon({ category, size = 14 }) {
  const common = { width: size, height: size, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true, focusable: 'false' };
  switch (category) {
    case 'web':
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="9" />
          <path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" />
        </svg>
      );
    case 'shell':
      return (
        <svg {...common}>
          <path d="m5 7 5 5-5 5M12 17h7" />
        </svg>
      );
    case 'file':
      return (
        <svg {...common}>
          <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z" />
          <path d="M14 3v5h5M9 13h6M9 17h4" />
        </svg>
      );
    case 'agent':
      return (
        <svg {...common}>
          <rect x="5" y="8" width="14" height="11" rx="3" />
          <path d="M12 4v4M9.5 13h.01M14.5 13h.01" />
        </svg>
      );
    case 'mcp':
      return (
        <svg {...common}>
          <path d="M9 3v5M15 3v5M7 8h10v3a5 5 0 0 1-10 0zM12 16v5" />
        </svg>
      );
    case 'thinking':
    case 'model':
      return (
        <svg {...common}>
          <path d="M12 3l1.8 4.6L18.5 9l-4.7 1.4L12 15l-1.8-4.6L5.5 9l4.7-1.4zM18 15l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8z" />
        </svg>
      );
    default:
      return (
        <svg {...common}>
          <path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L4 17v3h3l5.3-5.3a4 4 0 0 0 5.4-5.4l-2.5 2.5-2.4-.6-.6-2.4z" />
        </svg>
      );
  }
}

/** The ring: the conversation's wall clock split into model time and time inside each kind of tool. */
function Ring({ parts, total, lng, label }) {
  const r = 46;
  const c = 2 * Math.PI * r;
  let offset = 0;
  const arcs = RING_ORDER.filter((k) => parts[k] > 0).map((k) => {
    const len = total ? (parts[k] / total) * c : 0;
    const arc = { k, len, offset };
    offset += len;
    return arc;
  });
  return (
    <svg className="act-ring" viewBox="0 0 120 120" role="img" aria-label={`${label}: ${formatDuration(total, lng) || '0'}`}>
      <defs>
        <pattern id="act-hatch" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <rect width="5" height="5" className="act-hatch-bg" />
          <line x1="0" y1="0" x2="0" y2="5" className="act-hatch-line" strokeWidth="2.5" />
        </pattern>
      </defs>
      <circle cx="60" cy="60" r={r} className="act-ring-track" strokeWidth="14" fill="none" />
      {arcs.map((a) => (
        <circle
          key={a.k}
          cx="60"
          cy="60"
          r={r}
          fill="none"
          strokeWidth="14"
          className={a.k === 'model' ? 'act-ring-model' : `act-ring-arc cat-${a.k}`}
          strokeDasharray={`${Math.max(a.len - (arcs.length > 1 ? 1.5 : 0), 0.5)} ${c}`}
          strokeDashoffset={-a.offset}
          transform="rotate(-90 60 60)"
        />
      ))}
      <text x="60" y="60" textAnchor="middle" className="act-ring-value">
        {formatDuration(total, lng) || '0'}
      </text>
      <text x="60" y="76" textAnchor="middle" className="act-ring-label">
        {label}
      </text>
    </svg>
  );
}

/** The map: the agent in the middle, everything it reached around it, lines as thick as the use. */
function ConnectionMap({ nodes, agentName, lng }) {
  const { t } = useTranslation();
  const shown = nodes.slice(0, nodes.length > MAX_NODES ? MAX_NODES - 1 : MAX_NODES);
  const rest = nodes.slice(shown.length);
  const all = rest.length ? [...shown, { key: 'more', category: 'other', label: t('activityPanel.moreNodes', { count: rest.length }), count: rest.reduce((n, x) => n + x.count, 0), ms: rest.reduce((n, x) => n + x.ms, 0), failed: 0, more: true }] : shown;
  if (!all.length) return null;
  const W = 440;
  const H = all.length <= 4 ? 180 : 240;
  const cx = W / 2;
  const cy = H / 2;
  const rx = 132;
  const ry = H / 2 - 34;
  const max = Math.max(...all.map((n) => n.count));
  const name = (n) => {
    if (n.more) return n.label;
    if (n.category === 'file') return t('activityPanel.categories.file');
    if (n.category === 'web' && !n.label) return t('activityPanel.categories.web');
    if (n.category === 'shell') return t('activityPanel.categories.shell');
    if (n.category === 'other') return t('activityPanel.categories.other');
    return n.label;
  };
  const hub = agentName || t('activityPanel.agentNode');
  return (
    <svg className="act-map" viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`${t('activityPanel.connections')}: ${all.map((n) => `${name(n)} (${n.count})`).join(', ')}`}>
      {all.map((n, i) => {
        const angle = -Math.PI / 2 + (i * 2 * Math.PI) / all.length + (all.length % 2 === 0 ? Math.PI / all.length : 0);
        const x = cx + rx * Math.cos(angle);
        const y = cy + ry * Math.sin(angle);
        const bend = 16 * (i % 2 === 0 ? 1 : -1);
        const mx = (cx + x) / 2 - bend * Math.sin(angle);
        const my = (cy + y) / 2 + bend * Math.cos(angle);
        const weight = 1.2 + (4 * n.count) / max;
        const nodeR = 10 + (5 * n.count) / max;
        const side = Math.abs(x - cx) < 24 ? 'middle' : x > cx ? 'start' : 'end';
        const lx = side === 'middle' ? x : side === 'start' ? x + nodeR + 6 : x - nodeR - 6;
        const ly = side === 'middle' ? (y < cy ? y - nodeR - 17 : y + nodeR + 13) : y - 1;
        const detail = `${new Intl.NumberFormat(lng).format(n.count)}×${n.ms ? ` · ${formatDuration(n.ms, lng)}` : ''}`;
        return (
          <g key={n.key} className={`act-map-node cat-${n.category}${n.failed ? ' has-failed' : ''}`}>
            <path d={`M${cx},${cy} Q${mx},${my} ${x},${y}`} className="act-map-edge" strokeWidth={weight} fill="none" />
            <circle cx={x} cy={y} r={nodeR} className="act-map-dot" />
            <g transform={`translate(${x - 7}, ${y - 7})`} className="act-map-icon">
              <CatIcon category={n.more ? 'other' : n.category} />
            </g>
            <text x={lx} y={ly} textAnchor={side} className="act-map-label">
              {short(name(n), 22)}
            </text>
            <text x={lx} y={ly + 12} textAnchor={side} className="act-map-detail">
              {detail}
            </text>
          </g>
        );
      })}
      <circle cx={cx} cy={cy} r="25" className="act-map-hub-glow" />
      <circle cx={cx} cy={cy} r="19" className="act-map-hub" />
      <text x={cx} y={cy + 5} textAnchor="middle" className="act-map-hub-text">
        {String(hub).trim().charAt(0).toUpperCase() || 'A'}
      </text>
      <text x={cx} y={cy + 39} textAnchor="middle" className="act-map-hub-label">
        {short(hub, 24)}
      </text>
    </svg>
  );
}

function Overview({ timelines, turns, agentName, lng }) {
  const { t } = useTranslation();
  const parts = timeByCategory(timelines);
  const total = timelines.reduce((n, tl) => n + (tl.durationMs || 0), 0);
  const toolMs = timelines.reduce((n, tl) => n + tl.toolMs, 0);
  const counts = Object.fromEntries(CATEGORIES.map((c) => [c, timelines.reduce((n, tl) => n + tl.counts[c], 0)]));
  const steps = CATEGORIES.reduce((n, c) => n + counts[c], 0);
  const failed = timelines.reduce((n, tl) => n + tl.steps.filter((s) => s.kind === 'tool' && s.status === 'failed').length, 0);
  const nodes = connections(timelines);
  const seen = touched(timelines);
  const legend = RING_ORDER.filter((k) => (k === 'model' ? parts.model > 0 : counts[k] > 0));
  const num = (n) => new Intl.NumberFormat(lng).format(n);
  return (
    <section className="act-overview" aria-label={t('activityPanel.summary')}>
      <div className="act-hero">
        <Ring parts={parts} total={total} lng={lng} label={t('activityPanel.total')} />
        <div className="act-hero-side">
          {legend.length ? (
            <ul className="act-legend">
              {legend.map((k) => (
                <li key={k} className={k === 'model' ? 'is-model' : `cat-${k}`}>
                  <span className="act-legend-swatch" aria-hidden="true" />
                  <span className="act-legend-name">{k === 'model' ? t('activityPanel.modelLane') : t(`activityPanel.categories.${k}`)}</span>
                  <span className="act-legend-count">{k !== 'model' ? `${num(counts[k])}×` : ''}</span>
                  <span className="act-legend-time">{parts[k] ? formatDuration(parts[k], lng) : t('activityPanel.untimed')}</span>
                  <span className="act-legend-pct">{total && parts[k] ? `${Math.round(percent(parts[k], total))}%` : ''}</span>
                </li>
              ))}
            </ul>
          ) : null}
          {failed ? <p className="act-failed-note">{t('activityPanel.failedCount', { count: failed })}</p> : null}
        </div>
      </div>
      <dl className="act-stats">
        <div>
          <dt>{t('activityPanel.turns')}</dt>
          <dd>{num(turns)}</dd>
        </div>
        <div>
          <dt>{t('activityPanel.steps')}</dt>
          <dd>{num(steps)}</dd>
        </div>
        <div>
          <dt>{t('activityPanel.inTools')}</dt>
          <dd>{formatDuration(toolMs, lng) || '0'}</dd>
        </div>
        <div>
          <dt>{t('activityPanel.total')}</dt>
          <dd>{formatDuration(total, lng) || '0'}</dd>
        </div>
      </dl>
      {nodes.length ? (
        <figure className="act-map-wrap">
          <figcaption className="act-section-title">{t('activityPanel.connections')}</figcaption>
          <ConnectionMap nodes={nodes} agentName={agentName} lng={lng} />
          {seen.hosts.length || seen.files.length ? (
            <ul className="act-chips">
              {seen.hosts.map((h) => (
                <li key={`h-${h}`} className="act-chip cat-web">
                  {h}
                </li>
              ))}
              {seen.files.slice(0, 6).map((f) => (
                <li key={`f-${f}`} className="act-chip cat-file is-mono">
                  {short(f.split('/').pop(), 28)}
                </li>
              ))}
              {seen.files.length > 6 ? <li className="act-chip cat-file">{t('activityPanel.moreNodes', { count: seen.files.length - 6 })}</li> : null}
            </ul>
          ) : null}
        </figure>
      ) : null}
    </section>
  );
}

/**
 * The turn picker: a column chart of every turn that always fits the panel. Each column's height is the turn's length
 * against the longest turn, banded by where its time went (tool kinds in their colors, model time hatched). Previous
 * and next step through the turns.
 */
function TurnPicker({ built, selected, onSelect, lng }) {
  const { t } = useTranslation();
  const longest = Math.max(1, ...built.map((e) => e.timeline.durationMs || 0));
  const index = Math.max(0, built.findIndex((e) => e.turn.runId === selected));
  const current = built[index];
  const go = (i) => onSelect(built[Math.min(built.length - 1, Math.max(0, i))].turn.runId);
  const labels = built.length <= 16;
  return (
    <div className="act-turn-chart" role="group" aria-label={t('activityPanel.turns')}>
      <div className="act-turn-nav">
        <button type="button" className="icon-button small" onClick={() => go(index - 1)} disabled={index === 0} aria-label={t('activityPanel.previousTurn')} {...tip(t('tips.previousTurn'))} data-testid="activity-turn-previous">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="m15 6-6 6 6 6" />
          </svg>
        </button>
        <span className="act-turn-nav-label">
          <strong>{t('activityPanel.turnOf', { number: index + 1, count: built.length })}</strong>
          <span dir="auto">{firstLine(current.turn.message)}</span>
        </span>
        <button type="button" className="icon-button small" onClick={() => go(index + 1)} disabled={index === built.length - 1} aria-label={t('activityPanel.nextTurn')} {...tip(t('tips.nextTurn'))} data-testid="activity-turn-next">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="m9 6 6 6-6 6" />
          </svg>
        </button>
      </div>
      <div className="act-turn-cols">
        {built.map((e, i) => {
          const tl = e.timeline;
          const on = e.turn.runId === selected;
          const parts = timeByCategory([tl]);
          const whole = tl.durationMs || 0;
          const tools = tl.steps.filter((s) => s.kind === 'tool').length;
          const what = `${t('activityPanel.turn', { number: i + 1 })}: ${short(firstLine(e.turn.message), 80)} (${whole ? formatDuration(whole, lng) : '-'}, ${t('activityPanel.toolCount', { count: tools })})`;
          return (
            <button
              key={e.turn.runId || i}
              type="button"
              className={`act-turn-col${on ? ' is-selected' : ''}${tl.running ? ' is-running' : ''}`}
              aria-pressed={on}
              aria-label={what}
              onClick={() => onSelect(e.turn.runId)}
              data-testid="activity-turn"
              data-run-id={e.turn.runId}
              {...tip(`${what}. ${t('tips.activityTurnPick')}`)}
            >
              <span className="act-turn-col-bar" style={{ height: `${Math.max(10, percent(whole, longest))}%` }}>
                {CATEGORIES.filter((c) => parts[c] > 0).map((c) => (
                  <span key={c} className={`act-turn-col-band cat-${c}`} style={{ flexGrow: parts[c] }} />
                ))}
                <span className="act-turn-col-band is-model" style={{ flexGrow: Math.max(parts.model, whole ? 0 : 1) }} />
              </span>
              {labels ? <span className="act-turn-col-label">{i + 1}</span> : null}
            </button>
          );
        })}
      </div>
    </div>
  );
}

function stepTitle(t, step) {
  if (step.category === 'agent') return actionLabel(t, step.action);
  return t(`activityPanel.categories.${step.category}`);
}

/** Swimlanes: one lane per kind of tool used in the turn, each call a bar where it ran. */
function Lanes({ timeline, lng, onPick, openKey }) {
  const { t } = useTranslation();
  const total = timeline.durationMs;
  if (!total) return null;
  const tools = timeline.steps.filter((s) => s.kind === 'tool' && s.offsetMs !== null);
  const thinking = timeline.steps.filter((s) => s.kind === 'thinking' && s.offsetMs !== null);
  const lanes = CATEGORIES.filter((c) => tools.some((s) => s.category === c));
  const ticks = [0, 0.25, 0.5, 0.75, 1];
  const grid = ticks.map((f) => <span key={f} className="act-grid" style={{ insetInlineStart: `${f * 100}%` }} />);
  return (
    <div className="act-lanes" data-testid="activity-lanes">
      <div className="act-lane is-model">
        <span className="act-lane-label">
          <CatIcon category="model" size={12} />
          <span>{t('activityPanel.modelLane')}</span>
        </span>
        <span className="act-lane-track">
          {grid}
          {thinking.map((s) => (
            <span key={s.key} className="act-think-mark" style={{ insetInlineStart: `${percent(s.offsetMs, total)}%` }} />
          ))}
        </span>
      </div>
      {lanes.map((c) => (
        <div key={c} className={`act-lane cat-${c}`}>
          <span className="act-lane-label">
            <CatIcon category={c} size={12} />
            <span>{t(`activityPanel.categories.${c}`)}</span>
          </span>
          <span className="act-lane-track">
            {grid}
            {tools
              .filter((s) => s.category === c)
              .map((s) => {
                const left = percent(s.offsetMs, total);
                const width = s.durationMs ? Math.min(Math.max(percent(s.durationMs, total), 1.2), 100 - left) : 0;
                const what = `${stepTitle(t, s)}${s.target ? `: ${short(s.target, 90)}` : ''} (${s.durationMs !== null ? formatDuration(s.durationMs, lng) : t('activityPanel.untimed')})`;
                return (
                  <button
                    key={s.key}
                    type="button"
                    className={`act-lane-bar${width ? '' : ' is-point'}${s.status === 'running' ? ' is-running' : ''}${s.status === 'failed' ? ' is-failed' : ''}${openKey === s.key ? ' is-open' : ''}`}
                    style={width ? { insetInlineStart: `${left}%`, width: `${width}%` } : { insetInlineStart: `${left}%` }}
                    onClick={() => onPick(s.key)}
                    aria-label={what}
                    {...tip(`${what}. ${t('tips.activityBar')}`)}
                  />
                );
              })}
          </span>
        </div>
      ))}
      <div className="act-lane act-axis" aria-hidden="true">
        <span className="act-lane-label" />
        <span className="act-axis-track">
          {ticks.map((f) => (
            <span key={f} style={{ insetInlineStart: `${f * 100}%` }}>
              {f === 0 ? '0' : formatDuration(total * f, lng)}
            </span>
          ))}
        </span>
      </div>
    </div>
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

function StepRow({ step, total, lng, open, onToggle }) {
  const { t } = useTranslation();
  const ref = useRef(null);
  useEffect(() => {
    if (open && ref.current && ref.current.scrollIntoView) ref.current.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  }, [open]);
  if (step.kind === 'thinking') {
    return (
      <li className="act-step act-thinking cat-thinking">
        <span className="act-node" aria-hidden="true">
          <CatIcon category="thinking" size={11} />
        </span>
        <details>
          <summary {...tip(t('tips.activityThinking'))}>
            <span className="act-thinking-line">{firstLine(step.text)}</span>
          </summary>
          <p className="act-thinking-text">{step.text}</p>
        </details>
      </li>
    );
  }
  if (step.kind === 'note') {
    return (
      <li className={`act-step act-note note-${step.eventType}`}>
        <span className="act-node" aria-hidden="true">
          !
        </span>
        <span className="act-note-text">
          <strong>{t(`detailTypes.${step.eventType}`, { defaultValue: step.eventType })}</strong> {step.text}
        </span>
      </li>
    );
  }
  const statusText = step.status === 'running' ? t('activityPanel.running') : step.status === 'failed' ? t('activityPanel.failed') : t('activityPanel.ok');
  const host = step.category === 'web' && step.target && /^https?:/i.test(step.target) ? hostOf(step.target) : null;
  const left = percent(step.offsetMs, total);
  const width = step.durationMs ? Math.min(Math.max(percent(step.durationMs, total), 1), 100 - left) : 0;
  return (
    <li ref={ref} className={`act-step act-tool cat-${step.category} status-${step.status}`} data-testid="activity-panel-step" data-category={step.category} data-status={step.status}>
      <span className={`act-node${step.status === 'running' ? ' is-running' : ''}`} role="img" aria-label={statusText}>
        <CatIcon category={step.category} size={12} />
      </span>
      <details open={open} onToggle={(e) => onToggle(step.key, e.currentTarget.open)}>
        <summary {...tip(t('tips.activityPanelStep'))}>
          <span className="act-step-head">
            <span className="act-step-title">{stepTitle(t, step)}</span>
            {step.category !== 'agent' ? <span className="act-tool-name">{step.tool}</span> : null}
            {host ? <span className="act-chip cat-web">{host}</span> : null}
            {step.status === 'failed' ? <span className="act-badge-failed">{statusText}</span> : null}
            <span className={`act-pill${step.durationMs === null ? ' is-untimed' : ''}`}>{step.durationMs !== null ? formatDuration(step.durationMs, lng) : t('activityPanel.untimed')}</span>
          </span>
          {step.target && step.category !== 'agent' ? <span className={`act-target${step.category === 'shell' || step.category === 'file' ? ' is-mono' : ''}`}>{step.target}</span> : null}
          {step.offsetMs !== null && total ? (
            <span className="act-mini" aria-hidden="true">
              {width ? <span className="act-mini-bar" style={{ insetInlineStart: `${left}%`, width: `${width}%` }} /> : <span className="act-mini-point" style={{ insetInlineStart: `${left}%` }} />}
            </span>
          ) : null}
        </summary>
        <div className="act-detail">
          <ul className="act-facts">
            <li>
              <span>{t('activityPanel.status')}</span>
              <strong className={`act-status status-${step.status}`}>{statusText}</strong>
            </li>
            <li>
              <span>{t('activityPanel.started')}</span>
              <strong>{step.offsetMs !== null ? `+${formatDuration(step.offsetMs, lng)}` : '-'}</strong>
            </li>
            <li>
              <span>{t('activityPanel.duration')}</span>
              <strong>{step.durationMs !== null ? formatDuration(step.durationMs, lng) : t('activityPanel.untimed')}</strong>
            </li>
            <li>
              <span>{t('activityPanel.tool')}</span>
              <strong className="is-mono">{step.name}</strong>
            </li>
          </ul>
          <IoBlock label={t('activityPanel.request')} text={step.input} empty={t('activityPanel.noRequest')} copyLabel={t('activityPanel.copyRequest')} copyTip={t('tips.copyRequest')} testId="activity-copy-request" />
          <IoBlock label={t('activityPanel.response')} text={step.output} empty={step.status === 'running' ? t('activity.waiting') : t('activityPanel.noResponse')} copyLabel={t('activityPanel.copyResponse')} copyTip={t('tips.copyResponse')} testId="activity-copy-response" />
        </div>
      </details>
    </li>
  );
}

/** The model's own time between two steps, marked on the rail when it is long enough to matter. */
function Gap({ ms, lng }) {
  const { t } = useTranslation();
  return (
    <li className="act-gap" aria-hidden="true">
      <span>{t('activityPanel.thinkingGap', { duration: formatDuration(ms, lng) })}</span>
    </li>
  );
}

function TurnView({ entry, number, lng }) {
  const { t } = useTranslation();
  const { turn, timeline, loading, error } = entry;
  const [openKey, setOpenKey] = useState(null);
  const total = timeline.durationMs;
  const tools = timeline.steps.filter((s) => s.kind === 'tool').length;
  const toggle = (key, isOpen) => setOpenKey((k) => (isOpen ? key : k === key ? null : k));

  const rows = [];
  let lastEnd = null;
  for (const s of timeline.steps) {
    if (s.kind === 'tool' && s.offsetMs !== null && lastEnd !== null) {
      const gap = s.offsetMs - lastEnd;
      if (total && gap >= Math.max(2000, total * 0.04)) rows.push(<Gap key={`gap-${s.key}`} ms={gap} lng={lng} />);
    }
    rows.push(<StepRow key={s.key} step={s} total={total} lng={lng} open={openKey === s.key} onToggle={toggle} />);
    if (s.kind === 'tool' && s.offsetMs !== null) lastEnd = Math.max(lastEnd ?? 0, s.offsetMs + (s.durationMs || 0));
  }

  return (
    <section className="act-turn-view" aria-label={t('activityPanel.turn', { number })} data-testid="activity-turn-view" data-run-id={turn.runId}>
      <header className="act-turn-header">
        <span className="act-turn-number">{t('activityPanel.turn', { number })}</span>
        <p className="act-turn-message" dir="auto">
          {firstLine(turn.message)}
        </p>
        <span className="act-turn-pills">
          {timeline.running ? <span className="act-pill is-live">{t('activityPanel.running')}</span> : null}
          {total !== null ? <span className="act-pill">{formatDuration(total, lng)}</span> : null}
          <span className="act-pill">{t('activityPanel.toolCount', { count: tools })}</span>
          {timeline.toolMs ? <span className="act-pill is-tool">{t('activityPanel.toolTime', { duration: formatDuration(timeline.toolMs, lng) })}</span> : null}
          {timeline.modelMs ? <span className="act-pill is-model">{t('activityPanel.modelTime', { duration: formatDuration(timeline.modelMs, lng) })}</span> : null}
        </span>
      </header>
      {loading ? <p className="act-empty">{t('activityPanel.loading')}</p> : null}
      {error ? (
        <p className="notice notice-error small" role="alert">
          {t('activityPanel.loadError')} {errorText(t, error)}
        </p>
      ) : null}
      {!loading && !timeline.steps.length ? <p className="act-empty">{t('activityPanel.noSteps')}</p> : null}
      {tools ? (
        <>
          <h3 className="act-section-title">{t('activityPanel.timeline')}</h3>
          <Lanes timeline={timeline} lng={lng} onPick={(key) => setOpenKey(key)} openKey={openKey} />
        </>
      ) : null}
      {timeline.steps.length ? (
        <>
          <h3 className="act-section-title">{t('activityPanel.trace')}</h3>
          <ol className="act-trace">{rows}</ol>
        </>
      ) : null}
    </section>
  );
}

export default function ActivityPanel({ conversationId, entries, onClose, now, agentName }) {
  const { t, i18n } = useTranslation();
  const lng = i18n.language;
  const built = useMemo(() => entries.map((e) => ({ ...e, timeline: turnTimeline(e.turn, e.details, now) })), [entries, now]);
  const timelines = built.map((e) => e.timeline);
  const newest = built.length ? built[built.length - 1].turn.runId : null;
  const [picked, setPicked] = useState(null);
  useEffect(() => setPicked(null), [conversationId]);
  // Follow the newest turn until the person picks another.
  const selected = picked && built.some((e) => e.turn.runId === picked) ? picked : newest;
  const index = built.findIndex((e) => e.turn.runId === selected);

  return (
    <aside className="activity-panel" aria-labelledby="activity-panel-title" data-testid="activity-panel">
      <div className="file-panel-header">
        <h2 id="activity-panel-title">{t('activityPanel.title')}</h2>
        <button type="button" className="icon-button small" onClick={onClose} aria-label={t('activityPanel.close')} {...tip(t('tips.closeActivity'))}>
          <CloseIcon />
        </button>
      </div>
      {!conversationId ? <p className="empty-text">{t('activityPanel.noConversation')}</p> : null}
      {conversationId && !built.length ? <p className="empty-text">{t('activityPanel.empty')}</p> : null}
      {conversationId && built.length ? (
        <>
          <Overview timelines={timelines} turns={built.length} agentName={agentName} lng={lng} />
          {built.length > 1 ? <TurnPicker built={built} selected={selected} onSelect={(id) => setPicked(id === newest ? null : id)} lng={lng} /> : null}
          {index >= 0 ? <TurnView key={selected} entry={built[index]} number={index + 1} lng={lng} /> : null}
        </>
      ) : null}
    </aside>
  );
}
