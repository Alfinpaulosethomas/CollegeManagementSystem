import { useEffect, useState } from 'react';
import api from '../api/client';

function CoursesPage() {
  const [courses, setCourses] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    let mounted = true;
    api
      .get('/courses')
      .then((res) => {
        if (mounted) setCourses(res.data);
      })
      .catch((err) => {
        if (mounted) setError(err.response?.data?.message || 'Unable to load courses.');
      });
    return () => {
      mounted = false;
    };
  }, []);

  return (
    <section className="card">
      <h2>Course Details</h2>
      {error && <p className="error">{error}</p>}
      <table>
        <thead>
          <tr>
            <th>Code</th>
            <th>Title</th>
            <th>Department</th>
            <th>Credits</th>
          </tr>
        </thead>
        <tbody>
          {courses.map((c) => (
            <tr key={c.id}>
              <td>{c.code}</td>
              <td>{c.title}</td>
              <td>{c.department}</td>
              <td>{c.credits}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}

export default CoursesPage;
