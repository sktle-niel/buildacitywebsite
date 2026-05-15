export default function ThreeDKitLandingPage() {
  return (
    <div style={{ padding: '2rem', background: '#111', color: '#fff', minHeight: '100vh' }}>
      <h1 style={{ fontSize: '3rem', fontWeight: 'bold', marginBottom: '1rem' }}>Build Your Dream City</h1>
      <p style={{ fontSize: '1.25rem', marginBottom: '2rem', color: '#ccc' }}>Test page</p>
      <div style={{ padding: '1.5rem', background: 'rgba(255,255,255,0.1)', borderRadius: '1rem' }}>
        <h2 style={{ marginBottom: '0.5rem' }}>Test Form</h2>
        <input type="email" placeholder="email" style={{ padding: '0.5rem', borderRadius: '0.25rem', marginRight: '0.5rem' }} />
        <button style={{ padding: '0.5rem 1rem', background: '#06b6d4', border: 'none', borderRadius: '0.25rem', color: '#fff', cursor: 'pointer' }}>Join</button>
      </div>
    </div>
  );
}
