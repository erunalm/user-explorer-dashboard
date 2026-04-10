import { useLoaderData, useNavigate } from 'react-router-dom';

export interface User {
  id: number;
  name: string;
  email: string;
}

// eslint-disable-next-line react-refresh/only-export-components
export async function usersLoader(): Promise<User[]> {
  const res = await fetch("https://jsonplaceholder.typicode.com/users");
  if (!res.ok) throw new Error('Users could not be fetched');
  return res.json();
}

const avatarColors = [
  '#6c63ff', '#ff6584', '#43b89c', '#f9a825', '#e91e8c',
  '#00bcd4', '#8bc34a', '#ff5722', '#9c27b0', '#03a9f4',
];

export default function UsersPage() {
  const users = useLoaderData() as User[];
  const navigate = useNavigate();

  return (
    <div className="container py-4">
      <div className="d-flex align-items-center gap-2 mb-4">
        <h2 className="fw-bold mb-0">👥 Users</h2>
        <span className="badge" style={{ background: '#6c63ff' }}>{users.length}</span>
      </div>
      <div className="row g-3">
        {users.map((user, i) => (
          <div className="col-md-4" key={user.id}>
            <div
              className="card h-100 shadow-sm"
              style={{ cursor: 'pointer', borderTop: `4px solid ${avatarColors[i % avatarColors.length]}` }}
              onClick={() => navigate(`${user.id}`)}
            >
              <div className="card-body">
                <div className="d-flex align-items-center mb-2">
                  <div
                    className="rounded-circle text-white d-flex align-items-center justify-content-center me-3"
                    style={{
                      width: 44, height: 44, fontSize: 18, flexShrink: 0,
                      background: avatarColors[i % avatarColors.length],
                    }}
                  >
                    {user.name.charAt(0)}
                  </div>
                  <div style={{ minWidth: 0, flex: 1 }}>
                    <h5 className="card-title mb-0 text-truncate" title={user.name}>{user.name}</h5>
                    <small className="text-muted text-truncate d-block" title={user.email}>{user.email}</small>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
