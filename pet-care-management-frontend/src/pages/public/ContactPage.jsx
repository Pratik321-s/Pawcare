import React, { useState } from 'react';
import { toast } from 'react-toastify';
import PublicLayout from '../../layouts/PublicLayout';
import FormField from '../../components/common/FormField';

const ContactPage = () => {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [sending, setSending] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      toast.error('Please fill in all required fields.');
      return;
    }
    setSending(true);
    await new Promise(r => setTimeout(r, 1000));
    toast.success('Message sent! We\'ll get back to you soon. 🐾');
    setForm({ name: '', email: '', subject: '', message: '' });
    setSending(false);
  };

  return (
    <PublicLayout>
      {/* Hero */}
      <section className="bg-gradient-hero text-white py-5 text-center">
        <div className="max-w-4xl w-100 mx-auto px-4">
          <div className="text-5xl mb-3">✉️</div>
          <h1 className="font-display text-4xl sm:text-5xl fw-bold mb-3">Get in Touch</h1>
          <p className="text-forest-200 text-lg mb-0">We love hearing from fellow pet lovers. How can we help?</p>
        </div>
      </section>

      <section className="py-5">
        <div className="max-w-7xl w-100 mx-auto px-4">
          <div className="row g-5">
            {/* Contact info */}
            <div className="col-12 col-lg-6">
              <h2 className="font-display text-2xl text-forest-800 mb-4">We're here for you</h2>
              <div className="d-flex flex-column gap-4">
                {[
                  { icon: '📧', label: 'Email', value: 'hello@pawcare.app' },
                  { icon: '📞', label: 'Phone', value: '+91 98765 43210' },
                  { icon: '🕐', label: 'Hours', value: 'Mon–Sat, 9AM to 6PM' },
                  { icon: '📍', label: 'Location', value: 'Mumbai, Maharashtra, India' },
                ].map((item) => (
                  <div key={item.label} className="d-flex align-items-start gap-3">
                    <div className="w-11 h-11 bg-forest-50 rounded-xl d-flex align-items-center justify-center text-xl flex-shrink-0">
                      {item.icon}
                    </div>
                    <div>
                      <p className="text-forest-500 text-sm mb-1">{item.label}</p>
                      <p className="text-forest-800 fw-medium mb-0">{item.value}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Form */}
            <div className="col-12 col-lg-6">
              <div className="card p-4">
                <h3 className="font-display text-xl text-forest-800 mb-4">Send us a message</h3>
                <form onSubmit={handleSubmit} className="d-flex flex-column gap-3">
                  <div className="row g-3">
                    <div className="col-12 col-sm-6">
                      <FormField label="Your Name" required>
                        <input
                          type="text"
                          className="input-field"
                          placeholder="John Doe"
                          value={form.name}
                          onChange={e => setForm({ ...form, name: e.target.value })}
                        />
                      </FormField>
                    </div>
                    <div className="col-12 col-sm-6">
                      <FormField label="Email" required>
                        <input
                          type="email"
                          className="input-field"
                          placeholder="john@example.com"
                          value={form.email}
                          onChange={e => setForm({ ...form, email: e.target.value })}
                        />
                      </FormField>
                    </div>
                  </div>
                  <FormField label="Subject">
                    <input
                      type="text"
                      className="input-field"
                      placeholder="How can we help?"
                      value={form.subject}
                      onChange={e => setForm({ ...form, subject: e.target.value })}
                    />
                  </FormField>
                  <FormField label="Message" required>
                    <textarea
                      rows={5}
                      className="input-field resize-none"
                      placeholder="Tell us more..."
                      value={form.message}
                      onChange={e => setForm({ ...form, message: e.target.value })}
                    />
                  </FormField>
                  <button type="submit" disabled={sending} className="btn-primary w-100 mt-2">
                    {sending ? 'Sending...' : 'Send Message 🐾'}
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>
    </PublicLayout>
  );
};

export default ContactPage;
