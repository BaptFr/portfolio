import { useRef } from 'react';
import styles from './Projectspage.module.scss';
import ScrollToTopButton from '../../components/ScrollToTopButton';
import Projects from '../../components/Projects';
import PageIntro from '../../components/PageIntro';


function Projectspage () {
     const topSectionRef = useRef(null);

    return (
        <div className= {`${styles.projectsContainer} d-flex flex-fill flex-column`}>
            <ScrollToTopButton  targetRef={topSectionRef}/>
            <PageIntro
                title='MES PROJETS'
                titleClass='gradient-title-purple-center'
                tagline="Un aperçu des projets que j'ai conçus, développés ou auxquels j'ai contribué."
                highlights={['Full-Stack', 'Front-End', 'Back-End', 'IA générative', 'IoT', 'Debug & SEO']}
            />
             {/* SECTION ref for scroll intro */}
             <div className='section-top-ref' ref={topSectionRef}  ></div>
            <section>
                <Projects />
            </section>
        </div>
    )
};
export default Projectspage;