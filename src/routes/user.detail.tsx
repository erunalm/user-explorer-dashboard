import { Outlet, useLoaderData, useParams } from 'react-router-dom';
import TabsExample from '../components/tablist';

interface User {
  userId: number;
  id: number;
  email: string;
  name: string;
}

// eslint-disable-next-line react-refresh/only-export-components
export async function loader({ params }: { params: { userId: number } }) {
  const res = await fetch("https://jsonplaceholder.typicode.com/users/" + params.userId);
  if (!res.ok) throw new Error("User not found");
  return res.json();
}

export default function UserDetail() {
  const user = useLoaderData() as User;
  const { postId, albumId } = useParams();

  return (
    <div className="container py-4">
      {!postId && !albumId && (
        <div className="d-flex align-items-center mb-4">
          <div
            className="rounded-circle bg-primary text-white d-flex align-items-center justify-content-center me-3"
            style={{ width: 56, height: 56, fontSize: 22, flexShrink: 0 }}
          >
            {user.name.charAt(0)}
          </div>
          <div>
            <h2 className="mb-0 fw-bold">{user.name}</h2>
            <small className="text-muted">{user.email}</small>
          </div>
        </div>
      )}
      <TabsExample />
      <div className="mt-3">
        <Outlet context={user} />
      </div>
    </div>
  );
}
