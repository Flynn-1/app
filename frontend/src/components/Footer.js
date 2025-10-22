import React from "react";
import { Github, Instagram, Twitter } from "lucide-react";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-grid">
        <div>
          <h3 className="heading-3" style={{ marginBottom: '20px' }}>CYLRC</h3>
          <p className="body-medium">The next-generation cryptocurrency revolutionizing digital finance with innovative blockchain technology.</p>
        </div>
        
        <div>
          <h4 className="heading-3" style={{ marginBottom: '20px' }}>Information</h4>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <a href="/tokenomics" className="body-medium" style={{ color: 'var(--text-secondary)', textDecoration: 'none' }}>Tokenomics</a>
            <a href="/whitepaper" className="body-medium" style={{ color: 'var(--text-secondary)', textDecoration: 'none' }}>Whitepaper</a>
            <a href="/airdrop" className="body-medium" style={{ color: 'var(--text-secondary)', textDecoration: 'none' }}>Airdrop</a>
            <a href="/contact" className="body-medium" style={{ color: 'var(--text-secondary)', textDecoration: 'none' }}>Contact</a>
          </div>
        </div>
        
        <div>
          <h4 className="heading-3" style={{ marginBottom: '20px' }}>Company</h4>
          <p className="body-medium" style={{ marginBottom: '12px' }}>Flynncorps</p>
          <p className="body-small">Leading the future of decentralized finance through innovative blockchain solutions.</p>
        </div>
        
        <div>
          <h4 className="heading-3" style={{ marginBottom: '20px' }}>Follow Us</h4>
          <div className="social-links">
            <a href="#" className="social-link" aria-label="GitHub">
              <Github size={20} />
            </a>
            <a href="#" className="social-link" aria-label="Instagram">
              <Instagram size={20} />
            </a>
            <a href="#" className="social-link" aria-label="Twitter/X">
              <Twitter size={20} />
            </a>
          </div>
        </div>
      </div>
      
      <div style={{ 
        borderTop: '1px solid var(--border-subtle)', 
        marginTop: '40px', 
        paddingTop: '20px', 
        textAlign: 'center' 
      }}>
        <p className="body-small">© 2025 CYLRC by Flynncorps. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;