import ProgramLockup from './ProgramLockup';
import ProgramGallery from './ProgramGallery';
import ConceptNote from './ConceptNote';
import ProgramIntro from './ProgramIntro';
import Chronicles from './Chronicles';
import DelveDeeper from './DelveDeeper';
import MorePrograms from '../MorePrograms';
import ProFooter from '../profooterblank';
import Footer from '../footerblank';
import { programs } from './programData';

// Shared layout for the four program pages, in the approved order ("Photos first"):
// lock-up -> gallery -> concept note (velvet) -> intro -> Chronicles -> Delve Deeper
// -> More from RangaVistra -> footer.

export default function ProgramPage({ id }) {
  const program = programs[id];
  const light = program.theme === 'light';
  const hasGallery = program.slides && program.slides.length > 0;

  return (
    <div
      className={`h-screen w-full overflow-y-scroll snap-y snap-proximity scroll-smooth ${light ? 'text-black' : 'text-gray-100'}`}
      style={{ backgroundColor: program.color }}
    >
      <ProgramLockup program={program} nextId={hasGallery ? 'gallery' : 'concept-note'} />
      {hasGallery && <ProgramGallery program={program} />}
      <ConceptNote program={program} />
      <ProgramIntro program={program} />
      <Chronicles program={program} />
      <DelveDeeper program={program} />
      <MorePrograms currentProgram={id} />
      <div className={`snap-start w-full ${light ? 'px-2 md:px-0' : ''}`}>{light ? <Footer /> : <ProFooter />}</div>
    </div>
  );
}
