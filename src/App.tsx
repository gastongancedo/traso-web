import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { Problems } from "./components/Problems";
import { Services } from "./components/Services";
import { Method } from "./components/Method";
import { Projects } from "./components/Projects";
import { Team } from "./components/Team";
import { TestimonialsScroll } from "./components/ui/testimonial-scroll";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";
import { WhatsAppButton } from "./components/WhatsAppButton";
import { ProjectPage } from "./pages/ProjectPage";

function HomePage() {
  return (
    <div style={{ background: "#F7F6F2" }}>
      <Navbar />
      <Hero />
      <Problems />
      <Services />
      <Method />
      <Projects />
      <Team />
      <TestimonialsScroll />
      <Contact />
      <Footer />
      <WhatsAppButton />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/proyecto/:slug" element={<ProjectPage />} />
      </Routes>
    </BrowserRouter>
  );
}
