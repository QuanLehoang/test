import { ArrowUp, Heart } from 'lucide-react';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container max-w-content">
        <div className="footer-inner">
          <a className="brand" href="#home">
            <span className="brand-mark">★</span>
            <span>Vietnam National Day</span>
          </a>
          <p>© {year} Quốc Khánh Việt Nam. Made with <Heart size={16} fill="currentColor" aria-hidden="true" /> for Vietnam.</p>
          <div className="footer-links" aria-label="Liên kết chân trang">
            <a href="#contact">Liên hệ</a>
            <a href="https://github.com/quanlehoang/test">GitHub</a>
            <a href="https://vi.wikipedia.org/wiki/Ngày_Quốc_khánh_(Việt_Nam)">Tham khảo</a>
          </div>
          <a className="back-top" href="#home" aria-label="Trở về đầu trang">
            <ArrowUp size={20} />
          </a>
        </div>
      </div>
    </footer>
  );
}
