
function Contact() {
  return (
    <section className="page">
      <p className="section-subtitle">LET'S CONNECT</p>
      <h1>Contact Me</h1>

      <p className="contact-intro">
        Feel free to contact me for opportunities,
        collaborations or professional discussions.
      </p>

      <div className="contact-grid">
        <a href="tel:+919834609373" className="contact-card">
          <h3>Phone</h3>
          <p>+91 9834609373</p>
        </a>

        <a
          href="mailto:sudarshangaikwad909@gmail.com"
          className="contact-card"
        >
          <h3>Email</h3>
          <p>sudarshangaikwad909@gmail.com</p>
        </a>

        <div className="contact-card">
          <h3>Location</h3>
          <p>Nashik | Pune, Maharashtra</p>
        </div>
      </div>
    </section>
  )
}

export default Contact
