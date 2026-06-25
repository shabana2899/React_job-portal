function JobCard({
  job,
  addBookmark,
}) {
  return (
    <div className="card">
      <h2>{job.title}</h2>

      <p>
        <strong>Company:</strong>{" "}
        {job.company}
      </p>

      <p>
        <strong>Location:</strong>{" "}
        {job.location}
      </p>

      <p>
        <strong>Salary:</strong>{" "}
        {job.salary}
      </p>

      <button
        onClick={() =>
          addBookmark(job)
        }
      >
        Bookmark
      </button>
    </div>
  );
}

export default JobCard;