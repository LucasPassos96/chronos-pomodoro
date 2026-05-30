import { HistoryIcon, HouseIcon, MoonIcon, SettingsIcon, SunIcon } from "lucide-react";
import styles from "./styles.module.css";
import { useState, useEffect } from "react";

type AvailableThemes = 'dark' | 'light';

export function Menu() {

  const [theme, setTheme] = useState<AvailableThemes>(() => {
    const storageTheme = localStorage.getItem('theme') as AvailableThemes || 'dark';
    return storageTheme;
  });

  const nextThemeIcon = {
    dark: <SunIcon />,
    light: <MoonIcon />
  };

  function handleThemeChange(event: React.MouseEvent<HTMLAnchorElement, MouseEvent>) {
    event.preventDefault();

    setTheme( prevTheme => {
      const nextTheme = prevTheme === 'dark' ? 'light' : 'dark'
      return nextTheme;
    })
  }

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme])

  return <nav className={styles.menu}>

    <a href="#" className={styles.menuLink} aria-label="Ir para a Home" title="ir Para a Home">
      <HouseIcon size={24}/>
    </a>

     <a href="#" className={styles.menuLink} aria-label="Ver Histórico" title="Ver Histórico">
      <HistoryIcon size={24}/>
    </a>

     <a href="#" className={styles.menuLink} aria-label="Configurações" title="Configurações">
      <SettingsIcon size={24}/>
    </a>

     <a href="#" className={styles.menuLink} aria-label="Mudar tema" title="Mudar tema"
     onClick={handleThemeChange}
     >
      { nextThemeIcon[theme] }
    </a>
  </nav>;
}
