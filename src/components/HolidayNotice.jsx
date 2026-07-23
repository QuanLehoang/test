import { AlertCircle, CalendarCheck, PlaneTakeoff } from 'lucide-react';

export default function HolidayNotice({ t }) {
  return (
    <section id="notice" className="section-pad notice-section">
      <div className="container max-w-content">
        <div className="notice-card" data-aos="fade-up">
          <div>
            <p className="section-kicker">Thông báo</p>
            <h2>{t.holidayTitle}</h2>
            <p>Lịch nghỉ đề xuất: Thứ Tư 02/09/2026. Các cơ quan, trường học và doanh nghiệp có thể công bố lịch chi tiết theo quy định từng đơn vị.</p>
          </div>
          <div className="notice-list">
            <span><CalendarCheck size={20} aria-hidden="true" /> Nghỉ lễ: 02/09/2026</span>
            <span><PlaneTakeoff size={20} aria-hidden="true" /> Chủ động kế hoạch di chuyển</span>
            <span><AlertCircle size={20} aria-hidden="true" /> Theo dõi thông báo chính thức</span>
          </div>
        </div>
      </div>
    </section>
  );
}
