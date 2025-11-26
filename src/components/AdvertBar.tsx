// AdvertBar is a pure presentational component — no React import needed with the automatic JSX runtime
const AdvertBar = () => {
  return (
    <div style={{
      backgroundColor: '#f8f9fa',
      padding: '1rem 2rem',
      borderTop: '1px solid #E2E8F0',
      marginTop: 'auto'
    }}>
      <div style={{
        maxWidth: '1200px',
        margin: '0 auto',
        textAlign: 'center'
      }}>
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '1rem',
          flexWrap: 'wrap'
        }}>
          <div style={{
            fontSize: '1.5rem',
            color: 'var(--primary-green)'
          }}>
            🏥
          </div>
          <div>
            <h3 style={{
              fontSize: '1.1rem',
              fontWeight: '600',
              color: 'var(--text-dark)',
              margin: '0 0 0.25rem 0'
            }}>
              Get Premium Healthcare Coverage Today!
            </h3>
            <p style={{
              fontSize: '0.9rem',
              color: 'var(--text-light)',
              margin: 0
            }}>
              Join thousands of satisfied customers with our comprehensive health insurance plans starting from ₵50/month.
            </p>
          </div>
          <button style={{
            backgroundColor: 'var(--primary-green)',
            color: 'white',
            padding: '0.5rem 1rem',
            border: 'none',
            borderRadius: '0.5rem',
            fontSize: '0.9rem',
            fontWeight: '600',
            cursor: 'pointer',
            transition: 'background-color 0.2s'
          }}>
            Learn More
          </button>
        </div>
      </div>
    </div>
  );
};

export default AdvertBar;
