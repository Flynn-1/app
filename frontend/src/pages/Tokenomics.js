import React from "react";
import { PieChart, TrendingDown, Users, Zap } from "lucide-react";

const Tokenomics = () => {
  const distributionData = [
    {
      category: "Circulation",
      percentage: 75,
      amount: "15.75M",
      description: "Available for trading and ecosystem growth",
      color: "var(--brand-primary)"
    },
    {
      category: "Airdrop",
      percentage: 10,
      amount: "2.1M",
      description: "Distributed to early community members",
      color: "#6FD2C0"
    },
    {
      category: "Burning Pool",
      percentage: 10,
      amount: "2.1M",
      description: "Reserved for deflationary burning mechanism",
      color: "#4D9A87"
    },
    {
      category: "Team & Inflation Management",
      percentage: 5,
      amount: "1.05M",
      description: "Team allocation and inflation control",
      color: "#366B5C"
    }
  ];

  return (
    <div style={{ paddingTop: '80px', background: 'var(--bg-primary)', minHeight: '100vh' }}>
      {/* Hero Section */}
      <section style={{ 
        padding: '100px 7.6923%',
        textAlign: 'center'
      }}>
        <h1 className="display-huge" style={{ marginBottom: '24px' }}>
          CYLRC <span style={{ color: 'var(--brand-primary)' }}>Tokenomics</span>
        </h1>
        <p className="body-large" style={{ 
          marginBottom: '40px',
          color: 'var(--text-secondary)',
          maxWidth: '700px',
          margin: '0 auto 40px'
        }}>
          Discover the economic model behind CYLRC. Our tokenomics are designed for 
          sustainable growth, community rewards, and long-term value creation.
        </p>
      </section>

      {/* Key Metrics */}
      <section style={{ padding: '0 7.6923% 60px' }}>
        <div className="stats-grid">
          <div className="stat-card">
            <span className="stat-number">21M</span>
            <p className="stat-label">Total Maximum Supply</p>
          </div>
          <div className="stat-card">
            <span className="stat-number">0.01%</span>
            <p className="stat-label">Annual Burn Rate</p>
          </div>
          <div className="stat-card">
            <span className="stat-number">BSC-20</span>
            <p className="stat-label">Token Standard</p>
          </div>
          <div className="stat-card">
            <span className="stat-number">Deflationary</span>
            <p className="stat-label">Economic Model</p>
          </div>
        </div>
      </section>

      {/* Token Distribution */}
      <section style={{ 
        background: 'var(--bg-secondary)',
        padding: '100px 7.6923%',
        borderTop: '1px solid var(--border-subtle)',
        borderBottom: '1px solid var(--border-subtle)'
      }}>
        <div style={{ textAlign: 'center', marginBottom: '60px' }}>
          <h2 className="display-medium">Token Distribution</h2>
          <p className="body-large" style={{ 
            marginTop: '20px',
            color: 'var(--text-secondary)',
            maxWidth: '600px',
            margin: '20px auto 0'
          }}>
            Fair and transparent allocation designed for sustainable ecosystem growth
          </p>
        </div>

        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', 
          gap: '40px',
          alignItems: 'start'
        }}>
          {/* Distribution Chart Visual */}
          <div style={{ 
            background: 'var(--bg-primary)',
            padding: '40px',
            border: '1px solid var(--border-subtle)',
            textAlign: 'center'
          }}>
            <PieChart size={120} style={{ color: 'var(--brand-primary)', margin: '0 auto 30px' }} />
            <h3 className="heading-2" style={{ marginBottom: '16px' }}>Total Supply</h3>
            <div className="display-large" style={{ color: 'var(--brand-primary)' }}>21,000,000</div>
            <p className="body-medium" style={{ color: 'var(--text-secondary)', marginTop: '12px' }}>
              CYLRC Tokens
            </p>
          </div>

          {/* Distribution Breakdown */}
          <div style={{ 
            background: 'var(--bg-primary)',
            padding: '40px',
            border: '1px solid var(--border-subtle)'
          }}>
            <h3 className="heading-2" style={{ marginBottom: '30px' }}>Distribution Breakdown</h3>
            {distributionData.map((item, index) => (
              <div key={index} style={{ marginBottom: '24px' }}>
                <div style={{ 
                  display: 'flex', 
                  justifyContent: 'space-between', 
                  alignItems: 'center',
                  marginBottom: '8px'
                }}>
                  <span className="body-medium">{item.category}</span>
                  <span className="body-medium" style={{ color: 'var(--brand-primary)' }}>
                    {item.percentage}%
                  </span>
                </div>
                <div style={{ 
                  width: '100%',
                  height: '8px',
                  background: 'var(--bg-secondary)',
                  marginBottom: '8px'
                }}>
                  <div style={{
                    width: `${item.percentage}%`,
                    height: '100%',
                    background: item.color,
                    transition: 'width 1s ease-in-out'
                  }} />
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span className="body-small" style={{ color: 'var(--text-muted)' }}>
                    {item.description}
                  </span>
                  <span className="body-small" style={{ color: 'var(--text-secondary)' }}>
                    {item.amount}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Burning Mechanism */}
      <section style={{ padding: '100px 7.6923%' }}>
        <div style={{ textAlign: 'center', marginBottom: '60px' }}>
          <h2 className="display-medium">Deflationary Mechanism</h2>
          <p className="body-large" style={{ 
            marginTop: '20px',
            color: 'var(--text-secondary)',
            maxWidth: '600px',
            margin: '20px auto 0'
          }}>
            CYLRC implements an automatic burning system to reduce supply over time
          </p>
        </div>

        <div className="dark-grid">
          <div className="dark-hover" style={{ 
            background: 'var(--bg-secondary)',
            padding: '40px',
            border: '1px solid var(--border-subtle)',
            textAlign: 'center'
          }}>
            <TrendingDown size={48} style={{ color: 'var(--brand-primary)', marginBottom: '24px' }} />
            <h3 className="heading-2" style={{ marginBottom: '16px' }}>Annual Burn</h3>
            <div className="stat-number" style={{ fontSize: '28px', marginBottom: '12px' }}>0.01%</div>
            <p className="body-medium">
              Each year, 0.01% of the total supply is permanently burned, 
              reducing the overall token count and increasing scarcity.
            </p>
          </div>

          <div className="dark-hover" style={{ 
            background: 'var(--bg-secondary)',
            padding: '40px',
            border: '1px solid var(--border-subtle)',
            textAlign: 'center'
          }}>
            <Zap size={48} style={{ color: 'var(--brand-primary)', marginBottom: '24px' }} />
            <h3 className="heading-2" style={{ marginBottom: '16px' }}>Automatic Process</h3>
            <p className="body-medium">
              The burning mechanism is built into the smart contract, 
              executing automatically without manual intervention, 
              ensuring transparency and reliability.
            </p>
          </div>

          <div className="dark-hover" style={{ 
            background: 'var(--bg-secondary)',
            padding: '40px',
            border: '1px solid var(--border-subtle)',
            textAlign: 'center'
          }}>
            <Users size={48} style={{ color: 'var(--brand-primary)', marginBottom: '24px' }} />
            <h3 className="heading-2" style={{ marginBottom: '16px' }}>Community Benefit</h3>
            <p className="body-medium">
              As tokens are burned, the remaining supply becomes more scarce, 
              potentially increasing the value for all CYLRC holders.
            </p>
          </div>
        </div>
      </section>

      {/* Use Cases */}
      <section style={{ 
        background: 'var(--bg-secondary)',
        padding: '100px 7.6923%',
        borderTop: '1px solid var(--border-subtle)'
      }}>
        <div style={{ textAlign: 'center', marginBottom: '60px' }}>
          <h2 className="display-medium">Token Utility</h2>
        </div>

        <div style={{ 
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '30px'
        }}>
          <div style={{ 
            background: 'var(--bg-primary)',
            padding: '30px',
            border: '1px solid var(--border-subtle)'
          }}>
            <h4 className="heading-3" style={{ marginBottom: '16px' }}>🔄 Trading</h4>
            <p className="body-medium">
              CYLRC can be traded on decentralized exchanges and used for peer-to-peer transactions.
            </p>
          </div>

          <div style={{ 
            background: 'var(--bg-primary)',
            padding: '30px',
            border: '1px solid var(--border-subtle)'
          }}>
            <h4 className="heading-3" style={{ marginBottom: '16px' }}>🎯 Governance</h4>
            <p className="body-medium">
              Token holders can participate in governance decisions affecting the CYLRC ecosystem.
            </p>
          </div>

          <div style={{ 
            background: 'var(--bg-primary)',
            padding: '30px',
            border: '1px solid var(--border-subtle)'
          }}>
            <h4 className="heading-3" style={{ marginBottom: '16px' }}>💎 Staking</h4>
            <p className="body-medium">
              Stake CYLRC tokens to earn rewards and support network security and decentralization.
            </p>
          </div>

          <div style={{ 
            background: 'var(--bg-primary)',
            padding: '30px',
            border: '1px solid var(--border-subtle)'
          }}>
            <h4 className="heading-3" style={{ marginBottom: '16px' }}>🛒 Payments</h4>
            <p className="body-medium">
              Use CYLRC for payments within the ecosystem and partner merchant networks.
            </p>
          </div>

          <div style={{ 
            background: 'var(--bg-primary)',
            padding: '30px',
            border: '1px solid var(--border-subtle)'
          }}>
            <h4 className="heading-3" style={{ marginBottom: '16px' }}>🔓 Access</h4>
            <p className="body-medium">
              Hold CYLRC to access premium features and exclusive platform benefits.
            </p>
          </div>

          <div style={{ 
            background: 'var(--bg-primary)',
            padding: '30px',
            border: '1px solid var(--border-subtle)'
          }}>
            <h4 className="heading-3" style={{ marginBottom: '16px' }}>🏆 Rewards</h4>
            <p className="body-medium">
              Earn CYLRC rewards through various platform activities and community participation.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Tokenomics;