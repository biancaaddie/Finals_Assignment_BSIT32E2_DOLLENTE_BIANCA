import Header from "../components/Header";
import HeroSection from "../components/HeroSection";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <>
      <Header
        title="Home"
        subtitle="Welcome to the home page of my personal website"
      />
      <HeroSection />
      <Footer />
    </>
  );
}