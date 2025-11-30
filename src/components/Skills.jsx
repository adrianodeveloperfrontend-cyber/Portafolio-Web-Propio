import React, { useEffect, useRef } from "react";

export function Skills() {
  const containerRef = useRef(null);

  const habilidades = [
    { nombre: "HTML5", icono: "devicon-html5-plain colored", nivel: 100 },
    { nombre: "CSS3", icono: "devicon-css3-plain colored", nivel: 95 },
    {
      nombre: "JavaScript",
      icono: "devicon-javascript-plain colored",
      nivel: 50,
    },
    { nombre: "React", icono: "devicon-react-original colored", nivel: 50 },
    { nombre: "MySQL", icono: "devicon-mysql-plain colored", nivel: 50 },
    { nombre: "PHP", icono: "devicon-php-plain colored", nivel: 35 },
    {
      nombre: "Bootstrap",
      icono: "devicon-bootstrap-plain colored",
      nivel: 85,
    },
    {
      nombre: "DevIcons",
      icono: "devicon-devicon-plain colored",
      nivel: 85,
    },
    { nombre: "Git & GitHub", icono: "devicon-git-plain colored", nivel: 40 },
  ];

  useEffect(() => {
    const handleScroll = () => {
      const container = containerRef.current;
      if (!container) return;

      const rect = container.getBoundingClientRect();
      const windowHeight = window.innerHeight;

      if (rect.top < windowHeight * 0.8) {
        const bars = container.querySelectorAll(".skill-level");
        bars.forEach((bar) => {
          const width = bar.getAttribute("data-width");
          bar.style.width = width + "%";
        });
      }
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section id="skills" className="skills-section py-5" ref={containerRef}>
      <h2 className="text-center mb-5">
        Habilidades como desarrollador frontend
      </h2>
      <div className="skills-container d-flex flex-wrap justify-content-center gap-4">
        {habilidades.map((h, index) => (
          <div key={index} className="skill-card p-3">
            <i className={`${h.icono} skill-icon mb-2`}></i>
            <h5>{h.nombre}</h5>
            <div className="skill-bar">
              <div
                className="skill-level"
                data-width={h.nivel}
                style={{ width: 0 }}
              ></div>
            </div>
            <span className="skill-percent">{h.nivel}%</span>
          </div>
        ))}
      </div>
    </section>
  );
}
