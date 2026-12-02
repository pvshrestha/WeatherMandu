import { useState } from "react";

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event) {
    event.preventDefault();
    setSubmitted(true);
    event.currentTarget.reset();
  }

  return (
    <article className="content-card contact-card">
      <p className="eyebrow">GET IN TOUCH</p>
      <h1>Contact us</h1>
      <p className="page-lead">Have a question or suggestion? Send us a message.</p>
      <form className="contact-form" onSubmit={handleSubmit}>
        <div className="form-field">
          <label htmlFor="contact-name">Name</label>
          <input id="contact-name" name="name" type="text" autoComplete="name" required />
        </div>
        <div className="form-field">
          <label htmlFor="contact-email">Email</label>
          <input id="contact-email" name="email" type="email" autoComplete="email" required />
        </div>
        <div className="form-field">
          <label htmlFor="contact-message">Message</label>
          <textarea id="contact-message" name="message" rows="6" required />
        </div>
        <button className="primary-button" type="submit">Send message</button>
        {submitted && (
          <p className="success-message" role="status">
            Thanks for reaching out. Your message has been recorded in this session.
          </p>
        )}
      </form>
      <p className="form-note">This demo form does not send data to a server.</p>
    </article>
  );
}
