import { useEffect } from 'react';
import styles from './ProjectModal.module.scss';

const ProjectModal = ({ project, onClose }) => {
  const { title, tags, tech, links, purpose, techdescription } = project;

  // Escape closes the modal and the page behind does not scroll
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKey);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = previousOverflow;
    };
  }, [onClose]);

  return (
    <div className={styles.modal} onClick={onClose}>
      <div
        className={styles.modalContent}
        role="dialog"
        aria-modal="true"
        aria-label={title}
        onClick={(e) => e.stopPropagation()}
      >
        <button className={styles.closeBtn} type="button" aria-label="Fermer" onClick={onClose}>✕</button>

        <header className={styles.modalHeader}>
          {tags?.length > 0 && (
            <div className={`${styles.tags} d-flex flex-row wrap`}>
              {tags.map((tag) => <span key={tag}>{tag}</span>)}
            </div>
          )}
          <h3 className='rb gradient-title-purple'>{title}</h3>
        </header>

        <div className={styles.modalBody}>
          {purpose && (
            <section>
              <h4>Objectif</h4>
              <p>{purpose}</p>
            </section>
          )}
          {techdescription && (
            <section>
              <h4>Réalisation</h4>
              <p>{techdescription}</p>
            </section>
          )}
          {tech?.length > 0 && (
            <section>
              <h4>Technologies</h4>
              <ul className={`${styles.techList} d-flex flex-row wrap`}>
                {tech.map(({ url, techname }) => (
                  <li key={techname}>
                    <img src={url} alt='' />
                    {techname}
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>

        <footer className={`${styles.links} d-flex flex-row wrap`}>
          {links.map((link, index) => (
            <a
              key={index}
              className={index === links.length - 1 ? styles.primaryLink : ''}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
            >
              {link.type} <span aria-hidden="true">↗</span>
            </a>
          ))}
        </footer>
      </div>
    </div>
  );
};

export default ProjectModal;
