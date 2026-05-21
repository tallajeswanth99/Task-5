import { useParams, Link } from "react-router-dom";
import { jobs } from "../data/jobs";

function JobDetails() {
  const { id } = useParams();

  const job = jobs.find((item) => item.id === Number(id));

  if (!job) {
    return <h2 className="container">Job not found</h2>;
  }

  return (
    <div className="container">
      <div className="details-card">
        <h1>{job.title}</h1>
        <h3>{job.company}</h3>
        <p><strong>Location:</strong> {job.location}</p>
        <p><strong>Salary:</strong> {job.salary}</p>
        <p><strong>Description:</strong> {job.description}</p>

        <Link to={`/apply/${job.id}`} className="btn">
          Apply Now
        </Link>
      </div>
    </div>
  );
}

export default JobDetails;