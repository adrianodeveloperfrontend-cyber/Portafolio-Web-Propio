export function Contact() {
  return (
    <section id="contact" className="contact-section py-5 text-center">
      <h2>Contacto</h2>
      <p className="contact-text">
        Busco mi primer empleo laboral en desarrollo web. Aplicando mis
        conocimientos y formar parte de un equipo profesional de trabajo.
      </p>
      <div className="contact-buttons d-flex justify-content-center flex-wrap gap-3 mt-4">
        <a
          href="https://github.com/adrianodeveloperfrontend-cyber"
          target="_blank"
          rel="noopener noreferrer"
          className="contact-btn btn-github"
        >
          <i className="bi bi-github"></i> GitHub
        </a>
        <a
          href="https://www.linkedin.com/in/adriano-developer-frontend"
          target="_blank"
          rel="noopener noreferrer"
          className="contact-btn btn-linkedin"
        >
          <i className="bi bi-linkedin"></i> LinkedIn
        </a>
        <a
          href="https://wa.me/923859809?text=Hola,vi tu portafolio y estoy interesado en tus servicios."
          target="_blank"
          rel="noopener noreferrer"
          className="contact-btn btn-whatsapp"
        >
          <i className="bi bi-whatsapp"></i> WhatsApp
        </a>
      </div>
    </section>
  );
}
