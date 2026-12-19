import { useEffect, useRef, useState } from 'react';
import './App.css';
import profileLogo from './assets/profile.jpg';
import davao1Photo from './assets/davao1.jpg';
import davao2Photo from './assets/davao2.jpg';
import davao3Photo from './assets/davao3.jpg';
import davao4Photo from './assets/davao4.jpg';
import davao5Photo from './assets/davao5.jpg';
import jairosoftPhoto from './assets/jairosoft.jpg';
import certificatePhoto from './assets/certificate.jpg';

const FACEBOOK_URL =
  'https://www.facebook.com/philip.cabal.52?rdid=sZF9QdPddsRoYTzS&share_url=https%3A%2F%2Fwww.facebook.com%2Fshare%2F1JjuLiqFpT%2F#';
const INSTAGRAM_URL =
  'https://www.instagram.com/philip.cbl?hvrq=MWkwODQ5NDU5YzBncQ%3D%3D';
const GITHUB_URL = 'https://github.com/Philipi2680';

interface LightboxImage {
  src: string;
  caption: string;
}

const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
];

const TYPING_LINES = [
  "I'm a beginner web developer",
  'Willing to learn new things every day',
  'Turning ideas into interactive code',
  'Always curious, focused & improving',
  'Building with React & TypeScript',
];

const TECH_STACK = [
  'React',
  'TypeScript',
  'JavaScript',
  'Vite',
  'HTML5',
  'CSS3',
  'Git & GitHub',
  'Responsive Design',
];

const CAPTURED_MOMENTS = [
  { src: davao2Photo, label: '🚌 On the Bus', alt: 'Captured moment on the bus' },
  { src: davao3Photo, label: '🍽️ Dining Together', alt: 'Captured moment dining at a restaurant' },
  { src: davao4Photo, label: '📸 Group Shot', alt: 'Captured group photo during the Davao tour' },
  { src: davao5Photo, label: '🌆 Davao City', alt: 'Captured moment in Davao City' },
];

