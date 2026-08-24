import "./App.css";
import Home from "./components/Home/Home";
import Skills from "./components/Skills/Skills";
import Projects from "./components/Projects/Projects";
import AboutMe from "./components/AboutMe/AboutMe";
import Header from "./components/Header/Header";
import ContactForm from "./components/ContactForm/ContactForm"
import Footer from "./components/Footer/Footer";
import Experience from "./components/Experience/Experience";
import Testimonial from "./components/Testimonial/Testimonial";

function App() {
  return (
      <div className="App">
        <Header />
        <Home />
        <Skills />
        <Experience />
        <AboutMe />
        <Projects />
        <Testimonial />
        <ContactForm />
        <Footer />
      </div>
  );
}

export default App;
