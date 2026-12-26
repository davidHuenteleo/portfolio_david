/*importaciones*/
import { useEffect, useRef, useState } from 'react';
import '../styles/components/_navbar.scss';
import MobileMenu from './MobileMenu';
import { NAVBAR_ICONS } from '../styles/utils/data';

/*Framer Motion*/
import { motion } from 'framer-motion';

/*React Router*/
import { NavLink, useLocation } from 'react-router-dom';

const MOBILE_QUERY = '(max-width: 699.98px)';

const useIsMobile = () => {
  const [isMobile, setIsMobile] = useState(() => window.matchMedia(MOBILE_QUERY).matches);

  useEffect(() => {
    const mediaQuery = window.matchMedia(MOBILE_QUERY);
    const handleChange = (event) => setIsMobile(event.matches);

    setIsMobile(mediaQuery.matches);
    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  return isMobile;
};

export const Navbar = () => {
  const isMobile = useIsMobile();
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (isMobile) {
    return <MobileMenu routes={routes} />;
  }

  // Armado de componentes (desktop / tablet)
  return (
    <nav className="wrapper has-padding">

      <div className={`navbar ${isScrolled ? 'navbar--scrolled' : ''}`}>

        {/* Icono izquierda */}
        <div className="navbar__icon navbar__icon--left">
          <IconLeft />
        </div>

        {/* Componente central */}
        <SlideTabs />

        {/* Icono derecha */}
        <div className="navbar__icon navbar__icon--right">
          <IconRight />
        </div>
      </div>

    </nav>
  )
}

// Componente para el icono izquierdo
const IconLeft = () => {
  return <img src={NAVBAR_ICONS.left} alt="Logo David" className="icon" />;
};

// Componente para el icono derecho
const IconRight = () => {
  return <img src={NAVBAR_ICONS.right} alt="Dribbble" className="icon" />;
};

const routes = [
  { to: '/', label: 'Inicio' },
  { to: '/#Herotext', label: 'Trabajos', scrollTo: 'Herotext' },
  { to: '/sobre-mi', label: 'Sobre mì' },
  { to: '/Entrepreneurs', label: 'Entrepreneurs' }
]


const SlideTabs = () => {
  const [position, setPosition] = useState({
    left: 0,
    width: 0,
    opacity: 0,
  })

  return (
    <ul
      onMouseLeave={() => {
        setPosition((pv) => ({
          ...pv,
          opacity: 0,
        }))
      }}
      className="SlideTabs"
    >
      {routes.map((route) => (
        <Tab
          key={route.to}
          to={route.to}
          setPosition={setPosition}
          scrollTo={route.scrollTo}
        >
          {route.label}
        </Tab>
      ))}
      <Cursor position={position} />
    </ul>
  )
}

// eslint-disable-next-line react/prop-types
const Tab = ({ children, to, setPosition, scrollTo }) => {
  const ref = useRef(null)
  const location = useLocation()

  const handleClick = (event) => {
    const alreadyOnTarget =
      scrollTo &&
      location.pathname === '/' &&
      location.hash === `#${scrollTo}`;

    if (to === '/' && location.pathname === '/') {
      event.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    if (alreadyOnTarget) {
      event.preventDefault();

      document.getElementById(scrollTo)?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      })
    }
  }



  return (
    <li
      ref={ref}
      onMouseEnter={() => {
        if (!ref.current) return

        const { width } = ref.current.getBoundingClientRect()

        setPosition({
          width,
          opacity: 1,
          left: ref.current.offsetLeft,
        })
      }}

      className="child"
    >
      <NavLink to={to} onClick={handleClick}>
        {children}
      </NavLink>
    </li>
  )
}

// eslint-disable-next-line react/prop-types
const Cursor = ({ position }) => {
  return (
    <motion.li
      animate={position}
      className="Cursor"
    />
  );
}


export default Navbar;