import cl from "./ContactForm.module.css";
import MyLinks from "../../assets/icons/MyLinks/MyLinks";

const ContactForm = () => {
  return (
    <div id="contacts" className={cl.container}>
      <form>
        <input placeholder="Твоё имя" />
        <input placeholder="Твоё имя" />
        <input placeholder="Email" />
        <input placeholder="Твой сайт (если есть)" />
        <textarea className={cl.help} placeholder="Чем я могу помочь?*" />
        <div className={cl.buttons}>
          <button>Связаться</button>
          <div className={cl.links}>
            <MyLinks />
          </div>
        </div>
        <div className={cl.linksMobule}>
            <MyLinks />
          </div>
      </form>
      <div className={cl.info}>
        <div>
          <div className={cl.text}>
            <h1>Давайте</h1> <h2>поговорим</h2> <h1 className={cl.about}>о</h1>
          </div>
          <h1 className={cl.specialWithoutAbout}>деталях</h1>
          <h1 className={cl.specialWithAbout}>о деталях</h1>
        </div>
        <p>
          Я стремлюсь расширить границы творчества, чтобы создавать уникальные,
          удобные для пользователей сайты
        </p>
      </div>
    </div>
  );
};

export default ContactForm;
