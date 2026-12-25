import { TEXT_HERO } from "../styles/utils/data";

export const Herotext = ({
  title = TEXT_HERO.title,
  image = null,
  titleEnd = null,
  subtitle = TEXT_HERO.subtitle,
}) => {
  return (
    <nav id="Herotext" className="wrapper has-padding">
      <div className="title">
        <h1>
          {title}
          {image && (
            <img src={image} alt="" className="hero-text__inline-img" />
          )}
          {titleEnd}
        </h1>
        <p>{subtitle}</p>
      </div>
    </nav>
  );
};

export default Herotext;