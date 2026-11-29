import { useLayoutEffect } from "react";
import Navbar from "./Componet/Navbar";
import Hero from "./Componet/Hero";
import About from "./Componet/About";
import Work from "./Componet/Work";
import Contact from "./Componet/Contact";
import Service from "./Componet/Service";



import "./index.css";
import profileImage from "./img/me.jpeg";
import Education from "./Componet/Education";
import Exploring from "./Componet/Exporling";
import Certificates from "./Componet/Certificates";

const portfolio = {
  name: "Sujoy Karmaker Santo",
  role: "Frontend Developer",
  image: profileImage,

  description:
    "Welcome to my portfolio! I'm a passionate frontend developer with an interest in modern web development. I specialize in building responsive, creative and user-friendly web applications.",
};

const App = () => {
  useLayoutEffect(() => {
    if (window.location.hash) {
      window.history.replaceState(
        window.history.state,
        "",
        window.location.pathname + window.location.search,
      );
    }

    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <Navbar />

      <main>
        <Hero portfolio={portfolio} />

        <About portfolio={portfolio} />

        <Service />

        <Education />

        <Certificates />

        <Work />

        <Exploring/>
        <Contact />
      </main>
    </>
  );
};

export default App;
