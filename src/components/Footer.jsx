import styles from './Footer.module.scss';
import { useLocation } from 'react-router-dom';

function Footer () {
    const HiddenFooter =  useLocation();
    if (location.pathname === '/portfolio/') {
        return (null)
    };

    return (
        <footer className={styles.footerContainer}>
            <div className={styles.content}>
                <p className={styles.name} data-text='Baptiste Salazar'>Baptiste Salazar</p>
                <p className={styles.rights}>Tous droits réservés · © 2026</p>
            </div>
        </footer>
    )
};
export default Footer;
