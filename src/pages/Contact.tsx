import Header from "../components/Header";
import ContactSection from "../components/ContactSection";
import ContactForm from "../components/ContactForm";
import Footer from "../components/Footer";

export default function Contact() {
  return (
    <>
      <Header title="Contact Me" subtitle="Reach out through this page" />
      <ContactSection />
      <ContactForm />
      <Footer />
    </>
  );
}