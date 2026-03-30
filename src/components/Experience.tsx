'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const experiences = [
  {
    period: '2024 — Presente',
    role: 'Full Stack Developer',
    company: 'Software de Gestión para Ferreterías',
    type: 'Proyecto en Producción',
    badge: '🏭 Producción',
    badgeColor: '#10b981',
    description: 'Desarrollo y mantenimiento de un sistema web integral para ferreterías operativo en el mercado. El sistema digitaliza todos los procesos de la pyme: inventario, ventas, clientes, reportes y caja.',
    achievements: [
      'Sistema 100% operativo ayudando a pymes reales',
      'Módulos de gestión de clientes, caja y ventas',
      'Deploy en Firebase Hosting con CI/CD',
      'Interfaz moderna con React + TypeScript',
    ],
    tech: ['React', 'TypeScript', 'Firebase', 'SQL Server', 'C#'],
  },
  {
    period: '2025 — Presente',
    role: 'AI-Powered Developer',
    company: 'Big School — Certificación IA',
    type: 'Certificación',
    badge: '🏆 Certificado',
    badgeColor: '#8b5cf6',
    description: 'Certificado en el Curso de Desarrollo con IA 2026 de Big School. Integración de herramientas avanzadas de IA en el flujo de trabajo diario, manejo de múltiples modelos simultáneamente y Prompt Engineering para arquitecturas limpias.',
    achievements: [
      'Certificación en Desarrollo con IA 2026',
      'Prompt Engineering para arquitecturas limpias',
      'Workflow con múltiples IAs simultáneas',
      'Aceleración del ciclo de desarrollo',
    ],
    tech: ['Prompt Engineering', 'ChatGPT', 'Claude', 'Gemini', 'AI Tools'],
  },
  {
    period: '2023 — Presente',
    role: 'Estudiante de Ingeniería en Sistemas',
    company: 'UTN — Universidad Tecnológica Nacional',
    type: 'Educación',
    badge: '🎓 En curso',
    badgeColor: '#06b6d4',
    description: '3er año de Ingeniería en Sistemas con promedio 7.88. La carrera me brinda bases sólidas en algoritmos, estructuras de datos, bases de datos, programación orientada a objetos y arquitectura de software.',
    achievements: [
      '17 materias aprobadas con éxito',
      'Promedio académico 7.88',
      'Sólidas bases en algoritmos y estructuras',
      'Conocimiento en arquitecturas de software',
    ],
    tech: ['Java', 'C', 'Algoritmos', 'BD Relacionales', 'POO'],
  },
];

export default function Experience() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.05 });

  return (
    <section id="experience" className="section-padding" style={{ position: 'relative' }}>
      <div style={{
        position: 'absolute',
        inset: 0,
        background: 'linear-gradient(180deg, transparent 0%, rgba(139,92,246,0.03) 50%, transparent 100%)',
        pointerEvents: 'none',
      }} />

      <div className="container" ref={ref} style={{ position: 'relative', zIndex: 1 }}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          style={{ marginBottom: '60px' }}
        >
          <div className="section-tag">
            <span>💼</span> Experiencia
          </div>
          <h2 className="section-title">
            Mi <span className="gradient-text">trayectoria</span>
          </h2>
          <div className="divider" />
          <p className="section-subtitle">
            De la academia al código en producción: mi camino como desarrollador
            combinando formación técnica con proyectos reales.
          </p>
        </motion.div>

        {/* Timeline */}
        <div style={{ position: 'relative' }}>
          {/* Vertical line */}
          <div style={{
            position: 'absolute',
            left: '0',
            top: '0',
            bottom: '0',
            width: '2px',
            background: 'linear-gradient(to bottom, #6366f1, #8b5cf6, transparent)',
            marginLeft: '19px',
          }}
          className="timeline-line"
          />

          {experiences.map((exp, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -40 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              style={{
                display: 'grid',
                gridTemplateColumns: '40px 1fr',
                gap: '32px',
                marginBottom: '40px',
              }}
              className="timeline-item"
            >
              {/* Dot */}
              <div style={{
                width: '40px',
                height: '40px',
                borderRadius: '50%',
                background: `${exp.badgeColor}20`,
                border: `2px solid ${exp.badgeColor}`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '1.1rem',
                flexShrink: 0,
                position: 'relative',
                zIndex: 1,
                boxShadow: `0 0 20px ${exp.badgeColor}40`,
              }}>
                {exp.badge.split(' ')[0]}
              </div>

              {/* Card */}
              <motion.div
                whileHover={{ y: -4 }}
                className="glass-card"
                style={{ padding: '32px', marginBottom: '8px' }}
              >
                <div style={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  justifyContent: 'space-between',
                  flexWrap: 'wrap',
                  gap: '12px',
                  marginBottom: '20px',
                }}>
                  <div>
                    <h3 style={{
                      fontFamily: "'Space Grotesk', sans-serif",
                      fontWeight: 700,
                      fontSize: '1.2rem',
                      color: 'rgba(255,255,255,0.95)',
                      marginBottom: '4px',
                    }}>
                      {exp.role}
                    </h3>
                    <div style={{
                      fontSize: '0.9rem',
                      color: 'rgba(255,255,255,0.5)',
                      fontWeight: 500,
                    }}>
                      {exp.company}
                    </div>
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '8px' }}>
                    <span style={{
                      padding: '4px 12px',
                      background: `${exp.badgeColor}15`,
                      border: `1px solid ${exp.badgeColor}30`,
                      borderRadius: '100px',
                      fontSize: '0.75rem',
                      fontWeight: 600,
                      color: exp.badgeColor,
                    }}>
                      {exp.badge}
                    </span>
                    <span style={{
                      fontFamily: "'JetBrains Mono', monospace",
                      fontSize: '0.78rem',
                      color: 'rgba(255,255,255,0.3)',
                    }}>
                      {exp.period}
                    </span>
                  </div>
                </div>

                <p style={{
                  fontSize: '0.92rem',
                  color: 'rgba(255,255,255,0.55)',
                  lineHeight: 1.8,
                  marginBottom: '24px',
                }}>
                  {exp.description}
                </p>

                {/* Achievements */}
                <ul style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(2, 1fr)',
                  gap: '8px',
                  marginBottom: '24px',
                  listStyle: 'none',
                }}
                className="achievements-list"
                >
                  {exp.achievements.map((ach, j) => (
                    <li key={j} style={{
                      display: 'flex',
                      alignItems: 'flex-start',
                      gap: '8px',
                      fontSize: '0.82rem',
                      color: 'rgba(255,255,255,0.6)',
                    }}>
                      <span style={{ color: exp.badgeColor, flexShrink: 0, marginTop: '2px' }}>✓</span>
                      {ach}
                    </li>
                  ))}
                </ul>

                {/* Tech tags */}
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                  {exp.tech.map((t) => (
                    <span key={t} style={{
                      padding: '4px 12px',
                      background: 'rgba(255,255,255,0.04)',
                      border: '1px solid rgba(255,255,255,0.08)',
                      borderRadius: '8px',
                      fontSize: '0.78rem',
                      fontWeight: 600,
                      color: 'rgba(255,255,255,0.6)',
                      fontFamily: "'JetBrains Mono', monospace",
                    }}>
                      {t}
                    </span>
                  ))}
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .timeline-line { display: none; }
          .timeline-item {
            grid-template-columns: 1fr !important;
          }
          .timeline-item > div:first-child { display: none; }
          .achievements-list {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}
