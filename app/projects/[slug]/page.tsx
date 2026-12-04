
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

import { getProject, projects } from '@/lib/projects';

type CaseStudyDetails = {
  subtitle: string;
  overview: string;
  challenge: string;
  solution: string;
  architecture: string[];
  engineering: { title: string; description: string }[];
  reliability: string[];
  limitations?: string[];
};

const caseStudies: Record<string, CaseStudyDetails> = {
  'email-rag-agent': {
    subtitle: 'Intelligent email retrieval and agent orchestration',
    overview:
      'An email intelligence system that turns a mailbox into a searchable knowledge source. Instead of manually searching through long email histories, users can retrieve relevant messages and interact with their email context through an LLM-powered workflow.',
    challenge:
      'Email conversations are unstructured, continuously changing, and often contain information spread across multiple messages. A useful assistant needs to ingest messages, represent their meaning, retrieve relevant context, and use that context when answering questions.',
    solution:
      'The application combines Gmail IMAP IDLE-based email monitoring, embedding generation, Qdrant vector storage, and LangGraph orchestration. Retrieved email context is supplied to the language model to support contextual responses.',
    architecture: [
      'Gmail mailbox connection and IMAP IDLE monitoring',
      'Email extraction, preprocessing and chunking',
      'Sentence Transformer embedding generation',
      '384-dimensional vector representation',
      'Qdrant collection for semantic retrieval',
      'LangGraph orchestration and contextual response generation',
    ],
    engineering: [
      {
        title: 'Continuous email ingestion',
        description:
          'IMAP IDLE allows the application to monitor mailbox updates instead of relying exclusively on repeated manual ingestion.',
      },
      {
        title: 'Semantic representation',
        description:
          'Email content is transformed into 384-dimensional embeddings using the all-MiniLM-L6-v2 model, making semantic retrieval possible.',
      },
      {
        title: 'Vector retrieval',
        description:
          'Qdrant stores the generated vectors and associated email information so relevant messages can be retrieved for a query.',
      },
      {
        title: 'Agent orchestration',
        description:
          'LangGraph coordinates the retrieval and response workflow, connecting the retrieved email context to the language model.',
      },
    ],
    reliability: [
      'Email ingestion and retrieval are separate responsibilities.',
      'The vector database provides persistent storage for indexed email representations.',
      'The retrieval workflow supplies relevant email context instead of relying only on the model’s general knowledge.',
    ],
  },

  '3gpp-rag': {
    subtitle: 'Evidence-first retrieval over technical telecom standards',
    overview:
      'A conversational RAG application built around a fixed collection of 15 3GPP standards. Its primary engineering objective is to generate answers supported by retrieved technical evidence, with citations verified by the backend.',
    challenge:
      'Technical standards contain hierarchical sections, dense terminology, and information distributed across long documents. A basic similarity search can retrieve incomplete context, while an LLM can generate unsupported claims or inaccurate citations.',
    solution:
      'The system uses structure-aware document processing, BGE-M3 embeddings, BM25 retrieval, Reciprocal Rank Fusion, reranking, evidence gating, claim validation, and backend-generated citations. Unsupported questions can be withheld instead of forcing an answer.',
    architecture: [
      '15-document 3GPP standards corpus',
      'DOCX download and PDF preparation',
      'PyMuPDF structure-aware document parsing',
      'Hierarchical, section-aware chunk creation',
      'BGE-M3 dense embeddings and persistent BM25 index',
      'Qdrant dense retrieval and BM25 retrieval',
      'Reciprocal Rank Fusion and reranking',
      'Evidence gate and structured Groq generation',
      'Claim validation and backend citation verification',
    ],
    engineering: [
      {
        title: 'Structure-aware ingestion',
        description:
          'Documents are converted to PDF and parsed with PyMuPDF. Hierarchical section-aware chunks preserve document structure and page information needed for citations.',
      },
      {
        title: 'Hybrid retrieval',
        description:
          'Dense retrieval using BGE-M3 captures semantic relevance, while BM25 contributes lexical matching. The two retrieval paths are combined through Reciprocal Rank Fusion.',
      },
      {
        title: 'Reranking and evidence gating',
        description:
          'Retrieved candidates are reranked before generation. An evidence gate prevents the system from proceeding when sufficient supporting material is unavailable.',
      },
      {
        title: 'Claim-level validation',
        description:
          'Generated claims are checked against retrieved chunks. Citation metadata is derived from retrieved evidence rather than being invented by the language model.',
      },
    ],
    reliability: [
      'Unsupported questions can result in abstention.',
      'The conversation history is used for query interpretation, not as factual evidence.',
      'Document version and specification information are not guessed during corpus preparation.',
      'Evaluation scripts cover retrieval and generation grounding measurements.',
    ],
    limitations: [
      'The indexed corpus is a fixed collection of 15 documents.',
      'The README does not claim mathematically guaranteed zero hallucinations.',
      'The production configuration uses Qdrant Cloud and an external embedding service.',
    ],
  },

  'enterprise-support-agent-network': {
    subtitle: 'Multi-tenant customer support with permission-aware agents',
    overview:
      'A SaaS-oriented backend where multiple customer organizations share an AI support deployment while maintaining isolated conversation state, tool permissions, and audit records.',
    challenge:
      'A shared customer-support agent must prevent one tenant from accessing another tenant’s conversations. It must also enforce subscription entitlements consistently, especially when an agent attempts to call tools that a tenant is not allowed to use.',
    solution:
      'A LangGraph supervisor routes requests to specialist CrewAI teams. FastAPI handles tenant context and requests, Celery and Redis execute agent tasks asynchronously, and PostgreSQL stores conversation checkpoints, tool registry data, and audit logs.',
    architecture: [
      'React client sends tenant and user context',
      'FastAPI resolves and validates tenant context',
      'PostgreSQL persists the incoming conversation message',
      'Celery and Redis enqueue asynchronous execution',
      'LangGraph supervisor determines the specialist route',
      'CrewAI billing or technical-support team handles the request',
      'Plan-tier tool registry checks permissions',
      'PostgreSQL stores results and tool audit records',
      'OpenTelemetry traces API and worker execution',
    ],
    engineering: [
      {
        title: 'Tenant-isolated persistence',
        description:
          'Conversation state is keyed using the composite identifier (tenant_id, thread_id). Access is scoped to the authenticated tenant rather than relying on a thread ID alone.',
      },
      {
        title: 'Entitlement-aware tool registry',
        description:
          'Available tools are loaded from a PostgreSQL registry and filtered according to the tenant subscription plan. A denied operation is blocked before reaching the external service.',
      },
      {
        title: 'Asynchronous agent execution',
        description:
          'The API persists the incoming message, enqueues a Celery task, and returns a task ID. The worker performs the actual LangGraph and CrewAI execution independently of the HTTP request.',
      },
      {
        title: 'Auditable tool execution',
        description:
          'Both allowed and blocked tool attempts are recorded with information such as tenant, user, agent node, and tool outcome.',
      },
    ],
    reliability: [
      'Cross-tenant access attempts are handled as authorization failures.',
      'Tool permissions are checked before execution.',
      'Blocked tool attempts are logged rather than silently ignored.',
      'Conversation messages are persisted before asynchronous work is queued.',
      'OpenTelemetry and Jaeger support distributed tracing across API and worker processes.',
    ],
    limitations: [
      'Jaeger tracing is best-effort; the application is designed to continue serving requests if Jaeger is unavailable.',
    ],
  },

  'nexus-ai-analyst': {
    subtitle: 'Agentic data analysis with deterministic computation',
    overview:
      'A full-stack data analysis platform that converts uploaded CSV and Excel datasets into dashboards and conversational chart-based insights. Users can explore their data through automatically generated visualisations or natural-language questions.',
    challenge:
      'An LLM is useful for understanding analytical questions and generating code, but it should not be trusted to calculate numerical results directly. Data analysis also requires schema understanding, input validation, controlled execution, and reliable chart output.',
    solution:
      'NEXUS uses a LangGraph workflow to route requests, inspect dataset metadata, generate Python code, execute calculations in a restricted environment, and structure the results into chart configurations and insights.',
    architecture: [
      'React frontend accepts CSV and XLSX uploads',
      'Flask API receives and processes the dataset',
      'Schema processing identifies column metadata',
      'LangGraph routes the analytical request',
      'LLM generates Python analysis code',
      'Restricted execution environment runs the code',
      'Computed results are transformed into chart JSON',
      'ECharts renders dashboards and conversational charts',
    ],
    engineering: [
      {
        title: 'Metadata-first processing',
        description:
          'The schema-processing stage extracts column information and analytical metadata. Raw dataset rows are not passed directly into the LLM context.',
      },
      {
        title: 'LLM-assisted code generation',
        description:
          'The model generates Python code for the requested analysis. The generated code is responsible for describing the computation, not deciding the numerical answer.',
      },
      {
        title: 'Deterministic execution',
        description:
          'Python and Pandas perform the actual calculations. The system uses execution results as the source for subsequent chart and insight generation.',
      },
      {
        title: 'Structured visualisation output',
        description:
          'The synthesis stage produces structured chart JSON that the React interface renders through Apache ECharts.',
      },
    ],
    reliability: [
      'Input guardrails can stop irrelevant requests.',
      'Generated code is executed in a restricted environment.',
      'Execution errors can trigger up to two retry loops.',
      'LLM output is expected in strict JSON format.',
      'The application checks for dangerous HTML and JavaScript patterns in generated responses.',
    ],
    limitations: [
      'The confidence score is a heuristic based on data completeness, schema match, and LLM certainty.',
      'The LLM certainty component is not a calibrated statistical confidence measure.',
    ],
  },

  'fitnova-sales-call-intelligence': {
    subtitle: 'Turning sales conversations into structured coaching insights',
    overview:
      'An end-to-end sales-call intelligence prototype that processes call recordings, generates transcripts, identifies conversation roles, evaluates sales performance, and surfaces coaching flags through role-specific dashboards.',
    challenge:
      'Reviewing calls manually limits how many conversations a team leader can evaluate. Automating the process creates another problem: a language model can invent issues or produce coaching flags that are not supported by the actual conversation.',
    solution:
      'The system combines FastAPI, Groq Whisper, Llama 3.3, SQLite, and Streamlit. It processes calls through transcription, classification, speaker-role inference, scoring, flag verification, storage, and dashboard presentation.',
    architecture: [
      'Upload audio recording through ingestion interface',
      'Calculate content-based deduplication hash',
      'Transcribe audio using Groq Whisper',
      'Redact personally identifiable information',
      'Classify whether the recording is a sales call',
      'Infer advisor and customer roles for transcript segments',
      'Score the conversation and generate candidate flags',
      'Verify quoted evidence against the transcript',
      'Persist results in SQLite',
      'Display coaching insights in Streamlit dashboards',
    ],
    engineering: [
      {
        title: 'Transcription and classification',
        description:
          'Groq Whisper produces text and timestamped segments. A separate Llama classification call prevents non-sales conversations from proceeding through the more expensive analysis stages.',
      },
      {
        title: 'Role inference',
        description:
          'A second Llama call labels transcript segments as advisor or customer based on conversational context. This is LLM-inferred diarisation, not audio-channel separation.',
      },
      {
        title: 'Structured scoring',
        description:
          'Llama 3.3 evaluates five dimensions: needs discovery, product knowledge, objection handling, compliance, and next-step booking.',
      },
      {
        title: 'Evidence verification',
        description:
          'Every generated flag includes a quoted line. The application checks that quote against the transcript using exact matching and a fuzzy fallback before exposing it in coaching views.',
      },
      {
        title: 'Human feedback loop',
        description:
          'Advisors can contest flags, and team leaders can uphold or dismiss them. The system keeps human judgment in the review process.',
      },
    ],
    reliability: [
      'Hash-based idempotency prevents duplicate call processing.',
      'Tenacity exponential backoff handles vendor API failures.',
      'Closed-set issue tags are validated before database storage.',
      'Unverified quotes are hidden from normal coaching dashboards.',
      'PII redaction is performed before storage and LLM analysis.',
    ],
    limitations: [
      'Speaker diarisation is inferred from conversational roles, not audio-level speaker separation.',
      'PII redaction uses regular expressions rather than NER or an LLM.',
      'Telephony and CRM adapters are stubs; manual upload is the exercised end-to-end source.',
      'Processing is synchronous; a background job queue was not implemented.',
      'The schema supports multiple organisations, but the dashboard assumes one organisation for the demo.',
    ],
  },

  'ai-voice-deepfake-detector': {
    subtitle: 'Deep-learning classification of human and synthetic voices',
    overview:
      'A deep-learning project that classifies audio recordings as real human speech or AI-generated speech using a hybrid CNN-LSTM architecture and MFCC-based audio features.',
    challenge:
      'Synthetic speech can sound increasingly similar to natural human speech. A classifier needs to represent relevant audio characteristics while also learning patterns across a sequence of extracted features.',
    solution:
      'The project normalises audio, extracts 40 MFCC coefficients, standardises sequence length through padding or truncation, and feeds the resulting features into a CNN-LSTM binary classification model.',
    architecture: [
      'WAV audio or microphone recording input',
      'Audio normalisation',
      'Librosa MFCC feature extraction',
      '40-coefficient audio representation',
      'Sequence padding or truncation',
      'CNN spatial feature extraction',
      'LSTM temporal sequence learning',
      'Dense binary classification output',
      'Real or synthetic voice prediction',
    ],
    engineering: [
      {
        title: 'Audio feature extraction',
        description:
          'Librosa extracts 40 Mel-Frequency Cepstral Coefficients to represent the audio in a compact feature format suitable for model training.',
      },
      {
        title: 'Sequence preparation',
        description:
          'Audio feature sequences are padded or truncated to a uniform length so that they can be processed by the neural network.',
      },
      {
        title: 'Hybrid CNN-LSTM architecture',
        description:
          'CNN layers learn local patterns in the feature representation, while LSTM layers model sequential relationships before binary classification.',
      },
      {
        title: 'Model evaluation',
        description:
          'The README describes accuracy, confusion matrix, and F1-score evaluation, alongside a reported validation accuracy of approximately 99%.',
      },
    ],
    reliability: [
      'The project supports uploaded WAV recordings and microphone input.',
      'The binary output distinguishes fake and human voice classes.',
      'The README explicitly identifies noisy recordings, codec differences, and microphone variations as real-world generalisation challenges.',
    ],
    limitations: [
      'The reported validation accuracy is not an independent real-world benchmark.',
      'Further tuning is identified as necessary for noisy and varied recording conditions.',
    ],
  },
};

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const p = getProject(slug);

  if (!p) notFound();

  const details = caseStudies[slug];

  const architecture = details?.architecture ?? p.architecture;
  const engineering = details?.engineering ?? [
    {
      title: 'Implementation approach',
      description: p.approach.join(' '),
    },
  ];

  return (
    <main
      className="inner-page case-study"
      data-category={p.category}
    >
      <Link className="back-link case-reveal" href="/projects">
        <ArrowLeft size={15} />
        All projects
      </Link>

      <header className="case-hero case-reveal">
        <div className="case-hero-meta">
          <p className="eyebrow">{p.category} / ENGINEERING CASE STUDY</p>
          <span className="case-index">PROJECT / {String(projects.indexOf(p) + 1).padStart(2, '0')}</span>
        </div>

        <h1>
          {p.title}<span className="accent">.</span>
        </h1>

        <p className="case-subtitle">
          {details?.subtitle ?? p.eyebrow}
        </p>

        <p className="case-intro">
          {details?.overview ?? p.summary}
        </p>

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
            View source on GitHub <Github size={16} />
          </a>
          <span className="case-open-source">Source code available</span>
        </div>
      </header>

      <div className="case-overview-grid case-reveal">
        <div className="case-overview-item">
          <span><Layers3 size={17} /> CATEGORY</span>
          <strong>{p.category}</strong>
        </div>
        <div className="case-overview-item">
          <span><Code2 size={17} /> TECHNOLOGIES</span>
          <strong>{p.stack.length} core technologies</strong>
        </div>
        <div className="case-overview-item">
          <span><Workflow size={17} /> PROJECT TYPE</span>
          <strong>{p.status}</strong>
        </div>
      </div>

      <div className="case-content">
        <section className="case-section case-reveal">
          <div className="case-section-heading">
            <p className="eyebrow">01 / THE CHALLENGE</p>
            <span className="case-section-icon"><Lightbulb size={20} /></span>
          </div>
          <h2>
            The problem
            <br />
            <em>worth solving.</em>
          </h2>
          <p className="case-body">
            {details?.challenge ?? p.problem}
          </p>
        </section>

        <section className="case-section case-reveal">
          <div className="case-section-heading">
            <p className="eyebrow">02 / THE SOLUTION</p>
            <span className="case-section-icon"><Code2 size={20} /></span>
          </div>
          <h2>
            From idea
            <br />
            <em>to implementation.</em>
          </h2>
          <p className="case-body">
            {details?.solution ?? p.notes}
          </p>

          <div className="engineering-grid">
            {engineering.map((item, index) => (
              <article className="engineering-card" key={item.title}>
                <span className="engineering-number">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="case-section case-reveal">
          <div className="case-section-heading">
            <p className="eyebrow">03 / SYSTEM ARCHITECTURE</p>
            <span className="case-section-icon"><Workflow size={20} /></span>
          </div>
          <h2>
            How the system
            <br />
            <em>works.</em>
          </h2>
          <p className="case-body">
            The following stages show how information moves through the
            application, from its initial input to the final output.
          </p>

          <div className="architecture-flow">
            {architecture.map((step, index) => (
              <div className="architecture-node" key={step}>
                <span className="architecture-node-number">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <div className="architecture-node-content">
                  <span>STAGE {String(index + 1).padStart(2, '0')}</span>
                  <strong>{step}</strong>
                </div>
                <ArrowUpRight className="architecture-node-arrow" size={18} />
              </div>
            ))}
          </div>
        </section>

        <section className="case-section case-reveal">
          <div className="case-section-heading">
            <p className="eyebrow">04 / ENGINEERING & RELIABILITY</p>
            <span className="case-section-icon"><ShieldCheck size={20} /></span>
          </div>
          <h2>
            Beyond the
            <br />
            <em>happy path.</em>
          </h2>

          <div className="reliability-list">
            {(details?.reliability ?? [p.notes]).map((item, index) => (
              <div className="reliability-item" key={item}>
                <span>{String(index + 1).padStart(2, '0')}</span>
                <p>{item}</p>
              </div>
            ))}
          </div>

          {details?.limitations && (
            <div className="case-limitations">
              <p className="eyebrow">KNOWN LIMITATIONS & SCOPE</p>
              {details.limitations.map((item) => (
                <p key={item}>{item}</p>
              ))}
            </div>
          )}
        </section>
      </div>

      <footer className="case-next case-reveal">
        <Link href="/projects">
          <ArrowLeft size={15} /> All projects
        </Link>
        <a href={p.github} target="_blank" rel="noreferrer">
          Explore the code <ArrowUpRight size={16} />
        </a>
      </footer>
    </main>
  );
}
