import { useHoliday, whatsapp } from '../holiday';
import React, { useState } from 'react';
import { Phone, Mail, MapPin, Clock, Facebook, Instagram, X } from 'lucide-react';

interface FooterProps {
  onServiceClick?: (service: string) => void;
  onQuickLinkClick?: (target: string) => void;
}

const serviceDetails: Record<string, { title: string; description: string }> = {
  'computer-repair': {
    title: 'Computer Repair',
    description:
      'Diagnosis and repair of computers and laptops. We fix hardware and software issues, remove viruses, and optimize your system to run fast and reliably again.',
  },
  'data-recovery': {
    title: 'Data Recovery',
    description:
      'Recovery of lost or deleted files from damaged drives, corrupted systems, or accidental deletions. We work to safely restore your important documents, photos, and data.',
  },
  'web-development': {
    title: 'Web Development',
    description:
      'Design and development of modern websites for small businesses. We build fast, professional websites that help customers find you online and contact you easily.',
  },
  'cybersecurity': {
    title: 'Cybersecurity',
    description:
      'Protection for your devices and networks against viruses, malware, and cyber threats. We secure your systems and help prevent data breaches or unauthorized access.',
  },
  'it-support': {
    title: 'IT Support',
    description:
      'Technical support for homes and businesses, including troubleshooting, device setup, networking, and ongoing IT assistance when problems arise.',
  },
  'something-else': {
    title: 'Something Else',
    description:
      'Need help with something different? Contact us and we\'ll find the right solution for your technical problem or project.',
  },
};

