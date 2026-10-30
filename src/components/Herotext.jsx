import { TEXT_HERO } from "../styles/utils/data"

export const Herotext = () => {

  return (
    <nav id="Herotext" className="wrapper has-padding">

      <div className="title">
        <h1>{TEXT_HERO.title}</h1>
        <p>{TEXT_HERO.subtitle}</p>
      </div>

    </nav>
  )
}

export default Herotext;