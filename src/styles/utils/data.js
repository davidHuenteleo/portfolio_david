// image for Header
import hero from "../../assets/images/image_header.mp4";

// image for Herotext
import imageHeroText from "../../assets/images/Herotext/image_heroText.png";

// icons Navbar
import logoDavid from "../../assets/images/navbar/logo_david.svg";
import logoDribbble from "../../assets/images/navbar/logo_dribbble.svg";

// image for SocialLinks
import socialLinks01 from "../../assets/images/SocialLinks/socialLinks_01.png";
import socialLinks02 from "../../assets/images/SocialLinks/socialLinks_02.png";


// icons Footer
import iconDribbble from "../../assets/images/icon_footer/icon-dribbble.svg";
import iconGithub from "../../assets/images/icon_footer/icon-github.svg";
import iconLinkedin from "../../assets/images/icon_footer/icon-linkedin.svg";
import iconThreads from "../../assets/images/icon_footer/icon-threads.svg";
import iconX from "../../assets/images/icon_footer/icon-x.svg";

// image for profile (importa todas las imágenes de ImageProfile ordenadas)
const profileImagesModules = import.meta.glob(
    "../../assets/images/ImageProfile/*.png",
    {
        eager: true,
        import: "default"
    }
);

// images BentoGrid6
import bento1PhoneHand from "../../assets/images/Bentogrid6/bento-1-phone-hand.png";
import bento3BancoChileCards from "../../assets/images/Bentogrid6/bento-3-banco-chile-cards.png";
import bento2LaptopAngle from "../../assets/images/Bentogrid6/bento-2-laptop-angle.png";
import bento4PhoneEdge from "../../assets/images/Bentogrid6/bento-4-phone-edge.png";


// image for Hero Works
import heroWork from "../../assets/images/HeroImages/image_.png";

// Texts
export const TEXT_HEADER = {
    title: "Diseño cosas",
};

export const TEXT_HERO = {
    title: "Portfolio",
    subtitle: "Mi trabajo",
};

// Segundo Herotext 
export const TEXT_HERO_SECOND = {
    title: "De los Primeros",
    image: imageHeroText,
    titleEnd: "Pasos",
    subtitle: "Mi Vida como Creador Digital",
};

// Texts SocialLinks
export const TEXT_SOCIAL_LINKS = {
    card1: {
        title: "Sobre mí",
        subtitle: "Revisa mi CV",
        image: socialLinks01,
    },
    card2: {
        title: "David Huenteleo",
        handle: "@DavidHuenteleo",
        description: "Historias y aprendizaje que comparto cada día",
        image: socialLinks02,
    },
};



export const TEXT_GRID6_WORK = [
    {
        id: 1,
        title: "Birdi",
        subtitle: "2018 - 2020",
        image: bento1PhoneHand, // Corregido de bentoFavicon[0] a bentoFavicon
        linkTo: "/BirdiProject",
    },
    {
        id: 2,
        title: "Banco de Chile",
        subtitle: "2028 - 2020",
        image: bento3BancoChileCards, // Puedes cambiarlo por la imagen que prefieras
        linkTo: "/BCHProject",
    },
    {
        id: 3,
        title: "Phero",
        subtitle: "2028 - 2020",
        image: bento2LaptopAngle, // Puedes cambiarlo por la imagen que prefieras
        linkTo: "/PheroProject",
    },
    {
        id: 4,
        title: "Betterfly",
        subtitle: "2028",
        image: bento4PhoneEdge, // Puedes cambiarlo por la imagen que prefieras
        linkTo: "/BetterflyProject",
    },
    {
        id: 5,
        title: null,
        subtitle: null,
        image: null,
        linkTo: "/",
    },
    {
        id: 6,
        title: null,
        subtitle: null,
        image: null,
        linkTo: "/",
    },
];

// images HeroWork.jsx
export const HERO_WORK = {
    title: "work",
    subtitle: "Reimagine Your Space with Expert Renovation Services",
    image: heroWork,
};

// image for Header
export const HERO_IMG = {
    title: "Hero video",
    subtitle: "Reimagine Your Space with Expert Renovation Services",
    image: hero,
};

// images BentoGrid8.jsx
export const PROFILE_IMG = {
    title: "Images_profile",
    images: Object.keys(profileImagesModules)
        .sort()
        .map((key) => profileImagesModules[key]),
};

// Navbar icons
export const NAVBAR_ICONS = {
    left: logoDavid,
    right: logoDribbble,
};

// HeroWorks por proyecto
export const PROJECTS_HERO = {
    betterfly: {
        title: "Betterfly",
        subtitle: "Descripción del\nproyecto Betterfly",
    },
    birdi: {
        title: "Marketplace con Delivery\nde última milla",
        subtitle: "UI & UX Designer, Visual.",
    },
    bch: {
        title: "Experiencia web en el\nsector financiero",
        subtitle: "Visual designer",
    },
    phero: {
        title: "Phero",
        subtitle: "Descripción del\nproyecto Phero",
    },
    entrepreneurs: {
        title: "Entrepreneurs",
        subtitle: "Proyectos y aprendizajes",
    },
};



// images BentoGrid8.jsx (usado en BentoGrid8.jsx)
export const BENTO_IMG = {
    title: "BENTOGRID8",
    subtitle: "Reimagine Your Space with Expert Renovation Services",
    images: [
        bento4PhoneEdge,
        bento4PhoneEdge,
        bento4PhoneEdge,
        bento4PhoneEdge,
        bento4PhoneEdge,
        bento4PhoneEdge,
        bento4PhoneEdge,
        bento4PhoneEdge,
        bento4PhoneEdge,
    ],
};

// Footer social links
export const SOCIAL_LINKS = [
    {
        name: "Dribbble",
        href: "https://dribbble.com",
        icon: iconDribbble,
    },
    {
        name: "GitHub",
        href: "https://github.com",
        icon: iconGithub,
    },
    {
        name: "LinkedIn",
        href: "https://www.linkedin.com",
        icon: iconLinkedin,
    },
    {
        name: "Threads",
        href: "https://www.threads.net",
        icon: iconThreads,
    },
    {
        name: "X",
        href: "https://x.com",
        icon: iconX,
    },
];
