import { useState } from 'react';
import api from '../api/client';

function MarksPage() {
  const [rollNo, setRollNo] = useState('');
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');

  async function handleSearch(e) {
    e.preventDefault();
    setError('');
    setResult(null);

    if (!rollNo.trim()) {
      setError('Roll number is required.');
      return;
    }

    try {
      const res = await api.get(`/marks?rollNo=${encodeURIComponent(rollNo.trim())}`);
      setResult(res.data);
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to fetch marks.');
    }
  }

  return (
    <section className="card">
      <h2>Student Marks Details</h2>
      <form onSubmit={handleSearch}>
        <label>Roll Number</label>
        <input value={rollNo} onChange={(e) => setRollNo(e.target.value)} required />
        <button type="submit">Search</button>
      </form>

      {error && <p className="error">{error}</p>}

      {result && (
        <div>
          <p>
            <strong>{result.student.fullName}</strong> ({result.student.rollNo}) - {result.student.department}
          </p>
          <table>
            <thead>
              <tr>
                <th>Course</th>
                <th>Internal</th>
                <th>External</th>
                <th>Total</th>
              </tr>
            </thead>
            <tbody>
              {result.marks.map((m) => (
                <tr key={m.courseCode}>
                  <td>{m.courseCode} - {m.courseTitle}</td>
                  <td>{m.internalMarks}</td>
                  <td>{m.externalMarks}</td>
                  <td>{m.totalMarks}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}

export default MarksPage;
