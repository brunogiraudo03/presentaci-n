'use client';

import { motion } from 'framer-motion';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer style={{
      borderTop: '1px solid rgba(255,255,255,0.06)',
      padding: '40px 24px',
      position: 'relative',
      zIndex: 1,
    }}>
      <div style={{
        maxWidth: '1200px',
        margin: '0 auto',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '20px',
      }}>
        {/* Logo */}
        <motion.div
          whileHover={{ scale: 1.05 }}
          style={{
            fontFamily: "'Space Grotesk', sans-serif",
            fontWeight: 800,
            fontSize: '1.5rem',
            background: 'linear-gradient(135deg, #6366f1, #8b5cf6, #06b6d4)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
          }}
        >
          Bruno Giraudo
        </motion.div>

        <div style={{
          fontFamily: "'JetBrains Mono', monospace",
          fontSize: '0.78rem',
          color: 'rgba(255,255,255,0.25)',
          letterSpacing: '0.05em',
        }}>
          &lt;/ Full Stack Developer &gt;
        </div>

        <div style={{
          display: 'flex',
          gap: '24px',
          flexWrap: 'wrap',
          justifyContent: 'center',
        }}>
          {[
            { label: 'LinkedIn', href: 'https://www.linkedin.com/in/bruno-giraudo-981332324/' },
            { label: 'GitHub', href: 'https://github.com/brunogiraudo03' },
            { label: 'Instagram', href: 'https://www.instagram.com/bruno_giraudo_/' },
            { label: 'Email', href: 'mailto:brunousain03@gmail.com' },
          ].map((link) => (
            <motion.a
              key={link.label}
              href={link.href}
              target={link.href.startsWith('http') ? '_blank' : undefined}
              rel="noopener noreferrer"
              whileHover={{ y: -2, color: '#6366f1' }}
              style={{
                fontSize: '0.85rem',
                color: 'rgba(255,255,255,0.35)',
                fontWeight: 500,
                transition: 'color 0.2s ease',
              }}
            >
              {link.label}
            </motion.a>
          ))}
        </div>

        <div style={{
          width: '100%',
          height: '1px',
          background: 'linear-gradient(90deg, transparent, rgba(99,102,241,0.3), transparent)',
        }} />

        <div style={{
          fontSize: '0.8rem',
          color: 'rgba(255,255,255,0.2)',
          textAlign: 'center',
        }}>
          © {year} Bruno Giraudo · Hecho con ❤️ en Córdoba, Argentina
        </div>
      </div>
    </footer>
  );
}
