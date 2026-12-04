
import { notFound } from 'next/navigation';
import Link from 'next/link';

import {
  ArrowLeft,
  ArrowUpRight,
  Github,
  Layers3,
  Workflow,
  ShieldCheck,
  Code2,
  Lightbulb,
} from 'lucide-react';

import { ScrollReveal } from '@/components/scroll-reveal';
import { getProject, projects } from '@/lib/projects';

export function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const p = getProject(slug);

  if (!p) {
    notFound();
  }

  const architecture =
    p.architecture?.length > 0
      ? p.architecture
      : p.approach;

  const engineering = p.approach.map((item, index) => ({
    title: `Implementation ${String(index + 1).padStart(2, '0')}`,
    description: item,
  }));

  const reliability = [p.notes];

  return (
    <main
      className="inner-page case-study"
      data-category={p.category}
    >
      {/* BACK NAVIGATION */}
      <Link className="back-link case-reveal" href="/#projects">
        <ArrowLeft size={15} />
        All projects
      </Link>

      {/* PROJECT HERO */}
      <header className="case-hero case-reveal">
        <div className="case-hero-meta">
          <p className="eyebrow">
            {p.category} / ENGINEERING CASE STUDY
          </p>

          <span className="case-index">
            PROJECT / {String(projects.indexOf(p) + 1).padStart(2, '0')}
          </span>
        </div>

        <h1>
          {p.title}
          <span className="accent">.</span>
        </h1>

        <p className="case-subtitle">{p.eyebrow}</p>

        <p className="case-intro">{p.summary}</p>

        <div className="tag-list case-tags">
          {p.stack.map((tag) => (
            <span key={tag}>{tag}</span>
          ))}
        </div>

        <div className="case-hero-actions">
          <a
            className="button button-primary"
            href={p.github}
            target="_blank"
            rel="noreferrer"
          >
            View source on GitHub
            <Github size={16} />
          </a>

          <span className="case-open-source">
            Source code available
          </span>
        </div>
      </header>

      {/* SCROLL-REVEAL CONTENT */}
      <ScrollReveal>
        {/* PROJECT OVERVIEW */}
        <div className="case-overview-grid">
          <div className="case-overview-item">
            <span>
              <Layers3 size={17} />
              CATEGORY
            </span>
            <strong>{p.category}</strong>
          </div>

          <div className="case-overview-item">
            <span>
              <Code2 size={17} />
              TECHNOLOGIES
            </span>
            <strong>{p.stack.length} core technologies</strong>
          </div>

          <div className="case-overview-item">
            <span>
              <Workflow size={17} />
              PROJECT TYPE
            </span>
            <strong>{p.status}</strong>
          </div>
        </div>

        <div className="case-content">
          {/* 01 — THE CHALLENGE */}
          <section className="case-section">
            <div className="case-section-heading">
              <p className="eyebrow">01 / THE CHALLENGE</p>

              <span className="case-section-icon">
                <Lightbulb size={20} />
              </span>
            </div>

            <h2>
              The problem
              <br />
              <em>worth solving.</em>
            </h2>

            <p className="case-body">{p.problem}</p>
          </section>

          {/* 02 — THE SOLUTION */}
          <section className="case-section">
            <div className="case-section-heading">
              <p className="eyebrow">02 / THE SOLUTION</p>

              <span className="case-section-icon">
                <Code2 size={20} />
              </span>
            </div>

            <h2>
              From idea
              <br />
              <em>to implementation.</em>
            </h2>

            <p className="case-body">{p.notes}</p>

            <div className="engineering-grid">
              {engineering.map((item, index) => (
                <article
                  className="engineering-card"
                  key={`${item.title}-${index}`}
                >
                  <span className="engineering-number">
                    {String(index + 1).padStart(2, '0')}
                  </span>

                  <h3>{item.title}</h3>

                  <p>{item.description}</p>
                </article>
              ))}
            </div>
          </section>

          {/* 03 — SYSTEM ARCHITECTURE */}
          <section className="case-section">
            <div className="case-section-heading">
              <p className="eyebrow">03 / SYSTEM ARCHITECTURE</p>

              <span className="case-section-icon">
                <Workflow size={20} />
              </span>
            </div>

            <h2>
              How the system
              <br />
              <em>works.</em>
            </h2>

            <p className="case-body">
              The following stages show how information moves through
              the application, from its initial input to the final output.
            </p>

            <div className="architecture-flow">
              {architecture.map((step, index) => (
                <div className="architecture-node" key={`${step}-${index}`}>
                  <span className="architecture-node-number">
                    {String(index + 1).padStart(2, '0')}
                  </span>

                  <div className="architecture-node-content">
                    <span>
                      STAGE {String(index + 1).padStart(2, '0')}
                    </span>

                    <strong>{step}</strong>
                  </div>

                  <ArrowUpRight
                    className="architecture-node-arrow"
                    size={18}
                  />
                </div>
              ))}
            </div>
          </section>

          {/* 04 — ENGINEERING AND RELIABILITY */}
          <section className="case-section">
            <div className="case-section-heading">
              <p className="eyebrow">
                04 / ENGINEERING & RELIABILITY
              </p>

              <span className="case-section-icon">
                <ShieldCheck size={20} />
              </span>
            </div>

            <h2>
              Beyond the
              <br />
              <em>happy path.</em>
            </h2>

            <div className="reliability-list">
              {reliability.map((item, index) => (
                <div className="reliability-item" key={`${item}-${index}`}>
                  <span>{String(index + 1).padStart(2, '0')}</span>
                  <p>{item}</p>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* PROJECT FOOTER */}
        <footer className="case-next">
          <Link href="/#projects">
            <ArrowLeft size={15} />
            All projects
          </Link>

          <a
            href={p.github}
            target="_blank"
            rel="noreferrer"
          >
            Explore the code
            <ArrowUpRight size={16} />
          </a>
        </footer>
      </ScrollReveal>
    </main>
  );
}
