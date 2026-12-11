
function Skills() {
  const skillGroups = [
    {
      title: 'Programming Languages',
      skills: ['Python', 'C++', 'SQL', 'JavaScript', 'HTML', 'CSS']
    },
    {
      title: 'AI / Machine Learning',
      skills: [
        'Deep Learning',
        'CNN',
        'Machine Learning',
        'Gemini API',
        'LLM APIs',
        'Retrieval-Augmented Generation (RAG)'
      ]
    },
    {
      title: 'Developer Tools',
      skills: [
        'Jupyter Notebook',
        'Google Colab',
        'VS Code',
        'React',
        'Vite',
        'Django REST Framework'
      ]
    },
    {
      title: 'Cloud & Databases',
      skills: ['MongoDB', 'MySQL', 'SQLite']
    },
    {
      title: 'Soft Skills',
      skills: [
        'Problem Solving',
        'Team Collaboration',
        'Communication'
      ]
    }
  ]

  return (
    <section className="page">
      <p className="section-subtitle">WHAT I KNOW</p>
      <h1>Technical Skills</h1>

      <div className="skills-grid">
        {skillGroups.map((group) => (
          <div className="skill-card" key={group.title}>
            <h2>{group.title}</h2>

            <div className="skill-list">
              {group.skills.map((skill) => (
                <span key={skill}>{skill}</span>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="interests">
        <h2>Relevant Coursework</h2>
        <p>
          Data Structures & Algorithms · Machine Learning ·
          Database Management Systems · Operating Systems
        </p>

        <h2>Areas of Interest</h2>
        <p>Machine Learning · Data Science · Data Analysis</p>
      </div>
    </section>
  )
}

export default Skills
