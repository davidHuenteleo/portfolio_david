import { PROFILE_IMG } from "../styles/utils/data"
import '../styles/components/_social-links.scss';

export const SocialLinks = () => {
    return (
        <nav className="wrapper has-padding">

            <div className="BentoSocial">

                {/* grid 01 */}
                <div>
                    <h1>Sobre mi</h1>
                    <p>Revisa mi cv</p>
                    <img
                        src={PROFILE_IMG.images[0]}
                        alt={PROFILE_IMG.title || "bento-img"}
                        className="bento-img"
                    />
                </div>


                {/* grid 02 */}
                <div>
                    <h1>David Huenteleo</h1>
                    <h6>@DavidHuenteleo</h6>

                    <h5>Historias y aprendisaje que comparto cada dia</h5>



                    <img
                        src={PROFILE_IMG.images[0]}
                        alt={PROFILE_IMG.title || "bento-img"}
                        className="bento-img"
                    />
                </div>

            </div>
        </nav>
    )
}


export default SocialLinks;