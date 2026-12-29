
import { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowDown, ArrowUpRight, Github, Linkedin, Mail, Menu, X,
  Sparkles, BrainCircuit, BarChart3, Code2, ExternalLink
} from "lucide-react";

type Project = {
  title: string;
  category: string;
  stream: string;
  description: string;
  tech: string[];
  status?: string;
  link?: string;
  focus: string;
  workflow: string[];
  showcase: string;
};

const projects: Project[] = [
  {
    title: "Customer Shopping Behavior Analysis",
    category: "Data Analytics",
    stream: "Data Analysis",
    description: "An end-to-end analysis of customer shopping patterns using Python, SQL and Power BI to uncover purchasing trends and business insights.",
    tech: ["Python", "SQL", "Power BI"],
    focus: "Customer segmentation, purchase patterns and business-facing insights",
    workflow: [
      "Inspect and clean customer records",
      "Explore shopping trends with Python and SQL",
      "Present findings through Power BI visuals"
    ],
    showcase: "Analytics case study"
  },
  {
    title: "Spotify Music Analytics Dashboard",
    category: "Business Intelligence",
    stream: "Data Analysis",
    description: "An interactive Power BI dashboard exploring music listening trends, artist performance and track-level insights with DAX and Power Query.",
    tech: ["Power BI", "DAX", "Power Query"],
    focus: "Music trends, artist performance and track-level exploration",
    workflow: [
      "Prepare and shape source data",
      "Build measures and interactive report views",
      "Explore patterns across tracks and artists"
    ],
    showcase: "Business intelligence dashboard"
  },
  {
    title: "Sales Performance BI Dashboard",
    category: "Business Intelligence",
    stream: "Data Analysis",
    description: "A sales analytics project using SQL and Power BI to organize performance data and surface useful business metrics.",
    tech: ["SQL", "Power BI"],
    focus: "Sales performance monitoring and KPI exploration",
    workflow: [
      "Organize sales data with SQL",
      "Define useful performance measures",
      "Build a Power BI reporting view"
    ],
    showcase: "Business intelligence dashboard"
  },
  {
    title: "Customer Churn Analysis",
    category: "Data Analytics",
    stream: "Data Analysis",
    description: "A customer churn exploration using Python data tools, visual analysis and key retention indicators to understand churn patterns.",
    tech: ["Python", "Pandas", "Matplotlib", "Seaborn"],
    focus: "Retention patterns and customer churn indicators",
    workflow: [
      "Explore customer and churn distributions",
      "Calculate retention and churn KPIs",
      "Communicate patterns through visual analysis"
    ],
    showcase: "Data analytics dashboard"
  },
  {
    title: "CivicPulse – Smart City Analytics",
    category: "Machine Learning",
    stream: "Machine Learning",
    description: "A smart-city analytics project combining data analysis, machine-learning concepts and a Streamlit interface to explore civic insights.",
    tech: ["Python", "Streamlit", "Machine Learning"],
    focus: "Smart-city data exploration and civic insight discovery",
    workflow: [
      "Prepare and explore civic datasets",
      "Apply analytical and machine-learning concepts",
      "Present insights through an interactive interface"
    ],
    showcase: "Smart-city analytics project"
  },
  {
    title: "Credit Card Fraud Detection Dashboard",
    category: "Machine Learning",
    stream: "Machine Learning",
    description: "A fraud-detection project using a Random Forest model and an interactive Streamlit dashboard to explore suspicious transaction predictions.",
    tech: ["Python", "Random Forest", "Scikit-learn", "Streamlit"],
    link: "https://github.com/24prarthana/Credit-Card-Fraud-Detection-Dashboard",
    focus: "Transaction-risk exploration and fraud prediction",
    workflow: [
      "Prepare transaction features",
      "Train and explore a Random Forest classifier",
      "Present prediction workflows in a Streamlit dashboard"
    ],
    showcase: "Machine-learning application"
  },
  {
    title: "CareerGPT – AI Resume Analyzer",
    category: "Generative AI",
    stream: "Machine Learning",
    description: "An AI-powered resume analysis application that evaluates resumes against job descriptions using Google Gemini API and generates structured feedback, skill-gap insights and job-match analysis.",
    tech: [
      "Python",
      "Google Gemini API",
      "LLMs",
      "Prompt Engineering",
      "NLP",
      "Streamlit"
    ],
    link: "https://github.com/24prarthana/AI_Resume_Analyzer",
    focus: "LLM-powered resume evaluation, job matching and skill-gap identification",
    workflow: [
      "Extract text from uploaded PDF and DOCX resumes",
      "Process resume information and job descriptions",
      "Use Gemini API and prompt engineering to generate structured AI analysis",
      "Present resume feedback and job-match insights through Streamlit"
    ],
    showcase: "Generative AI application"
  },
  {
    title: "DocuChat AI – PDF RAG Assistant",
    category: "Generative AI",
    stream: "Machine Learning",
    description: "An AI-powered document question-answering application that uses Retrieval-Augmented Generation to retrieve relevant information from uploaded PDF documents and generate context-aware answers.",
    tech: [
      "Python",
      "RAG",
      "LangChain",
      "ChromaDB",
      "Sentence Transformers",
      "Streamlit"
    ],
    focus: "Document intelligence, semantic retrieval and context-aware question answering",
    workflow: [
      "Upload PDF documents and extract their text",
      "Split document content into manageable text chunks",
      "Generate embeddings and store them in ChromaDB",
      "Retrieve relevant passages using semantic search",
      "Generate answers grounded in retrieved document context"
    ],
    showcase: "RAG-based AI application"
  },
  {
    title: "MediAgent AI – Agentic Healthcare Research Assistant",
    category: "Generative AI",
    stream: "Machine Learning",
    description: "An AI-powered healthcare research assistant in development, designed to retrieve information from trusted medical research sources, coordinate multi-step research tasks and generate structured, source-grounded summaries.",
    tech: [
      "Python",
      "LLMs",
      "RAG",
      "LangGraph",
      "Hugging Face",
      "FastAPI"
    ],
    status: "In Development",
    focus: "Agentic AI workflows, healthcare knowledge retrieval and research assistance",
    workflow: [
      "Identify and process trusted healthcare research documents",
      "Retrieve relevant information using semantic search and RAG",
      "Design multi-step research workflows using AI agents",
      "Generate structured research summaries with source references",
      "Evaluate retrieval quality and response accuracy"
    ],
    showcase: "Agentic AI research application"
  },
  {
    title: "House Price Prediction System",
    category: "Machine Learning",
    stream: "Machine Learning",
    description: "A machine-learning project that estimates house prices from property features, presented through a Streamlit application.",
    tech: ["Python", "Machine Learning", "Streamlit"],
    focus: "Property-feature exploration and price estimation",
    workflow: [
      "Explore property attributes",
      "Prepare features for a prediction model",
      "Expose estimates through a Streamlit interface"
    ],
    showcase: "Predictive modelling project"
  },
  {
    title: "AquaTrace AI",
    category: "Research & AI",
    stream: "Machine Learning",
    description: "An advanced water-quality and environmental data intelligence project in development, using real-world Kerala datasets as its foundation.",
    tech: ["Python", "Data Analysis", "Machine Learning"],
    status: "In Development",
    focus: "Water-quality and environmental data intelligence using Kerala datasets",
    workflow: [
      "Work with real-world Kerala water datasets",
      "Explore data quality and environmental patterns",
      "Develop an analytical and machine-learning workflow"
    ],
    showcase: "Research project · in development"
  },
  {
    title: "DriveEase Car Rental System",
    category: "Web Application",
    stream: "Full Stack",
    description: "A car-rental application built with Python Flask and SQL Server, focused on core rental workflows and database-backed functionality.",
    tech: ["Python Flask", "SQL Server"],
    focus: "Database-backed car rental workflows",
    workflow: [
      "Design core rental application flows",
      "Connect application logic to SQL Server",
      "Build the interface using Python Flask"
    ],
    showcase: "Web application"
  },
  {
    title: "QueueEase",
    category: "Web Application",
    stream: "Full Stack",
    description: "A queue-management web project built with PHP and MySQL.",
    tech: ["PHP", "MySQL"],
    focus: "Queue-management workflows using PHP and MySQL",
    workflow: [
      "Structure queue-related records",
      "Connect PHP pages to MySQL",
      "Implement core queue-management interactions"
    ],
    showcase: "Web application"
  },
  {
    title: "To-Do List",
    category: "Web Application",
    stream: "Full Stack",
    description: "A lightweight task-management web app built with HTML, CSS and JavaScript.",
    tech: ["HTML", "CSS", "JavaScript"],
    focus: "Simple task creation and organization in the browser",
    workflow: [
      "Create task interactions",
      "Manage task state in the interface",
      "Style a focused responsive experience"
    ],
    showcase: "Frontend project"
  },
  {
    title: "Monthly Salary & Expense Tracker",
    category: "Web Application",
    stream: "Full Stack",
    description: "A JavaScript-based tracker for organizing monthly income and expenses.",
    tech: ["JavaScript"],
    focus: "Monthly income and expense organization",
    workflow: [
      "Capture salary and expense entries",
      "Organize monthly financial records",
      "Present a simple tracking interface"
    ],
    showcase: "Frontend utility"
  },
  {
    title: "Snake Evolution Web",
    category: "Web Application",
    stream: "Full Stack",
    description: "A browser-based Snake game project with an evolving gameplay concept.",
    tech: ["HTML", "CSS", "JavaScript"],
    focus: "Browser-based Snake game with an evolving gameplay concept",
    workflow: [
      "Build the game interface",
      "Implement keyboard-driven gameplay",
      "Style the browser experience"
    ],
    showcase: "Interactive web project"
  }
];

