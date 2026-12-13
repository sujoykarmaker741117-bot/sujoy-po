import { useEffect, useState } from "react";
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
import Footer from "./Componet/Footer";
import FindMe from "./Componet/FindMe";
import ResumeDownloads from "./Componet/ResumeDownloads";

const portfolio = {
  name: "Sujoy Karmaker Santo",
  role: "Frontend Developer",
  image: profileImage,

  description:
    "Welcome to my portfolio! I'm a passionate frontend developer with an interest in modern web development. I specialize in building responsive, creative and user-friendly web applications.",
};

const App = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [isLeaving, setIsLeaving] = useState(false);

  useEffect(() => {
    if (window.location.hash) {
      window.history.replaceState(
        window.history.state,
        "",
        window.location.pathname + window.location.search,
      );
    }

    window.scrollTo(0, 0);

    const leaveTimer = window.setTimeout(() => setIsLeaving(true), 850);
    const removeTimer = window.setTimeout(() => setIsLoading(false), 1200);

    return () => {
      window.clearTimeout(leaveTimer);
      window.clearTimeout(removeTimer);
    };
  }, []);

  return (
    <>
      {isLoading && (
        <div
          className={`page-loader${isLeaving ? " page-loader--leaving" : ""}`}
          role="status"
          aria-label="Loading portfolio"
        >
          <div className="loader-content">
            <img className="loader-mark" src={portfolio.image} alt="" />
            <p className="loader-name">{portfolio.name}</p>
            <p className="loader-caption">Full Stack Developer</p>
            <div className="loader-track" aria-hidden="true">
              <span />
            </div>
          </div>
        </div>
      )}
      <Navbar />

      <main>
        <Hero portfolio={portfolio} />

        <About portfolio={portfolio} />

        <Service />

        <Education />

        <Certificates />

        <Work />

        <Exploring/>
        <FindMe />
        <ResumeDownloads />
        <Contact />
      </main>
      <Footer />
    </>
  );
};

export default App;
