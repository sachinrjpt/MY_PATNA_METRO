
import { Routes, Route } from 'react-router-dom';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import CreatePost from './pages/CreatePost';
import ViewPosts from './pages/ViewPosts';
import DetailedPost from './pages/DetailedPost';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/create" element={<CreatePost />} />
      <Route path="/posts" element={<ViewPosts />} />
      <Route path="/posts/:postId" element={<DetailedPost />} />
    </Routes>
  );
}