const SKILL_CATEGORIES = [
  {
    title: 'Frontend',
    items: [
      {
        name: 'React',
        icon: (
          <svg viewBox="0 0 24 24" fill="none" stroke="#61DAFB" strokeWidth="1.6" aria-hidden="true">
            <circle cx="12" cy="12" r="2.2" fill="#61DAFB" stroke="none" />
            <ellipse cx="12" cy="12" rx="10" ry="4.2" />
            <ellipse cx="12" cy="12" rx="10" ry="4.2" transform="rotate(60 12 12)" />
            <ellipse cx="12" cy="12" rx="10" ry="4.2" transform="rotate(120 12 12)" />
          </svg>
        ),
      },
      {
        name: 'TypeScript',
        icon: (
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <rect width="24" height="24" rx="4" fill="#3178C6" />
            <path
              d="M11.2 12.2H8.8V19H7.1v-6.8H4.7v-1.5h6.5v1.5zm1.3 5.2c.5.3 1.2.5 2 .5.9 0 1.4-.4 1.4-1 0-.6-.4-.9-1.5-1.3-1.4-.5-2.3-1.2-2.3-2.5 0-1.4 1.1-2.4 3-2.4.9 0 1.6.2 2 .4l-.4 1.4c-.3-.2-.9-.4-1.6-.4-.8 0-1.3.4-1.3.9 0 .6.4.8 1.6 1.3 1.5.6 2.2 1.3 2.2 2.5 0 1.4-1.1 2.5-3.2 2.5-1 0-1.9-.3-2.4-.6l.5-1.3z"
              fill="#FFFFFF"
            />
          </svg>
        ),
      },
      {
        name: 'JavaScript',
        icon: (
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <rect width="24" height="24" rx="4" fill="#F7DF1E" />
            <path
              d="M12.3 17.5c.3.5.7.9 1.4.9.6 0 1-.2 1-1.1v-6.1h1.9v6.2c0 1.9-1.1 2.7-2.7 2.7-1.5 0-2.3-.8-2.7-1.7l1.1-.9zm5.4-.2c.4.6.9 1.1 1.8 1.1.8 0 1.2-.4 1.2-.9 0-.6-.5-.8-1.4-1.2l-.5-.2c-1.3-.6-2.2-1.3-2.2-2.8 0-1.4 1.1-2.4 2.7-2.4 1.2 0 2 .4 2.6 1.5l-1.4.9c-.3-.5-.6-.8-1.2-.8-.5 0-.9.3-.9.8 0 .5.3.7 1.1 1.1l.5.2c1.6.7 2.5 1.4 2.5 2.9 0 1.7-1.3 2.6-3.1 2.6-1.7 0-2.8-.8-3.3-1.9l1.6-.9z"
              fill="#111827"
              transform="translate(-4.2 0)"
            />
          </svg>
        ),
      },
      {
        name: 'HTML5',
        icon: (
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M3 2l1.6 18.2L12 22l7.4-1.8L21 2H3z" fill="#E34F26" />
            <path d="M12 4v16.1l5.9-1.5L19.1 4H12z" fill="#EF652A" />
            <path d="M12 8.2H8.5l.2 2.3H12v2.2H6.7l-.6-6.7H12v2.2zm0 8.5l-2.5-.7-.2-1.8H7.1l.3 3.5L12 19v-2.3z" fill="#EBEBEB" />
            <path d="M12 8.2h5.7l-.2 2.2H12V8.2zm0 2.3h5.3l-.5 6.3-4.8 1.3v-2.3l2.6-.7.3-2.4H12v-2.2z" fill="#FFFFFF" />
          </svg>
        ),
      },
      {
        name: 'CSS3',
        icon: (
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M3 2l1.6 18.2L12 22l7.4-1.8L21 2H3z" fill="#1572B6" />
            <path d="M12 4v16.1l5.9-1.5L19.1 4H12z" fill="#33A9DC" />
            <path d="M12 8.2H6.5l.2 2.2H12V8.2zm0 4.5H7.2l.2 2.2H12v-2.2zm0 4.4l-2.5-.7-.2-1.6H7.3l.3 3.4L12 19.4v-2.3z" fill="#EBEBEB" />
            <path d="M12 8.2h5.6l-.5 5.4H12v-2.2h3.1l.2-1H12V8.2zm0 4.5h4.8l-.4 4.1-4.4 1.2v-2.3l2.3-.6.2-2.4H12v-2.2z" fill="#FFFFFF" />
          </svg>
        ),
      },
    ],
  },
  {
    title: 'Tools & Workflow',
    items: [
      {
        name: 'Vite',
        icon: (
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M21.2 4.3L12.5 19.9a.6.6 0 01-1 0L2.8 4.3a.6.6 0 01.6-.9L12 5l8.6-1.6a.6.6 0 01.6.9z" fill="#646CFF" />
            <path d="M16.6 2.1L10.3 3.3a.3.3 0 00-.2.3l-.4 6.6a.3.3 0 00.4.3l1.8-.4a.3.3 0 01.3.4l-.5 2.6a.3.3 0 00.4.3l1.1-.3a.3.3 0 01.4.3l-.9 4.2c0 .2.2.3.4.2l5.2-10.2a.3.3 0 00-.3-.4l-1.8.3a.3.3 0 01-.3-.4l1.2-4a.3.3 0 00-.3-.4z" fill="#FFD62E" />
          </svg>
        ),
      },
      {
        name: 'Git',
        icon: (
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path
              d="M21.6 11.2L12.8 2.4a1.2 1.2 0 00-1.7 0L9.2 4.3l2.4 2.4a1.4 1.4 0 011.8 1.8l2.3 2.3a1.4 1.4 0 11-.8.8l-2.2-2.2v5.7a1.4 1.4 0 11-1.2 0V9.3a1.4 1.4 0 01-.7-1.8L8.4 5.1 2.4 11.1a1.2 1.2 0 000 1.7l8.8 8.8a1.2 1.2 0 001.7 0l8.7-8.7a1.2 1.2 0 000-1.7z"
              fill="#F05032"
            />
          </svg>
        ),
      },
      {
        name: 'GitHub',
        icon: (
          <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M12 2C6.48 2 2 6.58 2 12.26c0 4.54 2.87 8.39 6.84 9.75.5.09.68-.22.68-.49 0-.24-.01-.88-.01-1.73-2.78.62-3.37-1.37-3.37-1.37-.45-1.18-1.11-1.49-1.11-1.49-.91-.64.07-.62.07-.62 1 .07 1.53 1.06 1.53 1.06.89 1.57 2.34 1.12 2.91.85.09-.66.35-1.12.63-1.38-2.22-.26-4.56-1.14-4.56-5.07 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.71 0 0 .84-.28 2.75 1.05A9.3 9.3 0 0112 6.9c.85 0 1.7.12 2.5.35 1.91-1.33 2.75-1.05 2.75-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.63 1.03 2.75 0 3.94-2.34 4.81-4.57 5.06.36.32.68.94.68 1.9 0 1.37-.01 2.48-.01 2.82 0 .27.18.59.69.49A10.27 10.27 0 0022 12.26C22 6.58 17.52 2 12 2z" />
          </svg>
        ),
      },
      {
        name: 'VS Code',
        icon: (
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M17.5 2L8 10.8 4 7.7 2 8.8v6.4l2 1.1 4-3.1 9.5 8.8L22 19.9V4.1L17.5 2zm0 15.1L11.2 12l6.3-5.1v10.2z" fill="#007ACC" />
          </svg>
        ),
      },
    ],
  },
  {
    title: 'Core Concepts',
    items: [
      {
        name: 'Responsive UI',
        icon: (
          <svg viewBox="0 0 24 24" fill="none" stroke="var(--accent)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <rect x="2" y="4" width="14" height="10" rx="2" />
            <line x1="6" y1="18" x2="12" y2="18" />
            <rect x="17" y="9" width="5" height="9" rx="1" />
          </svg>
        ),
      },
      {
        name: 'UI Animations',
        icon: (
          <svg viewBox="0 0 24 24" fill="none" stroke="var(--accent-3)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M12 2l2.4 7.2H22l-6.2 4.5 2.4 7.3L12 16.5 5.8 21l2.4-7.3L2 9.2h7.6z" />
          </svg>
        ),
      },
      {
        name: 'HTML5 Canvas',
        icon: (
          <svg viewBox="0 0 24 24" fill="none" stroke="var(--accent-2)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <rect x="3" y="3" width="18" height="18" rx="3" />
            <circle cx="8.5" cy="8.5" r="1.5" />
            <path d="M21 15l-5-5L5 21" />
          </svg>
        ),
      },
    ],
  },
];

