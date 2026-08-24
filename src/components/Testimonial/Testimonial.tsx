import React, { useEffect, useRef } from "react";
import cl from "./Testimonial.module.css";

const Testimonial = () => {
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
          Мои <h2>Отзывы</h2>
        </h1>
      </div>
      <div className={cl.testimonials}>
        <div>s</div>
        <div className={cl.black}>s</div>
        <div>s</div>
      </div>
    </div>
  );
};

export default Testimonial;
