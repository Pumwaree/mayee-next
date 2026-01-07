export default function BlogPage() {
  return (
    <div className="site-content">
      <h1>My Blog</h1>

      <div className="posts-grid">
        <div className="card">
          <h3>Post 1</h3>
          <p>รายละเอียดสั้นๆ ของโพสต์ 1</p>
        </div>

        <div className="card">
          <h3>Post 2</h3>
          <p>รายละเอียดสั้นๆ ของโพสต์ 2</p>
        </div>

        <div className="card">
          <h3>Post 3</h3>
          <p>รายละเอียดสั้นๆ ของโพสต์ 3</p>
        </div>
      </div>
    </div>
  );
}
