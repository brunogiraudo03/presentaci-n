# 🚀 Bruno Giraudo — Portfolio Personal

<div align="center">
  <img src="public/bruno.png" alt="Bruno Giraudo" width="150" style="border-radius: 50%"/>
  
  <h3>Junior Full Stack Developer | Córdoba, Argentina 📍</h3>

  <a href="https://www.linkedin.com/in/bruno-giraudo-981332324/">
    <img src="https://img.shields.io/badge/LinkedIn-0077B5?style=for-the-badge&logo=linkedin&logoColor=white" alt="LinkedIn"/>
  </a>
  <a href="https://github.com/brunogiraudo03">
    <img src="https://img.shields.io/badge/GitHub-100000?style=for-the-badge&logo=github&logoColor=white" alt="GitHub"/>
  </a>
  <a href="mailto:brunousain03@gmail.com">
    <img src="https://img.shields.io/badge/Email-D14836?style=for-the-badge&logo=gmail&logoColor=white" alt="Email"/>
  </a>
  <a href="https://www.instagram.com/bruno_giraudo_/">
    <img src="https://img.shields.io/badge/Instagram-E4405F?style=for-the-badge&logo=instagram&logoColor=white" alt="Instagram"/>
  </a>
</div>

---

## ✨ Acerca del proyecto

Portfolio profesional construido con **Next.js 16**, **Framer Motion** y un diseño dark premium con efectos de glassmorphism. Diseñado para sorprender a recruiters y clientes con animaciones fluidas y una presentación moderna.

## 🛠️ Stack del Portfolio

| Tecnología | Uso |
|---|---|
| **Next.js 16** | Framework (App Router) |
| **Framer Motion** | Animaciones y transiciones |
| **TypeScript** | Tipado estático |
| **react-type-animation** | Efecto typewriter en el hero |
| **@tsparticles/react** | Partículas de fondo animadas |
| **react-intersection-observer** | Animaciones al hacer scroll |
| **CSS Vanilla** + Variables | Design system propio |

## 📂 Estructura

```
src/
├── app/
│   ├── layout.tsx        → Layout raíz con SEO metadata
│   ├── page.tsx          → Página principal
│   └── globals.css       → Design system global
└── components/
    ├── Navbar.tsx         → Navegación con scroll effects
    ├── Hero.tsx           → Sección de inicio con typewriter
    ├── About.tsx          → Sección sobre mí
    ├── Skills.tsx         → Stack con barras de progreso animadas
    ├── Experience.tsx     → Timeline de experiencia
    ├── Contact.tsx        → Formulario de contacto
    ├── Footer.tsx         → Pie de página
    └── ParticlesBackground.tsx → Fondo con partículas animadas
```

## 🚀 Correr en local

```bash
# Clonar el repositorio
git clone https://github.com/brunogiraudo03/presentaci-n.git
cd presentaci-n

# Instalar dependencias
npm install

# Iniciar el servidor de desarrollo
npm run dev
```

Abrí [http://localhost:3000](http://localhost:3000) en tu navegador.

## 📦 Build para producción

```bash
npm run build
npm start
```

## 🌐 Deploy en Vercel

El proyecto está optimizado para Vercel. Para deployar:

1. Conectá el repositorio en [vercel.com](https://vercel.com)
2. Vercel detecta Next.js automáticamente
3. Click en **Deploy** — sin configuración extra necesaria

---

<div align="center">
  <p>Hecho con ❤️ en Córdoba, Argentina</p>
</div>
