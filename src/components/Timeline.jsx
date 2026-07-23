import { features, timeline } from '../utils/content';
import { Handshake, Landmark, Leaf, ShieldCheck } from 'lucide-react';

const icons = [Landmark, ShieldCheck, Handshake, Leaf];

export default function Timeline() {
  return (
    <section id="history" className="section-pad history-section">
      <div className="container max-w-content">
        <div className="section-heading" data-aos="fade-up">
          <p className="section-kicker">Lịch sử & Ý nghĩa</p>
          <h2>Dấu mốc thiêng liêng của dân tộc</h2>
          <p>Từ mùa thu độc lập năm 1945 đến hôm nay, tinh thần Quốc Khánh vẫn là nguồn cảm hứng cho hòa bình, đoàn kết và phát triển.</p>
        </div>
        <div className="timeline" aria-label="Dòng thời gian lịch sử Việt Nam">
          {timeline.map((item, index) => (
            <article className="timeline-item" key={item.title} data-aos="fade-up" data-aos-delay={index * 70}>
              <div className="timeline-date">{item.year}</div>
              <div className="timeline-card">
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </div>
            </article>
          ))}
        </div>
        <div id="events" className="feature-grid">
          {features.map(([title, text], index) => {
            const Icon = icons[index];
            return (
              <article className="premium-card" key={title} data-aos="fade-up" data-aos-delay={index * 80}>
                <Icon className="card-icon" size={28} aria-hidden="true" />
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
