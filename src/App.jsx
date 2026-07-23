import { useEffect, useMemo, useState } from 'react';
import AOS from 'aos';
import gsap from 'gsap';
import $ from 'jquery';
import Home from './pages/Home';
import { copy } from './utils/content';

export default function App() {
  const [lang, setLang] = useState('vi');
  const [dark, setDark] = useState(false);
  const [fireworks, setFireworks] = useState(true);
  const [music, setMusic] = useState(false);
  const [progress, setProgress] = useState(0);
  const t = useMemo(() => copy[lang], [lang]);

  useEffect(() => {
    AOS.init({ duration: 850, once: true, offset: 80, easing: 'ease-out-cubic' });
    gsap.fromTo('.page-shell', { opacity: 0 }, { opacity: 1, duration: 0.8, ease: 'power2.out' });
    const moveGlow = (event) => {
      document.documentElement.style.setProperty('--mouse-x', `${event.clientX}px`);
      document.documentElement.style.setProperty('--mouse-y', `${event.clientY}px`);
    };
    $('a[href^="#"]').on('click.codexSmooth', function handleClick(event) {
      const target = $(this.getAttribute('href'));
      if (target.length) {
        event.preventDefault();
        $('html, body').stop().animate({ scrollTop: target.offset().top - 76 }, 520);
      }
    });
    window.addEventListener('pointermove', moveGlow, { passive: true });
    return () => {
      $('a[href^="#"]').off('click.codexSmooth');
      window.removeEventListener('pointermove', moveGlow);
    };
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark);
  }, [dark]);

  useEffect(() => {
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.register(`${import.meta.env.BASE_URL}sw.js`).catch(() => undefined);
    }
  }, []);

  useEffect(() => {
    let context;
    let oscillator;
    let gain;
    if (music) {
      context = new AudioContext();
      oscillator = context.createOscillator();
      gain = context.createGain();
      oscillator.type = 'sine';
      oscillator.frequency.value = 246.94;
      gain.gain.value = 0.025;
      oscillator.connect(gain).connect(context.destination);
      oscillator.start();
    }
    return () => {
      oscillator?.stop();
      context?.close();
    };
  }, [music]);

  useEffect(() => {
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? (window.scrollY / max) * 100 : 0);
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, []);

  return (
    <div className="page-shell min-h-screen bg-flag-cream text-flag-dark transition-colors duration-500 dark:bg-[#111111] dark:text-white">
      <a className="skip-link" href="#main-content">Bỏ qua đến nội dung chính</a>
      <div className="progress-bar" style={{ width: `${progress}%` }} />
      <Home
        t={t}
        lang={lang}
        setLang={setLang}
        dark={dark}
        setDark={setDark}
        music={music}
        setMusic={setMusic}
        fireworks={fireworks}
        setFireworks={setFireworks}
      />
    </div>
  );
}
