import React from "react";
import Logo from "../../assets/icons/Logo";
import cl from "./Footer.module.css";

const Footer = () => {
  return (
    <div className={cl.footer}>
      <div className={cl.container}>
        <div className={cl.logo}>
          <Logo />
          <h5>Портфолио</h5>
        </div>
        <div className={cl.linkFigma}>
          <p>@2019-2023 Personal</p>
          <p>Made in Figma</p>
        </div>
      </div>
    </div>
  );
};

export default Footer;
