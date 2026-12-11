
function About() {
  return (
    <section className="page">
      <p className="section-subtitle">GET TO KNOW ME</p>
      <h1>About Me</h1>

      <div className="about-content">
        <p>
          I am a Computer Engineering student with an interest
          in software development and web technologies. I enjoy
          learning new concepts, working on projects, and
          continuously improving my technical skills.
        </p>

        <p>
          I am looking for opportunities to gain real-world
          experience, collaborate with teams and grow as a
          software developer.
        </p>
      </div>

      <h2>Education</h2>

      <div className="education-grid">
        <div className="info-card">
          <span className="year">2026</span>
          <h3>Pimpri Chinchwad College of Engineering</h3>
          <p>B.Tech - Computer Engineering</p>
          <strong>Approximately 7 CGPA</strong>
        </div>

        <div className="info-card">
          <span className="year">2023</span>
          <h3>B.P.P. College of Science</h3>
          <p>Higher Secondary Certificate (HSC)</p>
          <strong>87.83%</strong>
        </div>

        <div className="info-card">
          <span className="year">2021</span>
          <h3>Bhimashankar Primary and Secondary School</h3>
          <p>Secondary School Certificate (SSC)</p>
          <strong>91.40%</strong>
        </div>
      </div>
    </section>
  )
}

export default About