function PreloaderLogo({ progress }: { progress: number }) {
  const drawRatio = Math.min(progress / 85, 1);
  const fillOpacity = Math.max(0, Math.min((progress - 65) / 35, 0.16));
  const pathLength = 1550;

  return (
    <svg
      viewBox="0 0 580 420"
      className="preloader-svg"
      aria-label="Philip Cabal logo forming"
    >
      <defs>
        <linearGradient id="pBoltGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="var(--accent)" />
          <stop offset="50%" stopColor="var(--accent-2)" />
          <stop offset="100%" stopColor="var(--accent-3)" />
        </linearGradient>
      </defs>

      <path
        d="M 248 86 L 402 86 C 462 86 492 126 485 186 C 478 246 436 284 366 284 L 316 284 L 306 340 L 208 340 L 222 276 L 94 238 L 288 238 L 258 202 L 320 202 L 340 144 L 368 144 C 392 144 404 160 400 182 C 396 204 380 218 352 218 L 226 218 L 248 86 Z"
        fill="url(#pBoltGrad)"
        fillOpacity={fillOpacity}
        stroke="url(#pBoltGrad)"
        strokeWidth="9"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeDasharray={pathLength}
        strokeDashoffset={pathLength * (1 - drawRatio)}
      />
    </svg>
  );
}

