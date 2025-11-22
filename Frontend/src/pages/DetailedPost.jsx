import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';  // Import useParams to get the postId from URL
import API from '../utils/axiosConfig';
import "../main.css"; // Assuming this is the global CSS file for your app

export default function DetailedPost() {
    const { postId } = useParams();  // Get the postId from the URL
    const [post, setPost] = useState(null);

    useEffect(() => {
        // Fetch the post data using the postId from the URL
        API.get(`/posts/${postId}`).then((res) => setPost(res.data));
    }, [postId]); // Re-fetch the post whenever postId changes

    return (
        <div className="detailed-post-container">
            {post ? (
                <div className="detailed-post-card">
                    <img
                        src={'http://localhost:5000' + post.imageUrl} // Display image
                        alt={post.title}
                        className="detailed-post-image"
                    />
                    <h2 className="detailed-post-title">{post.title}</h2>
                    <p className="detailed-post-description">{post.description}</p>
                    <p className="detailed-post-status">Status: {post.status}</p>
                    <p className="detailed-post-date">Date: {new Date(post.date).toLocaleDateString()}</p>
                    <p className="detailed-post-company">Company ID: {post.companyId}</p>
                </div>
            ) : (
                <p>Loading...</p> // Show loading text while fetching the post
            )}
        </div>
    );
}
