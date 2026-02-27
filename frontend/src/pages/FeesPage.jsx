import { useState } from 'react';
import api from '../api/client';

function FeesPage() {
  const [rollNo, setRollNo] = useState('');
  const [fee, setFee] = useState(null);
  const [error, setError] = useState('');

  async function handleSearch(e) {
    e.preventDefault();
    setError('');
    setFee(null);

    if (!rollNo.trim()) {
      setError('Roll number is required.');
      return;
    }

    try {
      const res = await api.get(`/fees?rollNo=${encodeURIComponent(rollNo.trim())}`);
      setFee(res.data);
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to fetch fees details.');
    }
  }

  return (
    <section className="card">
      <h2>Fees Details</h2>
      <form onSubmit={handleSearch}>
        <label>Roll Number</label>
        <input value={rollNo} onChange={(e) => setRollNo(e.target.value)} required />
        <button type="submit">Search</button>
      </form>

      {error && <p className="error">{error}</p>}

      {fee && (
        <div className="fee-grid">
          <p><strong>Name:</strong> {fee.fullName}</p>
          <p><strong>Roll No:</strong> {fee.rollNo}</p>
          <p><strong>Total Fee:</strong> {fee.totalFee}</p>
          <p><strong>Paid Fee:</strong> {fee.paidFee}</p>
          <p><strong>Balance Fee:</strong> {fee.balanceFee}</p>
        </div>
      )}
    </section>
  );
}

export default FeesPage;
