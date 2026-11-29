import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { useAuth } from './AuthContext';
import { useApp } from './AppContext';
import { findTour } from '../config/tours';
import { clearTourProgress, markTourCompleted, readCompletedTours, readTourProgress, writeTourProgress } from '../utils/tours';

const TourContext = createContext(null);

function restoreFocus(el) {
  const run = () => {
    if (el && el.isConnected && typeof el.focus === 'function') {
      el.focus();
      return;
    }
    // The page that started the tour is gone: land on the main content instead of the top of the document.
    const main = typeof document !== 'undefined' ? document.getElementById('main-content') : null;
    if (main) {
      if (!main.hasAttribute('tabindex')) main.setAttribute('tabindex', '-1');
      main.focus();
    }
  };
  if (typeof requestAnimationFrame === 'function') requestAnimationFrame(run);
  else run();
}

/**
 * Guided tour state (LP4.5): which tour is running, and which tours this person has finished in this tenant (saved per
 * user, see utils/tours.js). startTour(id) remembers the focused element, and endTour() puts focus back on it.
 * endTour({ completed: true }) also records the tour as finished. The engine itself is components/tours/TourRunner.
 *
 * UXP2-124: while a tour runs, the engine saves its step for this person (saveStep). Ending the tour on purpose (Done,
 * Skip tour, Escape) forgets it; closing the tab does not, so `progress` ({ tourId, index }) holds the step the next
 * visit offers to resume (components/tours/TourResumePrompt). startTour(id, { startAt }) opens a tour at that step, and
 * dismissProgress() forgets the saved step without starting anything.
 */
export function TourProvider({ children }) {
  const { principal } = useAuth();
  const { tenantId } = useApp();
  const [active, setActive] = useState(null);
  const [completed, setCompleted] = useState(() => readCompletedTours(principal, tenantId));
  const [progress, setProgress] = useState(() => readTourProgress(principal, tenantId));
  const returnTo = useRef(null);
  const activeRef = useRef(null);
  activeRef.current = active;

  useEffect(() => {
    setCompleted(readCompletedTours(principal, tenantId));
    setProgress(readTourProgress(principal, tenantId));
  }, [principal, tenantId]);

  const startTour = useCallback(
    (tourId, { startAt = 0 } = {}) => {
      const tour = findTour(tourId);
      if (!tour) return false;
      returnTo.current = typeof document !== 'undefined' ? document.activeElement : null;
      const index = Number.isInteger(startAt) ? Math.min(Math.max(0, startAt), tour.steps.length - 1) : 0;
      // A new start replaces whatever tour was saved, so the prompt does not offer it again while this one runs.
      clearTourProgress(principal, tenantId);
      setProgress(null);
      setActive({ id: tourId, nonce: Date.now() + Math.random(), startAt: index });
      return true;
    },
    [principal, tenantId]
  );

  const saveStep = useCallback(
    (tourId, index) => {
      if (!findTour(tourId) || !Number.isInteger(index)) return;
      writeTourProgress(principal, tenantId, tourId, index);
    },
    [principal, tenantId]
  );

  const dismissProgress = useCallback(() => {
    clearTourProgress(principal, tenantId);
    setProgress(null);
  }, [principal, tenantId]);

  const endTour = useCallback(
    ({ completed: done = false } = {}) => {
      const current = activeRef.current;
      if (current && done) setCompleted(markTourCompleted(principal, tenantId, current.id));
      clearTourProgress(principal, tenantId);
      setProgress(null);
      setActive(null);
      const el = returnTo.current;
      returnTo.current = null;
      restoreFocus(el);
    },
    [principal, tenantId]
  );

  const value = useMemo(
    () => ({ active, startTour, endTour, completed, isCompleted: (id) => completed.includes(id), progress, saveStep, dismissProgress }),
    [active, startTour, endTour, completed, progress, saveStep, dismissProgress]
  );
  return <TourContext.Provider value={value}>{children}</TourContext.Provider>;
}

/** The tour state, or null outside a TourProvider (unit tests that render a page alone). */
export function useTours() {
  return useContext(TourContext);
}

export default TourContext;
