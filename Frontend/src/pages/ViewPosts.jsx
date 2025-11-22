import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';  // Import Link to make posts clickable
import API from '../utils/axiosConfig';
import "../main.css"; // Assuming this is the global CSS file for your app

export default function ViewPosts() {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    // Fetch all posts from the backend
    API.get('/posts').then((res) => setPosts(res.data));
  }, []);

  return (
    <div className="view-posts-container">
      <h1 className="view-posts-title">All Posts</h1>
      <div className="view-posts-list">
        {posts.map((p) => (
          <Link key={p._id} to={`/posts/${p._id}`} className="view-post-card-link"> {/* Wrap with Link */}
            <div className="view-post-card">
              <img
                src={'http://localhost:5000' + p.imageUrl} // Display image if available
                alt={p.title}
                className="view-post-image"
              />
              <div className="view-post-content">
                <h3 className="view-post-title">{p.title}</h3>
                <p className="view-post-description">{p.description}</p>
                <p className="view-post-status">Status: {p.status}</p>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
