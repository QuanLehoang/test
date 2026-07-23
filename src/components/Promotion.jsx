import { Gift, HeartHandshake, PackageCheck, TicketPercent } from 'lucide-react';
import { promotions } from '../utils/content';
import { useCountdown } from '../hooks/useCountdown';
import { getNextNationalDay } from '../utils/date';

const icons = [TicketPercent, PackageCheck, Gift, HeartHandshake];
const labels = {
  days: 'Ngày',
  hours: 'Giờ',
  minutes: 'Phút',
  seconds: 'Giây'
};

export default function Promotion() {
  const countdown = useCountdown(getNextNationalDay());

  return (
    <section id="promotion" className="section-pad promotion-section">
      <div className="container max-w-content">
        <div className="section-heading" data-aos="fade-up">
          <p className="section-kicker">Khuyến mãi</p>
          <h2>Tuần lễ tri ân đỏ sao vàng</h2>
        </div>
        <div className="countdown" aria-label="Đếm ngược đến Quốc Khánh">
          {Object.entries(countdown).map(([unit, value]) => (
            <span key={unit}><strong>{String(value).padStart(2, '0')}</strong><small>{labels[unit]}</small></span>
          ))}
        </div>
        <div className="feature-grid">
          {promotions.map(([title, text], index) => {
            const Icon = icons[index];
            return (
              <article className="premium-card promo-card" key={title} data-aos="fade-up" data-aos-delay={index * 75}>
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
