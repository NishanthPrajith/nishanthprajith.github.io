import { useRef } from 'react';
import { useLocation } from 'react-router-dom';
import Sheet, { useDropParams } from '../../../../components/sheet/sheet';
import { PROJECT_CARDS } from '../../../../data/project-data';
import ProjectPage from './project-detail/project-detail';

// The original project page, opened from ?project=<id> in the bottom sheet.
export default function ProjectSheet() {
  const location = useLocation();
  const id = new URLSearchParams(location.search).get('project');
  const found = PROJECT_CARDS.find((p) => p.id === id);
  useDropParams(id !== null && !found, 'project');
  // Keep the last project mounted while the sheet fades out.
  const last = useRef(PROJECT_CARDS[0]);
  if (found) last.current = found;

  return (
    <Sheet param="project" label={last.current.title}>
      <ProjectPage project={last.current} />
    </Sheet>
  );
}
