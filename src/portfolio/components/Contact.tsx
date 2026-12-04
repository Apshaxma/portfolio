import { Linkedin, Mail } from "lucide-react";
import { type FormEvent } from "react";
import { PROFILE } from "../data";
import { GitHub } from "./GitHub";
import { SectionHeading } from "./SectionHeading";

export function Contact() {
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const fields = new FormData(event.currentTarget);
    const name = fields.get("name");
    const email = fields.get("email");
    const message = fields.get("message");
    const subject = encodeURIComponent(`Portfolio message from ${name}`);
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\n${message}`,
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
  }

  return (
    <section
      id="contact"
      className="site-section site-shell contact-section"
      aria-labelledby="contact-title"
    >
      <div>
        <SectionHeading
          id="contact-title"
          title="Let’s get in touch"
          description="I’m open to full-time AI/ML engineering opportunities."
        />
        <p className="contact-location">{PROFILE.location}</p>
        <div className="contact-links">
          <a
            className="text-link contact-link"
            href={`mailto:${PROFILE.email}`}
          >
            <Mail aria-hidden="true" size={18} />
            {PROFILE.email}
          </a>
          <a className="text-link contact-link" href={PROFILE.linkedin}>
            <Linkedin aria-hidden="true" size={18} />
            LinkedIn
          </a>
          <GitHub />
        </div>
      </div>
      <form
        className="detail-panel contact-form"
        onSubmit={handleSubmit}
        aria-label="Draft an email"
      >
        <div className="contact-fields">
          <label>
            Your name
            <input name="name" autoComplete="name" required maxLength={120} />
          </label>
          <label>
            Your email
            <input
              name="email"
              type="email"
              autoComplete="email"
              required
              maxLength={254}
            />
          </label>
        </div>
        <label>
          Message
          <textarea name="message" rows={4} required maxLength={2000} />
        </label>
        <p id="email-help">
          This opens a draft in your email app for you to send.
        </p>
        <button
          type="submit"
          className="button button-primary"
          aria-describedby="email-help"
        >
          <Mail size={17} aria-hidden="true" />
          Open email app
        </button>
      </form>
    </section>
  );
}
