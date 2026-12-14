import { useEffect, useRef, useState } from 'react';
import styles from './ContactForm.module.scss';
import emailjs from '@emailjs/browser';

// Anti-spam: a human needs more than this delay (ms) to fill the form
const MIN_FILL_TIME = 3000;

const ContactForm = () => {
  const openedAt = useRef(0);
  useEffect(() => {
    openedAt.current = Date.now();
  }, []);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
    website: '', // honeypot: hidden field, only bots fill it
  });

  const [errors, setErrors] = useState({
    name: '',
    email: '',
    message: '',
  });

  const [status, setStatus] = useState('');
  const [sending, setSending] = useState(false);
  const [showModal, setShowModal] = useState(false);

  const validateName = (name) => {
    const regex = /\d/;
    return !regex.test(name);
  };

  const validateEmail = (email) => {
    const regex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    return regex.test(email); // Vérifie le format de l'email
  };

  // Gestion événement onChange
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    if (status) setStatus('');

    // Validation immédiate lors de la saisie
    if (name === 'name') {
      if (!validateName(value)) {
        setErrors((prev) => ({ ...prev, name: 'Le nom ne doit pas contenir de chiffres.' }));
      } else {
        setErrors((prev) => ({ ...prev, name: '' }));
      }
    }

    if (name === 'email') {
      if (!validateEmail(value)) {
        setErrors((prev) => ({ ...prev, email: 'Email invalide...' }));
      } else {
        setErrors((prev) => ({ ...prev, email: '' }));
      }
    }

    if (name === 'message') {
      if (value.length > 500) {
        setErrors((prev) => ({ ...prev, message: 'Le message ne doit pas dépasser 500 caractères.' }));
      } else {
        setErrors((prev) => ({ ...prev, message: '' }));
      }
    }
  };

  // Gestion de la soumission du formulaire
  const handleSubmit = (e) => {
    e.preventDefault();

    // Honeypot filled or form submitted too fast = bot: pretend success, send nothing
    if (formData.website || Date.now() - openedAt.current < MIN_FILL_TIME) {
      if (formData.website) {
        setFormData({ name: '', email: '', message: '', website: '' });
        setStatus('Votre message a été envoyé avec succès !');
      } else {
        setStatus("Veuillez patienter quelques secondes avant d'envoyer le formulaire.");
      }
      return;
    }

    // Values are trimmed and everything is re-validated on submit (not only while typing)
    const name = formData.name.trim();
    const email = formData.email.trim();
    const message = formData.message.trim();

    if (!name || !email || !message || !validateName(name) || !validateEmail(email) || message.length > 500) {
      setStatus('Veuillez corriger les erreurs avant de soumettre.');
      return;
    }

    setStatus('');
    setSending(true);
    emailjs.send(
      import.meta.env.VITE_APP_EMAILJS_SERVICE_ID,
      import.meta.env.VITE_APP_EMAILJS_TEMPLATE_ID,
      {
        from_name: name,
        email,
        message
      },
      import.meta.env.VITE_APP_EMAILJS_USER_ID
    )
    .then(() => {
      setFormData({ name: '', email: '', message: '', website: '' });
      setStatus('Votre message a été envoyé avec succès !');
      setSending(false);
      setShowModal(true);
    })
    .catch(() => {
      setStatus("Une erreur s'est produite, veuillez réessayer.");
      setSending(false);
    });
  };

  return (
    <div>
      {/*Statut envoi du message */}
      {status && 
        <p className={`gradient-title-blue-center ${styles.statusMessage}`}>
        {status}
        </p>
      }
      <form className= 'd-flex flex-column all-center 'onSubmit={handleSubmit}>
        {/* Honeypot: invisible for humans, bots fill it */}
        <div className={styles.honeypot} aria-hidden="true">
          <label htmlFor="website">Ne pas remplir</label>
          <input
            type="text"
            id="website"
            name="website"
            value={formData.website}
            onChange={handleChange}
            tabIndex={-1}
            autoComplete="off"
          />
        </div>
        <div className={styles.linesContainer}>
          <label htmlFor="name">Votre nom</label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            maxLength={30}
            required
            style={{
              borderColor: errors.name ? 'red' : '',
            }}
          />
          {errors.name && <p style={{ color: 'red' }}>{errors.name}</p>}
        </div>
        <div className={styles.linesContainer}>
          <label htmlFor="email">Email</label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            maxLength={100}
            required
            style={{
              borderColor: errors.email ? 'red' : '',
            }}
          />
          {errors.email && <p style={{ color: 'red' }}>{errors.email}</p>}
        </div>
        <div className={styles.linesContainer}>
          <label htmlFor="message">Message</label>
          <textarea
            id="message"
            name="message"
            value={formData.message}
            onChange={handleChange}
            maxLength={500} // 500caract limit
            required
            style={{
              borderColor: errors.message ? 'red' : '',
            }}
          ></textarea>
          {errors.message && <p style={{ color: 'red' }}>{errors.message}</p>}
        </div>
        <button className='btn-blue' type="submit" disabled={sending}>
          {sending ? "Envoi en cours ..." : "Envoyer"}
        </button>
      </form>
      {showModal && (
        <div className={styles.contactModal}>
          <div className= {styles.contactModalContent}>
            <p>Votre message a été envoyé avec succès !</p>
            <button onClick={() => setShowModal(false)}>Fermer</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ContactForm;