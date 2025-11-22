import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import "../main.css";

export default function CreatePost() {
  const [title, setTitle] = useState('');
  const [desc, setDesc] = useState('');
  const [date, setDate] = useState('');
  const [status, setStatus] = useState('draft');
  const [companyId, setCompanyId] = useState('');
  const [companies, setCompanies] = useState([]);
  const [file, setFile] = useState(null);

  const [errors, setErrors] = useState({});
  const n = useNavigate();

  const token = localStorage.getItem('token');

  useEffect(() => {
    axios.get('http://localhost:5000/api/companies', {
      headers: { 'Authorization': `Bearer ${token}` }
    })
      .then(response => setCompanies(response.data))
      .catch(error => {
        console.error('Error fetching companies:', error);
        alert('Failed to fetch companies');
      });
  }, [token]);


  // ---------------- VALIDATION ----------------
  const validate = () => {
    let temp = {};

    if (!title.trim()) temp.title = "Title is required";
    if (!desc.trim()) temp.desc = "Description is required";
    if (!date) temp.date = "Date is required";
    if (!companyId) temp.companyId = "Select a company";
    if (!file) temp.file = "Image is required";

    setErrors(temp);
    return Object.keys(temp).length === 0;
  };


  // ---------------- SUBMIT ----------------
  const submit = async () => {
    if (!validate()) return;

    const fd = new FormData();
    fd.append('title', title);
    fd.append('description', desc);
    fd.append('date', date);
    fd.append('status', status);
    fd.append('companyId', companyId);
    fd.append('image', file);

    try {
      await axios.post('http://localhost:5000/api/posts', fd, {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'multipart/form-data'
        }
      });

      alert('Post Created Successfully');
      n('/posts');

    } catch (error) {
      console.error('Error creating post:', error);
      alert('Failed to create post');
    }
  };


  return (
    <div className="create-post-container">
      <div className="create-post-box">
        <img src="/logo.png" alt="logo" className="create-post-logo" />

        <h1 className="create-post-title">Create Post</h1>

        <div className="create-post-form">
          <div className="create-post-left">

            <input
              className={`create-post-input ${errors.title ? "error-input" : ""}`}
              placeholder="Title"
              onChange={(e) => {
                setTitle(e.target.value);
                setErrors({ ...errors, title: "" });
              }}
            />
            {errors.title && <p className="error-text">{errors.title}</p>}

            <textarea
              className={`create-post-input description ${errors.desc ? "error-input" : ""}`}
              placeholder="Description"
              onChange={(e) => {
                setDesc(e.target.value);
                setErrors({ ...errors, desc: "" });
              }}
            />
            {errors.desc && <p className="error-text">{errors.desc}</p>}

            <div className="input-group">

              <input
                className={`create-post-input ${errors.date ? "error-input" : ""}`}
                type="date"
                onChange={(e) => {
                  setDate(e.target.value);
                  setErrors({ ...errors, date: "" });
                }}
              />
            </div>
            {errors.date && <p className="error-text">{errors.date}</p>}

            <select
              className={`create-post-input ${errors.companyId ? "error-input" : ""}`}
              value={companyId}
              onChange={(e) => {
                setCompanyId(e.target.value);
                setErrors({ ...errors, companyId: "" });
              }}
            >
              <option value="">Select Company</option>
              {companies.map(company => (
                <option key={company._id} value={company._id}>
                  {company.name} - {company.location}
                </option>
              ))}
            </select>
            {errors.companyId && <p className="error-text">{errors.companyId}</p>}
          </div>


          {/* RIGHT SIDE */}
          <div className="create-post-right">

            <input
              className={`create-post-input file-input ${errors.file ? "error-input" : ""}`}
              type="file"
              onChange={(e) => {
                setFile(e.target.files[0]);
                setErrors({ ...errors, file: "" });
              }}
            />
            {errors.file && <p className="error-text">{errors.file}</p>}

            <button className="create-post-button" onClick={submit}>
              Create Post
            </button>

          </div>
        </div>
      </div>
    </div>
  );
}
