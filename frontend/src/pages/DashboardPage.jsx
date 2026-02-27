import { useMemo } from 'react';

function DashboardPage() {
  const user = useMemo(() => {
    const raw = localStorage.getItem('user');
    return raw ? JSON.parse(raw) : null;
  }, []);

  return (
    <section className="card">
      <h2>Dashboard</h2>
      <p>Welcome {user?.email || 'User'}.</p>
      <p>Use the navigation to view courses, marks, and fees details.</p>
    </section>
  );
}

export default DashboardPage;
