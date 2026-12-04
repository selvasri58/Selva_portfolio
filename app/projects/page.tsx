import { projects } from '@/lib/projects';
import { ProjectCard } from '@/components/project-card';
export default function ProjectsPage(){return <main className="inner-page"><div className="page-intro"><p className="eyebrow">PROJECT ARCHIVE / 2024—2026</p><h1>A closer look at<br/><em>the work.</em></h1><p>Selected AI, machine learning, automation, and full-stack projects. Each case study will grow with verified implementation details.</p></div><div className="project-grid">{projects.map((p,i)=><ProjectCard key={p.slug} project={p} index={i}/>)}</div></main>}