function TypingSubtitle() {
  const [lineIndex, setLineIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentLine = TYPING_LINES[lineIndex];
    let timeout: number;

    if (!isDeleting && charIndex < currentLine.length) {
      timeout = window.setTimeout(() => setCharIndex((prev) => prev + 1), 38);
    } else if (!isDeleting && charIndex === currentLine.length) {
      timeout = window.setTimeout(() => setIsDeleting(true), 1200);
    } else if (isDeleting && charIndex > 0) {
      timeout = window.setTimeout(() => setCharIndex((prev) => prev - 1), 22);
    } else {
      setIsDeleting(false);
      setLineIndex((prev) => (prev + 1) % TYPING_LINES.length);
    }

    return () => window.clearTimeout(timeout);
  }, [charIndex, isDeleting, lineIndex]);

  return (
    <div className="hero-typing-wrap">
      <span>{TYPING_LINES[lineIndex].slice(0, charIndex)}</span>
      <span className="typing-cursor">|</span>
    </div>
  );
}

function FacebookIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  );
}

function GitHubIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2C6.48 2 2 6.58 2 12.26c0 4.54 2.87 8.39 6.84 9.75.5.09.68-.22.68-.49 0-.24-.01-.88-.01-1.73-2.78.62-3.37-1.37-3.37-1.37-.45-1.18-1.11-1.49-1.11-1.49-.91-.64.07-.62.07-.62 1 .07 1.53 1.06 1.53 1.06.89 1.57 2.34 1.12 2.91.85.09-.66.35-1.12.63-1.38-2.22-.26-4.56-1.14-4.56-5.07 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.71 0 0 .84-.28 2.75 1.05A9.3 9.3 0 0112 6.9c.85 0 1.7.12 2.5.35 1.91-1.33 2.75-1.05 2.75-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.63 1.03 2.75 0 3.94-2.34 4.81-4.57 5.06.36.32.68.94.68 1.9 0 1.37-.01 2.48-.01 2.82 0 .27.18.59.69.49A10.27 10.27 0 0022 12.26C22 6.58 17.52 2 12 2z" />
    </svg>
  );
}

function SunIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="5" />
      <line x1="12" y1="1" x2="12" y2="3" />
      <line x1="12" y1="21" x2="12" y2="23" />
      <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
      <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
      <line x1="1" y1="12" x2="3" y2="12" />
      <line x1="21" y1="12" x2="23" y2="12" />
      <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
      <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
    </svg>
  );
}

function MoonIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
    </svg>
  );
}