const Footer: React.FC<FooterProps> = ({ onServiceClick, onQuickLinkClick }) => {
  const holiday = useHoliday();
  const [activeService, setActiveService] = useState<string | null>(null);

  const handleServiceClick = (value: string) => {
    setActiveService(value);
    onServiceClick?.(value);
  };

  return (
    <footer className="bg-gray-900 text-white py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Company Info */}
          <div className="space-y-3 max-w-xs">
            <div className="flex items-center space-x-3">
              <img
                src="/JMS Logo-03.png"
                alt="JMS Tech Logo"
                loading="lazy"
                className="h-10 w-auto"
              />
              <div>
                <h1 className="text-xl font-bold">JMS Tech</h1>
                <p className="text-sm text-gray-400">Newcastle</p>
              </div>
            </div>
            <p className="text-sm text-gray-400 leading-relaxed">
              Fast, local tech support in Newcastle for laptops, Wi‑Fi, data and new device setup – trusted by 1,000+
              customers.
            </p>
          </div>

          {/* Services */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Our Services</h3>
            <ul className="space-y-2 text-sm">
              {[
                { label: 'Computer Repair', value: 'computer-repair' },
                { label: 'Data Recovery', value: 'data-recovery' },
                { label: 'Web Development', value: 'web-development' },
                { label: 'Cybersecurity', value: 'cybersecurity' },
                { label: 'IT Support', value: 'it-support' },
                { label: 'Something Else', value: 'something-else' },
              ].map((service, index) => (
                <li key={index}>
                  <button
                    type="button"
                    onClick={() => handleServiceClick(service.value)}
                    className="text-left text-gray-400 hover:text-white transition-colors"
                  >
                    {service.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              {[
                { label: 'Home', target: 'home' },
                { label: 'How it Works', target: 'how-it-works' },
                { label: 'Popular Services', target: 'popular-services' },
                { label: 'About Us', target: 'about' },
                { label: 'FAQs', target: 'faq' },
                { label: 'Contact JMS Tech', target: 'contact' },
              ].map((link, index) => (
                <li key={index}>
                  <button
                    type="button"
                    onClick={() => onQuickLinkClick?.(link.target)}
                    className="text-left text-gray-400 hover:text-white transition-colors"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-2">
            <h3 className="text-lg font-semibold">Contact Info</h3>
            <div className="space-y-1 text-xs sm:text-sm">
              <div className="flex items-start space-x-3">
                <Phone className="text-cyan-400 mt-0.5" size={18} />
                <div className="leading-snug">
                  <div className="text-gray-400">{holiday ? "WhatsApp" : "Main Office"}</div>
                  <a href={holiday ? whatsapp : 'tel:+61-416-665-227'} className="text-white hover:text-cyan-400">
                    (+61) 416 665 227
                  </a>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <Mail className="text-cyan-400 mt-0.5" size={18} />
                <div className="leading-snug">
                  <div className="text-gray-400">Email</div>
                  <a href="mailto:mateo@jmstech.com.au" className="text-white hover:text-cyan-400">
                    mateo@jmstech.com.au
                  </a>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <MapPin className="text-cyan-400 mt-0.5" size={18} />
                <div className="leading-snug">
                  <div className="text-gray-400">Location</div>
                  <a
                    href="https://maps.app.goo.gl/w4PvChjsajg8tagu7"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-white hover:text-cyan-400"
                  >
                    70 Hanbury Street, Mayfield, NSW Australia
                  </a>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <Clock className="text-cyan-400 mt-0.5" size={18} />
                <div className="leading-snug">
                  <div className="text-gray-400">Business Hours</div>
                  <div className="text-white text-[11px] sm:text-sm">
                    {holiday ? 'On leave until 10 February. Visits resume 11 February 2027.' : <>Mon–Fri: 8AM–6PM
                    <br />
                    Saturday: 9AM–4PM
                    <br />
                    Sunday: Emergency Only</>}
                  </div>
                </div>
              </div>

              {/* Social Media Links */}
              <div className="flex gap-3 pt-1">
                <a
                  href="https://www.facebook.com/profile.php?id=61581762268792"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Visit JMS Tech Facebook page"
                  className="transition-colors"
                >
                  <div className="p-1.5 rounded-full bg-[#104A5B] text-gray-300 hover:text-blue-400 hover:bg-[#1b4e63] transition-colors">
                    <Facebook size={20} />
                  </div>
                </a>
                <a
                  href="https://www.instagram.com/jmstech.au?igsh=MXNpdnl3cmpqMWJucg%3D%3D&utm_source=qr"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Visit JMS Tech Instagram profile"
                  className="transition-colors"
                >
                  <div className="p-1.5 rounded-full bg-[#104A5B] text-gray-300 hover:text-pink-400 hover:bg-[#1b4e63] transition-colors">
                    <Instagram size={20} />
                  </div>
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-6">
          <div className="flex flex-col md:flex-row md:flex-wrap justify-between items-center space-y-3 md:space-y-0 md:gap-4">
            <div className="text-gray-400 text-xs sm:text-sm">
              © 2025 JMS Tech Newcastle - ABN: 82 423 623 805 - All rights reserved.
            </div>
            <div className="flex flex-wrap justify-center gap-4 text-xs sm:text-sm text-gray-400">
              <a
                href="/JMS-Tech-Privacy-Policy.pdf"
                download="JMS-Tech-Privacy-Policy.pdf"
                className="hover:text-white transition-colors"
              >
                Privacy Policy
              </a>
              <a
                href="/JMS-Tech-Service-Terms-&-Conditions.pdf"
                download="JMS-Tech-Service-Terms-&-Conditions.pdf"
                className="hover:text-white transition-colors"
              >
                Service Terms & Conditions
              </a>
              <a
                href="/JMS-Tech-Warranty-Policy.pdf"
                download="JMS-Tech-Warranty-Policy.pdf"
                className="hover:text-white transition-colors"
              >
                Warranty Policy
              </a>
            </div>
          </div>
        </div>
      </div>

      {activeService && serviceDetails[activeService] && (
        <div className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-lg max-w-2xl w-full max-h-[80vh] overflow-y-auto p-6 relative">
            <button
              onClick={() => setActiveService(null)}
              className="absolute top-4 right-4 text-gray-500 hover:text-gray-700"
              aria-label="Close service details"
            >
              <X className="w-6 h-6" />
            </button>

            <h2 className="text-2xl font-bold text-gray-800 mb-4">
              {serviceDetails[activeService].title}
            </h2>

            <div className="prose prose-sm text-gray-700">
              <p>{serviceDetails[activeService].description}</p>
            </div>

            <div className="mt-6 flex justify-end">
              <button
                onClick={() => setActiveService(null)}
                aria-label="Close service details"
                className="px-4 py-2 bg-[#2CB6C4] text-white rounded hover:bg-[#2498a5] transition-colors"
              >
                I Understand
              </button>
            </div>
          </div>
        </div>
      )}
    </footer>
  );
};

export default Footer;
