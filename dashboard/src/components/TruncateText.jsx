import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { tip } from './Tooltip';

/**
 * One line of text in a table cell, cut with an ellipsis at the width its CSS gives it (`.truncate-text`, 14rem by
 * default). When the text is cut, its full text is the tooltip (UXP2-201), so one long unbreakable value, such as an
 * eval run's caller `eval:evr_...`, cannot widen its column and push the table past the screen. A child with a tooltip
 * of its own keeps it: the nearest tooltip wins.
 */
export default function TruncateText({ children, className = '', testId }) {
  const ref = useRef(null);
  const [full, setFull] = useState('');
  const check = useCallback(() => {
    const el = ref.current;
    if (!el) return;
    const text = el.scrollWidth > el.clientWidth + 1 ? (el.textContent || '').trim() : '';
    setFull((prev) => (prev === text ? prev : text));
  }, []);
  // After every render, since the text may change with the row; setFull only changes state when the result does.
  useLayoutEffect(() => check());
  useEffect(() => {
    const el = ref.current;
    if (!el || typeof ResizeObserver !== 'function') return undefined;
    const ro = new ResizeObserver(() => check());
    ro.observe(el);
    return () => ro.disconnect();
  }, [check]);
  return (
    <span ref={ref} className={`truncate-text ${className}`.trim()} data-testid={testId} {...tip(full)}>
      {children}
    </span>
  );
}
