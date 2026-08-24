import React, { useEffect, useRef } from "react";
import cl from "./Skills.module.css";
import Git from "../../assets/icons/Skills/Git";
import JavaScript from "../../assets/icons/Skills/JavaScript";
import TypeScript from "../../assets/icons/Skills/TypeScript";

const Skills = () => {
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
    <div id="skills" className={cl.container}>
      <div ref={ref} className={cl.title}>
        <h1>
          Мои <h2>Навыки</h2>
        </h1>
      </div>
      <div className={cl.skills}>
        <div>
          <Git /> Git
        </div>
        <div>
          <JavaScript /> JavaScript
        </div>
        <div>
          <TypeScript /> TypeScript
        </div>
        <div>
          <TypeScript /> TypeScript
        </div>
        <div>
          <TypeScript /> TypeScript
        </div>
        <div>
          <TypeScript /> TypeScript
        </div>
        <div>
          <TypeScript /> TypeScript
        </div>
        <div>
          <TypeScript /> TypeScript
        </div>
        <div>
          <TypeScript /> TypeScript
        </div>
        <div>
          <TypeScript /> TypeScript
        </div>
      </div>
    </div>
  );
};

export default Skills;
