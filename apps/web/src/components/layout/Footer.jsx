import { Link } from 'react-router-dom';
import { Facebook, Instagram, Mail, MapPin, Phone } from 'lucide-react';
import { applyLogoFallback } from '../../../../../packages/branding/cfLogo.js';
import WhatsAppIcon from '../common/WhatsAppIcon.jsx';
import { businessInfo, services } from '../../data/siteData.js';
import { buildWhatsAppUrl, quoteMessage } from '../../utils/whatsapp.js';
import { usePublicBranding } from '../../hooks/usePublicBranding.js';

export default function Footer() {
  const branding = usePublicBranding();
  const brandName = branding.publicName || branding.businessName;

  return (
    <footer className="site-footer editorial-footer">
      <div className="container editorial-footer-top">
        <div className="editorial-footer-brand">
          <span className="footer-logo-mark"><img src={branding.logoUrl} alt="CF Metal-Pintura" onError={applyLogoFallback} /></span>
          <div>
            <strong>{brandName}</strong>
          </div>
        </div>
        <a className="editorial-footer-cta" href={buildWhatsAppUrl(businessInfo.whatsapp, quoteMessage())} target="_blank" rel="noreferrer">
          Pedir presupuesto
        </a>
      </div>

      <div className="container footer-grid editorial-footer-grid">
        <div>
          <h3>Servicios</h3>
          <ul className="footer-links">{services.map((service) => <li key={service.slug}><Link to={`/servicios#${service.slug}`}>{service.title}</Link></li>)}</ul>
        </div>

        <div>
          <h3>Contacto</h3>
          <p><a className="footer-contact-link" href={`tel:+${businessInfo.whatsapp}`}><Phone size={16} /> {businessInfo.phone}</a></p>
          <p><a className="footer-contact-link" href={`mailto:${businessInfo.email}`}><Mail size={16} /> {businessInfo.email}</a></p>
          <p><a className="footer-contact-link" href={businessInfo.mapsUrl} target="_blank" rel="noreferrer"><MapPin size={16} /> {businessInfo.location}</a></p>
        </div>

        <div>
          <h3>Redes</h3>
          <div className="footer-socials editorial-socials">
            <a href={businessInfo.instagram} target="_blank" rel="noreferrer" aria-label="Instagram"><Instagram /></a>
            <a href={businessInfo.facebook} target="_blank" rel="noreferrer" aria-label="Facebook"><Facebook /></a>
            <a href={buildWhatsAppUrl(businessInfo.whatsapp, quoteMessage())} target="_blank" rel="noreferrer" aria-label="WhatsApp"><WhatsAppIcon size={22} /></a>
          </div>
        </div>
      </div>

      <div className="footer-bottom container editorial-footer-bottom">
        <span>© {new Date().getFullYear()} {brandName}</span>
        <span>Desarrollado por <a href="https://nexodigital-ix6r.onrender.com" target="_blank" rel="noreferrer">NexoDigital</a></span>
      </div>
    </footer>
  );
}
