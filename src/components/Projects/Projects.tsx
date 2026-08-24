import React, { useEffect, useRef } from "react";
import cl from "./Projects.module.css";
import image2048 from "../../assets/pictures/2048.jpg";

const Projects = () => {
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
    <div id="projects" className={cl.container}>
      <div className={cl.info}>
        <h1 className={cl.title}>
          Мои <h2>Проекты</h2>
        </h1>
        <div ref={ref} className={cl.projects}>
          <div className={cl.picture}>
            <img src={image2048} />
          </div>
          <div className={cl.text}>
            <h1>01</h1>
            <h2>2048</h2>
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

export default Projects;
