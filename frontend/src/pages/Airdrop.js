import React, { useState } from "react";
import { Gift, CheckCircle, AlertCircle } from "lucide-react";

const Airdrop = () => {
  const [address, setAddress] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Basic BSC address validation
    if (!address) {
      setError("Please enter your BSC-20 address");
      return;
    }
    
    if (!address.startsWith("0x") || address.length !== 42) {
      setError("Please enter a valid BSC-20 address (should start with 0x and be 42 characters long)");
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
              Airdrop Claim Successful!
            </h1>
            <p className="body-large" style={{ marginBottom: '20px', color: 'var(--text-secondary)' }}>
              Your BSC-20 address has been registered for the CYLRC airdrop.
            </p>
            <p className="body-medium" style={{ color: 'var(--text-muted)' }}>
              Address: {address}
            </p>
            <div style={{ marginTop: '40px' }}>
              <button 
                onClick={() => {
                  setIsSubmitted(false);
                  setAddress("");
                }} 
                className="btn-secondary"
              >
                Submit Another Address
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
          CYLRC <span style={{ color: 'var(--brand-primary)' }}>Airdrop</span>
        </h1>
        <p className="body-large" style={{ 
          marginBottom: '40px',
          color: 'var(--text-secondary)',
          maxWidth: '600px',
          margin: '0 auto 40px'
        }}>
          Join the CYLRC revolution and claim your free tokens. 
          Enter your BSC-20 address to participate in our exclusive airdrop.
        </p>
      </section>

      {/* Airdrop Info */}
      <section style={{ padding: '0 7.6923% 60px' }}>
        <div className="stats-grid">
          <div className="stat-card">
            <Gift size={48} style={{ color: 'var(--brand-primary)', marginBottom: '20px' }} />
            <span className="stat-number">2.1M</span>
            <p className="stat-label">Total Airdrop Supply</p>
          </div>
          <div className="stat-card">
            <span className="stat-number">10%</span>
            <p className="stat-label">Of Total Supply</p>
          </div>
          <div className="stat-card">
            <span className="stat-number">FREE</span>
            <p className="stat-label">No Cost to Claim</p>
          </div>
        </div>
      </section>

      {/* Claim Form */}
      <section style={{ 
        padding: '60px 7.6923%',
        display: 'flex',
        justifyContent: 'center'
      }}>
        <div className="form-container" style={{ maxWidth: '600px', width: '100%' }}>
          <h2 className="heading-1" style={{ marginBottom: '24px', textAlign: 'center' }}>
            Claim Your CYLRC Tokens
          </h2>
          <p className="body-medium" style={{ 
            marginBottom: '32px', 
            textAlign: 'center',
            color: 'var(--text-secondary)'
          }}>
            Enter your BSC-20 compatible wallet address to receive your airdrop allocation.
          </p>
          
          <form onSubmit={handleSubmit}>
            <div style={{ marginBottom: '24px' }}>
              <label className="body-medium" style={{ display: 'block', marginBottom: '8px' }}>
                BSC-20 Wallet Address *
              </label>
              <input
                type="text"
                value={address}
                onChange={(e) => {
                  setAddress(e.target.value);
                  setError("");
                }}
                placeholder="0x..."
                className="form-input"
                disabled={isLoading}
                style={{
                  fontSize: '16px',
                  fontFamily: 'monospace'
                }}
              />
              {error && (
                <div style={{ 
                  display: 'flex', 
                  alignItems: 'center', 
                  gap: '8px', 
                  marginTop: '8px',
                  color: '#ff4444'
                }}>
                  <AlertCircle size={16} />
                  <span className="body-small">{error}</span>
                </div>
              )}
            </div>

            <div style={{ 
              background: 'rgba(0, 255, 209, 0.1)',
              padding: '20px',
              border: '1px solid var(--brand-primary)',
              marginBottom: '24px'
            }}>
              <h4 className="heading-3" style={{ marginBottom: '12px' }}>Important Notes:</h4>
              <ul className="body-small" style={{ 
                color: 'var(--text-secondary)',
                paddingLeft: '20px',
                margin: '0'
              }}>
                <li style={{ marginBottom: '8px' }}>Make sure you own the private keys to this address</li>
                <li style={{ marginBottom: '8px' }}>Only BSC-20 compatible addresses are accepted</li>
                <li style={{ marginBottom: '8px' }}>Each address can only claim once</li>
                <li>Tokens will be distributed within 48 hours after claim</li>
              </ul>
            </div>

            <button 
              type="submit" 
              className="btn-primary dark-button-animate"
              style={{ width: '100%', fontSize: '20px' }}
              disabled={isLoading}
            >
              {isLoading ? "Processing..." : "Claim CYLRC Tokens"}
            </button>
          </form>
        </div>
      </section>

      {/* How it Works */}
      <section style={{ 
        background: 'var(--bg-secondary)',
        padding: '100px 7.6923%',
        borderTop: '1px solid var(--border-subtle)'
      }}>
        <div style={{ textAlign: 'center', marginBottom: '60px' }}>
          <h2 className="display-medium">How It Works</h2>
        </div>
        
        <div className="dark-grid">
          <div style={{ textAlign: 'center' }}>
            <div style={{ 
              background: 'var(--brand-primary)',
              color: '#000000',
              width: '60px',
              height: '60px',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '24px',
              fontWeight: '600',
              margin: '0 auto 20px'
            }}>
              1
            </div>
            <h3 className="heading-2" style={{ marginBottom: '16px' }}>Enter Address</h3>
            <p className="body-medium">Provide your BSC-20 compatible wallet address in the form above.</p>
          </div>
          
          <div style={{ textAlign: 'center' }}>
            <div style={{ 
              background: 'var(--brand-primary)',
              color: '#000000',
              width: '60px',
              height: '60px',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '24px',
              fontWeight: '600',
              margin: '0 auto 20px'
            }}>
              2
            </div>
            <h3 className="heading-2" style={{ marginBottom: '16px' }}>Verification</h3>
            <p className="body-medium">Our system verifies your address and checks eligibility for the airdrop.</p>
          </div>
          
          <div style={{ textAlign: 'center' }}>
            <div style={{ 
              background: 'var(--brand-primary)',
              color: '#000000',
              width: '60px',
              height: '60px',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '24px',
              fontWeight: '600',
              margin: '0 auto 20px'
            }}>
              3
            </div>
            <h3 className="heading-2" style={{ marginBottom: '16px' }}>Receive Tokens</h3>
            <p className="body-medium">CYLRC tokens are sent directly to your wallet within 48 hours.</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Airdrop;