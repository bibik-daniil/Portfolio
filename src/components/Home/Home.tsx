import React, { useEffect, useRef } from "react";
import cl from "./Home.module.css";
import Boy from "../../assets/icons/Boy/Boy";
import MyLinks from "../../assets/icons/MyLinks/MyLinks";

const Home = () => {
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
    <div id="home" className={cl.home}>
      <div className={cl.info}>
        <div ref={ref} className={cl.text}>
          <p>
            <span>
              Привет, меня зовут <span className={cl.name}>Бибик Даниил.</span>
            </span>
          </p>
          <p>
            <span>
              <span className={cl.name}>
                Фронтэнд <span className={cl.developer}>Разработчик</span>
              </span>
            </span>
          </p>
          <p>
            <span>
              Живу в <span className={cl.name}>России.</span>
            </span>
          </p>
          <p className={cl.aboutMe}>
            Lorem ipsum, dolor sit amet consectetur adipisicing elit. Placeat
            dicta laboriosam atque quaerat provident quam totam, dolorum
            voluptatum, facilis natus ipsum! Esse iure distinctio error quas
            dolorem accusamus eius aliquam!
          </p>
        </div>
        <div className={cl.picture}>
          <Boy />
        </div>
        <div className={cl.textMobule}>
          <p>
            <span>
              Привет, меня зовут <span className={cl.name}>Бибик Даниил.</span>
            </span>
          </p>
          <p>
            <span>
              <span className={cl.name}>
                Фронтэнд <span className={cl.developer}>Разработчик</span>
              </span>
            </span>
          </p>
          <p>
            <span>
              Живу в <span className={cl.name}>России.</span>
            </span>
          </p>
          <p className={cl.aboutMe}>
            Lorem ipsum, dolor sit amet consectetur adipisicing elit. Placeat
            dicta laboriosam atque quaerat provident quam totam, dolorum
            voluptatum, facilis natus ipsum! Esse iure distinctio error quas
            dolorem accusamus eius aliquam!
          </p>
        </div>
      </div>
      <div className={cl.links}>
        <MyLinks />
      </div>
    </div>
  );
};

export default Home;
