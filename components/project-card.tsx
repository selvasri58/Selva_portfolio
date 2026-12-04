import Link from 'next/link';
import { ArrowUpRight, Github } from 'lucide-react';
import type { Project } from '@/lib/projects';
export function ProjectCard({ project, index }: { project: Project; index: number }) {
 return <article className="project-card"><div className="project-card-top"><span className="project-index">0{index + 1}</span><span className="project-category">{project.category}</span></div><div className="project-card-body"><p className="eyebrow">{project.eyebrow}</p><h3>{project.title}</h3><p className="project-summary">{project.summary}</p><div className="tag-list">{project.stack.slice(0,4).map(tag=><span key={tag}>{tag}</span>)}</div></div><div className="project-card-bottom"><Link href={`/projects/${project.slug}`}>Explore case study <ArrowUpRight size={15}/></Link><a href={project.github} target="_blank" rel="noreferrer" aria-label={`Open ${project.title} on GitHub`}><Github size={17}/></a></div></article>
}
