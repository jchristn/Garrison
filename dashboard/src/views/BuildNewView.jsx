import { Suspense, lazy } from 'react';
import { LoadingState } from '../components/States';

// The gallery, React Flow, and the template manifests load with Build > New (their own `build` chunk).
const BuildGallery = lazy(() => import('../components/build/BuildGallery'));

/** Build > New (BH-001, BH-003): the template gallery, loaded on first use. */
export default function BuildNewView() {
  return (
    <Suspense fallback={<LoadingState />}>
      <BuildGallery />
    </Suspense>
  );
}