function StarfieldWarpBackground({ theme }: { theme: 'dark' | 'light' }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const STAR_COUNT = 220;
    const MAX_DEPTH = 1000;
    let mouseOffsetX = 0;
    let mouseOffsetY = 0;
    const speed = 3.2;

    const palette =
      theme === 'dark'
        ? ['#e2e8f0', '#2dd4bf', '#818cf8']
        : ['#94a3b8', '#0d9488', '#0284c7'];

    const stars = Array.from({ length: STAR_COUNT }, () => ({
      x: (Math.random() - 0.5) * width * 1.5,
      y: (Math.random() - 0.5) * height * 1.5,
      z: Math.random() * MAX_DEPTH,
      prevZ: MAX_DEPTH,
      color: palette[Math.floor(Math.random() * palette.length)],
    }));

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    const handleMouseMove = (e: MouseEvent) => {
      mouseOffsetX = (e.clientX / width - 0.5) * 90;
      mouseOffsetY = (e.clientY / height - 0.5) * 90;
    };

    window.addEventListener('resize', handleResize);
    window.addEventListener('mousemove', handleMouseMove);

    const trailBg = theme === 'dark' ? 'rgba(4, 7, 13, 0.32)' : 'rgba(241, 245, 249, 0.38)';

    const render = () => {
      ctx.fillStyle = trailBg;
      ctx.fillRect(0, 0, width, height);

      const centerX = width / 2 + mouseOffsetX;
      const centerY = height / 2 + mouseOffsetY;

      for (const star of stars) {
        star.prevZ = star.z;
        star.z -= speed;

        if (star.z <= 1) {
          star.x = (Math.random() - 0.5) * width * 1.5;
          star.y = (Math.random() - 0.5) * height * 1.5;
          star.z = MAX_DEPTH;
          star.prevZ = MAX_DEPTH;
        }

        const sx = (star.x / star.z) * 420 + centerX;
        const sy = (star.y / star.z) * 420 + centerY;
        const px = (star.x / star.prevZ) * 420 + centerX;
        const py = (star.y / star.prevZ) * 420 + centerY;

        if (sx < 0 || sx > width || sy < 0 || sy > height) continue;

        const radius = Math.max(0.4, (1 - star.z / MAX_DEPTH) * 2.4);
        const alpha = Math.max(0.1, 1 - star.z / MAX_DEPTH);

        ctx.beginPath();
        ctx.moveTo(px, py);
        ctx.lineTo(sx, sy);
        ctx.strokeStyle = star.color;
        ctx.globalAlpha = alpha * (theme === 'dark' ? 0.65 : 0.35);
        ctx.lineWidth = radius;
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(sx, sy, radius * 0.7, 0, Math.PI * 2);
        ctx.fillStyle = star.color;
        ctx.globalAlpha = alpha * (theme === 'dark' ? 1 : 0.55);
        ctx.fill();
      }

      ctx.globalAlpha = 1;
      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, [theme]);

  return <canvas ref={canvasRef} className="live-bg" />;
}

