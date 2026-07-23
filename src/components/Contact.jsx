import { useState } from 'react';
import { Facebook, Github, Mail, MapPin, Phone, Send, Youtube } from 'lucide-react';
import { isSheetsConfigured, sendWishToGoogleSheets } from '../utils/googleSheets';

export default function Contact({ t }) {
  const [status, setStatus] = useState('idle');

  const handleSubmit = async (event) => {
    event.preventDefault();
    setStatus('sending');

    const formData = new FormData(event.currentTarget);

    try {
      await sendWishToGoogleSheets({
        name: formData.get('name'),
        email: formData.get('email'),
        message: formData.get('message')
      });
      event.currentTarget.reset();
      setStatus('success');
    } catch {
      setStatus('error');
    }
  };

  return (
    <section id="contact" className="section-pad contact-section">
      <div className="container max-w-content">
        <div className="row g-4 align-items-stretch">
          <div className="col-12 col-lg-5">
            <div className="contact-panel h-100" data-aos="fade-right">
              <p className="section-kicker">Liên hệ</p>
              <h2>Kết nối cùng tinh thần Việt Nam</h2>
              <ul className="contact-list">
                <li><MapPin size={20} aria-hidden="true" /> Ba Đình, Hà Nội, Việt Nam</li>
                <li><Mail size={20} aria-hidden="true" /> hello@quockhanhvietnam.vn</li>
                <li><Phone size={20} aria-hidden="true" /> +84 24 0902 1945</li>
              </ul>
              <div className="social-row">
                <a aria-label="Facebook" href="https://facebook.com"><Facebook size={20} /></a>
                <a aria-label="YouTube" href="https://youtube.com"><Youtube size={20} /></a>
                <a aria-label="TikTok" href="https://www.tiktok.com"><i className="bi bi-tiktok" aria-hidden="true" /></a>
                <a aria-label="GitHub" href="https://github.com/quanlehoang/test"><Github size={20} /></a>
              </div>
              <div className="map-frame" role="img" aria-label="Bản đồ khu vực Ba Đình, Hà Nội">
                <iframe
                  title="Ba Đình, Hà Nội map"
                  src="https://www.google.com/maps?q=Ba%20Dinh%20Square%20Hanoi&output=embed"
                  loading="lazy"
                />
              </div>
            </div>
          </div>
          <div className="col-12 col-lg-7">
            <form className="contact-form" data-aos="fade-left" onSubmit={handleSubmit}>
              <h3>{t.formTitle}</h3>
              <div className="row g-3">
                <div className="col-12 col-md-6">
                  <label htmlFor="name">Họ và tên</label>
                  <input id="name" name="name" type="text" autoComplete="name" required />
                </div>
                <div className="col-12 col-md-6">
                  <label htmlFor="email">Email</label>
                  <input id="email" name="email" type="email" autoComplete="email" required />
                </div>
                <div className="col-12">
                  <label htmlFor="message">Thông điệp</label>
                  <textarea id="message" name="message" rows="6" required defaultValue="Chúc mừng Quốc Khánh Việt Nam 2/9!" />
                </div>
              </div>
              {!isSheetsConfigured && (
                <p className="form-status form-status--warning" role="status">
                  Chưa cấu hình URL Google Apps Script trong file .env.
                </p>
              )}
              {status === 'success' && (
                <p className="form-status form-status--success" role="status">
                  Lời chúc đã được gửi đến Google Sheets.
                </p>
              )}
              {status === 'error' && (
                <p className="form-status form-status--error" role="alert">
                  Chưa gửi được lời chúc. Vui lòng kiểm tra URL Apps Script.
                </p>
              )}
              <button className="btn-premium btn-primary-red mt-4" type="submit" disabled={status === 'sending' || !isSheetsConfigured}>
                <Send size={18} aria-hidden="true" />
                {status === 'sending' ? 'Đang gửi...' : 'Gửi lời chúc'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
