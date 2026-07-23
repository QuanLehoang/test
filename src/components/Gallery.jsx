import { useCallback, useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { gallery } from '../utils/content';

export default function Gallery() {
  const [activeIndex, setActiveIndex] = useState(null);
  const active = activeIndex === null ? null : gallery[activeIndex];

  const showPrevious = useCallback(() => {
    setActiveIndex((index) => (index === 0 ? gallery.length - 1 : index - 1));
  }, []);

  const showNext = useCallback(() => {
    setActiveIndex((index) => (index === gallery.length - 1 ? 0 : index + 1));
  }, []);

  useEffect(() => {
    if (activeIndex === null) return undefined;

    const onKeyDown = (event) => {
      if (event.key === 'Escape') setActiveIndex(null);
      if (event.key === 'ArrowLeft') showPrevious();
      if (event.key === 'ArrowRight') showNext();
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeIndex, showNext, showPrevious]);

  return (
    <section id="gallery" className="section-pad gallery-section">
      <div className="container max-w-content">
        <div className="section-heading" data-aos="fade-up">
          <p className="section-kicker">Thư viện</p>
          <h2>Minh họa ngày hội non sông</h2>
          <p>Bộ sưu tập minh họa SVG tự tạo, tối ưu tải nhanh và không dùng hình ảnh có bản quyền.</p>
        </div>
        <div className="gallery-grid">
          {gallery.map((item, index) => (
            <button className="gallery-card" type="button" key={item.title} onClick={() => setActiveIndex(index)} data-aos="fade-up" data-aos-delay={index * 80}>
              <img src={item.src} alt={item.alt} loading="lazy" />
              <span>{item.title}</span>
            </button>
          ))}
        </div>
      </div>
      {active && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label={active.title}>
          <button className="icon-btn lightbox-close" type="button" aria-label="Đóng ảnh" onClick={() => setActiveIndex(null)}>
            <X size={22} />
          </button>
          <button className="icon-btn lightbox-prev" type="button" aria-label="Ảnh trước" onClick={showPrevious}>
            <ChevronLeft size={24} />
          </button>
          <img src={active.src} alt={active.alt} />
          <button className="icon-btn lightbox-next" type="button" aria-label="Ảnh tiếp theo" onClick={showNext}>
            <ChevronRight size={24} />
          </button>
          <p>{active.title}</p>
        </div>
      )}
    </section>
  );
}
