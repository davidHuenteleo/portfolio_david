import { Link } from "react-router-dom";
import arrowCard from "../assets/images/BentoGrid8/arrow-card.svg";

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
            <div className="bento-footer">
              <div>
                <h3>{item.subtitle}</h3>
                <p>{item.title}</p>
              </div>
              <img src={arrowCard} alt="" className="bento-arrow" />
            </div>

            {item.image && (
              <img
                src={item.image}
                alt={item.title || "bento-img"}
                className="bento-img"
              />
            )}
          </Link>
        ))}
      </div>
    </section>
  );
};

export default BentoGrid6;