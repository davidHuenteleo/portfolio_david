// Importar componentes desde la carpeta components
import { Footer } from '../components/Footer'
import { BentoGrid8 } from '../components/BentoGrid8'
import HeroWorks from '../components/HeroWorks'
import Curve from '../components/Curve'
import { PROJECTS_HERO } from '../styles/utils/data'

export const Entrepreneurs = () => {
    return (
        <>
            <Curve>
                <HeroWorks
                    title={PROJECTS_HERO.entrepreneurs.title}
                    subtitle={PROJECTS_HERO.entrepreneurs.subtitle}
                />
                <BentoGrid8 />
                <Footer />
            </Curve>
        </>
    )
}

export default Entrepreneurs

