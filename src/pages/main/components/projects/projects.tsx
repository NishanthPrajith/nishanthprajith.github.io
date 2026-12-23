import './projects.scss';
import { PROJECT_CARDS } from '../../../../data/project-data';
import { useOpenSheet } from '../../../../components/sheet/sheet';
import ProjectSheet from './project-sheet';

export default function Projects() {
  const open = useOpenSheet();
  return (
    <section className="projects">
      <ul className="project-rows">
        {PROJECT_CARDS.map((p) => (
          <li key={p.id}>
            <button
              type="button"
              className="project-row"
              onClick={() => open('project', p.id)}
            >
              <span className="project-row-title">{p.title}</span>
              <span className="project-row-body">
                <span className="project-row-desc">{p.description}</span>
                <img
                  className="project-row-thumb"
                  src={p.image}
                  alt=""
                  loading="lazy"
                  style={p.imageStyle}
                />
              </span>
            </button>
          </li>
        ))}
      </ul>
      <ProjectSheet />
    </section>
  );
}
