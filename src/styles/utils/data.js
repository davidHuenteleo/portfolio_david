// image for Header
import hero from "../../assets/images/image_header.mp4";

// image for profile
import mauro from "../../assets/images/ImageProfile/mauro.png";

// images BentoGrid8
import bentoFavicon from "../../assets/images/BentoGrid8/favicon-32x32.png";
import bentoAiContent from "../../assets/images/BentoGrid8/illustration-ai-content.webp";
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
    title: "hola, me llamo david y vivo en argentina",
};

export const TEXT_HERO = {
    title: "OLI ",
    subtitle: "Reimagine Your Space with Expon Services",
};

export const TEXT_GRID6_WORK = [
    {
        id: 1,
        title: "Birdi",
        subtitle: "soy un trabajo 01",
        image: bentoFavicon, // Corregido de bentoFavicon[0] a bentoFavicon
        linkTo: "/BirdiProject",
    },
    {
        id: 2,
        title: "Banco de Chile",
        subtitle: "soy un trabajo 01",
        image: bentoAiContent, // Puedes cambiarlo por la imagen que prefieras
        linkTo: "/BCHProject",
    },
    {
        id: 3,
        title: "Phero",
        subtitle: "soy un trabajo 01",
        image: bentoAudienceGrowth, // Puedes cambiarlo por la imagen que prefieras
        linkTo: "/PheroProject",
    },
    {
        id: 4,
        title: "Betterfly",
        subtitle: "soy un trabajo 01",
        image: bentoConsistentSchedule, // Puedes cambiarlo por la imagen que prefieras
        linkTo: "/BetterflyProject",
    },
    {
        id: 5,
        title: "trabajo 01",
        subtitle: "soy un trabajo 01",
        image: bentoCreatePost,
        linkTo: "/",
    },
    {
        id: 6,
        title: "trabajo 02",
        subtitle: "soy un trabajo 01",
        image: bentoFiveStars,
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

// images BentoGrid8.jsx (usado en BentoGrid8.jsx)
export const BENTO_IMG = {
    title: "BENTOGRID8",
    subtitle: "Reimagine Your Space with Expert Renovation Services",
    images: [
        bentoFavicon,
        bentoAiContent,
        bentoAudienceGrowth,
        bentoConsistentSchedule,
        bentoCreatePost,
        bentoFiveStars,
        bentoGrowFollowers,
        bentoMultiplePlatforms,
        bentoSchedulePosts,
    ],
};