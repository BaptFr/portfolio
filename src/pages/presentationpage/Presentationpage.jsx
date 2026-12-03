import { useRef } from 'react';
import styles from './Presentationpage.module.scss';
import StackSection from '../../components/StackSection';
import SkillsSection from '../../components/SkillsSection';
import ScrollToTopButton from '../../components/ScrollToTopButton';

// Stroke icons (24x24); each skill has its own accent color
const SOFT_SKILLS = [
    { label: 'Curiosité', color: '#ff8a3d', icon: <><circle cx='11' cy='11' r='6.5' /><path d='M16 16l5 5' /></> },
    { label: 'Autonomie', color: '#ff4d8d', icon: <><circle cx='12' cy='12' r='9' /><path d='M15.5 8.5l-2 5-5 2 2-5z' /></> },
    { label: 'Adaptabilité', color: '#a46bff', icon: <><path d='M4 12a8 8 0 0 1 14-5.3M20 4v4h-4' /><path d='M20 12a8 8 0 0 1-14 5.3M4 20v-4h4' /></> },
    { label: "Esprit d'équipe", color: '#4d9bff', icon: <><circle cx='9' cy='8' r='3' /><path d='M3 20a6 6 0 0 1 12 0' /><circle cx='17' cy='9' r='2.5' /><path d='M16 14.5a5 5 0 0 1 5 5' /></> },
    { label: 'Persévérance', color: '#2fe0c8', icon: <path d='M3 20L9 9l4 6 3-4 5 9z' /> },
];

// The card's light reflection follows the cursor
const trackPointer = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`);
};

function PresentationPage () {
    const topSectionRef = useRef(null);
    const scrollToSection = () => {
        topSectionRef.current.scrollIntoView({behavior: 'smooth'});
    };
        return (
        <div className={`${styles.page} d-flex flex-fill flex-column`}>
            <ScrollToTopButton targetRef={topSectionRef} />
            <section className={`${styles.introSection} section d-flex flex-column justify-content-sb align-items-center wrap`}>
            <h1 className='gradient-title-blue-center'>PRESENTATION</h1>
                <article className='article all-center'>
                    <p className='text-shadow-outline' > Retrouvez sur cette page l&apos;ensemble des mes compétences ainsi que mon parcours professionnel.
                    </p>
                    <p className='text-shadow-outline'> Découvrez mes projets ou contactez-moi via le formulaire disponible depuis le menu.
                    </p>
                </article>
                <div className='arrowsContainer' onClick={scrollToSection}>
                    <div className="arrow1 arrowSliding delay1"></div>
                    <div className="arrow1 arrowSliding delay2"></div>
                    <div className="arrow1 arrowSliding delay3"></div>
                </div>
            </section>
             {/* SECTION ref for scroll intro */}
             <div className='section-top-ref' ref={topSectionRef}  >
             </div>
            {/*  STACK  SECTION */}
            <section className='section'>
                <h1 className='gradient-title-purple'> STACK TECHNIQUE</h1>
                <StackSection />
            </section>

            {/* SOFTSKILLS section*/}
            <section className='section'>
            <h1 className='gradient-title-orange-big'>SOFT SKILLS</h1>
            <ul className={styles.softSkills}>
                {SOFT_SKILLS.map(({ label, icon, color }) => (
                    <li key={label} className={styles.skill} style={{ '--accent': color }} onMouseMove={trackPointer}>
                        <span className={styles.skillBadge}>
                            <svg className={styles.skillIcon} viewBox='0 0 24 24' aria-hidden='true'>{icon}</svg>
                        </span>
                        <span className={styles.skillLabel}>{label}</span>
                    </li>
                ))}
            </ul>
            </section>
            {/* APPRROACH AND SKILLS section */}
            <section className='section'>
            <h1 className='gradient-title-blue-big'>METHODES <br /> & <br />COMPETENCES</h1>
                <SkillsSection />
            </section >
        </div>
    )
};
export default PresentationPage;
