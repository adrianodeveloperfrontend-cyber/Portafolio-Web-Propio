export function Projects() {
  const proyectos = [
    {
      titulo: "Landing Page - 2025",
      descripcion:
        "Recreación de la página web de Alicorp con React, manteniedo estructura y funcionalidad, cambié completamente el logo y el branding para práctica personal y portafolio ( Proyecto Universitario ).",
      imagen: process.env.PUBLIC_URL + "/img/cap2.png",
      tecnologias: ["HTML5", "CSS3", "JavaScript", "React", "BootStrap"],
      link: "https://adrianodeveloperfrontend-cyber.github.io/Clon-Alicorp/",
    },
    {
      titulo: "E-commerce basic- 2024",
      descripcion:
        "Desarrollo completo de una página web E-commerce básico a pedido del cliente.",
      imagen: process.env.PUBLIC_URL + "/img/cap1.png",
      tecnologias: ["HTML5", "CSS3", "JavaScript"],
      link: "https://inversursac.github.io/InversionesyJuegosdelSur.web.pe/",
    },
    {
      titulo: "Página Clon de Netflix a diseño mío - 2025",
      descripcion:
        "Misma temática y color de Netflix, con diseño personalizado, integración de API de TMDB ( Proyecto Universitario ).",
      imagen: process.env.PUBLIC_URL + "/img/cap3.png",
      tecnologias: [
        "React",
        "Bootstrap",
        "ReactBits",
        "HTML5",
        "CSS3",
        "JavaScript",
        "API",
      ],
      link: "https://adrianodeveloperfrontend-cyber.github.io/Clon-Netflix/",
    },
  ];

  return (
    <section id="projects" className="projects-section py-5">
      <h2 className="text-center mb-5">Mis Proyectos</h2>
      <div className="projects-container d-flex flex-wrap justify-content-center gap-4">
        {proyectos.map((p, index) => (
          <div key={index} className="project-card">
            <img src={p.imagen} alt={p.titulo} className="project-img" />
            <div className="project-body">
              <h4>{p.titulo}</h4>
              <p>{p.descripcion}</p>
              <div className="project-tech">
                {p.tecnologias.map((tech, i) => (
                  <span key={i} className="tech-badge">
                    {tech}
                  </span>
                ))}
              </div>
              <a
                href={p.link}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary mt-2"
              >
                Ver proyecto
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
