
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import API from "../services/api";
import JobCard from "../components/JobCard";

function AdminJobs() {

    const [jobs, setJobs] = useState([]);
    const [search, setSearch] = useState("");
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [deleting, setDeleting] = useState(null);

    // Fetch all placement drives
    useEffect(() => {

        const fetchJobs = async () => {
            try {
                const response = await API.get("/jobs");

                setJobs(response.data.jobs);

            } catch  {
                setError("Unable to fetch placement drives");
            } finally {
                setLoading(false);
            }
        };

        fetchJobs();

    }, []);

    // Delete placement drive
    const handleDelete = async (id) => {

        const confirmed = window.confirm(
            "Are you sure you want to delete this placement drive?"
        );

        if (!confirmed) return;

        setDeleting(id);
        setError("");

        try {
            await API.delete(`/jobs/${id}`);

            setJobs(previous =>
                previous.filter(job => job._id !== id)
            );

        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Unable to delete placement drive"
            );
        } finally {
            setDeleting(null);
        }
    };

    // Search by company name or job role
    const filteredJobs = jobs.filter(job =>
        `${job.companyName} ${job.jobRole}`
            .toLowerCase()
            .includes(search.trim().toLowerCase())
    );

    if (loading) {
        return (
            <div className="container py-5 text-center">
                Loading placement drives...
            </div>
        );
    }

    return (
        <div className="container py-5">

            <div className="d-flex justify-content-between
                            align-items-center flex-wrap gap-2 mb-4">

                <h2 className="fw-bold">
                    Manage Placement Drives
                </h2>

                <Link
                    to="/admin/jobs/create"
                    className="btn btn-primary"
                >
                    + Create Drive
                </Link>

            </div>

            {error && (
                <div className="alert alert-danger">
                    {error}
                </div>
            )}

            <input
                type="text"
                className="form-control mb-4"
                placeholder="Search by company or job role"
                aria-label="Search placement drives"
                value={search}
                onChange={e => setSearch(e.target.value)}
            />

            <div className="row g-4">

                {filteredJobs.map(job => (

                    <div
                        className="col-md-6 col-lg-4"
                        key={job._id}
                    >

                        <JobCard job={job}>

                            <div className="d-flex gap-2">

                                <Link
                                    to={`/admin/jobs/edit/${job._id}`}
                                    className="btn btn-outline-primary flex-fill"
                                >
                                    Edit
                                </Link>

                                <button
                                    className="btn btn-outline-danger flex-fill"
                                    onClick={() => handleDelete(job._id)}
                                    disabled={deleting !== null}
                                >
                                    {deleting === job._id
                                        ? "Deleting..."
                                        : "Delete"}
                                </button>

                            </div>

                        </JobCard>

                    </div>

                ))}

            </div>

            {filteredJobs.length === 0 && (
                <div className="alert alert-info">
                    No placement drives found.
                </div>
            )}

            <Link
                to="/admin/dashboard"
                className="btn btn-outline-secondary mt-4"
            >
                Back to Dashboard
            </Link>

        </div>
    );
}

export default AdminJobs;
