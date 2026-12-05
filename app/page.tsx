import { projects } from '@/lib/projects';
import { ProjectFilter } from '@/components/project-filter';

import {
  ArrowUpRight,
  Github,
  Linkedin,
  Mail,
  MoveUpRight,
} from 'lucide-react';

const skills = [
  'Python',
  'Machine Learning',
  'Deep Learning',
  'Generative AI',
  'LLMs',
  'RAG',
  'LangChain',
  'LangGraph',
  'Vector Databases',
  'FastAPI',
  'Flask',
  'SQL',
  'Docker',
  'Cloud',
];

export default function Home() {
  return (
    <main>
      <section className="hero">
        <div className="hero-meta">
          <span>
            <i className="status-dot" /> OPEN TO AI / ML OPPORTUNITIES
          </span>
          <span>BASED IN INDIA · OPEN TO RELOCATION</span>
        </div>

        <div className="hero-copy">
          <p className="eyebrow">AI / ML ENGINEER · GENAI BUILDER</p>
          <h1>
            Building useful
            <br />
            <em>intelligence</em> into
            <br />
            real-world systems<span className="accent">.</span>
          </h1>

          <div className="hero-bottom">
            <p>
              I’m Selva — an AI & Data Science graduate interested in building
              practical AI systems, retrieval pipelines, and agentic
              applications.
            </p>

            <div className="hero-actions">
              <a
                className="button button-primary"
                href="#projects"
              >
                Explore projects <ArrowUpRight size={16} />
              </a>

              <a
                className="button button-quiet"
                href="/resume/Selvasri_K_Resume.pdf"
                target="_blank"
                rel="noreferrer"
              >
                View resume <MoveUpRight size={15} />
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="section about-section" id="about">
        <div className="section-heading">
          <div>
            <p className="eyebrow">01 / ABOUT</p>
            <h2>
              Engineering
              <br />
              with <em>intent.</em>
            </h2>
          </div>

          <div className="about-copy">
            <p>
              I’m a B.Tech Artificial Intelligence & Data Science graduate
              from Karpaga Vinayaga College of Engineering and Technology. I
              enjoy moving beyond demos to understand how AI systems retrieve
              information, manage context, handle failure, and deliver useful
              outputs.
            </p>

            <p>
              My current focus is GenAI engineering, RAG systems, agent
              orchestration, Python backends, and applied machine learning.
            </p>

            <a
              className="text-link"
              href="/resume/Selvasri_K_Resume.pdf"
              target="_blank"
              rel="noreferrer"
            >
              Read my resume <ArrowUpRight size={15} />
            </a>
          </div>
        </div>

        <div className="education-strip">
          <div>
            <span className="eyebrow">EDUCATION</span>
            <strong>B.Tech · Artificial Intelligence & Data Science</strong>
            <span>KVCET · 2022–2026</span>
          </div>

          <div>
            <span className="eyebrow">ACADEMIC SCORE</span>
            <strong>8.2 / 10</strong>
            <span>CGPA</span>
          </div>
        </div>
      </section>

      <section className="section skills-section">
        <div className="section-heading">
          <div>
            <p className="eyebrow">02 / TOOLKIT</p>
            <h2>
              Tools I work
              <br />
              <em>with.</em>
            </h2>
          </div>

          <p className="section-aside">
            A practical toolkit across AI engineering, backend development,
            data, and deployment.
          </p>
        </div>

        <div className="skills-cloud">
          {skills.map((skill) => (
            <span key={skill}>{skill}</span>
          ))}
        </div>
      </section>

      <section className="section projects-section" id="projects">
  <div className="section-heading">
    <div>
      <p className="eyebrow">03 / PROJECTS</p>
      <h2>
        Things I’ve
        <br />
        <em>built.</em>
      </h2>
    </div>

    <p className="section-aside">
      A collection of AI engineering, machine learning, RAG,
      automation, and full-stack projects. Explore the
      implementations and the engineering decisions behind them.
    </p>
  </div>

  <ProjectFilter projects={projects} />
</section>

      <section className="section experience-section" id="experience">
        <div className="section-heading">
          <div>
            <p className="eyebrow">03 / EXPERIENCE</p>
            <h2>
              Learning by
              <br />
              <em>building.</em>
            </h2>
          </div>

          <p className="section-aside">
            Internship and early-career experience across AI/ML, data
            analysis, and conversational AI.
          </p>
        </div>

        <div className="experience-list">
          <article className="experience-entry">
            <div className="experience-entry-meta">
              <span>MAY 2026 — AUG 2026</span>
              <span>REMOTE · 4 MONTHS</span>
            </div>

            <div className="experience-entry-main">
              <div>
                <h3>AI / ML Engineer Intern</h3>
                <p className="experience-company">Tayana Academy India</p>
              </div>
              <span className="experience-type">INTERNSHIP</span>
            </div>

            <ul>
              <li>
                Contributed to AI/ML solution development, including model
                development and Generative AI integration in
                production-oriented workflows.
              </li>
              <li>
                Collaborated on LLM-powered features, prototyping agentic
                workflows and RAG-based components for product pipelines.
              </li>
            </ul>
          </article>

          <article className="experience-entry">
            <div className="experience-entry-meta">
              <span>JAN 2025 — MAR 2025</span>
              <span>CHENNAI · 3 MONTHS</span>
            </div>

            <div className="experience-entry-main">
              <div>
                <h3>Machine Learning Intern</h3>
                <p className="experience-company">Towards Technology</p>
              </div>
              <span className="experience-type">INTERNSHIP</span>
            </div>

            <ul>
              <li>
                Assisted with machine learning model development and
                evaluation, including data preprocessing and feature
                engineering.
              </li>
              <li>
                Worked on model training and hyperparameter-tuning
                experiments, documenting results and comparing model
                performance.
              </li>
            </ul>
          </article>

          <article className="experience-entry">
            <div className="experience-entry-meta">
              <span>JAN 2024 — MAR 2024</span>
              <span>REMOTE · 3 MONTHS</span>
            </div>

            <div className="experience-entry-main">
              <div>
                <h3>AI Intern</h3>
                <p className="experience-company">AICTE</p>
              </div>
              <span className="experience-type">INTERNSHIP</span>
            </div>

            <ul>
              <li>
                Contributed to the development and testing of a conversational
                AI chatbot, focusing on user intent recognition and dialogue
                flow.
              </li>
              <li>
                Helped structure training data and refine dialogue scripts
                for varied user queries.
              </li>
            </ul>
          </article>

          <article className="experience-entry">
            <div className="experience-entry-meta">
              <span>JAN 2023 — MAR 2023</span>
              <span>CHENNAI · 3 MONTHS</span>
            </div>

            <div className="experience-entry-main">
              <div>
                <h3>Data Analyst</h3>
                <p className="experience-company">VEI Technology</p>
              </div>
              <span className="experience-type">EXPERIENCE</span>
            </div>

            <ul>
              <li>
                Analyzed and cleaned business datasets, identifying trends
                and creating visualizations to support decisions.
              </li>
              <li>
                Built reusable reporting templates to streamline recurring
                analysis.
              </li>
            </ul>
          </article>
        </div>
      </section>

      <section className="section certifications-section" id="certifications">
        <div className="section-heading">
          <div>
            <p className="eyebrow">04 / CERTIFICATIONS</p>
            <h2>
              Learning in
              <br />
              <em>practice.</em>
            </h2>
          </div>

          <p className="section-aside">
            Professional learning across cloud platforms, data analytics,
            and Generative AI.
          </p>
        </div>

        <div className="certification-grid">
          <div className="certification-item">
            <span>01</span>
            <div>
              <h3>Oracle Generative AI Professional</h3>
              <p>Oracle</p>
            </div>
          </div>

          <div className="certification-item">
            <span>02</span>
            <div>
              <h3>Azure Data Engineering</h3>
              <p>Microsoft Azure</p>
            </div>
          </div>

          <div className="certification-item">
            <span>03</span>
            <div>
              <h3>Google Cloud Platform</h3>
              <p>Google Cloud</p>
            </div>
          </div>

          <div className="certification-item">
            <span>04</span>
            <div>
              <h3>AWS Cloud</h3>
              <p>Infosys Springboard</p>
            </div>
          </div>

          <div className="certification-item">
            <span>05</span>
            <div>
              <h3>Google Data Analyst</h3>
              <p>Google</p>
            </div>
          </div>
        </div>

        <p className="certification-note">
          Certification titles are listed as provided in the resume.
          Credential verification links can be added when available.
        </p>
      </section>

      <section className="contact-section" id="contact">
        <p className="eyebrow">05 / CONTACT</p>
        <h2>
          Have a problem
          <br />
          worth <em>solving?</em>
        </h2>

        <p>
          I’m open to opportunities where I can build, learn, and contribute
          to real engineering work.
        </p>

        <a
          className="contact-email"
          href="mailto:sriselvasri58@gmail.com"
        >
          Let’s talk <ArrowUpRight size={20} />
        </a>

        <div className="social-links">
          <a
            href="https://github.com/selvasri58"
            target="_blank"
            rel="noreferrer"
          >
            <Github size={16} /> GitHub
          </a>

          <a
            href="https://www.linkedin.com/in/selvasri-k-46202225b"
            target="_blank"
            rel="noreferrer"
          >
            <Linkedin size={16} /> LinkedIn
          </a>

          <a href="mailto:sriselvasri58@gmail.com">
            <Mail size={16} /> Email
          </a>
        </div>
      </section>
    </main>
  );
}
