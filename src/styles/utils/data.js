// image for Header
import hero from "../../assets/images/image_header.mp4";

// image for Herotext
import imageHeroText from "../../assets/images/Herotext/image_heroText.png";

// icons Navbar
import logoDavid from "../../assets/images/navbar/logo_david.svg";
import logoDribbble from "../../assets/images/navbar/logo_dribbble.svg";

// icons Footer
import iconDribbble from "../../assets/images/icon_footer/icon-dribbble.svg";
import iconGithub from "../../assets/images/icon_footer/icon-github.svg";
import iconLinkedin from "../../assets/images/icon_footer/icon-linkedin.svg";
import iconThreads from "../../assets/images/icon_footer/icon-threads.svg";
import iconX from "../../assets/images/icon_footer/icon-x.svg";

// image for profile
import mauro from "../../assets/images/ImageProfile/mauro.png";

// images BentoGrid6
import bento1PhoneHand from "../../assets/images/Bentogrid6/bento-1-phone-hand.png";
import bento3BancoChileCards from "../../assets/images/Bentogrid6/bento-3-banco-chile-cards.png";
import bento2LaptopAngle from "../../assets/images/Bentogrid6/bento-2-laptop-angle.png";
import bento4PhoneEdge from "../../assets/images/Bentogrid6/bento-4-phone-edge.png";




import bentoFavicon from "../../assets/images/BentoGrid8/favicon-32x32.png";
import bentoAiContent from "../../assets/images/BentoGrid8/illustration-ai-content.png";
import bentoAudienceGrowth from "../../assets/images/BentoGrid8/illustration-audience-growth.webp";
import bentoConsistentSchedule from "../../assets/images/BentoGrid8/illustration-consistent-schedule.webp";
import bentoCreatePost from "../../assets/images/BentoGrid8/illustration-create-post.webp";
import bentoFiveStars from "../../assets/images/BentoGrid8/illustration-five-stars.webp";
import bentoGrowFollowers from "../../assets/images/BentoGrid8/illustration-grow-followers.webp";
import bentoMultiplePlatforms from "../../assets/images/BentoGrid8/illustration-multiple-platforms.webp";
import bentoSchedulePosts from "../../assets/images/BentoGrid8/illustration-schedule-posts.webp";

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

// Segundo Herotext (ejemplo para HomePage)
export const TEXT_HERO_SECOND = {
    title: "De los Primeros",
    image: imageHeroText,
    titleEnd: "Pasos",
    subtitle: "Mi Vida como Creador Digital",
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
    subtitle: "Reimagine Your Space with Expert Renovation Services",
    images: [
        mauro,
    ],
};

// Navbar icons
export const NAVBAR_ICONS = {
    left: logoDavid,
    right: logoDribbble,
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
