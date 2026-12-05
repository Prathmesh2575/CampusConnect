
function JobCard({ job, children }) {

    const isOpen =
        job.status === "Open" &&
        new Date(job.deadline) > new Date();

    return (
        <div className="card shadow-sm p-4 h-100">

            <div className="d-flex justify-content-between
                            align-items-start gap-2">

                <div>
                    <h4 className="fw-bold">
                        {job.companyName}
                    </h4>

                    <h6 className="text-muted">
                        {job.jobRole}
                    </h6>
                </div>

                <span className={
                    isOpen
                        ? "badge bg-success"
                        : "badge bg-secondary"
                }>
                    {isOpen ? "Open" : "Closed / Expired"}
                </span>

            </div>

            <hr />

            <p>
                <strong>Package:</strong> {job.package} LPA
            </p>

            <p>
                <strong>Location:</strong> {job.location}
            </p>

            <p>
                <strong>Graduation Year:</strong>{" "}
                {job.graduationYear}
            </p>

            <p>
                <strong>Deadline:</strong>{" "}
                {new Date(job.deadline).toLocaleString("en-IN")}
            </p>

            <h6 className="fw-bold mt-2">
                Eligibility Criteria
            </h6>

            <ul>
                <li>Minimum CGPA: {job.minCGPA}</li>

                <li>
                    Minimum 10th: {job.minTenthPercentage}%
                </li>

                <li>
                    Minimum 12th: {job.minTwelfthPercentage}%
                </li>

                <li>
                    Maximum Backlogs: {job.maxBacklogs}
                </li>

                <li>
                    Branches: {job.allowedBranches.join(", ")}
                </li>
            </ul>

            <h6 className="fw-bold">Required Skills</h6>

            <div className="d-flex flex-wrap gap-2 mb-3">

                {job.requiredSkills.map((skill, index) => (
                    <span
                        key={index}
                        className="badge bg-primary"
                    >
                        {skill}
                    </span>
                ))}

                {job.requiredSkills.length === 0 && (
                    <small>No specific skills required</small>
                )}

            </div>

            <h6 className="fw-bold">Job Description</h6>

            <p>{job.description}</p>

            <div className="mt-auto">
                {children}
            </div>

        </div>
    );
}

export default JobCard;
