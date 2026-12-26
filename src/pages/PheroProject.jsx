// Importar componentes desde la carpeta components
import HeroWork from '../components/HeroWorks'
import { Footer } from '../components/Footer'
import { HERO_WORK, PROJECTS_HERO } from '../styles/utils/data'
import Herocover from '../components/Herocover'
import SocialLinks from '../components/SocialLinks'
import Curve from '../components/Curve'


export const PheroProject = () => {
    return (
        <>

            <Curve>

                <HeroWork
                    title={PROJECTS_HERO.phero.title}
                    subtitle={PROJECTS_HERO.phero.subtitle}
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

export default PheroProject

