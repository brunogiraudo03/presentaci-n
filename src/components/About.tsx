'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import Image from 'next/image';

export default function About() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  const highlights = [
    {
      icon: '🏢',
      title: 'Experiencia Real',
      description: 'Sistema de gestión integral para ferreterías en producción activa. Ayudo a pymes a digitalizar sus procesos.',
      color: '#f59e0b',
    },
    {
      icon: '🤖',
      title: 'AI-Powered Developer',
      description: 'Certificado en Curso de Desarrollo con IA 2026 de Big School. Manejo múltiples IAs simultáneamente para potenciar mi desarrollo.',
      color: '#8b5cf6',
    },
    {
      icon: '🎓',
      title: 'UTN Córdoba',
      description: 'Estudiante de 3er año de Ingeniería en Sistemas. Promedio 7.88 con 17 materias aprobadas.',
      color: '#06b6d4',
    },
    {
      icon: '📈',
      title: 'Mejora Continua',
      description: 'Perfeccionando inglés técnico y siempre aprendiendo nuevas tecnologías. El conocimiento nunca se detiene.',
      color: '#10b981',
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.12 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  return (
    <section id="about" className="section-padding" style={{ position: 'relative' }}>
      {/* Subtle bg */}
      <div style={{
        position: 'absolute',
        inset: 0,
        background: 'linear-gradient(180deg, transparent 0%, rgba(99,102,241,0.03) 50%, transparent 100%)',
        pointerEvents: 'none',
      }} />

      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        <div ref={ref} style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '80px',
          alignItems: 'center',
        }}
        className="about-grid"
        >
          {/* LEFT - Image + decoration */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            style={{ position: 'relative' }}
            className="about-image-container"
          >
            {/* Main image */}
            <div style={{
              position: 'relative',
              borderRadius: '24px',
              overflow: 'hidden',
              aspectRatio: '3/4',
              maxWidth: '360px',
              margin: '0 auto',
            }}>
              <div style={{
                position: 'absolute',
                inset: 0,
                background: 'linear-gradient(135deg, rgba(99,102,241,0.3) 0%, transparent 50%)',
                zIndex: 1,
              }} />
              <Image
                src="/bruno.png"
                alt="Bruno Giraudo"
                fill
                sizes="(max-width: 900px) 0px, 360px"
                style={{ objectFit: 'cover', objectPosition: 'top' }}
              />
            </div>

            {/* Decorative elements */}
            <div style={{
              position: 'absolute',
              top: '20px',
              left: '-20px',
              width: '120px',
              height: '120px',
              background: 'linear-gradient(135deg, rgba(99,102,241,0.2), rgba(139,92,246,0.1))',
              borderRadius: '20px',
              border: '1px solid rgba(99,102,241,0.2)',
              zIndex: -1,
              transform: 'rotate(-10deg)',
            }} />
            <div style={{
              position: 'absolute',
              bottom: '40px',
              right: '-20px',
              width: '80px',
              height: '80px',
              background: 'linear-gradient(135deg, rgba(6,182,212,0.2), rgba(16,185,129,0.1))',
              borderRadius: '16px',
              border: '1px solid rgba(6,182,212,0.2)',
              zIndex: -1,
              transform: 'rotate(15deg)',
            }} />

            {/* Experience card */}
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              style={{
                position: 'absolute',
                bottom: '40px',
                left: '-30px',
                background: 'rgba(10,15,30,0.95)',
                backdropFilter: 'blur(20px)',
                border: '1px solid rgba(99,102,241,0.3)',
                borderRadius: '16px',
                padding: '16px 20px',
                boxShadow: '0 8px 32px rgba(0,0,0,0.4)',
              }}
            >
              <div style={{ fontSize: '1.8rem', fontWeight: 800, color: '#6366f1', fontFamily: "'Space Grotesk', sans-serif", lineHeight: 1 }}>
                1+
              </div>
              <div style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.5)', marginTop: '4px' }}>
                Años desarrollando
              </div>
            </motion.div>
          </motion.div>

          {/* RIGHT - Content */}
          <div>
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.7 }}
            >
              <div className="section-tag">
                <span>👨‍💻</span> Sobre Mí
              </div>
              <h2 className="section-title">
                Transformo ideas en{' '}
                <span className="gradient-text">código real</span>
              </h2>
              <div className="divider" />
              <p style={{
                fontSize: '1rem',
                color: 'rgba(255,255,255,0.6)',
                lineHeight: 1.85,
                marginBottom: '16px',
              }}>
                Soy estudiante de <strong style={{ color: 'white' }}>Ingeniería en Sistemas en UTN Córdoba</strong> y desarrollador apasionado por salir de la teoría para construir soluciones que impactan en el mundo real.
              </p>
              <p style={{
                fontSize: '1rem',
                color: 'rgba(255,255,255,0.6)',
                lineHeight: 1.85,
                marginBottom: '40px',
              }}>
                Mi enfoque integra metodologías modernas de desarrollo con herramientas de{' '}
                <strong style={{ color: '#8b5cf6' }}>inteligencia artificial</strong>, lo que me permite diseñar arquitecturas limpias, acelerar el desarrollo y entregar software de calidad con mayor velocidad.
              </p>
            </motion.div>

            {/* Highlights */}
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate={inView ? 'visible' : 'hidden'}
              style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: '16px',
              }}
            >
              {highlights.map((item, i) => (
                <motion.div
                  key={i}
                  variants={itemVariants}
                  whileHover={{ y: -4, scale: 1.02 }}
                  style={{
                    padding: '20px',
                    background: 'rgba(255,255,255,0.02)',
                    border: '1px solid rgba(255,255,255,0.06)',
                    borderRadius: '16px',
                    transition: 'all 0.3s ease',
                    cursor: 'default',
                  }}
                >
                  <div style={{
                    fontSize: '1.4rem',
                    marginBottom: '10px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                  }}>
                    {item.icon}
                    <div style={{
                      flex: 1,
                      height: '2px',
                      background: `linear-gradient(90deg, ${item.color}60, transparent)`,
                      borderRadius: '1px',
                    }} />
                  </div>
                  <h4 style={{
                    fontWeight: 700,
                    fontSize: '0.9rem',
                    color: 'rgba(255,255,255,0.9)',
                    marginBottom: '6px',
                    fontFamily: "'Space Grotesk', sans-serif",
                  }}>{item.title}</h4>
                  <p style={{
                    fontSize: '0.8rem',
                    color: 'rgba(255,255,255,0.45)',
                    lineHeight: 1.6,
                  }}>{item.description}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .about-grid {
            grid-template-columns: 1fr !important;
            gap: 40px !important;
          }
          .about-image-container {
            display: none;
          }
        }
      `}</style>
    </section>
  );
}
