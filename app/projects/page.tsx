import { projects } from '@/lib/projects';
import { ProjectFilter } from '@/components/project-filter';


export default function ProjectsPage() {
  return (
    <main className="inner-page">
      <div className="page-intro">
        <p className="eyebrow">PROJECT ARCHIVE / 2024—2026</p>
        <h1>A closer look at<br/><em>the work.</em></h1>
        <p>Explore AI engineering, machine learning, automation, and full-stack work. Filter by area to find the projects most relevant to you.</p>
      </div>
      <ProjectFilter projects={projects} />
    </main>
  );
}
