export default function Home() {
  return (
    <main style={{ fontFamily: 'system-ui', maxWidth: 800, margin: '40px auto', padding: 20 }}>
      <h1>HomeCare Match Romania</h1>
      <p>Connect families with reliable caregivers for elderly home care.</p>
      <p><strong>Demand is high. Supply is low. We fix the matching.</strong></p>

      <section style={{ marginTop: 40 }}>
        <h2>Post a care need</h2>
        <form>
          <input placeholder="City (e.g. Bucharest)" style={{ display: 'block', margin: '10px 0', padding: 8, width: '100%' }} />
          <input placeholder="Hours per week" style={{ display: 'block', margin: '10px 0', padding: 8, width: '100%' }} />
          <textarea placeholder="Describe needs (mobility, medical, language...)" style={{ display: 'block', margin: '10px 0', padding: 8, width: '100%', height: 80 }} />
          <button type="button">Submit need</button>
        </form>
      </section>

      <section style={{ marginTop: 40 }}>
        <h2>Available caregivers (example)</h2>
        <ul>
          <li>Maria – Bucharest – 5 years experience, Romanian + English</li>
          <li>Andrei – Cluj – Certified nurse, available weekends</li>
        </ul>
      </section>

      <p style={{ marginTop: 40, color: '#666' }}>
        This is a clean starter. Add Supabase auth, real listings, and Stripe next. Deploy on Vercel in minutes.
      </p>
    </main>
  );
}
