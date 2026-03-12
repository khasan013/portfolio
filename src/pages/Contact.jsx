import { FaWhatsapp, FaEnvelope } from "react-icons/fa";

function Contact() {
  return (
    <section className="section contact">

      <h2 className="contact-title">Contact Me</h2>

      <p className="contact-sub">
        Have a project in mind or want to collaborate? Reach out directly.
      </p>

      <div className="contact-icons">

        {/* WhatsApp */}
        <a
          href="https://wa.me/8801303057903"
          target="_blank"
          rel="noopener noreferrer"
          className="contact-icon"
        >
          <FaWhatsapp />
          <span>WhatsApp</span>
        </a>

        {/* Email */}
        <a
          href="mailto:khalidhasan837@gmail.com"
          className="contact-icon"
        >
          <FaEnvelope />
          <span>Email      </span>
        </a>

      </div>

    </section>
  );
}

export default Contact;