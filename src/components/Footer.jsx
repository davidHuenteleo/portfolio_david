import { SOCIAL_LINKS } from "../styles/utils/data";

export const Footer = () => {
  return (
    <nav className="wrapper has-padding">
      <div className="footer">
        {SOCIAL_LINKS.map((item) => (
          <a
            key={item.name}
            href={item.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Visita mi perfil de ${item.name}`}
          >
            <img src={item.icon} alt={item.name} className="icon" />
          </a>
        ))}
      </div>
    </nav>
  );
};

export default Footer;
