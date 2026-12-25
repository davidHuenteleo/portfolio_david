import { HERO_IMG } from "../styles/utils/data"
import iconThreads from "../assets/images/icon_threads.svg"

//import de contenido
import { TEXT_HEADER } from "../styles/utils/data"

export const Header = () => {
    return (
        <div className="wrapper has-padding">

            <header className="header hero">

                {/* hero-content */}
                <div className="hero-content" data-reveal="left">
                    <a
                        href="https://www.threads.com/@davidhuenteleo"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hero-badge"
                    >
                        <span className="hero-badge__text">Build in Public</span>
                        <img src={iconThreads} alt="Threads" className="hero-badge__icon" />
                    </a>
                    <h1 className="h1 hero-title">
                        {TEXT_HEADER.title}
                    </h1>
                </div>

                {/* hero-img */}
                <video
                    src={HERO_IMG.image}
                    className="hero-img"
                    data-reveal="right"
                    autoPlay
                    loop
                    muted
                    playsInline
                    aria-label={HERO_IMG.title || "Hero video"}
                />

            </header >

        </div>
    )
}

export default Header;