import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/useAuth';
import API from '../api/axios';

function Dashboard() {
  const { user, logout } = useAuth();
  const navigate         = useNavigate();
  const [profile, setProfile] = useState(null);

  useEffect(() => {
    API.get('/auth/profile')
      .then(res => setProfile(res.data.user))
      .catch(() => {
        logout();
        navigate('/login');
      });
  }, []);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div style={{ maxWidth: '500px', margin: '50px auto', fontFamily: 'Arial' }}>
      <h2>Dashboard 🎉</h2>

      {profile ? (
        <div style={{ background: '#f0f0f0', padding: '20px', borderRadius: '8px' }}>
          <p><b>Name:</b>  {profile.name}</p>
          <p><b>Email:</b> {profile.email}</p>
          <p><b>Role:</b>  {profile.role}</p>
        </div>
      ) : (
        <p>Loading...</p>
      )}

      <br />

      {user?.role === 'admin' && (
        <button
          onClick={() => navigate('/admin')}
          style={{ padding: '10px 20px', background: 'purple', color: 'white', border: 'none', cursor: 'pointer', marginRight: '10px' }}
        >
          Admin Panel 🔒
        </button>
      )}

      <button
        onClick={handleLogout}
        style={{ padding: '10px 20px', background: 'red', color: 'white', border: 'none', cursor: 'pointer' }}
      >
        Logout
      </button>
    </div>
  );
}

export default Dashboard;
