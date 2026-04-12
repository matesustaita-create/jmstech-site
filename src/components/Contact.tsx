import React, { useState, useEffect } from 'react';
import { Phone, Mail, MapPin, Clock, Send, CheckCircle, AlertCircle, X } from 'lucide-react';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    device: '',
    service: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' } | null>(null);
  const [isClosing, setIsClosing] = useState(false);

  const defaultWebhookUrl = 'https://jmstechnsw.app.n8n.cloud/webhook/jms-intake';
  const webhookUrl =
    (import.meta.env.VITE_N8N_WEBHOOK_URL as string | undefined)?.trim() || defaultWebhookUrl;

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), 7000);
    return () => clearTimeout(timer);
  }, [toast]);

  const resetForm = () => {
    setFormData({ name: '', email: '', phone: '', device: '', service: '', message: '' });
  };

  const handleMainSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (isSubmitting) {
      return;
    }

    if (!webhookUrl) {
      setToast({ message: 'Form submission is not configured yet. Please try again later.', type: 'error' });
      return;
    }

    try {
      setIsSubmitting(true);
      const payload = new URLSearchParams({
        formName: 'contact',
        ...formData,
      });

      let response: Response;
      try {
        response = await fetch(webhookUrl, {
          method: 'POST',
          body: payload,
        });
      } catch (networkError) {
        // Fallback for restrictive browsers/networks: send without reading response.
        try {
          await fetch(webhookUrl, {
            method: 'POST',
            mode: 'no-cors',
            body: payload,
            keepalive: true,
          });

          setToast({
            message: "Message submitted. If you don't hear back soon, please call us directly.",
            type: 'success',
          });
          resetForm();
          return;
        } catch {
          if (typeof navigator !== 'undefined' && typeof navigator.sendBeacon === 'function') {
            const fd = new FormData();
            fd.append('formName', 'contact');
            Object.entries(formData).forEach(([key, value]) => fd.append(key, value));
            const queued = navigator.sendBeacon(webhookUrl, fd);
            if (queued) {
              setToast({
                message: "Message submitted. If you don't hear back soon, please call us directly.",
                type: 'success',
              });
              resetForm();
              return;
            }
          }
          throw networkError;
        }
      }

      const rawBody = await response.text();
      let parsedBody: Record<string, unknown> | null = null;
      if (rawBody) {
        try {
          parsedBody = JSON.parse(rawBody) as Record<string, unknown>;
        } catch {
          parsedBody = null;
        }
      }

      if (!response.ok) {
        const serverMessage =
          (parsedBody?.message as string | undefined) ||
          rawBody ||
          `Request failed with status ${response.status}`;
        throw new Error(serverMessage);
      }

      setToast({
        message:
          "Thank you! We've received your message. We'll be in touch soon, typically within 24 hours. We appreciate your patience!",
        type: 'success',
      });
      resetForm();
    } catch (error) {
      console.error('Failed to submit contact form', error);
      const errorMessage = error instanceof Error ? error.message : 'Unknown error';
      const urlHost = (() => {
        try {
          return new URL(webhookUrl).host;
        } catch {
          return webhookUrl;
        }
      })();
      const networkHint = errorMessage.toLowerCase().includes('failed to fetch')
        ? ` Unable to reach webhook host: ${urlHost}`
        : '';
      setToast({
        message: `Sorry, there was a problem sending your message. ${errorMessage}${networkHint}`,
        type: 'error',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const contactInfo = [
    { icon: Phone, label: 'Call Us', value: '(+61) 416 665 227 ', href: 'tel:+61 416 665 227' },
    { icon: Mail, label: 'Email', value: 'mateo@jmstech.com.au', href: 'mailto:mateo@jmstech.com.au' },
    { icon: MapPin, label: 'Location', value: '70 Hanbury Street, Mayfield, NSW Australia', href: 'https://maps.app.goo.gl/quFyQaGowoSwsudz8' },
    { icon: Clock, label: 'Hours', value: 'Mon-Fri 8AM-6PM, Sat 9AM-4PM', href: '' }
  ];

  return (
      <section id="contact" className="pt-0 pb-8 bg-gradient-to-b from-[#0d3745] via-[#0e3e4c] to-[#0c2f3a] text-white">
        {/* Toast Notification */}
        {toast && (
          <style>{`
            @keyframes slideInRight {
              from {
                transform: translateX(400px);
                opacity: 0;
              }
              to {
                transform: translateX(0);
                opacity: 1;
              }
            }
            @keyframes slideOutRight {
              from {
                transform: translateX(0);
                opacity: 1;
              }
              to {
                transform: translateX(400px);
                opacity: 0;
              }
            }
            .toast-enter {
              animation: slideInRight 0.4s ease-out;
            }
            .toast-exit {
              animation: slideOutRight 0.4s ease-out forwards;
            }
          `}</style>
        )}
        {toast && (
          <div 
            className={`fixed bottom-6 right-6 max-w-sm rounded-lg shadow-2xl border ${toast.type === 'success' ? 'bg-green-600 border-green-500' : 'bg-red-600 border-red-500'} p-4 flex items-start gap-3 z-50 ${isClosing ? 'toast-exit' : 'toast-enter'}`}
          >
            {toast.type === 'success' ? (
              <CheckCircle className="flex-shrink-0 mt-0.5" size={20} />
            ) : (
              <AlertCircle className="flex-shrink-0 mt-0.5" size={20} />
            )}
            <div className="flex-1">
              <p className="text-white text-sm font-medium">{toast.message}</p>
            </div>
            <button
              onClick={() => {
                setIsClosing(true);
                setTimeout(() => {
                  setToast(null);
                  setIsClosing(false);
                }, 400);
              }}
              className="flex-shrink-0 text-white/80 hover:text-white transition-colors"
              aria-label="Close notification"
            >
              <X size={18} />
            </button>
          </div>
        )}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-4xl font-bold text-white">Get in Touch</h2>
            <p className="text-xl text-gray-200 max-w-3xl mx-auto">
              Need immediate tech support? Contact us now for fast, professional service.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-6">
            <div className="space-y-8">
              <div className="grid sm:grid-cols-2 gap-2">
                {contactInfo.map((info, index) => {
                  const Icon = info.icon;
                  const commonContent = (
                    <div className="flex items-center space-x-4">
                      <div className="bg-gradient-to-br from-[#2CB6C4] to-[#1a8a96] p-3 rounded-lg shadow-lg shadow-[#2CB6C4]/30 group-hover:scale-110 transition-transform duration-300">
                        <Icon className="text-white" size={24} />
                      </div>
                      <div>
                        <div className="font-medium text-gray-150">{info.label}</div>
                        <div className="text-white font-semibold">{info.value}</div>
                      </div>
                    </div>
                  );

                  // For entries without href (like "Hours"), render a non-clickable card
                  if (!info.href) {
                    return (
                      <div
                        key={index}
                        className="group bg-[#0f3a47]/95 backdrop-blur-sm p-4 rounded-xl border border-[#1a4a5a] hover:border-[#2CB6C4] transition-all duration-300 hover:shadow-xl hover:shadow-[#2CB6C4]/10 hover:-translate-y-1"
                        aria-label={`${info.label}: ${info.value}`}
                      >
                        {commonContent}
                      </div>
                    );
                  }

                  return (
                    <a
                      key={index}
                      href={info.href}
                      target={info.label === 'Location' ? '_blank' : undefined}
                      rel={info.label === 'Location' ? 'noopener noreferrer' : undefined}
                      aria-label={`Contact via ${info.label}: ${info.value}`}
                      className="group bg-[#0f3a47]/95 backdrop-blur-sm p-4 rounded-xl border border-[#1a4a5a] hover:border-[#2CB6C4] transition-all duration-300 hover:shadow-xl hover:shadow-[#2CB6C4]/10 hover:-translate-y-1"
                    >
                      {commonContent}
                    </a>
                  );
                })}
              </div>

              <div className="bg-cyan-600 p-6 rounded-xl">
                <h3 className="text-xl font-bold mb-3">Emergency Support</h3>
                <p className="text-cyan-100 mb-6">
                  Computer crashed? Data lost? Need immediate help? 
                </p>
                <a
                  href="tel:+61416665227"
                  aria-label="Call JMS Tech emergency support on +61 416 665 227"
                  className="bg-white text-cyan-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors inline-flex items-center space-x-2"
                >
                  <Phone size={20} />
                  <span>Emergency: (+61) 416-665-227</span>
                </a>
              </div>
            </div>

            <div className="bg-white text-gray-900 rounded-xl p-8">
              <h3 className="text-2xl font-bold mb-6">Get in Contact</h3>
              <form
                name="contact"
                method="POST"
                onSubmit={handleMainSubmit}
                className="space-y-4"
              >
                <div className="grid sm:grid-cols-2 gap-4">
                  <input
                    type="text"
                    name="name"
                    placeholder="Your Name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
                  />
                  <input
                    type="email"
                    name="email"
                    placeholder="Email Address"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
                  />
                </div>
                <div className="grid sm:grid-cols-2 gap-4">
                  <input
                    type="tel"
                    name="phone"
                    placeholder="Phone Number"
                    value={formData.phone}
                    onChange={handleChange}
                    className="border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
                  />
                  <input
                    type="text"
                    name="device"
                    placeholder="Device (e.g. HP laptop...)"
                    value={formData.device}
                    onChange={handleChange}
                    className="border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
                  />
                </div>
                <div className="grid sm:grid-cols-2 gap-4">
                  <select
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                    required
                    className="border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
                  >
                    <option value="">Select Service</option>
                    <option value="computer-repair">Computer Repair</option>
                    <option value="data-recovery">Data Recovery</option>
                    <option value="web-development">Web Development</option>
                    <option value="cybersecurity">Cybersecurity</option>
                    <option value="it-support">IT Support</option>
                    <option value="something-else">Something Else</option>
                  </select>
                </div>
                <textarea
                  name="message"
                  placeholder="Describe your tech issue or project requirements..."
                  value={formData.message}
                  onChange={handleChange}
                  rows={4}
                  required
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-cyan-500 focus:border-transparent resize-none"
                ></textarea>
                <button
                  type="submit"
                  aria-label="Send contact message to JMS Tech"
                  disabled={isSubmitting}
                  className="w-full bg-cyan-500 text-white py-3 rounded-lg hover:bg-cyan-600 transition-colors flex items-center justify-center space-x-2 font-medium disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? (
                    <>
                      <span className="h-5 w-5 rounded-full border-2 border-white/40 border-t-white animate-spin" />
                      <span>Sending...</span>
                    </>
                  ) : (
                    <>
                      <Send size={20} />
                      <span>Send Message</span>
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
  );
};

export default Contact;
