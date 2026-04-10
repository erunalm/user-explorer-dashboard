export default function HomePage() {
  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-md-8">
          <div className="hero-section">
            <h1 className="display-4 fw-bold mb-3">Welcome to Pixora ✨</h1>
            <p className="lead mb-4">
              Your personal corner on the internet — share your posts, build your photo albums,
              and follow other creators. Make it yours.
            </p>
            <a href="/users" className="btn btn-lg px-4">
              Browse Users →
            </a>
          </div>

          <div className="row g-3 mt-4">
            <div className="col-md-4">
              <div className="card h-100 text-center p-3" style={{ borderTop: '4px solid #6c63ff' }}>
                <div style={{ fontSize: 36 }}>📸</div>
                <h5 className="fw-bold mt-2">Albums</h5>
                <p className="text-muted small">Explore photo albums from every user.</p>
              </div>
            </div>
            <div className="col-md-4">
              <div className="card h-100 text-center p-3" style={{ borderTop: '4px solid #ff6584' }}>
                <div style={{ fontSize: 36 }}>📝</div>
                <h5 className="fw-bold mt-2">Posts</h5>
                <p className="text-muted small">Read and like posts from the community.</p>
              </div>
            </div>
            <div className="col-md-4">
              <div className="card h-100 text-center p-3" style={{ borderTop: '4px solid #43b89c' }}>
                <div style={{ fontSize: 36 }}>❤️</div>
                <h5 className="fw-bold mt-2">Liked Photos</h5>
                <p className="text-muted small">Save your favourite photos in one place.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}