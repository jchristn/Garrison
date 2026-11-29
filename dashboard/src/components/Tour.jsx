import TourRunner from './tours/TourRunner';
import TourPicker from './tours/TourPicker';
import TourResumePrompt from './tours/TourResumePrompt';

/**
 * The guided tours in the shell (LP4.5): the engine that runs the active tour, and the sidebar's list of tours. The
 * old single shell tour is now the "First look" tour in config/tours.js. Render inside a TourProvider. UXP2-124: the
 * prompt that offers to resume a tour left part way.
 */
export default function Tour() {
  return (
    <>
      <TourRunner />
      <TourPicker />
      <TourResumePrompt />
    </>
  );
}
