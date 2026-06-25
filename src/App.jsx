import { useState } from "react";
import "./App.css";

function App() {
  const jobs = [
    {
      id: 1,
      title: "React Developer",
      company: "Infosys",
      location: "Chennai",
      salary: "6 LPA",
    },
    {
      id: 2,
      title: "Java Developer",
      company: "TCS",
      location: "Bangalore",
      salary: "7 LPA",
    },
    {
      id: 3,
      title: "Python Developer",
      company: "Wipro",
      location: "Hyderabad",
      salary: "8 LPA",
    },
    {
      id: 4,
      title: "Frontend Developer",
      company: "HCL",
      location: "Chennai",
      salary: "5 LPA",
    },
  ];

  const [search, setSearch] = useState("");
  const [savedJobs, setSavedJobs] = useState([]);

  const addBookmark = (job) => {
    setSavedJobs([...savedJobs, job]);
  };

  const filteredJobs = jobs.filter((job) =>
    job.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <nav className="navbar">
        <h1>Job Portal</h1>
      </nav>

      <section className="hero">
        <h1>Find Your Dream Job Today</h1>
        <p>
          Explore top opportunities from leading companies.
        </p>
        <button>Explore Jobs</button>
      </section>

      <div className="stats">
        <div className="stat-card">
          <h2>500+</h2>
          <p>Jobs</p>
        </div>

        <div className="stat-card">
          <h2>120+</h2>
          <p>Companies</p>
        </div>

        <div className="stat-card">
          <h2>50+</h2>
          <p>Locations</p>
        </div>

        <div className="stat-card">
          <h2>1000+</h2>
          <p>Students Hired</p>
        </div>
      </div>

      <div className="search-section">
        <input
          type="text"
          placeholder="Search Jobs..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="jobs-container">
        {filteredJobs.map((job) => (
          <div className="job-card" key={job.id}>
            <h2>{job.title}</h2>
            <p>Company: {job.company}</p>
            <p>Location: {job.location}</p>
            <p>Salary: {job.salary}</p>

            <button
              onClick={() => addBookmark(job)}
            >
              Bookmark
            </button>
          </div>
        ))}
      </div>

      <div className="saved-jobs">
        <h2>Saved Jobs</h2>

        {savedJobs.map((job) => (
          <p key={job.id}>
            {job.title}
          </p>
        ))}
      </div>
    </div>
  );
}

export default App;