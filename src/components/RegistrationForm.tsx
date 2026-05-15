import React from 'react';

const TestForm: React.FC = () => {
  return (
    <div style={{
      maxWidth: '400px',
      margin: '0 auto',
      padding: '2rem',
      background: 'rgba(255,255,255,0.05)',
      borderRadius: '1.5rem',
      border: 'none',
      boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)',
      backdropFilter: 'blur(12px)',
      textAlign: 'center'
    }}>
      <h3 style={{
        marginBottom: '0.5rem',
        background: 'linear-gradient(to right, #22d3ee, #818cf8)',
        WebkitBackgroundClip: 'text',
        color: 'transparent',
        fontSize: '1.875rem',
        fontWeight: 'bold'
      }}>
        Get Early Access
      </h3>
      <p style={{ color: 'rgba(255,255,255,0.7)', marginBottom: '1.5rem' }}>
        Be the first to explore Build a City. Reserve your spot now.
      </p>
      <form style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        <div style={{ textAlign: 'left' }}>
          <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 500, color: 'rgba(255,255,255,0.9)', marginBottom: '0.25rem' }}>
            Email Address
          </label>
          <input
            type="email"
            placeholder="you@example.com"
            required
            style={{
              width: '100%',
              padding: '0.625rem 0.875rem',
              borderRadius: '0.5rem',
              border: '1px solid rgba(255,255,255,0.2)',
              background: 'rgba(255,255,255,0.05)',
              color: 'white',
              outline: 'none',
              boxSizing: 'border-box'
            }}
          />
        </div>
        <button
          type="submit"
          style={{
            width: '100%',
            padding: '0.875rem 1.5rem',
            borderRadius: '0.5rem',
            border: 'none',
            background: 'linear-gradient(to right, #06b6d4, #6366f1)',
            color: 'white',
            fontWeight: 'bold',
            boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.3)',
            cursor: 'pointer',
            fontSize: '1rem'
          }}
        >
          Join the Waitlist
        </button>
      </form>
      <p style={{ marginTop: '0.75rem', fontSize: '0.75rem', color: 'rgba(255,255,255,0.5)' }}>
        No spam ever. We respect your privacy.
      </p>
    </div>
  );
};

export default TestForm;
