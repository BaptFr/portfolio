import { useCallback, useEffect, useState } from 'react';
import styles from './Projects.module.scss';
import ProjectModal from './ProjectModal';

// The card's neon reflection follows the cursor
const trackPointer = (e) => {
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`);
  e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`);
};

const Projects = () => {
  const [projectsData, setProjectsData] = useState(null);
  const [error, setError] = useState(null);
  const [selectedCard, setSelectedCard] = useState(null);
  const closeModal = useCallback(() => setSelectedCard(null), []);

  useEffect(() => {

    fetch('data/projects.json')
        .then((response) => {
            if (!response.ok) {
                throw new Error('Erreur lors de la récupération des données projects.');
            }
            return response.json();
        })
        .then((data) => setProjectsData(data))
        .catch((error) => setError(error.message));
  }, []);

  if (error) {
  return <p>Error: {error}</p>;
  }
  if (!projectsData) {
  return <p>Chargement des données...</p>;
  }

  return (
    <>
    <div className={`${styles.allProjectsContainer} d-flex flex-row all-center wrap p-20 gap-50`}>
      {projectsData.map(({ id, title, image, mobileImagePosition, tech }) => (
        <div
          key={id}
          className={`${styles.projectCard} big-card-container`}
          onClick={() => setSelectedCard(id)} // Carte selectionnée
          onMouseMove={trackPointer}
        >
          <div className={styles.cardMedia} style={{ backgroundImage: `url(${image})`, '--mobile-position': mobileImagePosition }}></div>
          <div className={styles.cardOverlay}></div>
          <div className={`${styles.cardTechsBanner} d-flex flex-column`}>
            <h3 className={styles.cardTitle}>{title}</h3>
            <div className={`${styles.techList} d-flex flex-row wrap`}>
              {tech && tech.map((tech, index)=> (
                <div key= {index} className={`${styles.techBannerLogosContainer} d-flex flex-column`}>
                  <img  src={tech.url} alt={tech.techname}></img>
                  <p>{tech.techname}</p>
                </div>
              ))}
            </div>
            <button className={styles.moreBtn} type="button">En savoir plus</button>
          </div>
        </div>
      ))}

    </div>
    {selectedCard !== null && (
      <ProjectModal
        project={projectsData.find((project) => project.id === selectedCard)}
        onClose={closeModal}
      />
    )}
    </>
  );
};

export default Projects;
