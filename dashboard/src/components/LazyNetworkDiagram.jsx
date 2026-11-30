import { Suspense, lazy } from 'react';
import { useTranslation } from 'react-i18next';

// The network diagram and React Flow load only where a diagram shows (the `build` chunk).
const NetworkDiagram = lazy(() => import('./build/NetworkDiagram'));

/** The network diagram (BH-007), loaded on first use. Props pass through to components/build/NetworkDiagram. */
export default function LazyNetworkDiagram(props) {
  const { t } = useTranslation();
  return (
    <Suspense fallback={<div className="text-muted network-loading" data-testid={`${props.testId || 'network-diagram'}-loading`}>{t('common.generic.loading')}</div>}>
      <NetworkDiagram {...props} />
    </Suspense>
  );
}
