
function Home() {
  return (
    <section className="hero">
      <div className="hero-content">
        <p className="greeting">HELLO, I'M</p>

        <h1>Sudarshan Gaikwad</h1>

        <h2>Computer Engineering Student</h2>

        <h3>Software Developer | AI/ML Enthusiast</h3>

        <p className="description">
          I am a Computer Engineering student with an interest
          in software development, artificial intelligence and
          web technologies. I enjoy building real-world projects,
          learning new technologies and solving problems.
        </p>

        <div className="hero-buttons">
          <button onClick={() => window.location.href = 'mailto:sudarshangaikwad909@gmail.com'}>
            Contact Me
          </button>
        </div>

        <div className="hero-details">
          <span>Nashik</span>
          <span>Pune, Maharashtra</span>
        </div>
      </div>

      <div className="hero-image">
        <img
          src="/images/profile.webp"
          alt="Sudarshan Gaikwad"
        />
      </div>
    </section>
  )
}

export default Home
