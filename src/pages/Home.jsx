import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { jobs } from "../data/jobs";

function Home() {
  const [jobList, setJobList] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    setJobList(jobs);
  }, []);

  const filteredJobs = jobList.filter((job) =>
    job.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="container">
      <h1>Job Listings</h1>

      <input
        type="text"
        placeholder="Search jobs..."
        className="search-box"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="job-list">
        {filteredJobs.length > 0 ? (
          filteredJobs.map((job) => (
            <div className="job-card" key={job.id}>
              <h2>{job.title}</h2>
              <p>{job.company}</p>
              <p>{job.location}</p>
              <p>{job.salary}</p>
              <Link to={`/job/${job.id}`} className="btn">
                View Details
              </Link>
            </div>
          ))
        ) : (
          <h3>No jobs found</h3>
        )}
      </div>
    </div>
  );
}

export default Home;