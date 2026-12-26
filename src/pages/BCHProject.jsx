// Importar componentes desde la carpeta components
import HeroWork from '../components/HeroWorks'
import SocialLinks from '../components/SocialLinks'
import Curve from '../components/Curve'
import Herocover from '../components/Herocover'

// Importar componentes desde la carpeta components
import { Footer } from '../components/Footer'

import { HERO_WORK, PROJECTS_HERO } from '../styles/utils/data'

export const BCHProject = () => {

    return (
        <>
            <Curve>

                <HeroWork
                    title={PROJECTS_HERO.bch.title}
                    subtitle={PROJECTS_HERO.bch.subtitle}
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


export default BCHProject