export function App() {
  const [selectedImage, setSelectedImage] = useState<LightboxImage | null>(null);
  const [activeSection, setActiveSection] = useState('home');
  const [menuOpen, setMenuOpen] = useState(false);
  const [progress, setProgress] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    const saved = window.localStorage.getItem('portfolio-theme');
    return saved === 'light' ? 'light' : 'dark';
  });

  // Ultra-smooth 60fps Preloader (0% -> 100% with cubic ease-out)
  useEffect(() => {
    const duration = 2200;
    const startTime = performance.now();
    let frameId: number;
    let exitTimer: number | undefined;

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const t = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - t, 3);
      setProgress(eased * 100);

      if (t < 1) {
        frameId = requestAnimationFrame(tick);
      } else {
        exitTimer = window.setTimeout(() => setIsLoading(false), 260);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(frameId);
      if (exitTimer !== undefined) window.clearTimeout(exitTimer);
    };
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    window.localStorage.setItem('portfolio-theme', theme);
  }, [theme]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedImage(null);
        setMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Track active section in navbar & trigger smooth scroll-reveal (up & down)
  useEffect(() => {
    const sections = document.querySelectorAll<HTMLElement>('main section[id]');
    const reveals = document.querySelectorAll<HTMLElement>('.reveal');

    const navObserver = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: '-25% 0px -45% 0px', threshold: [0.1, 0.25, 0.5, 0.75] }
    );

    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
          } else {
            entry.target.classList.remove('is-visible');
          }
        });
      },
      { threshold: 0.12 }
    );

    sections.forEach((sec) => navObserver.observe(sec));
    reveals.forEach((el) => revealObserver.observe(el));

    return () => {
      navObserver.disconnect();
      revealObserver.disconnect();
    };
  }, []);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  return (
    <div className={`app ${!isLoading ? 'is-ready' : ''}`}>
      {/* Loading Phase Overlay */}
      <div
        className={`preloader ${progress >= 99.5 ? 'is-complete' : ''} ${!isLoading ? 'fade-out' : ''}`}
        aria-hidden={!isLoading}
      >
        <div className="preloader-logo-wrap">
          <PreloaderLogo progress={progress} />
        </div>
        <div className="preloader-progress-wrap">
          <span className="preloader-percent">{Math.round(progress)}%</span>
          <div className="preloader-bar-track">
            <div className="preloader-bar-fill" style={{ width: `${progress}%` }} />
          </div>
        </div>
      </div>

      <StarfieldWarpBackground theme={theme} />

      <header className="navbar">
        <div className="navbar-inner">
          <a href="#home" className="brand" onClick={() => setMenuOpen(false)}>
            <img src={profileLogo} alt="Philip Cabal logo" className="nav-logo" />
            <span>philipcbl.dev</span>
          </a>

          <div className="nav-right">
            <nav
              className={`nav-links ${menuOpen ? 'open' : ''}`}
              aria-label="Main navigation"
            >
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className={`nav-link ${activeSection === item.id ? 'active' : ''}`}
                  onClick={() => setMenuOpen(false)}
                >
                  {item.label}
                </a>
              ))}
            </nav>

            <button
              type="button"
              className={`theme-toggle ${theme === 'light' ? 'is-light' : ''}`}
              onClick={toggleTheme}
              aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
              title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            >
              <span className="toggle-icon sun">
                <SunIcon />
              </span>
              <span className="toggle-icon moon">
                <MoonIcon />
              </span>
              <span className="toggle-thumb" />
            </button>

            <button
              type="button"
              className={`menu-toggle ${menuOpen ? 'open' : ''}`}
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={menuOpen}
            >
              <span />
              <span />
              <span />
            </button>
          </div>
        </div>
      </header>

      <div className="content">
        <main>
          <section id="home" className="hero-centered">
            <div className="hero-center-block reveal is-visible">
              <span className="hero-name-small">Philip Cabal</span>
              <h1 className="hero-portfolio-title">PORTFOLIO</h1>
              <TypingSubtitle />
            </div>

            <div className="tech-marquee-wrap" aria-label="Tech stack marquee">
              <div className="tech-marquee-track">
                {[...TECH_STACK, ...TECH_STACK].map((tech, index) => (
                  <span key={`${tech}-${index}`} className="tech-marquee-item">
                    <span className="tech-dot" />
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </section>

          <section id="about" className="section reveal">
            <div className="section-header-block">
              <span className="section-eyebrow">Get to know me</span>
              <h2 className="section-title">About Me</h2>
            </div>

            <div className="bento-about">
              <div className="bento-card bento-profile">
                <div className="about-photo-blob">
                  <div className="about-photo-inner">
                    <img src={profileLogo} alt="Philip Cabal" className="about-photo" />
                  </div>
                </div>
                <h3 className="profile-name">Philip Cabal</h3>
                <span className="profile-handle">@philip.cbl</span>
                <span className="status-pill">
                  <span className="status-dot" />
                  Open to Learn &amp; Build
                </span>
              </div>

              <div className="bento-right">
                <div className="bento-card bento-story">
                 
                  <p>
                    Hey! I&apos;m <strong>Philip Cabal</strong>, a beginner web developer driven by
                    curiosity and a genuine love for building things on the web. I&apos;m currently
                    diving deep into <strong>React</strong>, <strong>TypeScript</strong>, and{' '}
                    <strong>Vite</strong> to craft responsive, smooth, and eye-catching websites.
                  </p>
                  <p>
                    Every line of code is a step forward. I enjoy solving problems, experimenting
                    with animations, and learning directly from real projects and feedback.
                  </p>
                </div>

                <div className="bento-mini-grid">
                  <div className="mini-card">
                    <span className="mini-label">Primary Focus</span>
                    <span className="mini-value">Frontend Web Development</span>
                  </div>
                  <div className="mini-card">
                    <span className="mini-label">Current Stack</span>
                    <span className="mini-value">React, TypeScript &amp; Vite</span>
                  </div>
                  <div className="mini-card">
                    <span className="mini-label">Mindset</span>
                    <span className="mini-value">Curious &amp; Fast Learner</span>
                  </div>
                  <div className="mini-card">
                    <span className="mini-label">Goal</span>
                    <span className="mini-value">Grow through real projects</span>
                  </div>
                </div>

                <div className="bento-card bento-socials">
                  <div>
                    <h4 className="find-me-title">Find me on</h4>
                    <p className="find-me-desc">
                      Say hi, collaborate, or follow my coding journey.
                    </p>
                  </div>
                  <div className="social-pill-row">
                    <a
                      href={FACEBOOK_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="social-pill fb"
                    >
                      <FacebookIcon />
                      <span>Facebook</span>
                    </a>
                    <a
                      href={INSTAGRAM_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="social-pill ig"
                    >
                      <InstagramIcon />
                      <span>Instagram</span>
                    </a>
                    <a
                      href={GITHUB_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="social-pill gh"
                    >
                      <GitHubIcon />
                      <span>GitHub</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section id="skills" className="section reveal">
            <div className="section-header-block">
              <span className="section-eyebrow">What I use</span>
              <h2 className="section-title">Skills</h2>
            </div>

            <div className="skills-categories">
              {SKILL_CATEGORIES.map((category) => (
                <div key={category.title} className="skill-category-card">
                  <h3 className="skill-category-title">{category.title}</h3>
                  <div className="skill-logo-grid">
                    {category.items.map((skill) => (
                      <div key={skill.name} className="skill-logo-card">
                        {skill.icon}
                        <span>{skill.name}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section id="experience" className="section reveal">
            <div className="section-header-block">
              <span className="section-eyebrow">Learning &amp; Journey</span>
              <h2 className="section-title">Experience</h2>
            </div>

            <div className="tour-card">
              <div className="tour-header">
                <div>
                  <h3>Educational Tour in Davao</h3>
                  <p className="tour-organizer">World of Adventures Travel and Tours</p>
                </div>
                <span className="tour-date-badge">November 25, 2026</span>
              </div>

              <p className="tour-summary">
                Participated in the Educational Tour in Davao City, Philippines, gaining firsthand
                exposure to real-world IT infrastructure, data centers, and software development
                companies through guided industry visits.
              </p>

              <div>
                <h4 className="tour-subtitle">Companies Visited</h4>
                <div className="company-grid">
                  <div className="company-card">
                    <div className="company-photo-slot">
                      <img
                        src={davao1Photo}
                        alt="PLDT Vitro Inc. Davao visit"
                        className="zoomable-img"
                        onClick={() =>
                          setSelectedImage({
                            src: davao1Photo,
                            caption: 'PLDT VITRO INC. — Poblacion District, Davao City',
                          })
                        }
                      />
                    </div>
                    <div className="company-info">
                      <h4>PLDT VITRO INC.</h4>
                      <div className="company-location">
                        📍 Poblacion District, Davao City, Davao del Sur
                      </div>
                      <p>
                        Explored enterprise data center operations, network reliability, and
                        mission-critical infrastructure.
                      </p>
                    </div>
                  </div>

                  <div className="company-card">
                    <div className="company-photo-slot">
                      <img
                        src={jairosoftPhoto}
                        alt="Jairosoft Inc. Davao visit"
                        className="zoomable-img"
                        onClick={() =>
                          setSelectedImage({
                            src: jairosoftPhoto,
                            caption: 'JAIROSOFT INC. — Buhangin, Davao City',
                          })
                        }
                      />
                    </div>
                    <div className="company-info">
                      <h4>JAIROSOFT INC.</h4>
                      <div className="company-location">
                        📍 Buhangin, Davao City, Davao del Sur
                      </div>
                      <p>
                        Learned about software engineering workflows, team collaboration, and
                        building modern digital solutions.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <h4 className="tour-subtitle">Captured Moments</h4>
                <div className="moments-grid">
                  {CAPTURED_MOMENTS.map((moment) => (
                    <div key={moment.label} className="moment-card">
                      <img
                        src={moment.src}
                        alt={moment.alt}
                        className="zoomable-img"
                        onClick={() =>
                          setSelectedImage({
                            src: moment.src,
                            caption: moment.label,
                          })
                        }
                      />
                      <span className="moment-caption">{moment.label}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="tour-subtitle">Certificate of Completion</h4>
                <div className="certificate-box">
                  <div className="certificate-img-wrap">
                    <img
                      src={certificatePhoto}
                      alt="Davao Educational Tour Certificate of Completion"
                      className="certificate-img zoomable-img"
                      onClick={() =>
                        setSelectedImage({
                          src: certificatePhoto,
                          caption: 'Certificate of Completion — Educational Tour in Davao',
                        })
                      }
                    />
                  </div>
                  <div className="certificate-details">
                    <h4>Certificate of Completion</h4>
                    <p>
                      Awarded to <strong>Philip G. Cabal</strong> by{' '}
                      <strong>World of Adventures Travel and Tours</strong> for active
                      participation and successful completion of the Educational Tour in Davao.
                    </p>
                    <div className="cert-meta">
                      <span>Date: November 25, 2026</span>
                      <span>Location: Davao City, Philippines</span>
                      <span>Companies: PLDT VITRO INC. &amp; JAIROSOFT INC.</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section id="projects" className="section reveal">
            <div className="section-header-block">
              <span className="section-eyebrow">What I&apos;m building</span>
              <h2 className="section-title">Projects</h2>
            </div>

            <div className="empty-projects-card">
              <div className="empty-projects-icon" aria-hidden="true">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z" />
                  <line x1="12" y1="11" x2="12" y2="17" />
                  <line x1="9" y1="14" x2="15" y2="14" />
                </svg>
              </div>
              <h3>No Projects Yet</h3>
              <p>
                I&apos;m currently learning and building my first projects. Check back soon—or
                follow my progress on GitHub!
              </p>
            </div>
          </section>

          <section id="contact" className="section reveal">
            <div className="contact-card">
              <h2>Let&apos;s Connect</h2>
              <p>
                Reach out, say hello, or follow my coding journey on Facebook, Instagram, and
                GitHub.
              </p>
              <div className="contact-socials">
                <a
                  href={FACEBOOK_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-social-btn fb"
                >
                  <FacebookIcon />
                  <span>Facebook</span>
                </a>
                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-social-btn ig"
                >
                  <InstagramIcon />
                  <span>Instagram</span>
                </a>
                <a
                  href={GITHUB_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-social-btn gh"
                >
                  <GitHubIcon />
                  <span>GitHub</span>
                </a>
              </div>
            </div>
          </section>
        </main>

        <footer className="footer">
          © {new Date().getFullYear()} Philip Cabal.
        </footer>
      </div>

      {selectedImage && (
        <div
          className="lightbox-overlay"
          onClick={() => setSelectedImage(null)}
          role="dialog"
          aria-modal="true"
        >
          <button
            className="lightbox-close"
            onClick={() => setSelectedImage(null)}
            aria-label="Close expanded image"
          >
            ×
          </button>
          <div className="lightbox-content" onClick={(e) => e.stopPropagation()}>
            <img src={selectedImage.src} alt={selectedImage.caption} className="lightbox-img" />
            <div className="lightbox-caption">{selectedImage.caption}</div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;