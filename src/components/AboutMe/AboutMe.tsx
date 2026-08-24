import React, { useEffect, useRef } from "react";
import cl from "./AboutMe.module.css";
import BoyForAboutMe from "../../assets/icons/BoyForAboutMe/BoyForAboutMe";

const AboutMe = () => {
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          element.classList.add("is-visible");
          observer.unobserve(element);
        }
      });
    });

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div id="aboutMe" className={cl.container}>
      <div  ref={ref} className={cl.info}>
        <div>
          <BoyForAboutMe />
          <div className={cl.text}>
            <h1>
              Обо <h2>Мне</h2>
            </h1>
            <p>
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Eveniet
              sequi eius alias enim pariatur, qui tenetur odio soluta mollitia
              incidunt error repudiandae magni, nisi magnam. Dolor, sequi
              quibusdam. Consectetur, fugiat?
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutMe;
