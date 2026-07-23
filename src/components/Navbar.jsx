import { useEffect, useState } from 'react';
import { Languages, Menu, Moon, Music, Search, Sparkles, Sun, X } from 'lucide-react';

const ids = ['home', 'history', 'events', 'notice', 'promotion', 'gallery', 'contact'];

export default function Navbar({ t, lang, setLang, dark, setDark, music, setMusic, fireworks, setFireworks }) {
  const [open, setOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className={`site-nav ${scrolled ? 'site-nav--scrolled' : ''}`}>
      <nav className="container max-w-content" aria-label="Điều hướng chính">
        <a className="brand" href="#home" aria-label="Quốc Khánh Việt Nam">
          <span className="brand-mark">★</span>
          <span>🇻🇳 Quốc Khánh Việt Nam</span>
        </a>
        <div className={`nav-links ${open ? 'nav-links--open' : ''}`}>
          {t.nav.map((item, index) => (
            <a key={item} href={`#${ids[index]}`} onClick={() => setOpen(false)}>
              {item}
            </a>
          ))}
        </div>
        <div className="nav-actions" aria-label="Tùy chọn">
          <form className={`site-search ${searchOpen ? 'site-search--open' : ''}`} role="search" onSubmit={(event) => event.preventDefault()}>
            <label className="sr-only" htmlFor="site-search">Tìm kiếm nội dung</label>
            <input
              id="site-search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Tìm..."
            />
            {query && <span>{query.length}</span>}
          </form>
          <button className="icon-btn d-none d-md-inline-flex" type="button" aria-label="Tìm kiếm" aria-expanded={searchOpen} onClick={() => setSearchOpen(!searchOpen)}>
            <Search size={18} />
          </button>
          <button className="icon-btn" type="button" aria-label="Bật tắt nhạc nền" aria-pressed={music} onClick={() => setMusic(!music)}>
            <Music size={18} />
          </button>
          <button className="icon-btn" type="button" aria-label="Bật tắt pháo hoa" aria-pressed={fireworks} onClick={() => setFireworks(!fireworks)}>
            <Sparkles size={18} />
          </button>
          <button className="icon-btn" type="button" aria-label="Đổi giao diện sáng tối" onClick={() => setDark(!dark)}>
            {dark ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <button className="lang-btn" type="button" onClick={() => setLang(lang === 'vi' ? 'en' : 'vi')}>
            <Languages size={16} />
            {lang.toUpperCase()}
          </button>
          <button className="icon-btn nav-toggle" type="button" aria-label="Mở menu" aria-expanded={open} onClick={() => setOpen(!open)}>
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>
    </header>
  );
}
