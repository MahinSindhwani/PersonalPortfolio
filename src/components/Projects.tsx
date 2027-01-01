import { useState } from 'react';
import { NOTEBOOK, SHIPPED, type Project } from '../data/projects';
import { useHoverIntent } from '../hooks/useHoverIntent';
import ProjectDetail from './ProjectDetail';
import ProjectGroup from './ProjectGroup';
import ProjectItem from './ProjectItem';
import Section from './Section';
import styles from './Projects.module.css';

// Long enough that sweeping across rows on the way to the preview does not switch projects.
const HOVER_INTENT_MS = 300;

export default function Projects() {
  const [activeProject, setActiveProject] = useState<Project>(SHIPPED[0]);
  const hoverIntent = useHoverIntent(HOVER_INTENT_MS);

  function activate(project: Project) {
    hoverIntent.cancel();
    setActiveProject(project);
  }

  function renderItem(project: Project) {
    return (
      <ProjectItem
        key={project.name}
        project={project}
        active={project === activeProject}
        onActivate={() => activate(project)}
        onHoverStart={() => hoverIntent.schedule(() => setActiveProject(project))}
        onHoverEnd={hoverIntent.cancel}
      >
        <div className={styles.inline}>
          <ProjectDetail project={project} />
        </div>
      </ProjectItem>
    );
  }

  return (
    <Section id="projects" title="Projects">
      <div className={styles.layout}>
        <div className={styles.groups}>
          <ProjectGroup id="shipped" title="Shipped">
            {SHIPPED.map(renderItem)}
          </ProjectGroup>
          <ProjectGroup id="notebook" title="Notebook">
            {NOTEBOOK.map(renderItem)}
          </ProjectGroup>
        </div>
        <div className={styles.aside}>
          <ProjectDetail key={activeProject.name} project={activeProject} />
        </div>
      </div>
    </Section>
  );
}
