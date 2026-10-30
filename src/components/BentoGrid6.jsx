import { Link } from "react-router-dom";

// Import texts
import { TEXT_GRID6_WORK } from "../styles/utils/data";


//componente refactorizado 30 oct 2026
export const BentoGrid6 = () => {
  return (
    <section id="ContactMe" className="wrapper has-padding">
      <div className="BentoGrid6">
        {TEXT_GRID6_WORK.map((item) => (
          <Link
            key={item.id}
            to={item.linkTo}
            state={{ title: item.title }}
          >
            <div>
              <h1>{item.title}</h1>
              <img
                src={item.image}
                alt={item.title || "bento-img"}
                className="bento-img"
              />
              <p>{item.subtitle}</p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
};

export default BentoGrid6;