const streams = ["All", "Machine Learning", "Data Analysis", "Full Stack"];

const skills = [
  { name: "Python", group: "Programming" },
  { name: "SQL", group: "Data" },
  { name: "Power BI", group: "Data" },
  { name: "Pandas", group: "Data" },
  { name: "NumPy", group: "Data" },
  { name: "Matplotlib", group: "Data" },
  { name: "Excel", group: "Data" },
  { name: "MySQL", group: "Database" },
  { name: "PostgreSQL", group: "Database" },
  { name: "HTML", group: "Web" },
  { name: "CSS", group: "Web" },
  { name: "JavaScript", group: "Web" },
  { name: "Java", group: "Programming" },
  { name: "PHP", group: "Web" },
  { name: "Machine Learning", group: "AI" },
  { name: "Generative AI", group: "AI" },
  { name: "LLMs", group: "AI" },
  { name: "RAG", group: "AI" },
  { name: "LangChain", group: "AI" },
  { name: "ChromaDB", group: "AI" },
  { name: "Prompt Engineering", group: "AI" }
];

function NeuralCanvas() {
  useEffect(() => {
    const canvas = document.querySelector("canvas#stars") as HTMLCanvasElement;
    if (!canvas) return;

    const ctx = canvas.getContext("2d")!;
    let w = 0, h = 0, raf = 0;

    const pts = Array.from({ length: 145 }, () => ({
      x: Math.random(),
      y: Math.random(),
      r: Math.random() * 1.6 + 0.25,
      a: Math.random() * 0.7 + 0.2,
      s: Math.random() * 0.00022 + 0.00008
    }));

    const resize = () => {
      w = canvas.width = innerWidth * devicePixelRatio;
      h = canvas.height = innerHeight * devicePixelRatio;
      canvas.style.width = innerWidth + "px";
      canvas.style.height = innerHeight + "px";
      ctx.setTransform(devicePixelRatio, 0, 0, devicePixelRatio, 0, 0);
    };

    const draw = () => {
      ctx.clearRect(0, 0, innerWidth, innerHeight);

      pts.forEach((p, i) => {
        p.y -= p.s * innerHeight * 1.8;
        if (p.y < 0) p.y = 1;

        ctx.beginPath();
        ctx.arc(p.x * innerWidth, p.y * innerHeight, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(117,225,255,${p.a})`;
        ctx.shadowBlur = 10;
        ctx.shadowColor = "#27d8ef";
        ctx.fill();

        if (i % 8 === 0) {
          const q = pts[(i + 9) % pts.length];
          const dx = (p.x - q.x) * innerWidth;
          const dy = (p.y - q.y) * innerHeight;

          if (Math.hypot(dx, dy) < 135) {
            ctx.beginPath();
            ctx.moveTo(p.x * innerWidth, p.y * innerHeight);
            ctx.lineTo(q.x * innerWidth, q.y * innerHeight);
            ctx.strokeStyle = "rgba(44,208,223,.10)";
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      });

      raf = requestAnimationFrame(draw);
    };

    resize();
    draw();
    addEventListener("resize", resize);

    return () => {
      cancelAnimationFrame(raf);
      removeEventListener("resize", resize);
    };
  }, []);

  return <canvas id="stars" />;
}

function App() {
  const [filter, setFilter] = useState("All");
  const [skillFilter, setSkillFilter] = useState("All");
  const [selected, setSelected] = useState<Project | null>(null);
  const [menu, setMenu] = useState(false);
  const [scroll, setScroll] = useState(0);

  useEffect(() => {
    const fn = () =>
      setScroll(
        (window.scrollY /
          (document.documentElement.scrollHeight - innerHeight || 1)) *
          100
      );

    addEventListener("scroll", fn);
    return () => removeEventListener("scroll", fn);
  }, []);

  const shown = useMemo(
    () => projects.filter(p => filter === "All" || p.stream === filter),
    [filter]
  );

  const skillGroups = ["All", "Programming", "Data", "Database", "Web", "AI"];

  const shownSkills = skills.filter(
    s => skillFilter === "All" || s.group === skillFilter
  );

  const close = () => setSelected(null);

  return (
    <>
      <NeuralCanvas />

      <div className="progress" style={{ width: `${scroll}%` }} />

      <header className="nav">
        <a className="brand" href="#home">Prarthana<span>.</span></a>

        <nav className={menu ? "open" : ""}>
          <a href="#projects" onClick={() => setMenu(false)}>Projects</a>
          <a href="#skills" onClick={() => setMenu(false)}>Skills</a>
          <a href="#experience" onClick={() => setMenu(false)}>Experience</a>
          <a href="#education" onClick={() => setMenu(false)}>Education</a>
          <a href="#links" onClick={() => setMenu(false)}>Links</a>
        </nav>

        <a className="contact-pill" href="#contact">
          Contact me <ArrowUpRight size={15} />
        </a>

        <button
          className="mobile-menu"
          onClick={() => setMenu(!menu)}
          aria-label="Toggle menu"
        >
          {menu ? <X /> : <Menu />}
        </button>
      </header>

      <main>
        <section className="hero section" id="home">
          <div className="hero-copy">
            <div className="availability"><i /> Open to opportunities</div>
            <p className="role">AI & ML DEVELOPER <b>/</b> DATA ANALYST</p>

            <h1>Prarthana<br /><span>Gopinath A.</span></h1>

            <p className="intro">
              I turn data into insights and build intelligent applications
              that solve real-world problems.
            </p>

            <div className="edu-chip">🎓 BCA Graduate · 2026</div>

            <div className="hero-actions">
              <a className="primary-btn" href="#projects">
                Explore projects <ArrowDown size={17} />
              </a>
              <a className="outline-btn" href="#links">Connect with me</a>
            </div>

            <p className="scroll-hint">↓ SCROLL TO EXPLORE THE NEURAL SPACE</p>
          </div>

          <div className="hero-visual">
            <div className="orbit orbit-a" />
            <div className="orbit orbit-b" />
            <div className="planet"><div className="planet-core" /></div>
            <div className="float-tag tag-python">Python · Pandas</div>
            <div className="float-tag tag-sql">SQL / Database</div>
            <div className="float-tag tag-ml">Generative AI · ML</div>

            <div className="code-window">
              <div className="window-head">
                <span /><span /><span /><b>analysis.py</b>
              </div>

              <pre>
                <em>import</em> pandas <em>as</em> pd{"\n"}
                <em>from</em> sklearn.ensemble <em>import</em> RandomForestClassifier{"\n\n"}
                df = pd.read_csv(<i>"insights.csv"</i>){"\n"}
                model = RandomForestClassifier(){"\n"}
                model.fit(X_train, y_train){"\n"}
                <strong>print</strong>(<i>"Turning data into insight."</i>){"\n"}
                <label>▸ ready_to_analyze <b>▋</b></label>
              </pre>
            </div>

            <div className="visual-caption">DATA × INTELLIGENCE × IMPACT</div>
          </div>

          <div className="sys-readout">
            SYS // DEPTH {String(Math.round(scroll * 29)).padStart(4, "0")} //{" "}
            {String(Math.round(scroll)).padStart(3, "0")}%
          </div>
        </section>

        <div className="ticker">
          <div>
            {[
              "PYTHON", "SQL", "PANDAS", "POWER BI", "MACHINE LEARNING",
              "GENERATIVE AI", "RAG", "LLMs", "MYSQL", "POSTGRESQL"
            ].map((x, i) => (
              <span key={i}>{x}<b> / </b></span>
            ))}
          </div>
        </div>

        <section className="section projects-section" id="projects">
          <div className="section-kicker">01 / SELECTED WORK</div>

          <div className="section-heading">
            <div>
              <h2>Projects<span>.</span></h2>
              <p>Things I’ve built with data, code and curiosity. Select a card to explore.</p>
            </div>

            <div className="project-count">
              <strong>{shown.length.toString().padStart(2, "0")}</strong>
              <small>PROJECTS SHOWN</small>
            </div>
          </div>

          <div className="filter-line">
            <span>STREAM</span>
            {streams.map(s => (
              <button
                key={s}
                className={filter === s ? "active" : ""}
                onClick={() => setFilter(s)}
              >
                {s}
              </button>
            ))}
          </div>

          <div className="project-grid">
            {shown.map((p, i) => (
              <motion.button
                layout
                key={p.title}
                className="project-card"
                onClick={() => setSelected(p)}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ delay: (i % 3) * 0.06 }}
              >
                <div className="card-top">
                  <span className="project-type">{p.category}</span>
                  <span className="card-arrow"><ArrowUpRight size={19} /></span>
                </div>

                <div
                  className={`project-preview preview-${
                    p.stream === "Machine Learning"
                      ? "ml"
                      : p.stream === "Data Analysis"
                      ? "data"
                      : "web"
                  }`}
                >
                  <div className="preview-orbit" />
                  <div className="preview-bars">
                    <i /><i /><i /><i /><i />
                  </div>
                  <div className="preview-code">
                    <b /><b /><b /><b />
                  </div>
                  <span>{p.showcase}</span>
                </div>

                <div className="project-icon">
                  {p.stream === "Machine Learning" ? (
                    <BrainCircuit />
                  ) : p.stream === "Data Analysis" ? (
                    <BarChart3 />
                  ) : (
                    <Code2 />
                  )}
                </div>

                <h3>{p.title}</h3>
                <p>{p.description}</p>

                <div className="tags">
                  {p.tech.map(t => <span key={t}>{t}</span>)}
                </div>

                <div className="card-cta">
                  Explore case study <ArrowUpRight size={15} />
                </div>

                {p.status && <div className="status">{p.status}</div>}
              </motion.button>
            ))}
          </div>
        </section>

        <section className="section skills-section" id="skills">
          <div className="section-kicker">02 / TOOLKIT</div>
          <h2>Skills & technologies<span>.</span></h2>
          <p className="section-lead">
            Tools I use to explore data, build models and create useful applications.
          </p>

          <div className="filter-line skill-filters">
            <span>SKILL SET</span>
            {["All", "Programming", "Data", "Database", "Web", "AI"].map(s => (
              <button
                key={s}
                className={skillFilter === s ? "active" : ""}
                onClick={() => setSkillFilter(s)}
              >
                {s}
              </button>
            ))}
          </div>

          <div className="skill-cloud">
            {shownSkills.map((s, i) => (
              <motion.div
                key={s.name}
                className="skill-chip"
                initial={{ opacity: 0, scale: 0.85 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.025 }}
              >
                <span className="skill-dot" />{s.name}
              </motion.div>
            ))}
          </div>

          <div className="skill-dashboard">
            <div>
              <small>CORE STRENGTHS</small>
              <h3>Tools I build with</h3>
              <p>
                Practical, project-led experience across analytics,
                programming and application development.
              </p>
            </div>

            {[
              ["Python", "Programming & analysis"],
              ["SQL", "Querying & databases"],
              ["Power BI", "Dashboards & reporting"],
              ["Machine Learning", "Applied project work"]
            ].map(([name, desc], i) => (
              <div className="skill-meter" key={name}>
                <div><b>{name}</b><small>{desc}</small></div>
                <span className="meter-track">
                  <i style={{ width: ["92%", "90%", "88%", "72%"][i] }} />
                </span>
              </div>
            ))}
          </div>

          <div className="skill-note">
            <Sparkles size={18} />
            <span>
              Currently deepening practical skills in machine learning and
              Generative AI through hands-on projects.
            </span>
          </div>
        </section>

        <section className="section experience-section" id="experience">
          <div className="section-kicker">03 / EXPERIENCE</div>
          <h2>Where I’ve learned<span>.</span></h2>

          <div className="timeline">
            <div className="timeline-mark" />
            <div className="timeline-card">
              <div className="timeline-date">INTERNSHIP EXPERIENCE</div>
              <h3>Python / Data Analytics Intern</h3>
              <h4>Nearlearn</h4>
              <p>
                Worked with Python, SQL, Pandas, Excel, machine learning
                and Power BI across data cleaning, preprocessing, statistical
                analysis, SQL querying, visualization and dashboard development.
                Completed an individual project.
              </p>

              <div className="tags">
                {["Python", "SQL", "Pandas", "Machine Learning", "Excel", "Power BI"].map(t => (
                  <span key={t}>{t}</span>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="section education-section" id="education">
          <div className="section-kicker">04 / EDUCATION</div>
          <h2>Education<span>.</span></h2>

          <div className="education-card">
            <div className="edu-symbol">BCA</div>
            <div>
              <h3>Bachelor of Computer Applications</h3>
              <p>Graduated · 2026</p>
              <small>
                Building a foundation in computing, programming and
                data-driven problem solving.
              </small>
            </div>
            <span className="edu-year">2026</span>
          </div>
        </section>

        <section className="section links-section" id="links">
          <div className="section-kicker">05 / FIND ME ONLINE</div>
          <h2>Let’s connect<span>.</span></h2>
          <p className="section-lead">
            Explore my work and reach out for opportunities or collaboration.
          </p>

          <div className="link-cards">
            <a href="https://github.com/24prarthana" target="_blank" rel="noreferrer">
              <Github />
              <span><b>GitHub</b><small>Explore my repositories</small></span>
              <ArrowUpRight />
            </a>

            <a
              href="https://www.linkedin.com/in/prarthana-gopinath-a-85ab342b8/"
              target="_blank"
              rel="noreferrer"
            >
              <Linkedin />
              <span><b>LinkedIn</b><small>Connect professionally</small></span>
              <ArrowUpRight />
            </a>

            <a href="mailto:aprarthana24@gmail.com">
              <Mail />
              <span><b>Email</b><small>aprarthana24@gmail.com</small></span>
              <ArrowUpRight />
            </a>
          </div>
        </section>

        <section className="contact-section" id="contact">
          <div className="contact-glow" />
          <div className="section-kicker">06 / CONTACT</div>
          <h2>Have a problem<br />worth solving?</h2>
          <p>Let’s turn ideas into something meaningful.</p>

          <div className="contact-actions">
            <a
              className="primary-btn"
              href="https://github.com/24prarthana"
              target="_blank"
              rel="noreferrer"
            >
              Explore GitHub <ArrowUpRight size={17} />
            </a>

            <a
              className="outline-btn"
              href="https://www.linkedin.com/in/prarthana-gopinath-a-85ab342b8/"
              target="_blank"
              rel="noreferrer"
            >
              Connect on LinkedIn <ArrowUpRight size={17} />
            </a>
          </div>
        </section>
      </main>

      <footer>
        <a className="brand" href="#home">Prarthana<span>.</span></a>
        <small>Designed & built with curiosity · © 2026</small>
        <a href="#home">BACK TO TOP ↑</a>
      </footer>

      <AnimatePresence>
        {selected && (
          <motion.div
            className="modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={close}
          >
            <motion.div
              className="project-modal"
              initial={{ y: 25, scale: 0.96 }}
              animate={{ y: 0, scale: 1 }}
              exit={{ y: 20, scale: 0.96 }}
              onClick={e => e.stopPropagation()}
            >
              <button className="modal-close" onClick={close}>
                <X />
              </button>

              <span className="project-type">{selected.category}</span>
              <h2>{selected.title}</h2>
              <p>{selected.description}</p>

              <div className="case-focus">
                <small>PROJECT FOCUS</small>
                <p>{selected.focus}</p>
              </div>

              <h4>WORKFLOW</h4>
              <ol className="workflow-list">
                {selected.workflow.map((step, i) => (
                  <li key={step}>
                    <span>0{i + 1}</span>{step}
                  </li>
                ))}
              </ol>

              <h4>TECH STACK</h4>
              <div className="tags">
                {selected.tech.map(t => <span key={t}>{t}</span>)}
              </div>

              {selected.status && <p className="status">{selected.status}</p>}

              {selected.link && (
                <a
                  className="primary-btn modal-link"
                  href={selected.link}
                  target="_blank"
                  rel="noreferrer"
                >
                  View repository <ExternalLink size={16} />
                </a>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export default App;
