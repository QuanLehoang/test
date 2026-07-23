import { Play } from 'lucide-react';

export default function VideoSection() {
  return (
    <section className="section-pad video-section" aria-labelledby="video-title">
      <div className="container max-w-content">
        <div className="video-wrap" data-aos="fade-up">
          <div className="section-heading text-start">
            <p className="section-kicker">Documentary</p>
            <h2 id="video-title">Tuyên ngôn Độc lập và hành trình dân tộc</h2>
            <p>Một không gian xem phim tư liệu trang trọng, tối ưu tỷ lệ khung hình và giữ trải nghiệm mượt trên mọi thiết bị.</p>
          </div>
          <div className="video-frame">
            <iframe
              title="Historical documentary about Vietnam National Day"
              src="https://www.youtube-nocookie.com/embed/t64U1YhgHbo"
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            />
            <div className="video-fallback" aria-hidden="true">
              <Play size={48} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
