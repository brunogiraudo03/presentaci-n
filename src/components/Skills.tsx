'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const skills = {
  backend: {
    label: 'Backend',
    icon: '⚙️',
    color: '#f59e0b',
    items: [
      { name: 'Java', level: 80, icon: '☕' },
      { name: 'C#', level: 35, icon: '🟣' },
      { name: 'Python', level: 70, icon: '🐍' },
      { name: 'JavaScript', level: 85, icon: '⚡' },
    ],
  },
  frontend: {
    label: 'Frontend',
    icon: '🎨',
    color: '#06b6d4',
    items: [
      { name: 'React', level: 85, icon: '⚛️' },
      { name: 'Angular', level: 40, icon: '🔺' },
      { name: 'HTML5', level: 90, icon: '🌐' },
      { name: 'CSS3', level: 85, icon: '🎨' },
    ],
  },
  databases: {
    label: 'Bases de Datos & Cloud',
    icon: '🗄️',
    color: '#10b981',
    items: [
      { name: 'SQL Server', level: 78, icon: '🔷' },
      { name: 'PostgreSQL', level: 75, icon: '🐘' },
      { name: 'Firebase', level: 80, icon: '🔥' },
      { name: 'MongoDB', level: 65, icon: '🌿' },
    ],
  },
  tools: {
    label: 'Herramientas',
    icon: '🛠️',
    color: '#8b5cf6',
    items: [
      { name: 'Git', level: 85, icon: '📦' },
      { name: 'GitHub', level: 88, icon: '🐙' },
      { name: 'Prompt Engineering', level: 90, icon: '🤖' },
    ],
  },
};

function SkillBar({ name, level, icon, delay, color }: { name: string; level: number; icon: string; delay: number; color: string }) {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.3 });

  return (
    <div ref={ref} style={{ marginBottom: '20px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <span style={{ fontSize: '1.1rem' }}>{icon}</span>
          <span style={{ fontWeight: 600, fontSize: '0.95rem', color: 'rgba(255,255,255,0.9)' }}>{name}</span>
        </div>
        <span style={{
          fontFamily: "'JetBrains Mono', monospace",
          fontSize: '0.8rem',
          fontWeight: 600,
          color: color,
        }}>{level}%</span>
      </div>
      <div style={{
        height: '6px',
        background: 'rgba(255,255,255,0.06)',
        borderRadius: '100px',
        overflow: 'hidden',
      }}>
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: inView ? `${level}%` : 0 }}
          transition={{ duration: 1.2, delay, ease: 'easeOut' }}
          style={{
            height: '100%',
            borderRadius: '100px',
            background: `linear-gradient(90deg, ${color}, ${color}88)`,
            boxShadow: `0 0 12px ${color}50`,
          }}
        />
      </div>
    </div>
  );
}

export default function Skills() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  return (
    <section id="skills" className="section-padding" style={{ position: 'relative' }}>
      <div className="container">
        {/* Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          style={{ marginBottom: '60px' }}
        >
          <div className="section-tag">
            <span>⚡</span> Stack Tecnológico
          </div>
          <h2 className="section-title">
            Mis <span className="gradient-text">tecnologías</span>
          </h2>
          <div className="divider" />
          <p className="section-subtitle">
            Trabajo con un stack moderno y versátil tanto en frontend como backend, 
            complementado con herramientas de IA que aceleran mi flujo de desarrollo.
          </p>
        </motion.div>

        {/* Skills Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(2, 1fr)',
            gap: '24px',
          }}
          className="skills-grid"
        >
          {Object.entries(skills).map(([key, category]) => (
            <motion.div
              key={key}
              variants={cardVariants}
              whileHover={{ y: -4 }}
              className="glass-card"
              style={{ padding: '32px' }}
            >
              {/* Category header */}
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                marginBottom: '28px',
                paddingBottom: '20px',
                borderBottom: '1px solid rgba(255,255,255,0.06)',
              }}>
                <div style={{
                  width: '40px',
                  height: '40px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  background: `${category.color}15`,
                  border: `1px solid ${category.color}30`,
                  borderRadius: '10px',
                  fontSize: '1.2rem',
                }}>
                  {category.icon}
                </div>
                <h3 style={{
                  fontFamily: "'Space Grotesk', sans-serif",
                  fontWeight: 700,
                  fontSize: '1.05rem',
                  color: 'rgba(255,255,255,0.9)',
                }}>
                  {category.label}
                </h3>
              </div>

              {/* Skill bars */}
              {category.items.map((item, i) => (
                <SkillBar
                  key={item.name}
                  name={item.name}
                  level={item.level}
                  icon={item.icon}
                  delay={i * 0.1}
                  color={category.color}
                />
              ))}
            </motion.div>
          ))}
        </motion.div>

        {/* Extra badges row */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          style={{ marginTop: '40px', textAlign: 'center' }}
        >
          <p style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.3)', marginBottom: '20px', letterSpacing: '0.1em' }}>
            TAMBIÉN TRABAJO CON
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', justifyContent: 'center' }}>
            {['REST APIs', 'Spring Boot', '.NET', 'Node.js', 'Docker', 'Vercel', 'Figma', 'VS Code', 'Postman'].map((tech) => (
              <motion.span
                key={tech}
                whileHover={{ y: -2, scale: 1.05 }}
                className="skill-badge"
              >
                {tech}
              </motion.span>
            ))}
          </div>
        </motion.div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .skills-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}
