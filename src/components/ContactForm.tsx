export default function ContactForm() {
  return (
    <section className="card">
      <form className="contact-form">
        <label htmlFor="name">Name</label>
        <input id="name" type="text" placeholder="Enter your name" />

        <label htmlFor="email">Email</label>
        <input id="email" type="email" placeholder="Enter your email" />

        <label htmlFor="message">Message</label>
        <textarea id="message" rows={5} placeholder="Enter your message" />

        <button type="submit">Send Message</button>
      </form>
    </section>
  );
}