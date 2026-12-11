
function Projects() {
  const projects = [
    {
      number: '01',
      name: 'Placement Intelligence',
      subtitle: 'AI-Powered Personalised Placement Preparation Platform',
      tech: [
        'React',
        'Vite',
        'Django REST Framework',
        'Gemini API',
        'RAG',
        'JWT'
      ],
      points: [
        'Co-developed a generative AI platform as part of a team of four for personalised campus placement preparation based on resumes, target companies, roles, job descriptions and available preparation days.',
        'Built a resume analyser combining rule-based scoring and LLM-assisted semantic analysis to generate alignment scores, matched and missing skills, and improvement suggestions.',
        'Designed a RAG pipeline using embeddings, a vector index and company, role and interview-round metadata filters to generate grounded preparation roadmaps and practice questions.',
        'Implemented a voice-based mock interview module with speech-to-text, text fallback and LLM-based evaluation covering strengths, missing concepts, model answers and follow-up questions.',
        'Used JWT authentication with a React frontend and Django REST backend. Co-authored a research paper on the system.'
      ]
    },
    {
      number: '02',
      name: 'CropLeaf',
      subtitle: 'Crop Leaf Disease Detection Web Application',
      tech: [
        'HTML',
        'CSS',
        'Deep Learning',
        'CNN',
        'ResNet-50',
        'Django'
      ],
      points: [
        'Developed a Django-based web application for crop leaf disease detection using a fine-tuned ResNet-50 CNN model.',
        'Implemented image upload functionality and real-time disease predictions.',
        'Added user authentication and a responsive user interface.',
        'Designed light and dark UI modes to improve user experience.'
      ]
    },
    {
      number: '03',
      name: 'Fraud Detection',
      subtitle: 'Comparative Study of Machine Learning Models',
      tech: [
        'Machine Learning',
        'Python',
        'Decision Tree',
        'Random Forest',
        'XGBoost',
        'SVM'
      ],
      points: [
        'Conducted a comparative study of payment fraud detection using machine learning models.',
        'Evaluated model performance using accuracy, precision, recall and F1-score.',
        'Compared model effectiveness to identify a suitable approach for minimizing false positives in fraud detection.'
      ]
    }
  ]

  return (
    <section className="page">
      <p className="section-subtitle">WHAT I HAVE BUILT</p>
      <h1>My Projects</h1>

      <div className="projects-list">
        {projects.map((project) => (
          <article className="project-card" key={project.number}>
            <span className="project-number">{project.number}</span>

            <h2>{project.name}</h2>
            <h3>{project.subtitle}</h3>

            <div className="tech-list">
              {project.tech.map((tech) => (
                <span key={tech}>{tech}</span>
              ))}
            </div>

            <ul>
              {project.points.map((point, index) => (
                <li key={index}>{point}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  )
}

export default Projects
