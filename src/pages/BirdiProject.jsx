// Importar componentes desde la carpeta components
import HeroWork from '../components/HeroWorks'
import { Footer } from '../components/Footer'
import { HERO_WORK, PROJECTS_HERO } from '../styles/utils/data'
import Curve from '../components/Curve'
import Herocover from '../components/Herocover'
import SocialLinks from '../components/SocialLinks'

export const BirdiProject = () => {
    return (
        <>

            <Curve>

                <HeroWork
                    title={PROJECTS_HERO.birdi.title}
                    subtitle={PROJECTS_HERO.birdi.subtitle}
                />

                <Herocover
                    image={HERO_WORK.image}
                />

                <SocialLinks />
                <Footer />
            </Curve>
        </>
    )
}

export default BirdiProject

