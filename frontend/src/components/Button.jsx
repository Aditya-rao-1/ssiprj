import React from "react";
import { Link as LinkScroll } from "react-scroll";
import ButtonSvg from "../assets/ButtonSvg";

/**
 * Props:
 * - className, href (string), to (string - react-scroll target), onClick, children, px, white (boolean)
 *
 * Priority: if `to` is provided we render a react-scroll Link (smooth scroll).
 * Otherwise if `href` is provided we render an <a> (normal navigation).
 * Otherwise we render a <button>.
 */
const Button = ({ className, href, to, onClick, children, px, white }) => {
  const classes = `button cursor-pointer relative inline-flex items-center justify-center h-11 transition-colors overflow-hidden hover:text-color-1 ${

    px || "px-7"
  } ${white ? "text-black" : "text-n-1"} ${className || ""}`;
  const spanClasses = "relative z-10";

  const renderButton = () => (
    <button type="button" className={classes} onClick={onClick}>
      <span className={spanClasses}>{children}</span>
      {ButtonSvg(white)}
    </button>
  );

  const renderLink = () => (
    <a href={href} className={classes} onClick={onClick}>
      <span className={spanClasses}>{children}</span>
      {ButtonSvg(white)}
    </a>
  );

  const renderScrollLink = () => (
    <LinkScroll
      to={to}
      smooth
      spy={false}
      offset={-100} // adjust if your header requires a different offset
      className={classes}
      onClick={onClick}
      role="link"
    >
      <span className={spanClasses}>{children}</span>
      {ButtonSvg(white)}
    </LinkScroll>
  );

  if (to) return renderScrollLink();
  if (href) return renderLink();
  return renderButton();
};

export default Button;
