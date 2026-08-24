import cl from "./Header.module.css";
import Logo from "../../assets/icons/Logo";
import Download from "../../assets/icons/Download";
import Menu from "../../assets/icons/Menu";
import { useState } from "react";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState<boolean>(false);
  const [menuclass, setMenuclass] = useState<string>(
    `${cl.menu} ${cl.isVisible}`,
  );
  const [disabled, setDisabled] = useState<boolean>(false);

  const scrollTo = (selector: string) => {
    const el = document.querySelector(selector);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const openMenu = () => {
    if (isMenuOpen === false) {
      setDisabled(true);
      setMenuclass(`${cl.menu} ${cl.isVisible}`);
      setIsMenuOpen(true);
      setTimeout(() => setDisabled(false), 500)
    } else {
      setDisabled(true);
      setMenuclass(`${cl.menu} ${cl.isNotVisible}`);
      setTimeout(() => {
        setIsMenuOpen(false);
        setDisabled(false);
      }, 500);
    }
  };

  return (
    <>
      <header>
        <div className={cl.container}>
          <div>
            <button
              type="button"
              onClick={() => scrollTo("#home")}
              className={cl.home}
              aria-label="На главную"
            >
              <Logo />
              <h5>Портфолио</h5>
            </button>
          </div>
          <div className={cl.taskbar}>
            <div className={cl.link} onClick={() => scrollTo("#aboutMe")}>
              <h5>Обо мне</h5>
            </div>
            <div className={cl.link} onClick={() => scrollTo("#skills")}>
              <h5>Навыки</h5>
            </div>
            <div className={cl.link} onClick={() => scrollTo("#projects")}>
              <h5>Проекты</h5>
            </div>
            <div className={cl.link} onClick={() => scrollTo("#contacts")}>
              <h5>Мои контакты</h5>
            </div>
          </div>

          <button className={cl.resume}>
            <span>Резюме</span> <Download />
          </button>
          <button
            className={cl.menuButton}
            onClick={openMenu}
            disabled={disabled}
          >
            <Menu />
          </button>
        </div>
      </header>

      {isMenuOpen && (
        <div className={menuclass}>
          <div className={cl.link} onClick={() => scrollTo("#aboutMe")}>
            <h5>Обо мне</h5>
          </div>
          <div className={cl.link} onClick={() => scrollTo("#skills")}>
            <h5>Навыки</h5>
          </div>
          <div className={cl.link} onClick={() => scrollTo("#projects")}>
            <h5>Проекты</h5>
          </div>
          <div className={cl.link} onClick={() => scrollTo("#contacts")}>
            <h5>Мои контакты</h5>
          </div>
          <button className={cl.resumeMobule}>
            <span>Резюме</span> <Download />
          </button>
        </div>
      )}
    </>
  );
};

export default Header;
