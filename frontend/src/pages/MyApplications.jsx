
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Loader from "../components/Loader";
import API from "../services/api";
import ApplicationStatus from "../components/ApplicationStatus";

function MyApplications() {

    const [applications, setApplications] = useState([]);
    const [filter, setFilter] = useState("All");

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    // Fetch student's applications
    useEffect(() => {

        const fetchApplications = async () => {
            try {

                const response = await API.get(
                    "/applications/my"
                );

                // Handle both API response formats
                const data = Array.isArray(response.data)
                    ? response.data
                    : response.data?.applications;

                if (!Array.isArray(data)) {
                    throw new Error("Invalid applications response");
                }

                setApplications(data);

            } catch (error) {

                setError(
                    error.response?.data?.message ||
                    error.message ||
                    "Unable to fetch applications"
                );

            } finally {
                setLoading(false);
            }
        };

        fetchApplications();

    }, []);

    // Loading state
    if (loading) {
        return <Loader message="Loading applications..." />;
    }

    // Error state
    if (error) {
        return (
            <div className="container py-5">
                <div className="alert alert-danger">
                    {error}
                </div>
            </div>
        );
    }

    // Calculate statistics
    const total = applications.length;

    const shortlisted = applications.filter(
        application => application.status === "Shortlisted"
    ).length;

    const selected = applications.filter(
        application => application.status === "Selected"
    ).length;

    const rejected = applications.filter(
        application => application.status === "Rejected"
    ).length;

    // Filter applications by status
    const filteredApplications = applications.filter(
        application =>
            filter === "All" ||
            application.status === filter
    );

    return (
        <div className="container py-5">

            <h2 className="fw-bold">
                My Applications
            </h2>

            <p className="text-muted">
                Track your placement application progress.
            </p>

            {/* Statistics cards */}

            <div className="row g-3 my-4">

                {[
                    {
                        label: "Total Applications",
                        value: total,
                        color: "primary"
                    },
                    {
                        label: "Shortlisted",
                        value: shortlisted,
                        color: "warning"
                    },
                    {
                        label: "Selected",
                        value: selected,
                        color: "success"
                    },
                    {
                        label: "Rejected",
                        value: rejected,
                        color: "danger"
                    }
                ].map(stat => (

                    <div
                        className="col-6 col-md-3"
                        key={stat.label}
                    >
                        <div className="card shadow-sm p-3">

                            <h6 className="text-muted">
                                {stat.label}
                            </h6>

                            <h2
                                className={`fw-bold text-${stat.color}`}
                            >
                                {stat.value}
                            </h2>

                        </div>
                    </div>

                ))}

            </div>

            {/* Status filter */}

            <div className="mb-4">

                <select
                    className="form-select"
                    aria-label="Filter application status"
                    value={filter}
                    onChange={e => setFilter(e.target.value)}
                >
                    <option value="All">
                        All Applications
                    </option>

                    <option value="Applied">
                        Applied
                    </option>

                    <option value="Shortlisted">
                        Shortlisted
                    </option>

                    <option value="Selected">
                        Selected
                    </option>

                    <option value="Rejected">
                        Rejected
                    </option>
                </select>

            </div>

            {/* Application cards */}

            <div className="row g-3">

                {filteredApplications.map(application => (

                    <div
                        className="col-md-6"
                        key={application._id}
                    >

                        <div className="card shadow-sm h-100">

                            <div className="card-body">

                                <div className="d-flex justify-content-between align-items-start">

                                    <h4 className="fw-bold">
                                        {application.jobId?.companyName ||
                                            "Placement drive unavailable"}
                                    </h4>

                                    <ApplicationStatus
                                        status={application.status}
                                    />

                                </div>

                                <p className="text-muted">
                                    {application.jobId?.jobRole || "—"}
                                </p>

                                <p className="text-success fw-bold">
                                    {application.jobId?.package != null
                                        ? `${application.jobId.package} LPA`
                                        : "Package unavailable"}
                                </p>

                                <hr />

                                <p className="mb-1">
                                    <strong>Applied on: </strong>

                                    {new Date(
                                        application.createdAt
                                    ).toLocaleDateString("en-IN")}
                                </p>

                                <p className="mb-0">
                                    <strong>Last updated: </strong>

                                    {new Date(
                                        application.updatedAt
                                    ).toLocaleDateString("en-IN")}
                                </p>

                            </div>

                        </div>

                    </div>

                ))}

            </div>

            {filteredApplications.length === 0 && (

                <div className="alert alert-info">
                    No matching applications found.
                </div>

            )}

            <Link
                to="/placements"
                className="btn btn-primary mt-4"
            >
                Explore Placement Drives
            </Link>

            <Link
                to="/dashboard"
                className="btn btn-outline-secondary mt-4 ms-2"
            >
                Back to Dashboard
            </Link>

        </div>
    );
}

export default MyApplications;
