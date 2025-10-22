import React, { useState } from "react";
import { Mail, Building, Send, CheckCircle, AlertCircle } from "lucide-react";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Basic validation
    if (!formData.name || !formData.email || !formData.subject || !formData.message) {
      setError("Please fill in all fields");
      return;
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      setError("Please enter a valid email address");
      return;
    }

    setIsLoading(true);
    setError("");

    // Mock submission process
    setTimeout(() => {
      setIsLoading(false);
      setIsSubmitted(true);
      // In real implementation, this would call backend API
    }, 2000);
  };

  if (isSubmitted) {
    return (
      <div style={{ paddingTop: '80px', background: 'var(--bg-primary)', minHeight: '100vh' }}>
        <div style={{ 
          padding: '100px 7.6923%', 
          display: 'flex', 
          justifyContent: 'center', 
          alignItems: 'center',
          minHeight: '80vh'
        }}>
          <div style={{
            background: 'var(--bg-secondary)',
            padding: '60px',
            border: '1px solid var(--border-subtle)',
            maxWidth: '600px',
            textAlign: 'center'
          }}>
            <CheckCircle size={64} style={{ color: 'var(--brand-primary)', marginBottom: '24px' }} />
            <h1 className="display-medium" style={{ marginBottom: '24px' }}>
              Message Sent Successfully!
            </h1>
            <p className="body-large" style={{ marginBottom: '20px', color: 'var(--text-secondary)' }}>
              Thank you for contacting us. We'll get back to you within 24 hours.
            </p>
            <div style={{ marginTop: '40px' }}>
              <button 
                onClick={() => {
                  setIsSubmitted(false);
                  setFormData({ name: "", email: "", subject: "", message: "" });
                }} 
                className="btn-secondary"
              >
                Send Another Message
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div style={{ paddingTop: '80px', background: 'var(--bg-primary)', minHeight: '100vh' }}>
      {/* Hero Section */}
      <section style={{ 
        padding: '100px 7.6923%',
        textAlign: 'center'
      }}>
        <h1 className="display-huge" style={{ marginBottom: '24px' }}>
          Contact <span style={{ color: 'var(--brand-primary)' }}>CYLRC</span>
        </h1>
        <p className="body-large" style={{ 
          marginBottom: '40px',
          color: 'var(--text-secondary)',
          maxWidth: '600px',
          margin: '0 auto 40px'
        }}>
          Have questions about CYLRC? Want to partner with us? 
          We'd love to hear from you. Get in touch with our team.
        </p>
      </section>

      {/* Contact Information & Form */}
      <section style={{ padding: '0 7.6923% 100px' }}>
        <div style={{ 
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))',
          gap: '60px',
          maxWidth: '1200px',
          margin: '0 auto'
        }}>
          {/* Contact Information */}
          <div>
            <h2 className="heading-1" style={{ marginBottom: '40px' }}>Get in Touch</h2>
            
            <div style={{ marginBottom: '40px' }}>
              <div style={{ 
                display: 'flex',
                alignItems: 'center',
                gap: '20px',
                marginBottom: '24px'
              }}>
                <div style={{
                  width: '60px',
                  height: '60px',
                  background: 'var(--bg-secondary)',
                  border: '1px solid var(--border-subtle)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}>
                  <Mail size={24} style={{ color: 'var(--brand-primary)' }} />
                </div>
                <div>
                  <h3 className="heading-3" style={{ marginBottom: '8px' }}>Email Us</h3>
                  <p className="body-medium" style={{ color: 'var(--text-secondary)' }}>
                    Info@cylrc.com
                  </p>
                </div>
              </div>

              <div style={{ 
                display: 'flex',
                alignItems: 'center',
                gap: '20px',
                marginBottom: '24px'
              }}>
                <div style={{
                  width: '60px',
                  height: '60px',
                  background: 'var(--bg-secondary)',
                  border: '1px solid var(--border-subtle)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}>
                  <Building size={24} style={{ color: 'var(--brand-primary)' }} />
                </div>
                <div>
                  <h3 className="heading-3" style={{ marginBottom: '8px' }}>Company</h3>
                  <p className="body-medium" style={{ color: 'var(--text-secondary)' }}>
                    Flynncorps
                  </p>
                </div>
              </div>
            </div>

            <div style={{ 
              background: 'var(--bg-secondary)',
              padding: '30px',
              border: '1px solid var(--border-subtle)'
            }}>
              <h4 className="heading-3" style={{ marginBottom: '16px' }}>Office Hours</h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span className="body-medium">Monday - Friday</span>
                  <span className="body-medium" style={{ color: 'var(--text-secondary)' }}>9:00 AM - 6:00 PM UTC</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span className="body-medium">Saturday</span>
                  <span className="body-medium" style={{ color: 'var(--text-secondary)' }}>10:00 AM - 4:00 PM UTC</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span className="body-medium">Sunday</span>
                  <span className="body-medium" style={{ color: 'var(--text-secondary)' }}>Closed</span>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="form-container">
            <h2 className="heading-1" style={{ marginBottom: '24px' }}>Send us a Message</h2>
            <p className="body-medium" style={{ 
              marginBottom: '32px',
              color: 'var(--text-secondary)'
            }}>
              Fill out the form below and we'll get back to you as soon as possible.
            </p>

            <form onSubmit={handleSubmit}>
              <div style={{ marginBottom: '24px' }}>
                <label className="body-medium" style={{ display: 'block', marginBottom: '8px' }}>
                  Name *
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Your full name"
                  className="form-input"
                  disabled={isLoading}
                />
              </div>

              <div style={{ marginBottom: '24px' }}>
                <label className="body-medium" style={{ display: 'block', marginBottom: '8px' }}>
                  Email Address *
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="your.email@example.com"
                  className="form-input"
                  disabled={isLoading}
                />
              </div>

              <div style={{ marginBottom: '24px' }}>
                <label className="body-medium" style={{ display: 'block', marginBottom: '8px' }}>
                  Subject *
                </label>
                <input
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="What is this regarding?"
                  className="form-input"
                  disabled={isLoading}
                />
              </div>

              <div style={{ marginBottom: '24px' }}>
                <label className="body-medium" style={{ display: 'block', marginBottom: '8px' }}>
                  Message *
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell us more about your inquiry..."
                  className="form-input"
                  rows={6}
                  disabled={isLoading}
                  style={{ resize: 'vertical', minHeight: '120px' }}
                />
              </div>

              {error && (
                <div style={{ 
                  display: 'flex', 
                  alignItems: 'center', 
                  gap: '8px', 
                  marginBottom: '24px',
                  color: '#ff4444'
                }}>
                  <AlertCircle size={16} />
                  <span className="body-small">{error}</span>
                </div>
              )}

              <button 
                type="submit" 
                className="btn-primary dark-button-animate"
                style={{ width: '100%', fontSize: '18px' }}
                disabled={isLoading}
              >
                <Send size={20} />
                {isLoading ? "Sending..." : "Send Message"}
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section style={{ 
        background: 'var(--bg-secondary)',
        padding: '100px 7.6923%',
        borderTop: '1px solid var(--border-subtle)'
      }}>
        <div style={{ textAlign: 'center', marginBottom: '60px' }}>
          <h2 className="display-medium">Frequently Asked Questions</h2>
        </div>

        <div style={{ 
          maxWidth: '800px', 
          margin: '0 auto',
          display: 'grid',
          gap: '20px'
        }}>
          {[
            {
              question: "How can I participate in the CYLRC airdrop?",
              answer: "Visit our Airdrop page and submit your BSC-20 compatible wallet address. Make sure you own the private keys to the address you submit."
            },
            {
              question: "When will CYLRC tokens be distributed?",
              answer: "Airdrop tokens are distributed within 48 hours after successful claim submission. Trading will be available once the token is officially launched."
            },
            {
              question: "Is CYLRC available on exchanges?",
              answer: "CYLRC will be available on decentralized exchanges after launch. We're also in discussions with major centralized exchanges for future listings."
            },
            {
              question: "How does the burning mechanism work?",
              answer: "CYLRC automatically burns 0.01% of the total supply annually through a smart contract mechanism, reducing the overall token count and increasing scarcity."
            },
            {
              question: "Can I contribute to the CYLRC project?",
              answer: "Yes! We welcome community contributions. Contact us to discuss partnership opportunities, development contributions, or community initiatives."
            }
          ].map((faq, index) => (
            <div key={index} style={{ 
              background: 'var(--bg-primary)',
              padding: '30px',
              border: '1px solid var(--border-subtle)'
            }}>
              <h4 className="heading-3" style={{ marginBottom: '12px' }}>{faq.question}</h4>
              <p className="body-medium" style={{ color: 'var(--text-secondary)', margin: 0 }}>
                {faq.answer}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Contact;