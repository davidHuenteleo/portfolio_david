import { TEXT_SOCIAL_LINKS } from "../styles/utils/data";
import Button from "./Button";
import "../styles/components/_social-links.scss";

export const SocialLinks = () => {
    const { card1, card2 } = TEXT_SOCIAL_LINKS;

    return (
        <section className="wrapper has-padding">

            <div className="BentoSocial">

                {/* Card 1: Sobre mí / CV */}
                <div className="BentoSocial__card BentoSocial__card--cv">

                    <div className="BentoSocial__content">
                        <h2>{card1.title}</h2>
                        <p>{card1.subtitle}</p>
                        <Button href="/sobre-mi" external={false} variant="secondary" size="md">
                            Revisar ›
                        </Button>
                    </div>

                    <img
                        src={card1.image}
                        alt={card1.title}
                        className="BentoSocial__cv-img"
                    />

                </div>

                {/* Card 2: X / Twitter */}
                <div className="BentoSocial__card BentoSocial__card--social">

                    <div className="BentoSocial__profile">
                        <img
                            src={card2.image}
                            alt={card2.title}
                            className="BentoSocial__avatar"
                        />
                        <div>
                            <h2>{card2.title}</h2>
                            <span>{card2.handle}</span>
                        </div>
                    </div>

                    <p className="BentoSocial__bio">{card2.description}</p>

                    <div>
                        <Button
                            href="https://x.com/DavidHuenteleo"
                            variant="secondary"
                            size="md"
                        >
                            Revisar mis tweets ›
                        </Button>
                    </div>

                </div>
            </div>
        </section>
    );
};

export default SocialLinks;
