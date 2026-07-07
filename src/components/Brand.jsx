import { NavLink } from "react-router-dom";

export const BRIDGEFIX_LOGO_URL =
  "https://media.licdn.com/dms/image/v2/C560BAQETcyZERGmCpw/company-logo_200_200/company-logo_200_200/0/1641210365579/bridgefix_logo?e=2147483647&v=beta&t=Bzc5YXdIKlqYdUXuuOCirgGGzmFYjOnkvRerkC_HtuE";

const Brand = ({ className = "", compact = false, linkTo = "/home" }) => {
  const content = (
    <>
      <span className="bridgefix-logo-frame">
        <img src={BRIDGEFIX_LOGO_URL} alt="BRIDGEFIX logo" className="bridgefix-logo" />
      </span>
      {!compact && (
        <span className="bridgefix-wordmark">
          <span>BRIDGEFIX</span>
          <span>TECHNOLOGY</span>
        </span>
      )}
    </>
  );

  if (linkTo) {
    return (
      <NavLink to={linkTo} className={`bridgefix-brand ${className}`.trim()}>
        {content}
      </NavLink>
    );
  }

  return <div className={`bridgefix-brand ${className}`.trim()}>{content}</div>;
};

export default Brand;
