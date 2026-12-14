import styles from './PageIntro.module.scss';

// Compact intro shared by the pages: title, one-line tagline and key domains.
// titleClass picks the colour of the h1 (ex: 'gradient-title-purple-center'),
// accent is the neon colour as "r, g, b" used for the glow and the dividers.
const PageIntro = ({ title, titleClass, tagline, highlights = [], accent = '142, 45, 226' }) => (
  <header className={`${styles.pageIntro} d-flex flex-column align-items-center text-center`} style={{ '--accent': accent }}>
    <h1 className={`relative ${titleClass}`}>{title}</h1>
    {tagline && <p className={styles.tagline}>{tagline}</p>}
    {highlights.length > 0 && (
      <ul className={`${styles.highlights} d-flex flex-row all-center wrap`}>
        {highlights.map((item) => <li key={item}>{item}</li>)}
      </ul>
    )}
  </header>
);

export default PageIntro;
