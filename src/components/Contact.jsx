import "../styles/Contact.css";
import { useState } from "react";
import {
  FaEnvelope,
  FaGithub,
  FaLinkedin,
  FaLocationDot,
} from "react-icons/fa6";

function Contact() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);

    setTimeout(() => {
      setSubmitted(false);
    }, 3000);

    e.target.reset();
  };

  return (
    <section className="contact" id="contact">

      <h2>Let's Connect</h2>

      <div className="contact-container">

        <div className="contact-info">

          <h3>Let's Build Something Amazing!</h3>

          <p>
            I'm always excited to learn, collaborate,
            and work on creative web projects.
          </p>

          <div className="info-item">
            <FaEnvelope />
            <span>vedanshirangrej49@email.com</span>
          </div>

          <div className="info-item">
            <FaLocationDot />
            <span>India</span>
          </div>

          <div className="social-links">

            <a href="#">
              <FaGithub />
            </a>

            <a href="#">
              <FaLinkedin />
            </a>

          </div>

        </div>

        <form onSubmit={handleSubmit}>

          <input
            type="text"
            placeholder="Your Name"
            required
          />

          <input
            type="email"
            placeholder="Email Address"
            required
          />

          <input
            type="text"
            placeholder="Subject"
            required
          />

          <textarea
            rows="6"
            placeholder="Your Message"
            required
          />

          <button type="submit">
            Send Message
          </button>

          {submitted && (
            <p className="success">
              ✅ Message saved successfully!
            </p>
          )}

        </form>

      </div>

    </section>
  );
}

export default Contact;