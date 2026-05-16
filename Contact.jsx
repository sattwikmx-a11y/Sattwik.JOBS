import React, { useState } from 'react';
import { FaPaperPlane, FaEnvelope, FaMapMarkerAlt, FaPhoneAlt, FaCheckCircle } from 'react-icons/fa';

const Contact = () => {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    // Simulate submission to sattwikmx@gmail.com
    console.log('Form submitted to sattwikmx@gmail.com:', formData);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: '', email: '', subject: '', message: '' });
      alert('Your message has been sent to sattwikmx@gmail.com. We will get back to you soon!');
    }, 2000);
  };

  return (
    <div className="container section animate-fade-in">
      <div style={{ textAlign: 'center', marginBottom: 'var(--spacing-xxl)' }}>
        <h1>Contact <span className="text-gradient">Us</span></h1>
        <p>Have questions or feedback? We'd love to hear from you.</p>
      </div>

      <div className="grid grid-cols-2" style={{ gridTemplateColumns: '1fr 1.5fr', gap: 'var(--spacing-xxl)' }}>
        {/* Contact Info */}
        <div className="flex flex-col gap-lg">
          <div className="glass-card">
            <h3 style={{ marginBottom: 'var(--spacing-md)' }}>Get in Touch</h3>
            <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.95rem', lineHeight: '1.6' }}>
              Our team is here to help you with any queries regarding job listings, preparation materials, or technical issues.
            </p>
            
            <div className="flex flex-col gap-md" style={{ marginTop: 'var(--spacing-lg)' }}>
              <div className="flex items-center gap-md">
                <div className="social-icon"><FaEnvelope /></div>
                <div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--color-text-secondary)' }}>Email Us</div>
                  <div style={{ fontWeight: 'bold' }}>sattwikmx@gmail.com</div>
                </div>
              </div>
              <div className="flex items-center gap-md">
                <div className="social-icon"><FaMapMarkerAlt /></div>
                <div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--color-text-secondary)' }}>Location</div>
                  <div style={{ fontWeight: 'bold' }}>Remote / Global</div>
                </div>
              </div>
              <div className="flex items-center gap-md">
                <div className="social-icon"><FaPhoneAlt /></div>
                <div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--color-text-secondary)' }}>Support Hours</div>
                  <div style={{ fontWeight: 'bold' }}>24/7 Priority Support</div>
                </div>
              </div>
            </div>
          </div>

          <div className="glass-card" style={{ background: 'var(--gradient-primary)', border: 'none' }}>
            <h4 style={{ margin: 0 }}>Join our Newsletter</h4>
            <p style={{ fontSize: '0.85rem', margin: '0.5rem 0 1rem 0' }}>Get the latest job updates and DSA tips delivered to your inbox.</p>
            <div className="flex gap-sm">
              <input type="email" placeholder="Email address" style={{ flex: 1, padding: '0.5rem 1rem', borderRadius: '4px', border: 'none' }} />
              <button className="btn btn-primary" style={{ background: 'white', color: 'var(--color-accent-primary)', border: 'none' }}>Join</button>
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <div className="glass-card">
          {submitted ? (
            <div style={{ textAlign: 'center', padding: 'var(--spacing-xxl)' }}>
              <FaCheckCircle style={{ fontSize: '4rem', color: 'var(--color-success)', marginBottom: 'var(--spacing-md)' }} />
              <h2>Thank You!</h2>
              <p>Your message has been received. We will respond to <b>sattwikmx@gmail.com</b> shortly.</p>
              <button className="btn btn-outline" style={{ marginTop: 'var(--spacing-lg)' }} onClick={() => setSubmitted(false)}>Send another message</button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-md">
              <div className="grid grid-cols-2" style={{ gap: 'var(--spacing-md)' }}>
                <div className="flex flex-col gap-xs">
                  <label style={{ fontSize: '0.9rem' }}>Full Name</label>
                  <input 
                    type="text" 
                    required 
                    placeholder="John Doe" 
                    style={{ padding: '0.75rem', borderRadius: 'var(--border-radius-sm)', border: '1px solid var(--color-border)', background: 'rgba(255,255,255,0.05)', color: 'white' }}
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                  />
                </div>
                <div className="flex flex-col gap-xs">
                  <label style={{ fontSize: '0.9rem' }}>Email Address</label>
                  <input 
                    type="email" 
                    required 
                    placeholder="john@example.com" 
                    style={{ padding: '0.75rem', borderRadius: 'var(--border-radius-sm)', border: '1px solid var(--color-border)', background: 'rgba(255,255,255,0.05)', color: 'white' }}
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                  />
                </div>
              </div>

              <div className="flex flex-col gap-xs">
                <label style={{ fontSize: '0.9rem' }}>Subject</label>
                <input 
                  type="text" 
                  required 
                  placeholder="How can we help?" 
                  style={{ padding: '0.75rem', borderRadius: 'var(--border-radius-sm)', border: '1px solid var(--color-border)', background: 'rgba(255,255,255,0.05)', color: 'white' }}
                  value={formData.subject}
                  onChange={(e) => setFormData({...formData, subject: e.target.value})}
                />
              </div>

              <div className="flex flex-col gap-xs">
                <label style={{ fontSize: '0.9rem' }}>Message</label>
                <textarea 
                  required 
                  rows="6" 
                  placeholder="Tell us more about your request..." 
                  style={{ padding: '0.75rem', borderRadius: 'var(--border-radius-sm)', border: '1px solid var(--color-border)', background: 'rgba(255,255,255,0.05)', color: 'white', resize: 'none' }}
                  value={formData.message}
                  onChange={(e) => setFormData({...formData, message: e.target.value})}
                ></textarea>
              </div>

              <button type="submit" className="btn btn-primary" style={{ padding: '1rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.75rem', fontSize: '1rem', marginTop: 'var(--spacing-sm)' }}>
                <FaPaperPlane /> Send Message
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default Contact;
