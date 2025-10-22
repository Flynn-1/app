import React from "react";
import Spline from '@splinetool/react-spline';
import { ArrowRight, Zap, Shield, TrendingUp } from "lucide-react";

const Home = () => {
  return (
    <div style={{ paddingTop: '80px', background: 'var(--bg-primary)' }}>
      {/* Hero Section */}
      <section style={{ 
        display: 'flex', 
        minHeight: '90vh', 
        alignItems: 'center',
        padding: '0 7.6923%'
      }}>
        <div style={{ 
          flex: 1, 
          paddingRight: '60px',
          maxWidth: '600px'
        }}>
          <h1 className="display-huge cyber-text" style={{ marginBottom: '24px' }}>
            Welcome to <span style={{ color: 'var(--brand-primary)' }} className="cyber-glow">CYLRC</span>
          </h1>
          <p className="body-large" style={{ 
            marginBottom: '40px',
            color: 'var(--text-secondary)' 
          }}>
            The next-generation cryptocurrency that's revolutionizing digital finance. 
            Join our community and be part of the decentralized future.
          </p>
          <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap' }}>
            <a href="/airdrop" className="btn-primary dark-button-animate">
              Claim Airdrop
              <ArrowRight size={20} />
            </a>
            <a href="/whitepaper" className="btn-secondary dark-button-animate">
              Read Whitepaper
            </a>
          </div>
        </div>
        
        <div style={{ 
          flex: 1, 
          display: 'flex', 
          justifyContent: 'center', 
          alignItems: 'center',
          height: '700px'
        }}>
          <div style={{ 
            width: '700px', 
            height: '700px', 
            overflow: 'visible', 
            position: 'relative' 
          }}>
            <Spline scene="https://prod.spline.design/NbVmy6DPLhY-5Lvg/scene.splinecode" />
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section style={{ padding: '100px 7.6923%' }}>
        <div style={{ textAlign: 'center', marginBottom: '80px' }}>
          <h2 className="display-medium cyber-text">Why Choose CYLRC?</h2>
          <p className="body-large" style={{ 
            marginTop: '20px',
            color: 'var(--text-secondary)',
            maxWidth: '600px',
            margin: '20px auto 0'
          }}>
            Built on cutting-edge blockchain technology with innovative features
          </p>
        </div>
        
        <div className="dark-grid">
          <div className="dark-hover" style={{ 
            background: 'var(--bg-secondary)',
            padding: '40px',
            border: '1px solid var(--border-subtle)'
          }}>
            <Zap size={48} style={{ color: 'var(--brand-primary)', marginBottom: '24px' }} />
            <h3 className="heading-2" style={{ marginBottom: '16px' }}>Lightning Fast</h3>
            <p className="body-medium">Ultra-fast transactions with minimal fees powered by advanced blockchain technology.</p>
          </div>
          
          <div className="dark-hover" style={{ 
            background: 'var(--bg-secondary)',
            padding: '40px',
            border: '1px solid var(--border-subtle)'
          }}>
            <Shield size={48} style={{ color: 'var(--brand-primary)', marginBottom: '24px' }} />
            <h3 className="heading-2" style={{ marginBottom: '16px' }}>Secure & Reliable</h3>
            <p className="body-medium">Bank-level security with decentralized architecture ensuring maximum protection.</p>
          </div>
          
          <div className="dark-hover" style={{ 
            background: 'var(--bg-secondary)',
            padding: '40px',
            border: '1px solid var(--border-subtle)'
          }}>
            <TrendingUp size={48} style={{ color: 'var(--brand-primary)', marginBottom: '24px' }} />
            <h3 className="heading-2" style={{ marginBottom: '16px' }}>Deflationary Model</h3>
            <p className="body-medium">Smart tokenomics with automatic burning mechanism to increase value over time.</p>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section style={{ 
        background: 'var(--bg-secondary)',
        padding: '100px 7.6923%',
        borderTop: '1px solid var(--border-subtle)',
        borderBottom: '1px solid var(--border-subtle)'
      }}>
        <div style={{ textAlign: 'center', marginBottom: '60px' }}>
          <h2 className="display-medium">CYLRC by the Numbers</h2>
        </div>
        
        <div className="stats-grid">
          <div className="stat-card">
            <span className="stat-number">21M</span>
            <p className="stat-label">Total Supply</p>
          </div>
          <div className="stat-card">
            <span className="stat-number">2.1M</span>
            <p className="stat-label">Airdrop Allocation</p>
          </div>
          <div className="stat-card">
            <span className="stat-number">75%</span>
            <p className="stat-label">Circulation</p>
          </div>
          <div className="stat-card">
            <span className="stat-number">0.01%</span>
            <p className="stat-label">Yearly Burn Rate</p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section style={{ 
        padding: '100px 7.6923%',
        textAlign: 'center'
      }}>
        <h2 className="display-medium" style={{ marginBottom: '24px' }}>
          Ready to Join the Future?
        </h2>
        <p className="body-large" style={{ 
          marginBottom: '40px',
          color: 'var(--text-secondary)',
          maxWidth: '600px',
          margin: '0 auto 40px'
        }}>
          Don't miss out on the opportunity to be part of the CYLRC ecosystem. 
          Claim your airdrop tokens today!
        </p>
        <a href="/airdrop" className="btn-primary dark-button-animate" style={{ fontSize: '20px', padding: '18px 36px' }}>
          Get Started Now
          <ArrowRight size={24} />
        </a>
      </section>
    </div>
  );
};

export default Home;