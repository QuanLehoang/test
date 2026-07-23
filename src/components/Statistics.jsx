import { useEffect, useRef, useState } from 'react';

const stats = [
  ['81+', 'Years'],
  ['100M', 'Citizens'],
  ['63', 'Provinces'],
  ['54', 'Ethnic Groups']
];

export default function Statistics() {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.35 });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="stats-band" ref={ref} aria-label="Thống kê Việt Nam">
      <div className="container max-w-content">
        <div className="stats-grid">
          {stats.map(([value, label], index) => (
            <div className="stat-item" key={label} data-aos="zoom-in" data-aos-delay={index * 60}>
              <strong className={visible ? 'count-pop' : ''}>{value}</strong>
              <span>{label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
