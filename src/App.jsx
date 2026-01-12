import Navbar from "./sections/Navbar.jsx";
import Hero from "./sections/Hero.jsx";
import About from "./sections/About.jsx";
import Projects from "./sections/Projects.jsx";
import Contact from "./sections/Contact.jsx";
import Footer from "./sections/Footer.jsx";
import { useEffect } from "react";

const App = () => {

  useEffect(() => {
    window.scrollTo(0, 0);

    if (window.location.hash) {
      window.history.replaceState(null, "", window.location.pathname);
    }
  }, []);

  return (
    <>
      <Navbar />
      <div className="container mx-auto max-w-7xl">
        <Hero />
        <About />
        <Projects />
      </div>
      <Contact />
      <Footer />
    </>
  );
};

export default App;
