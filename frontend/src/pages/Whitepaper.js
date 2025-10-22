import React from "react";
import { Download, FileText, Shield, Zap, Users, TrendingUp } from "lucide-react";

const Whitepaper = () => {
  return (
    <div style={{ paddingTop: '80px', background: 'var(--bg-primary)', minHeight: '100vh' }}>
      {/* Hero Section */}
      <section style={{ 
        padding: '100px 7.6923%',
        textAlign: 'center'
      }}>
        <h1 className="display-huge" style={{ marginBottom: '24px' }}>
          CYLRC <span style={{ color: 'var(--brand-primary)' }}>Whitepaper</span>
        </h1>
        <p className="body-large" style={{ 
          marginBottom: '40px',
          color: 'var(--text-secondary)',
          maxWidth: '700px',
          margin: '0 auto 40px'
        }}>
          Comprehensive technical documentation outlining CYLRC's vision, 
          technology, tokenomics, and roadmap for the future of decentralized finance.
        </p>
        <button className="btn-primary dark-button-animate" style={{ fontSize: '20px', padding: '18px 36px' }}>
          <Download size={24} />
          Download PDF
        </button>
      </section>

      {/* Document Overview */}
      <section style={{ 
        background: 'var(--bg-secondary)',
        padding: '100px 7.6923%',
        borderTop: '1px solid var(--border-subtle)',
        borderBottom: '1px solid var(--border-subtle)'
      }}>
        <div style={{ textAlign: 'center', marginBottom: '60px' }}>
          <h2 className="display-medium">Document Overview</h2>
        </div>
        
        <div className="stats-grid">
          <div className="stat-card">
            <FileText size={48} style={{ color: 'var(--brand-primary)', marginBottom: '20px' }} />
            <span className="stat-number">45</span>
            <p className="stat-label">Pages</p>
          </div>
          <div className="stat-card">
            <span className="stat-number">8</span>
            <p className="stat-label">Chapters</p>
          </div>
          <div className="stat-card">
            <span className="stat-number">v1.2</span>
            <p className="stat-label">Current Version</p>
          </div>
          <div className="stat-card">
            <span className="stat-number">Jan 2025</span>
            <p className="stat-label">Last Updated</p>
          </div>
        </div>
      </section>

      {/* Table of Contents */}
      <section style={{ padding: '100px 7.6923%' }}>
        <div style={{ textAlign: 'center', marginBottom: '60px' }}>
          <h2 className="display-medium">Table of Contents</h2>
        </div>

        <div style={{ 
          maxWidth: '800px', 
          margin: '0 auto',
          background: 'var(--bg-secondary)',
          padding: '40px',
          border: '1px solid var(--border-subtle)'
        }}>
          {[
            { chapter: 1, title: "Executive Summary", description: "Overview of CYLRC's mission and key innovations" },
            { chapter: 2, title: "Market Analysis", description: "Current cryptocurrency landscape and opportunities" },
            { chapter: 3, title: "Technology Architecture", description: "Technical foundation and blockchain implementation" },
            { chapter: 4, title: "Tokenomics", description: "Economic model, distribution, and burning mechanism" },
            { chapter: 5, title: "Use Cases", description: "Real-world applications and utility scenarios" },
            { chapter: 6, title: "Security Framework", description: "Security measures and audit processes" },
            { chapter: 7, title: "Roadmap", description: "Development timeline and future milestones" },
            { chapter: 8, title: "Legal Considerations", description: "Compliance and regulatory framework" }
          ].map((item, index) => (
            <div key={index} style={{ 
              display: 'flex',
              alignItems: 'center',
              padding: '20px 0',
              borderBottom: index < 7 ? '1px solid var(--border-subtle)' : 'none'
            }}>
              <div style={{ 
                width: '50px',
                height: '50px',
                background: 'var(--brand-primary)',
                color: '#000000',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '18px',
                fontWeight: '600',
                marginRight: '20px',
                flexShrink: 0
              }}>
                {item.chapter}
              </div>
              <div>
                <h4 className="heading-3" style={{ marginBottom: '8px' }}>{item.title}</h4>
                <p className="body-medium" style={{ color: 'var(--text-secondary)', margin: 0 }}>
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Key Features */}
      <section style={{ 
        background: 'var(--bg-secondary)',
        padding: '100px 7.6923%',
        borderTop: '1px solid var(--border-subtle)'
      }}>
        <div style={{ textAlign: 'center', marginBottom: '60px' }}>
          <h2 className="display-medium">Key Features Covered</h2>
        </div>
        
        <div className="dark-grid">
          <div className="dark-hover" style={{ 
            background: 'var(--bg-primary)',
            padding: '40px',
            border: '1px solid var(--border-subtle)',
            textAlign: 'center'
          }}>
            <Shield size={48} style={{ color: 'var(--brand-primary)', marginBottom: '24px' }} />
            <h3 className="heading-2" style={{ marginBottom: '16px' }}>Security First</h3>
            <p className="body-medium">
              Comprehensive security architecture with multi-layer protection, 
              smart contract audits, and decentralized validation.
            </p>
          </div>

          <div className="dark-hover" style={{ 
            background: 'var(--bg-primary)',
            padding: '40px',
            border: '1px solid var(--border-subtle)',
            textAlign: 'center'
          }}>
            <Zap size={48} style={{ color: 'var(--brand-primary)', marginBottom: '24px' }} />
            <h3 className="heading-2" style={{ marginBottom: '16px' }}>High Performance</h3>
            <p className="body-medium">
              Optimized for speed and efficiency with low transaction costs 
              and fast confirmation times on BSC network.
            </p>
          </div>

          <div className="dark-hover" style={{ 
            background: 'var(--bg-primary)',
            padding: '40px',
            border: '1px solid var(--border-subtle)',
            textAlign: 'center'
          }}>
            <Users size={48} style={{ color: 'var(--brand-primary)', marginBottom: '24px' }} />
            <h3 className="heading-2" style={{ marginBottom: '16px' }}>Community Driven</h3>
            <p className="body-medium">
              Governance model that puts the community first, with transparent 
              decision-making and democratic token holder participation.
            </p>
          </div>

          <div className="dark-hover" style={{ 
            background: 'var(--bg-primary)',
            padding: '40px',
            border: '1px solid var(--border-subtle)',
            textAlign: 'center'
          }}>
            <TrendingUp size={48} style={{ color: 'var(--brand-primary)', marginBottom: '24px' }} />
            <h3 className="heading-2" style={{ marginBottom: '16px' }}>Deflationary Economics</h3>
            <p className="body-medium">
              Innovative burning mechanism designed to reduce supply over time, 
              creating potential value appreciation for holders.
            </p>
          </div>
        </div>
      </section>

      {/* Abstract */}
      <section style={{ padding: '100px 7.6923%' }}>
        <div style={{ 
          maxWidth: '900px', 
          margin: '0 auto',
          textAlign: 'center'
        }}>
          <h2 className="display-medium" style={{ marginBottom: '40px' }}>Abstract</h2>
          <div style={{ 
            background: 'var(--bg-secondary)',
            padding: '50px',
            border: '1px solid var(--border-subtle)',
            textAlign: 'left'
          }}>
            <p className="body-large" style={{ marginBottom: '24px', lineHeight: '1.8' }}>
              CYLRC represents a new paradigm in cryptocurrency design, combining the security and 
              decentralization of blockchain technology with innovative economic mechanisms designed 
              for long-term sustainability and value creation.
            </p>
            <p className="body-medium" style={{ marginBottom: '24px', color: 'var(--text-secondary)', lineHeight: '1.7' }}>
              Built on the Binance Smart Chain (BSC), CYLRC leverages the network's high throughput 
              and low transaction costs while implementing a unique deflationary tokenomics model. 
              The protocol features an automatic burning mechanism that removes 0.01% of the total 
              supply annually, creating scarcity and potential value appreciation over time.
            </p>
            <p className="body-medium" style={{ marginBottom: '24px', color: 'var(--text-secondary)', lineHeight: '1.7' }}>
              Our comprehensive approach includes fair token distribution through community airdrops, 
              transparent governance mechanisms, and robust security frameworks. The whitepaper details 
              our technical architecture, economic model, use cases, and roadmap for establishing CYLRC 
              as a leading cryptocurrency in the decentralized finance ecosystem.
            </p>
            <p className="body-medium" style={{ color: 'var(--text-secondary)', lineHeight: '1.7' }}>
              This document serves as both a technical specification and a vision statement for the 
              future of CYLRC, providing stakeholders with the information needed to understand and 
              participate in our revolutionary approach to digital currency.
            </p>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section style={{ 
        background: 'var(--bg-secondary)',
        padding: '100px 7.6923%',
        borderTop: '1px solid var(--border-subtle)',
        textAlign: 'center'
      }}>
        <h2 className="display-medium" style={{ marginBottom: '24px' }}>
          Get the Complete Whitepaper
        </h2>
        <p className="body-large" style={{ 
          marginBottom: '40px',
          color: 'var(--text-secondary)',
          maxWidth: '600px',
          margin: '0 auto 40px'
        }}>
          Download the full CYLRC whitepaper to dive deep into our technology, 
          tokenomics, and vision for the future of decentralized finance.
        </p>
        
        <div style={{ display: 'flex', gap: '20px', justifyContent: 'center', flexWrap: 'wrap' }}>
          <button className="btn-primary dark-button-animate" style={{ fontSize: '18px' }}>
            <Download size={20} />
            Download PDF (3.2 MB)
          </button>
          <a href="/airdrop" className="btn-secondary dark-button-animate" style={{ fontSize: '18px' }}>
            Join Airdrop
          </a>
        </div>

        <p className="body-small" style={{ 
          marginTop: '24px',
          color: 'var(--text-muted)'
        }}>
          Last updated: January 2025 • Version 1.2 • 45 pages
        </p>
      </section>
    </div>
  );
};

export default Whitepaper;