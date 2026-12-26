// Importar componentes desde la carpeta components
import { Header } from '../components/Header'
import { Footer } from '../components/Footer'
import SocialLinks from '../components/SocialLinks'
import BentoGrid6 from '../components/BentoGrid6'
import Curve from '../components/Curve'
import Herotext from '../components/Herotext'
import { TEXT_HERO, TEXT_HERO_SECOND } from '../styles/utils/data'

export const HomePage = () => {
  return (
    <>

      <Curve>
        <Header />

        <Herotext
          title={TEXT_HERO.title}
          subtitle={TEXT_HERO.subtitle}
        />

        <BentoGrid6 />

        <Herotext
          className="herotext--second"
          title={TEXT_HERO_SECOND.title}
          image={TEXT_HERO_SECOND.image}
          titleEnd={TEXT_HERO_SECOND.titleEnd}
          subtitle={TEXT_HERO_SECOND.subtitle}
        />

        <SocialLinks />

        <Footer />
      </Curve>
    </>
  )
}

export default HomePage

