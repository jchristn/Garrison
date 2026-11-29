import { useTranslation } from 'react-i18next';
import { useTours } from '../../context/TourContext';
import { useApp } from '../../context/AppContext';
import { findTour } from '../../config/tours';
import { tourKey } from '../learn/learnSections';
import { tip } from '../Tooltip';

/**
 * UXP2-124: a person who left a tour part way (the tab closed, the page reloaded) is offered, on their next visit, to
 * resume it at the step they were on or to start it over. Not now forgets the saved step, so a deliberate choice is
 * respected. The prompt is a small non-modal card in the corner; it never shows while a tour or the setup wizard runs.
 */
export default function TourResumePrompt() {
  const { t } = useTranslation();
  const tours = useTours();
  const { wizardOpen } = useApp();
  const progress = tours?.progress || null;
  const tour = progress ? findTour(progress.tourId) : null;
  if (!tours || !tour || tours.active || wizardOpen) return null;

  const total = tour.steps.length;
  const step = Math.min(progress.index, total - 1);
  const name = t(tourKey(tour.id));

  return (
    <section className="tour-resume" role="region" aria-labelledby="tour-resume-title" data-testid="tour-resume" data-tour-id={tour.id}>
      <strong id="tour-resume-title">{t('tours.resume.title', { tour: name })}</strong>
      <p className="text-muted">{t('tours.resume.body', { step: step + 1, total })}</p>
      <div className="tour-actions">
        <button type="button" className="button-ghost button-sm" onClick={() => tours.dismissProgress()} data-testid="tour-resume-dismiss" {...tip(t('tips.tours.resumeDismiss'))}>
          {t('tours.resume.dismiss')}
        </button>
        <button type="button" className="button-secondary button-sm" onClick={() => tours.startTour(tour.id)} data-testid="tour-resume-restart" {...tip(t('tips.tours.resumeRestart'))}>
          {t('tours.resume.restart')}
        </button>
        <button type="button" className="button-primary button-sm" onClick={() => tours.startTour(tour.id, { startAt: step })} data-testid="tour-resume-continue" {...tip(t('tips.tours.resumeContinue', { step: step + 1 }))}>
          {t('tours.resume.continue')}
        </button>
      </div>
    </section>
  );
}
