import cl from "./Experience.module.css";
import image2048 from "../../assets/pictures/2048.jpg";

const Experience = () => {
  return (
    <div className={cl.container}>
      <div className={cl.info}>
        <h1>
          Мой <h2>Опыт</h2>
        </h1>
        <div className={cl.experience}>
          <div className={cl.job}>
            <div className={cl.title}>
              <h2>Какая то компания</h2>
              <h3>какое то число и год - какое то число и год</h3>
            </div>
            <p>Че то там делал</p>
          </div>
          <div className={cl.job2}>
            <div className={cl.title}>
              <h2>Какая то компания</h2>
              <h3>какое то число и год - какое то число и год</h3>
            </div>
            <p>Че то там делал</p>
          </div>
          <div className={cl.job}>
            <div className={cl.title}>
              <h2>Какая то компания</h2>
              <h3>какое то число и год - какое то число и год</h3>
            </div>
            <p>Че то там делал</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Experience;
