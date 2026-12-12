import { useState } from "react";
import {
  Mail,
  Phone,
  MapPin,
  Linkedin,
  Github,
  Youtube,
  Send,
  CheckCircle2,
} from "lucide-react";
import "./Contact.scss";

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const update = (event) =>
    setForm({ ...form, [event.target.name]: event.target.value });
  const submit = (event) => {
    event.preventDefault();
    const body = `Hi Dnyaneshwar,%0D%0A%0D%0A${encodeURIComponent(form.message)}%0D%0A%0D%0AFrom: ${encodeURIComponent(form.name)} (${encodeURIComponent(form.email)})`;
    window.location.href = `mailto:dnyaneshwar.borate@gmail.com?subject=${encodeURIComponent(form.subject)}&body=${body}`;
    setSubmitted(true);
  };

  return (
    <section className="section contact-section" id="contact">
      <div className="container">
        <div className="section-heading">
          <span className="eyebrow">LET'S CONNECT</span>
          <h2>
            Get in <span className="accent-text">Touch</span>
          </h2>
          <p>
            Have a project, opportunity or just want to say hi? Feel free to
            reach out.
          </p>
        </div>
        <div className="contact-layout">
          <div className="contact-info card">
            <a
              href="mailto:dnyaneshwar.borate@gmail.com"
              className="contact-row"
            >
              <span>
                <Mail />
              </span>
              <div>
                <small>Email</small>
                <strong>dborate65@gmail.com</strong>
              </div>
            </a>
            <a href="tel:+919876543210" className="contact-row">
              <span>
                <Phone />
              </span>
              <div>
                <small>Phone</small>
                <strong>+91 9850732872</strong>
              </div>
            </a>
            <div className="contact-row">
              <span>
                <MapPin />
              </span>
              <div>
                <small>Location</small>
                <strong>Mumbai, Maharashtra</strong>
              </div>
            </div>
            <div className="contact-socials">
              <a href="https://www.linkedin.com/in/dnyaneshwar-borate-05b583174/">
                <Linkedin />
              </a>
              <a href="https://github.com/borate65">
                <Github />
              </a>
              {/* <a href="https://www.youtube.com/">
                <Youtube />
              </a> */}
            </div>
          </div>
          <form className="contact-form card" onSubmit={submit}>
            <div className="form-row">
              <input
                name="name"
                value={form.name}
                onChange={update}
                placeholder="Your Name"
                required
              />
              <input
                name="email"
                type="email"
                value={form.email}
                onChange={update}
                placeholder="Your Email"
                required
              />
            </div>
            <input
              name="subject"
              value={form.subject}
              onChange={update}
              placeholder="Subject"
              required
            />
            <textarea
              name="message"
              value={form.message}
              onChange={update}
              placeholder="Your Message"
              rows="5"
              required
            />
            <button className="btn btn-primary" type="submit">
              {submitted ? "Open your email app" : "Send Message"}{" "}
              <Send size={16} />
            </button>
            {submitted && (
              <p className="form-note">
                <CheckCircle2 size={15} /> Your email app should open with the
                message ready to send.
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
