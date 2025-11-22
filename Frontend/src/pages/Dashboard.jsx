import { useNavigate } from 'react-router-dom';
import { useEffect, useState } from "react";
import "../main.css";

export default function Dashboard() {
  const n = useNavigate();

  const [companies, setCompanies] = useState([]);
  const [selectedCompany, setSelectedCompany] = useState(null);
  const [showDropdown, setShowDropdown] = useState(false);

  const fetchCompanies = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/companies");
      const data = await res.json();
      setCompanies(data);
    } catch (err) {
      console.error("Error fetching companies", err);
    }
  };

  const fetchCompanyDetails = async (companyId) => {
    try {
      const res = await fetch(`http://localhost:5000/api/companies/${companyId}`);
      const data = await res.json();
      setSelectedCompany(data);
    } catch (err) {
      console.error("Error fetching details", err);
    }
  };

  return (
    <div className="dash-container">
      <div className="dash-box">

        {/* LEFT SIDE */}
        <div className="dash-left">
          <img src="/logo.png" alt="logo" className="dash-logo" />

          <h1 className="dash-title">Welcome to your Dashboard</h1>

          <div className="dash-btns">
            <button onClick={() => n('/create')}>Create Post</button>
            <button onClick={() => n('/posts')}>View Posts</button>
            <button
              onClick={() => {
                setShowDropdown(!showDropdown);
                fetchCompanies();
              }}
            >
              Company Details
            </button>
          </div>

          {showDropdown && (
            <select
              className="dash-dropdown"
              onChange={(e) => fetchCompanyDetails(e.target.value)}
              defaultValue=""
            >
              <option disabled value="">Select Company</option>
              {companies.map((c) => (
                <option key={c._id} value={c._id}>{c.name}</option>
              ))}
            </select>
          )}
        </div>

        {/* RIGHT SIDE */}
        <div className="dash-right">
          {selectedCompany ? (
            <div className="dash-company-card">
              <h2>{selectedCompany.name}</h2>

              <p><strong>Description:</strong> {selectedCompany.description}</p>
              <p><strong>Location:</strong> {selectedCompany.location}</p>

              {selectedCompany.industry && (
                <p><strong>Industry:</strong> {selectedCompany.industry}</p>
              )}

              {selectedCompany.website && (
                <p><strong>Website:</strong>
                  <a href={selectedCompany.website} target="_blank">
                    {selectedCompany.website}
                  </a>
                </p>
              )}
            </div>
          ) : (
            <p className="dash-placeholder">Select a company to view details</p>
          )}
        </div>

      </div>
    </div>
  );
}
